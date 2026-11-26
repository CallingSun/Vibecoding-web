/**
 * RoPhim · Bình luận công khai + chấm sao 1-5 (Supabase REST qua fetch, không thư viện)
 *
 * Thiết kế để KHÔNG xung đột với app.js / data.js:
 *   - Toàn bộ mã nằm trong một IIFE, chỉ để lộ duy nhất biến toàn cục `RoComments`.
 *   - Chỉ tự gắn vào các phần tử có thuộc tính riêng `data-ro-*` (xem bên dưới).
 *   - Chỉ ĐỌC (nếu có) các biến/hàm chung: getMovie, MOVIES, moviePageUrl, watchUrl, assetPath, SEED_COMMENTS.
 *
 * Thuộc tính HTML (hook):
 *   data-ro-rating                 Khối chấm sao + điểm trung bình (trang xem phim)
 *   data-ro-comments="write|read"  Danh sách bình luận; "write" có form gửi, "read" chỉ đọc
 *       data-limit="3"             (tùy chọn) số bình luận hiển thị mỗi lần
 *   data-ro-rating-summary         Dòng điểm trung bình chỉ đọc, vd "★ 4.3/5 · 27 lượt"
 *   data-ro-comment-cta            Thẻ <a> dẫn tới ô bình luận ở trang xem phim
 *   data-ro-latest                 Danh sách bình luận mới nhất của mọi phim (trang chủ)
 *       data-limit="4"
 *   (mọi hook đều có thể thêm data-movie-id="...", nếu không có sẽ lấy từ ?id= trên URL)
 *
 * Bảo mật: mọi dữ liệu người dùng chỉ được chèn bằng textContent / createTextNode (chống XSS).
 */
(function (root) {
  "use strict";

  if (root.RoComments) return; // tránh nạp hai lần

  /* ------------------------------------------------------------------ */
  /* Hằng số                                                            */
  /* ------------------------------------------------------------------ */
  const CFG = {
    TIMEOUT_MS: 8000, // quá hạn thì coi như mất kết nối
    POLL_MS: 20000, // làm mới danh sách mỗi 20 giây khi tab đang hiển thị
    PAGE_SIZE: 6,
    NAME_MIN: 2,
    NAME_MAX: 30,
    TEXT_MIN: 5,
    TEXT_MAX: 300,
  };
  const LS = {
    client: "rophim-client-id",
    name: "rophim-comment-name",
    ratings: "rophim-my-ratings",
  };
  const ID_PATTERN = /^[\w-]{1,80}$/;
  const enc = encodeURIComponent;

  /* ------------------------------------------------------------------ */
  /* Lưu trữ cục bộ (chỉ cho tên đã nhập, id trình duyệt, điểm của bạn)  */
  /* ------------------------------------------------------------------ */
  const memory = {};
  const store = {
    get(key) {
      try {
        return root.localStorage.getItem(key);
      } catch (_) {
        return key in memory ? memory[key] : null;
      }
    },
    set(key, value) {
      try {
        root.localStorage.setItem(key, value);
      } catch (_) {
        memory[key] = value;
      }
    },
  };

  const getClientId = () => {
    let id = store.get(LS.client);
    if (!id || id.length < 8 || id.length > 64) {
      id =
        root.crypto && typeof root.crypto.randomUUID === "function"
          ? root.crypto.randomUUID()
          : "c-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
      store.set(LS.client, id);
    }
    return id;
  };

  const getMyRatings = () => {
    try {
      const data = JSON.parse(store.get(LS.ratings) || "{}");
      return data && typeof data === "object" ? data : {};
    } catch (_) {
      return {};
    }
  };
  const getMyRating = (movieId) => {
    const n = Number(getMyRatings()[movieId]);
    return Number.isInteger(n) && n >= 1 && n <= 5 ? n : 0;
  };
  const setMyRating = (movieId, stars) => {
    const all = getMyRatings();
    all[movieId] = stars;
    store.set(LS.ratings, JSON.stringify(all));
  };

  /* ------------------------------------------------------------------ */
  /* Tầng API (Supabase REST)                                           */
  /* ------------------------------------------------------------------ */
  class ApiError extends Error {
    constructor(kind, message, code) {
      super(message);
      this.kind = kind; // CONFIG | NETWORK | TIMEOUT | HTTP | VALIDATION
      this.code = code;
    }
  }

  const getConfig = () => {
    const c = typeof ROPHIM_API !== "undefined" ? ROPHIM_API : null;
    if (!c || typeof c.url !== "string" || typeof c.key !== "string") return null;
    const url = c.url.trim().replace(/\/+$/, "");
    const key = c.key.trim();
    if (!/^https:\/\/[^\s/]+$/.test(url) || !key || /PASTE_/i.test(url + key)) return null;
    return { url, key };
  };

  async function api(path, { method = "GET", body } = {}) {
    const cfg = getConfig();
    if (!cfg) throw new ApiError("CONFIG", "Chưa cấu hình máy chủ bình luận.");

    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = setTimeout(() => ctrl && ctrl.abort(), CFG.TIMEOUT_MS);
    let res;
    try {
      res = await fetch(`${cfg.url}/rest/v1/${path}`, {
        method,
        // Chỉ gửi apikey (không gửi Authorization): đúng cách dùng khóa publishable.
        headers: { apikey: cfg.key, "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: ctrl ? ctrl.signal : undefined,
        cache: "no-store",
      });
    } catch (err) {
      throw new ApiError(err && err.name === "AbortError" ? "TIMEOUT" : "NETWORK", "Không kết nối được máy chủ.");
    } finally {
      clearTimeout(timer);
    }

    let data = null;
    try {
      const text = await res.text();
      data = text ? JSON.parse(text) : null;
    } catch (_) {
      data = null;
    }
    if (!res.ok) {
      throw new ApiError("HTTP", (data && data.message) || `HTTP ${res.status}`, data && data.code);
    }
    return data;
  }

  const fetchComments = (movieId, { limit = CFG.PAGE_SIZE, offset = 0 } = {}) =>
    api(
      `public_comments?select=id,movie_id,author,body,created_at&movie_id=eq.${enc(movieId)}` +
        `&order=created_at.desc&limit=${limit}&offset=${offset}`
    );

  const fetchLatest = (n) =>
    api(`public_comments?select=id,movie_id,author,body,created_at&order=created_at.desc&limit=${n}`);

  const fetchStats = async (movieId) => {
    const rows = await api(`movie_rating_stats?select=avg_stars,votes&movie_id=eq.${enc(movieId)}`);
    return Array.isArray(rows) && rows[0] ? { avg: Number(rows[0].avg_stars), votes: Number(rows[0].votes) } : null;
  };

  /** Chuẩn hóa: NFC (tránh lệch độ dài do dấu tiếng Việt), bỏ ký tự điều khiển, cắt khoảng trắng. */
  const clean = (value) =>
    String(value == null ? "" : value)
      .normalize("NFC")
      // eslint-disable-next-line no-control-regex
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim();

  function validateComment(name, text) {
    const n = clean(name);
    const t = clean(text);
    const errors = {};
    if (n.length < CFG.NAME_MIN || n.length > CFG.NAME_MAX) {
      errors.name = `Tên hiển thị từ ${CFG.NAME_MIN} đến ${CFG.NAME_MAX} ký tự.`;
    }
    if (t.length < CFG.TEXT_MIN || t.length > CFG.TEXT_MAX) {
      errors.text = `Nội dung từ ${CFG.TEXT_MIN} đến ${CFG.TEXT_MAX} ký tự.`;
    }
    return { ok: !errors.name && !errors.text, errors, name: n, text: t };
  }

  async function postComment({ movieId, name, text }) {
    if (!ID_PATTERN.test(movieId || "")) throw new ApiError("VALIDATION", "Không xác định được phim.");
    const v = validateComment(name, text);
    if (!v.ok) throw new ApiError("VALIDATION", v.errors.name || v.errors.text);
    return api("rpc/post_comment", {
      method: "POST",
      body: { p_movie: movieId, p_author: v.name, p_body: v.text, p_client: getClientId() },
    });
  }

  async function rateMovie(movieId, stars) {
    const n = Number(stars);
    if (!ID_PATTERN.test(movieId || "") || !Number.isInteger(n) || n < 1 || n > 5) {
      throw new ApiError("VALIDATION", "Số sao không hợp lệ.");
    }
    await api("rpc/rate_movie", {
      method: "POST",
      body: { p_movie: movieId, p_client: getClientId(), p_stars: n },
    });
    setMyRating(movieId, n); // chỉ ghi nhớ sau khi máy chủ đã nhận
  }

  function errorMessage(err) {
    if (!err) return "Đã có lỗi xảy ra, vui lòng thử lại.";
    if (err.kind === "VALIDATION") return err.message;
    if (err.kind === "CONFIG") return "Tính năng bình luận chưa được cấu hình.";
    if (err.kind === "TIMEOUT" || err.kind === "NETWORK") {
      return "Không kết nối được máy chủ. Nội dung của bạn vẫn được giữ lại, hãy thử lại sau.";
    }
    if (err.message === "RATE_LIMIT") return "Bạn gửi quá nhanh, vui lòng đợi vài giây rồi thử lại.";
    if (err.message === "INVALID_STARS") return "Số sao không hợp lệ.";
    if (err.code === "23514") return "Nội dung chưa đúng quy định về độ dài.";
    return "Máy chủ đang bận hoặc tạm dừng, vui lòng thử lại sau.";
  }

  /* ------------------------------------------------------------------ */
  /* Tiện ích hiển thị                                                  */
  /* ------------------------------------------------------------------ */
  function formatTimeAgo(iso, now = Date.now()) {
    const t = Date.parse(iso);
    if (Number.isNaN(t)) return "";
    const s = Math.round((now - t) / 1000);
    if (s < 45) return "vừa xong"; // gồm cả trường hợp lệch đồng hồ
    const rtf = new Intl.RelativeTimeFormat("vi", { numeric: "auto" });
    const m = Math.round(s / 60);
    if (m < 60) return rtf.format(-m, "minute");
    const h = Math.round(s / 3600);
    if (h < 24) return rtf.format(-h, "hour");
    const d = Math.round(s / 86400);
    if (d <= 30) return rtf.format(-d, "day");
    return new Date(t).toLocaleDateString("vi-VN");
  }

  /** Tạo phần tử DOM an toàn: văn bản luôn đi qua textContent / text node. */
  function el(tag, props, ...kids) {
    const node = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v == null || v === false) continue;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "dataset") Object.assign(node.dataset, v);
        else if (k.startsWith("on") && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      }
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return node;
  }
  const icon = (name) => el("i", { class: `bi ${name}`, "aria-hidden": "true" });

  const inPages = () => /\/pages\//.test(String(root.location.pathname).replace(/\\/g, "/"));
  const pageUrl = (file, params) =>
    (inPages() ? "" : "pages/") +
    file +
    (params ? "?" + Object.entries(params).map(([k, v]) => `${k}=${enc(v)}`).join("&") : "");

  const lookupMovie = (id) => {
    try {
      if (typeof getMovie === "function") return getMovie(id) || null;
      if (typeof MOVIES !== "undefined" && Array.isArray(MOVIES)) return MOVIES.find((m) => m.id === id) || null;
    } catch (_) {
      /* bỏ qua */
    }
    return null;
  };
  const detailUrl = (id) => {
    try {
      if (typeof moviePageUrl === "function") return moviePageUrl(id);
    } catch (_) {
      /* bỏ qua */
    }
    return pageUrl("movie-detail.html", { id });
  };
  const watchHref = (id) => {
    let url;
    try {
      if (typeof watchUrl === "function") url = watchUrl(id, 1);
    } catch (_) {
      /* bỏ qua */
    }
    return (url || pageUrl("watch.html", { id, tap: 1 })) + "#comments";
  };
  const posterUrl = (image) => {
    let base;
    try {
      if (typeof assetPath === "function") base = assetPath();
    } catch (_) {
      /* bỏ qua */
    }
    return (base || (inPages() ? "../" : "") + "assets/images/posters/") + image;
  };

  const currentMovieId = (node) => {
    const fromAttr = node.dataset && node.dataset.movieId;
    const id = fromAttr || new URLSearchParams(root.location.search).get("id") || "";
    return ID_PATTERN.test(id) ? id : "";
  };

  /* Bình luận mẫu (SEED_COMMENTS trong data.js, nếu có) chỉ dùng làm dự phòng khi mất kết nối. */
  function seedComments(movieId) {
    if (typeof SEED_COMMENTS === "undefined" || !Array.isArray(SEED_COMMENTS)) return [];
    return SEED_COMMENTS.map((s, i) => ({
      id: "seed-" + (s.id != null ? s.id : i),
      movie_id: s.movieId || s.movie_id || "",
      author: s.name || s.author || "Khán giả",
      body: s.text || s.body || "",
      created_at: s.createdAt || s.created_at || "",
    }))
      .filter((s) => s.body && (!movieId || s.movie_id === movieId))
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  }

  /* ------------------------------------------------------------------ */
  /* Làm mới định kỳ (một bộ đếm chung cho cả trang)                    */
  /* ------------------------------------------------------------------ */
  const pollers = new Set();
  let pollTimer = null;
  let lastVisibleRefresh = 0;
  const tick = () => {
    if (document.hidden) return;
    pollers.forEach((fn) => {
      try {
        const p = fn();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch (_) {
        /* bỏ qua */
      }
    });
  };
  function registerPoller(fn) {
    if (!getConfig()) return;
    pollers.add(fn);
    if (!pollTimer) pollTimer = setInterval(tick, CFG.POLL_MS);
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastVisibleRefresh > 3000) {
      lastVisibleRefresh = Date.now();
      tick();
    }
  });

  /* ------------------------------------------------------------------ */
  /* Giao diện: danh sách bình luận (+ form khi write)                  */
  /* ------------------------------------------------------------------ */
  let uidSeq = 0;
  const recentPost = { key: "", at: 0 };

  function commentCard(c) {
    return el(
      "div",
      { class: "col" },
      el(
        "article",
        { class: "review-card", dataset: { commentId: c.id } },
        el(
          "div",
          { class: "review-card__head" },
          el("strong", { text: c.author }),
          el("small", { class: "review-card__time", "data-ts": c.created_at, text: formatTimeAgo(c.created_at) })
        ),
        el("p", { class: "review-card__body", text: c.body })
      )
    );
  }

  function mountComments(container, movieId, opts) {
    const write = !!opts.write;
    const pageSize = opts.pageSize || CFG.PAGE_SIZE;
    const configured = !!getConfig();
    const uid = "ro-c" + ++uidSeq;
    const state = { items: [], hasMore: false, status: "loading", error: null, sig: "", loadingMore: false };

    const notice = el("div", { class: "comment-notice", role: "status", hidden: true });
    const list = el("div", {
      class: `row row-cols-1 ${write ? "row-cols-md-2" : "row-cols-md-3"} g-3 comment-list`,
    });
    const status = el("div", { class: "comment-status", "aria-live": "polite" });
    const moreBtn = el("button", {
      type: "button",
      class: "btn btn-ghost comment-more",
      text: "Xem thêm bình luận",
      hidden: true,
      onclick: () => loadMore(),
    });

    const setNotice = (message, isError) => {
      notice.textContent = message || "";
      notice.hidden = !message;
      notice.classList.toggle("is-error", !!isError);
    };

    /* ---- Form gửi bình luận ---- */
    let form = null;
    let nameInput = null;
    let textInput = null;
    let counter = null;
    let submitBtn = null;
    let feedback = null;

    if (write) {
      nameInput = el("input", {
        type: "text",
        id: `${uid}-name`,
        class: "form-control",
        maxlength: CFG.NAME_MAX,
        autocomplete: "nickname",
        placeholder: "Tên hiển thị của bạn",
      });
      textInput = el("textarea", {
        id: `${uid}-text`,
        class: "form-control",
        rows: "3",
        maxlength: CFG.TEXT_MAX,
        placeholder: "Chia sẻ cảm nhận của bạn về phim này...",
      });
      const nameErr = el("div", { class: "invalid-feedback", id: `${uid}-name-err` });
      const textErr = el("div", { class: "invalid-feedback", id: `${uid}-text-err` });
      counter = el("small", { class: "comment-form__counter", text: `0/${CFG.TEXT_MAX}` });
      feedback = el("p", { class: "comment-form__feedback", role: "status", "aria-live": "polite" });
      submitBtn = el(
        "button",
        { type: "submit", class: "btn btn-accent comment-form__submit" },
        icon("bi-send-fill"),
        " Gửi bình luận"
      );
      form = el(
        "form",
        { class: "comment-form", novalidate: true, "aria-label": "Gửi bình luận" },
        el(
          "div",
          { class: "comment-form__field comment-form__field--name" },
          el("label", { class: "form-label", for: `${uid}-name`, text: "Tên hiển thị" }),
          nameInput,
          nameErr
        ),
        el(
          "div",
          { class: "comment-form__field" },
          el("label", { class: "form-label", for: `${uid}-text`, text: "Bình luận" }),
          textInput,
          textErr,
          el("div", { class: "comment-form__meta" }, counter)
        ),
        el("div", { class: "comment-form__actions" }, feedback, submitBtn)
      );

      nameInput.value = store.get(LS.name) || "";
      textInput.addEventListener("input", () => {
        counter.textContent = `${textInput.value.length}/${CFG.TEXT_MAX}`;
        textInput.classList.remove("is-invalid");
      });
      nameInput.addEventListener("input", () => nameInput.classList.remove("is-invalid"));

      const setBusy = (busy) => {
        submitBtn.disabled = busy;
        submitBtn.setAttribute("aria-busy", busy ? "true" : "false");
      };
      const setFeedback = (message, isError) => {
        feedback.textContent = message || "";
        feedback.classList.toggle("is-error", !!isError);
      };

      if (!configured) {
        [nameInput, textInput, submitBtn].forEach((n) => (n.disabled = true));
        setNotice("Tính năng bình luận chưa được cấu hình (xem README, mục Cấu hình bình luận).", true);
      }

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        setFeedback("");
        nameInput.classList.remove("is-invalid");
        textInput.classList.remove("is-invalid");

        const v = validateComment(nameInput.value, textInput.value);
        if (!v.ok) {
          if (v.errors.name) {
            nameErr.textContent = v.errors.name;
            nameInput.classList.add("is-invalid");
          }
          if (v.errors.text) {
            textErr.textContent = v.errors.text;
            textInput.classList.add("is-invalid");
          }
          (v.errors.name ? nameInput : textInput).focus();
          return;
        }

        const key = `${movieId}|${v.text}`;
        if (recentPost.key === key && Date.now() - recentPost.at < 60000) {
          setFeedback("Bạn vừa gửi nội dung này rồi.", true);
          return;
        }

        setBusy(true);
        try {
          await postComment({ movieId, name: v.name, text: v.text });
          recentPost.key = key;
          recentPost.at = Date.now();
          store.set(LS.name, v.name);
          textInput.value = "";
          counter.textContent = `0/${CFG.TEXT_MAX}`;
          setFeedback("Đã gửi bình luận, cảm ơn bạn!", false);
          await load();
        } catch (err) {
          setFeedback(errorMessage(err), true); // giữ nguyên nội dung đã gõ
        } finally {
          setBusy(false);
        }
      });
    }

    /* ---- Vẽ danh sách ---- */
    const sigOf = () => state.items.map((i) => i.id).join("|") + "#" + state.hasMore;

    function render() {
      list.replaceChildren();
      status.replaceChildren();
      moreBtn.hidden = true;

      if (state.status === "loading") {
        for (let i = 0; i < Math.min(pageSize, 3); i++) {
          list.append(el("div", { class: "col" }, el("div", { class: "comment-skeleton", "aria-hidden": "true" })));
        }
        status.append(el("span", { class: "visually-hidden", text: "Đang tải bình luận..." }));
        return;
      }

      if (state.status === "error") {
        const seeds = seedComments(movieId).slice(0, pageSize);
        const msg = configured ? errorMessage(state.error) : "Tính năng bình luận chưa được cấu hình.";
        status.append(
          el(
            "div",
            { class: "comment-empty" },
            el("p", { text: seeds.length ? `${msg} Đang hiển thị bình luận mẫu.` : msg }),
            configured
              ? el("button", {
                  type: "button",
                  class: "btn btn-ghost btn-sm",
                  text: "Thử lại",
                  onclick: () => {
                    state.status = "loading";
                    render();
                    load();
                  },
                })
              : null
          )
        );
        seeds.forEach((s) => list.append(commentCard(s)));
        return;
      }

      if (!state.items.length) {
        status.append(
          el("div", { class: "comment-empty" }, el("p", { text: write ? "Chưa có bình luận nào. Hãy là người đầu tiên!" : "Chưa có bình luận nào." }))
        );
        return;
      }
      state.items.forEach((c) => list.append(commentCard(c)));
      moreBtn.hidden = !(write && state.hasMore);
    }

    function refreshTimes() {
      list.querySelectorAll("[data-ts]").forEach((node) => {
        node.textContent = formatTimeAgo(node.getAttribute("data-ts"));
      });
    }

    /** Tải (hoặc làm mới) từ đầu; giữ số lượng đã hiển thị, không giật nếu không có thay đổi. */
    async function load() {
      const wanted = Math.max(pageSize, state.items.length);
      try {
        const rows = await fetchComments(movieId, { limit: wanted + 1, offset: 0 });
        const wasOk = state.status === "ok";
        state.items = rows.slice(0, wanted);
        state.hasMore = rows.length > wanted;
        const sig = sigOf();
        if (!wasOk || sig !== state.sig) {
          state.status = "ok";
          state.sig = sig;
          render();
        } else {
          refreshTimes();
        }
        setNotice("");
      } catch (err) {
        if (state.status !== "ok") {
          state.status = "error";
          state.error = err;
          render();
        } else {
          setNotice("Mất kết nối với máy chủ, đang hiển thị dữ liệu đã tải trước đó.", true);
        }
      }
    }

    async function loadMore() {
      if (state.loadingMore) return;
      state.loadingMore = true;
      moreBtn.disabled = true;
      try {
        const rows = await fetchComments(movieId, { limit: pageSize + 1, offset: state.items.length });
        const known = new Set(state.items.map((i) => i.id));
        rows.slice(0, pageSize).forEach((r) => {
          if (!known.has(r.id)) state.items.push(r);
        });
        state.hasMore = rows.length > pageSize;
        state.sig = sigOf();
        render();
      } catch (err) {
        setNotice(errorMessage(err), true);
      } finally {
        state.loadingMore = false;
        moreBtn.disabled = false;
      }
    }

    container.replaceChildren(
      ...[el("h3", { class: "comment-box__title", text: "Bình luận của khán giả" }), notice, form, list, status, moreBtn].filter(
        Boolean
      )
    );
    render();
    if (configured) {
      load();
      registerPoller(load);
    } else {
      state.status = "error";
      state.error = new ApiError("CONFIG", "");
      render();
    }
  }

  /* ------------------------------------------------------------------ */
  /* Giao diện: chấm sao                                                */
  /* ------------------------------------------------------------------ */
  function formatStats(stats) {
    return stats && stats.votes > 0 ? { avg: stats.avg.toFixed(1), votes: `${stats.votes} lượt` } : null;
  }

  function mountRating(container, movieId) {
    const configured = !!getConfig();
    let mine = getMyRating(movieId);
    let busy = false;

    const avgEl = el("strong", { class: "rating-box__avg", text: "—" });
    const votesEl = el("small", { class: "rating-box__votes", text: "Chưa có đánh giá" });
    const hint = el("p", { class: "rating-box__hint", role: "status", "aria-live": "polite" });
    const starsWrap = el("div", { class: "rating-box__stars", role: "group", "aria-label": "Chấm điểm phim này" });
    const buttons = [1, 2, 3, 4, 5].map((n) =>
      el(
        "button",
        {
          type: "button",
          class: "rating-box__star",
          "aria-label": `Chấm ${n} sao`,
          "aria-pressed": "false",
          onclick: () => choose(n),
          onmouseenter: () => paint(n),
          onfocus: () => paint(n),
          onblur: () => paint(mine),
          onkeydown: (e) => {
            const i = n - 1;
            const next = e.key === "ArrowRight" || e.key === "ArrowUp" ? i + 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? i - 1 : -1;
            if (next >= 0 && next < 5) {
              e.preventDefault();
              buttons[next].focus();
            }
          },
        },
        icon("bi-star")
      )
    );
    buttons.forEach((b) => starsWrap.append(b));
    starsWrap.addEventListener("mouseleave", () => paint(mine));

    function paint(n) {
      buttons.forEach((b, i) => {
        const on = i < n;
        b.classList.toggle("is-on", on);
        b.firstChild.className = `bi ${on ? "bi-star-fill" : "bi-star"}`;
        b.setAttribute("aria-pressed", mine && i + 1 === mine ? "true" : "false");
      });
    }

    const setHint = (message, isError) => {
      hint.textContent = message || "";
      hint.classList.toggle("is-error", !!isError);
    };

    async function refreshStats() {
      try {
        const s = formatStats(await fetchStats(movieId));
        avgEl.textContent = s ? s.avg : "—";
        votesEl.textContent = s ? s.votes : "Chưa có đánh giá";
      } catch (_) {
        /* giữ nguyên số liệu cũ khi mất kết nối */
      }
    }

    async function choose(n) {
      if (busy) return;
      busy = true;
      const previous = mine;
      mine = n;
      paint(n);
      setHint("Đang gửi đánh giá...");
      try {
        await rateMovie(movieId, n);
        setHint(previous ? `Đã cập nhật đánh giá của bạn: ${n}/5 sao.` : `Cảm ơn bạn đã đánh giá ${n}/5 sao!`);
        await refreshStats();
      } catch (err) {
        mine = previous;
        paint(previous);
        setHint(errorMessage(err), true);
      } finally {
        busy = false;
      }
    }

    container.replaceChildren(
      el(
        "div",
        { class: "rating-box" },
        el("div", { class: "rating-box__score" }, avgEl, el("span", { class: "rating-box__max", text: "/5" }), votesEl),
        el(
          "div",
          { class: "rating-box__vote" },
          el("span", { class: "rating-box__label", text: "Điểm của bạn" }),
          starsWrap
        ),
        hint
      )
    );
    paint(mine);

    if (!configured) {
      buttons.forEach((b) => (b.disabled = true));
      setHint("Tính năng chấm điểm chưa được cấu hình.", true);
      return;
    }
    if (mine) setHint(`Bạn đã chấm ${mine}/5 sao. Bấm sao khác để đổi điểm.`);
    refreshStats();
    registerPoller(refreshStats);
  }

  function mountRatingSummary(node, movieId) {
    const render = (text) => {
      node.replaceChildren(icon("bi-star-fill"), " ", text);
    };
    render("Đang tải...");
    if (!getConfig()) return render("Chưa có đánh giá");
    const update = async () => {
      try {
        const s = formatStats(await fetchStats(movieId));
        render(s ? `${s.avg}/5 · ${s.votes}` : "Chưa có đánh giá");
      } catch (_) {
        if (!node.dataset.loaded) render("Chưa có đánh giá");
      }
      node.dataset.loaded = "1";
    };
    update();
    registerPoller(update);
  }

  /* ------------------------------------------------------------------ */
  /* Giao diện: bình luận mới nhất (trang chủ)                          */
  /* ------------------------------------------------------------------ */
  function mountLatest(container, limit) {
    const draw = (rows, note) => {
      container.replaceChildren();
      if (!rows.length) {
        container.append(el("p", { class: "comment-empty-inline", text: note || "Chưa có bình luận nào." }));
        return;
      }
      rows.forEach((c) => {
        const movie = lookupMovie(c.movie_id);
        const title = movie ? movie.title : c.movie_id;
        container.append(
          el(
            "a",
            { href: detailUrl(c.movie_id) + "#comments" },
            movie && movie.image ? el("img", { src: posterUrl(movie.image), alt: "", loading: "lazy" }) : null,
            el(
              "span",
              null,
              el("strong", { text: c.author }),
              el("em", { text: c.body }),
              el("small", null, icon("bi-play-fill"), " ", title)
            )
          )
        );
      });
      if (note) container.append(el("p", { class: "comment-empty-inline", text: note }));
    };

    let ok = false;
    let sig = "";
    const load = async () => {
      try {
        const rows = await fetchLatest(limit);
        const next = rows.map((r) => r.id).join("|");
        if (!ok || next !== sig) draw(rows);
        ok = true;
        sig = next;
      } catch (err) {
        if (!ok) draw(seedComments("").slice(0, limit), seedComments("").length ? "Đang hiển thị bình luận mẫu." : errorMessage(err));
      }
    };
    if (!getConfig()) return draw(seedComments("").slice(0, limit), "Tính năng bình luận chưa được cấu hình.");
    load();
    registerPoller(load);
  }

  /* ------------------------------------------------------------------ */
  /* Khởi tạo                                                           */
  /* ------------------------------------------------------------------ */
  function init() {
    const noMovie = (node) => {
      node.replaceChildren(el("p", { class: "comment-empty-inline", text: "Không xác định được phim để hiển thị." }));
    };

    document.querySelectorAll("[data-ro-rating]").forEach((node) => {
      const id = currentMovieId(node);
      id ? mountRating(node, id) : noMovie(node);
    });

    document.querySelectorAll("[data-ro-comments]").forEach((node) => {
      const id = currentMovieId(node);
      if (!id) return noMovie(node);
      const write = node.getAttribute("data-ro-comments") === "write";
      const limit = parseInt(node.getAttribute("data-limit"), 10);
      mountComments(node, id, { write, pageSize: limit > 0 ? limit : write ? CFG.PAGE_SIZE : 3 });
    });

    document.querySelectorAll("[data-ro-rating-summary]").forEach((node) => {
      const id = currentMovieId(node);
      id ? mountRatingSummary(node, id) : (node.hidden = true);
    });

    document.querySelectorAll("[data-ro-comment-cta]").forEach((node) => {
      const id = currentMovieId(node);
      if (id) node.setAttribute("href", watchHref(id));
      else node.hidden = true;
    });

    document.querySelectorAll("[data-ro-latest]").forEach((node) => {
      const limit = parseInt(node.getAttribute("data-limit"), 10);
      mountLatest(node, limit > 0 ? limit : 4);
    });
  }

  root.RoComments = {
    init,
    isConfigured: () => !!getConfig(),
    fetchComments,
    fetchLatest,
    fetchStats,
    postComment,
    rateMovie,
    validateComment,
    formatTimeAgo,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);