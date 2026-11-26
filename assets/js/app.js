// Shared scroll-to-top utility; independent of movie data and page features.
(() => {
  "use strict";

  const initScrollToTop = () => {
    const button = document.querySelector("[data-scroll-to-top]");
    if (!button || button.dataset.scrollToTopReady === "true") return;
    button.dataset.scrollToTopReady = "true";

    const threshold = 300;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateVisibility = () => {
      button.hidden = window.scrollY <= threshold;
    };

    button.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion.matches ? "instant" : "smooth",
      });
    });

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("pageshow", updateVisibility);
    updateVisibility();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScrollToTop, { once: true });
  } else {
    initScrollToTop();
  }
})();

const HERO_INTERVAL_MS = 5000;
let playerPreviewTemplate;
const categoryLabels = {
  all: "Tất cả",
  action: "Hành động",
  animation: "Hoạt hình",
  comedy: "Hài hước",
  crime: "Hình sự",
  documentary: "Tài liệu",
  family: "Gia đình",
  fantasy: "Viễn tưởng",
  historical: "Cổ trang",
  china: "Trung Quốc",
  japan: "Nhật Bản",
  korea: "Hàn Quốc",
  music: "Âm nhạc",
  mystery: "Bí ẩn",
  psychology: "Tâm lý",
  romance: "Tình cảm",
  school: "Học đường",
  series: "Phim bộ",
  single: "Phim lẻ",
  short: "Phim ngắn",
  thriller: "Kinh dị",
  thailand: "Thái Lan",
  usa: "Âu Mỹ",
  vietnam: "Việt Nam",
};

const assetPath = () =>
  window.location.pathname.includes("/pages/")
    ? "../assets/images/posters/"
    : "assets/images/posters/";

const getMovie = (id) => MOVIES.find((movie) => movie.id === id);

const getEpisodeSource = (id, episode = 1) => {
  const sources = getMovie(id)?.sources || [];
  return sources[episode - 1] || sources[0];
};

const getWatchParams = () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const episode = Number(params.get("tap"));

  if (!id || !getMovie(id)) return null;

  return {
    id,
    tap: Number.isInteger(episode) && episode > 0 ? episode : 1,
  };
};

const pickSource = (movie, episode) => getEpisodeSource(movie.id, episode);

const renderPlayer = (source, movie, episode) => {
  const OPEN_IN_NEW_TAB = true;
  const frame = document.querySelector(".video-frame");
  if (!frame) return;

  if (!playerPreviewTemplate) {
    playerPreviewTemplate = frame
      .querySelector(".video-local-preview")
      ?.cloneNode(true);
  }

  const showPreview = (message, disablePlay = false) => {
    const preview = playerPreviewTemplate?.cloneNode(true) || document.createElement("div");
    preview.classList.add("video-local-preview");
    let content = preview.querySelector(".video-local-preview__content");
    if (!content) {
      content = document.createElement("div");
      content.className = "video-local-preview__content";
      preview.append(content);
    }

    const badge = content.querySelector(".pill");
    if (badge) badge.textContent = `Tập ${episode}`;
    const heading = content.querySelector("h2");
    if (heading) heading.textContent = movie.title;
    content.querySelectorAll("p").forEach((description) => description.remove());

    const playButton = content.querySelector(".video-local-preview__play");
    if (disablePlay && playButton) {
      playButton.setAttribute("role", "button");
      playButton.setAttribute("aria-disabled", "true");
      playButton.removeAttribute("aria-hidden");
    }

    if (message) {
      let previewMessage = content.querySelector(".video-local-preview__message");
      if (!previewMessage) {
        previewMessage = document.createElement("div");
        previewMessage.className = "video-local-preview__message";
        content.append(previewMessage);
      }
      previewMessage.textContent = message;
    } else {
      content.querySelector(".video-local-preview__message")?.remove();
    }
    frame.replaceChildren(preview);
    return preview;
  };

  const addPreviewPlayLink = (preview, href) => {
    const content = preview.querySelector(".video-local-preview__content");
    const playButton = content.querySelector(".video-local-preview__play");
    const link = document.createElement("a");
    link.className = "video-local-preview__play";
    link.setAttribute("href", href);
    const label = `Phát ${movie.title} · Tập ${episode}`;
    link.setAttribute("aria-label", label);
    link.setAttribute("title", label);
    if (OPEN_IN_NEW_TAB) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }

    const icon = document.createElement("i");
    icon.className = "bi bi-play-fill";
    icon.setAttribute("aria-hidden", "true");
    link.append(icon);
    if (playButton) {
      playButton.replaceWith(link);
    } else {
      content.append(link);
    }
  };

  if (!source || typeof source !== "object") {
    showPreview("Tập này sắp cập nhật", true);
    return;
  }

  if (source.type === "youtube" && typeof source.src === "string" && /^[\w-]{11}$/.test(source.src)) {
    if (window.location.protocol === "file:") {
      const preview = showPreview(
        "Cần chạy qua máy chủ cục bộ (python -m http.server 4173) để xem trailer",
      );
      addPreviewPlayLink(
        preview,
        `https://www.youtube.com/watch?v=${source.src}`,
      );
      return;
    }

    const iframe = document.createElement("iframe");
    iframe.setAttribute(
      "src",
      `https://www.youtube-nocookie.com/embed/${source.src}?rel=0&modestbranding=1`,
    );
    iframe.setAttribute("title", movie.title);
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; encrypted-media; picture-in-picture",
    );
    iframe.setAttribute("allowfullscreen", "");
    iframe.setAttribute("loading", "lazy");
    frame.replaceChildren(iframe);
    return;
  }

  if (
    source.type === "mp4" &&
    typeof source.src === "string" &&
    /^assets\/videos\/[\w.-]+\.mp4$/.test(source.src)
  ) {
    const assetPrefix = window.location.pathname.includes("/pages/") ? "../" : "";
    const video = document.createElement("video");
    video.setAttribute("controls", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("preload", "metadata");
    if (
      typeof source.poster === "string" &&
      /^assets\/images\/posters\/[\w./-]+\.(?:webp|jpe?g|png)$/i.test(source.poster) &&
      !source.poster.includes("..")
    ) {
      video.setAttribute("poster", `${assetPrefix}${source.poster}`);
    }

    const videoSource = document.createElement("source");
    videoSource.setAttribute("src", `${assetPrefix}${source.src}`);
    videoSource.setAttribute("type", "video/mp4");
    video.append(videoSource);

    if (
      typeof source.subtitle === "string" &&
      /^assets\/videos\/[\w.-]+\.vtt$/.test(source.subtitle)
    ) {
      const track = document.createElement("track");
      track.setAttribute("kind", "subtitles");
      track.setAttribute("srclang", "vi");
      track.setAttribute("label", "Tiếng Việt");
      track.setAttribute("default", "");
      track.setAttribute("src", `${assetPrefix}${source.subtitle}`);
      video.append(track);
    }

    video.addEventListener("ended", () => {
      if (episode >= movie.episodes) return;
      document
        .querySelector(`.episode-list [data-episode="${episode + 1}"]`)
        ?.click();
    });
    frame.replaceChildren(video);
    return;
  }

  if (
    source.type === "external" &&
    typeof source.src === "string" &&
    source.src.startsWith("https://")
  ) {
    const preview = showPreview("");
    addPreviewPlayLink(preview, source.src);
    return;
  }

  showPreview("Tập này sắp cập nhật", true);
};

const moviePageUrl = (id) => {
  const prefix = window.location.pathname.includes("/pages/") ? "" : "pages/";
  return `${prefix}movie-detail.html?id=${encodeURIComponent(id)}`;
};

const watchUrl = (id, ep = 1) => {
  const prefix = window.location.pathname.includes("/pages/") ? "" : "pages/";
  return `${prefix}watch.html?id=${encodeURIComponent(id)}&tap=${encodeURIComponent(ep)}`;
};

const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

const getSavedMovies = () => {
  try {
    const key = window.RoAuth ? window.RoAuth.favoritesKey() : "rophim-favorites";
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
};

const saveMovies = (movieIds) => {
  try {
    const key = window.RoAuth ? window.RoAuth.favoritesKey() : "rophim-favorites";
    localStorage.setItem(key, JSON.stringify(movieIds));
  } catch {
    // The interface still remains usable if browser storage is unavailable.
  }
};

const isFavorite = (movieId) => getSavedMovies().includes(movieId);

function setFavoriteButton(button, saved) {
  const label = saved ? "Đã yêu thích" : "Yêu thích";
  button.setAttribute("aria-pressed", String(saved));
  button.innerHTML = `<i class="bi bi-heart${saved ? "-fill" : ""}"></i> ${label}`;
  button.classList.toggle("is-saved", saved);
}

function initFavorites() {
  document.querySelectorAll("[data-favorite]").forEach((button) => {
    setFavoriteButton(button, isFavorite(button.dataset.favorite));

    button.addEventListener("click", () => {
      const movieId = button.dataset.favorite;
      const savedMovies = getSavedMovies();
      const updatedMovies = savedMovies.includes(movieId)
        ? savedMovies.filter((id) => id !== movieId)
        : [...savedMovies, movieId];

      saveMovies(updatedMovies);
      setFavoriteButton(button, updatedMovies.includes(movieId));
      renderFavoritesPage();
    });
  });
}

function renderFavoritesPage() {
  const grid = document.querySelector("[data-favorites-grid]");
  const emptyState = document.querySelector("[data-favorites-empty]");

  if (!grid || !emptyState) return;

  const savedMovies = MOVIES.filter((movie) => isFavorite(movie.id));
  grid.innerHTML = "";
  emptyState.hidden = savedMovies.length > 0;

  savedMovies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "col";
    card.innerHTML = `
      <article class="movie-card">
        <a href="${moviePageUrl(movie.id)}" class="movie-card__poster">
          <img src="${assetPath()}${movie.image}" alt="${movie.title}">
          <span class="movie-card__status">${movie.status}</span>
          <span class="movie-card__quality">HD</span>
        </a>
        <div class="movie-card__info">
          <h3 class="movie-card__title">${movie.title}</h3>
          <span class="movie-card__sub">${movie.originalTitle} · ${movie.year}</span>
          <button class="movie-card__remove" type="button" data-remove-favorite="${movie.id}">
            <i class="bi bi-x-lg"></i> Bỏ lưu
          </button>
        </div>
      </article>`;
    grid.append(card);
  });

  grid.querySelectorAll("[data-remove-favorite]").forEach((button) => {
    button.addEventListener("click", () => {
      const updatedMovies = getSavedMovies().filter(
        (id) => id !== button.dataset.removeFavorite,
      );
      saveMovies(updatedMovies);
      document.querySelectorAll("[data-favorite]").forEach((favoriteButton) => {
        if (favoriteButton.dataset.favorite === button.dataset.removeFavorite) {
          setFavoriteButton(favoriteButton, false);
        }
      });
      renderFavoritesPage();
    });
  });
}

function initHeroSlider() {
  const heroMovies = MOVIES.filter((movie) => movie.backdrop);
  const hero = document.querySelector("[data-hero]");
  const backdrop = document.querySelector("[data-hero-image]");
  const title = document.querySelector("[data-hero-title]");
  const meta = document.querySelector("[data-hero-meta]");
  const summary = document.querySelector("[data-hero-summary]");
  const dots = document.querySelector("[data-hero-dots]");
  const heroWatch = document.querySelector("[data-hero-watch]");
  const heroInfo = document.querySelector("[data-hero-info]");

  if (!hero || !backdrop || !title || !meta || !summary || !dots) return;

  let currentIndex = 0;
  let timerId;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderHero = (index) => {
    const movie = heroMovies[index];
    hero.classList.add("is-switching");

    window.setTimeout(() => {
      backdrop.src = `${assetPath()}${movie.backdrop || movie.image}`;
      backdrop.alt = "";
      title.textContent = movie.title;
      if (heroWatch) heroWatch.href = watchUrl(movie.id);
      if (heroInfo) heroInfo.href = moviePageUrl(movie.id);
      meta.innerHTML = `<span class="hero-meta__badge"><i class="bi bi-star-fill text-accent" aria-hidden="true"></i> ${movie.score}</span><span class="hero-meta__badge">${movie.year}</span><span class="hero-meta__badge">${movie.duration}</span><span class="hero-meta__badge hero-meta__badge--accent">${movie.status}</span>`;
      summary.textContent = movie.summary;
      dots.querySelectorAll("button").forEach((dot, dotIndex) => {
        dot.setAttribute("aria-current", String(dotIndex === index));
      });
      hero.classList.remove("is-switching");
    }, 180);
  };

  const restartTimer = () => {
    window.clearInterval(timerId);
    if (!reduceMotion) {
      timerId = window.setInterval(() => {
        currentIndex = (currentIndex + 1) % heroMovies.length;
        renderHero(currentIndex);
      }, HERO_INTERVAL_MS);
    }
  };

  heroMovies.forEach((movie, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "hero-dot";
    dot.setAttribute("aria-label", `Hiển thị ${movie.title}`);
    dot.setAttribute("aria-current", String(index === 0));
    dot.addEventListener("click", () => {
      currentIndex = index;
      renderHero(currentIndex);
      restartTimer();
    });
    dots.append(dot);
  });

  restartTimer();
}

function initSearch() {
  const form = document.querySelector("[data-search-form]");
  const input = document.querySelector("[data-search-input]");
  const heading = document.querySelector("[data-search-heading]");
  const count = document.querySelector("[data-search-count]");
  const cards = [...document.querySelectorAll("[data-search-card]")];
  const emptyState = document.querySelector("[data-search-empty]");

  if (!form || !input || !count || !emptyState || cards.length === 0) return;

  const filterResults = (query) => {
    const normalizedQuery = query.trim().toLocaleLowerCase("vi");
    let visibleCards = 0;

    cards.forEach((card) => {
      const matches = card.dataset.searchCard
        .toLocaleLowerCase("vi")
        .includes(normalizedQuery);
      card.hidden = !matches;
      if (matches) visibleCards += 1;
    });

    if (normalizedQuery) {
      if (heading) heading.textContent = "Kết quả tìm kiếm";
      count.textContent = `Tìm thấy ${visibleCards} phim phù hợp.`;
    } else {
      if (heading) heading.textContent = "Phim được tìm nhiều";
      count.textContent = `Gợi ý cho bạn ${visibleCards} tựa phim đang được quan tâm.`;
    }
    emptyState.hidden = visibleCards > 0;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value;
    window.history.replaceState({}, "", `?q=${encodeURIComponent(query)}`);
    filterResults(query);
  });

  const queryFromUrl = new URLSearchParams(window.location.search).get("q");
  if (queryFromUrl) input.value = queryFromUrl;
  filterResults(queryFromUrl || "");
}

function initCatalogFilters() {
  const filterLinks = [...document.querySelectorAll("[data-catalog-filter]")];
  const cards = [...document.querySelectorAll("[data-catalog-card]")];
  const count = document.querySelector("[data-catalog-count]");
  const status = document.querySelector("[data-catalog-status]");
  const sortSelect = document.querySelector("[data-catalog-sort]");
  const emptyState = document.querySelector("[data-catalog-empty]");

  if (filterLinks.length === 0 || cards.length === 0 || !count || !status || !sortSelect) return;

  const originalOrder = new Map(cards.map((card, index) => [card, index]));
  let currentCategory = "all";

  const updateStatus = () => {
    const sortName = sortSelect.options[sortSelect.selectedIndex].textContent.trim();
    status.innerHTML = `<i class="bi bi-funnel-fill"></i> ${categoryLabels[currentCategory]} · ${sortName}`;
  };

  const applyFilter = (requestedCategory, updateUrl = false) => {
    const category = categoryLabels[requestedCategory] ? requestedCategory : "all";
    const selectedFilter = filterLinks.find(
      (link) => link.dataset.catalogFilter === category,
    );
    currentCategory = category;

    let visibleCards = 0;
    filterLinks.forEach((filterLink) => {
      filterLink.classList.toggle("active", filterLink === selectedFilter);
    });

    cards.forEach((card) => {
      const matches = category === "all" || card.dataset.catalogCard.includes(category);
      card.hidden = !matches;
      if (matches) visibleCards += 1;
    });

    count.textContent = `Hiển thị ${visibleCards} tựa phim`;
    if (emptyState) emptyState.hidden = visibleCards > 0;
    updateStatus();
    if (updateUrl) {
      const query = category === "all" ? "" : `?loc=${encodeURIComponent(category)}`;
      window.history.replaceState({}, "", `${window.location.pathname}${query}`);
    }
  };

  filterLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      applyFilter(link.dataset.catalogFilter, true);
    });
  });

  sortSelect.addEventListener("change", () => {
    const sortedCards = [...cards].sort((firstCard, secondCard) => {
      if (sortSelect.value === "score") {
        return Number(secondCard.dataset.sortScore) - Number(firstCard.dataset.sortScore);
      }
      if (sortSelect.value === "year") {
        return Number(secondCard.dataset.sortYear) - Number(firstCard.dataset.sortYear);
      }
      return originalOrder.get(firstCard) - originalOrder.get(secondCard);
    });

    sortedCards.forEach((card) => card.parentElement.append(card));
    updateStatus();
  });

  const filterFromUrl = new URLSearchParams(window.location.search).get("loc");
  applyFilter(filterFromUrl || "all");
}

function initActorSearch() {
  const searchInput = document.querySelector("[data-actor-search]");
  const cards = [...document.querySelectorAll("[data-actor-card]")];
  const count = document.querySelector("[data-actor-count]");
  const emptyState = document.querySelector("[data-actor-empty]");

  if (!searchInput || cards.length === 0 || !count || !emptyState) return;

  const normalizeText = (value) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .replace(/\s+/g, " ")
      .toLocaleLowerCase("vi");

  const filterActors = () => {
    const query = normalizeText(searchInput.value.trim());
    let visibleCards = 0;

    cards.forEach((card) => {
      const matches = normalizeText(card.textContent).includes(query);
      card.parentElement.hidden = !matches;
      if (matches) visibleCards += 1;
    });

    count.textContent = `${visibleCards} gợi ý`;
    emptyState.hidden = visibleCards > 0;
  };

  searchInput.addEventListener("input", filterActors);
}

function initMovieDetailPage() {
  const title = document.querySelector("[data-detail-title]");
  const page = title?.closest("main");
  if (!page) return;
  const movieId = new URLSearchParams(window.location.search).get("id");
  const movie = movieId ? getMovie(movieId) : undefined;
  const pageSections = page.querySelectorAll(".detail-hero, .page-section");
  const breadcrumb = page.querySelector(".site-breadcrumb")?.lastElementChild;

  if (!movie) {
    if (breadcrumb) breadcrumb.textContent = "Không tìm thấy phim";
    pageSections.forEach((section) => {
      section.hidden = true;
    });
    const container = document.createElement("div");
    container.className = "container";
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    const icon = document.createElement("i");
    icon.className = "bi bi-film";
    icon.setAttribute("aria-hidden", "true");
    const heading = document.createElement("h1");
    heading.textContent = "Không tìm thấy phim";
    const message = document.createElement("p");
    message.textContent = "Phim bạn muốn xem không có trong danh sách hiện tại.";
    const homeLink = document.createElement("a");
    homeLink.className = "btn btn-accent";
    homeLink.href = "../index.html";
    homeLink.textContent = "Về trang chủ";
    emptyState.append(icon, heading, message, homeLink);
    container.append(emptyState);
    page.querySelector(".site-breadcrumb")?.after(container);
    document.title = "Không tìm thấy phim | RoPhim";
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.content = "Không tìm thấy phim.";
    return;
  }

  pageSections.forEach((section) => {
    section.hidden = false;
  });
  document.title = `${movie.title} | RoPhim`;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = `Thông tin phim ${movie.title}.`;

  const poster = page.querySelector("[data-detail-poster]");
  const detailHero = page.querySelector(".detail-hero");
  const originalTitle = page.querySelector("[data-detail-original]");
  const typeStatus = page.querySelector("[data-detail-pill]");
  const summary = page.querySelector("[data-detail-description]");
  const plotSummary = page.querySelector("[data-detail-summary]");
  const favoriteButton = page.querySelector("[data-favorite]");
  const watchLink = page.querySelector("[data-detail-watch]");
  const meta = page.querySelector("[data-detail-meta]");
  const episodeList = page.querySelector("[data-detail-episodes]");
  const episodeSection = episodeList?.closest("section");
  const infoList = page.querySelector("[data-detail-info]");
  const castSection = page.querySelector("[data-detail-cast]");
  const castList = castSection?.querySelector(".row");
  const relatedSection = page.querySelector("[data-detail-related]");
  const relatedList = relatedSection?.querySelector(".row");

  if (breadcrumb) breadcrumb.textContent = movie.title;
  if (poster) {
    poster.src = `${assetPath()}${movie.image}`;
    poster.alt = `Poster ${movie.title}`;
  }
  if (detailHero) {
    detailHero.setAttribute("aria-label", `Thông tin phim ${movie.title}`);
  }
  if (title) title.textContent = movie.title;
  if (originalTitle) originalTitle.textContent = movie.originalTitle;
  if (typeStatus) {
    const typeLabel = movie.type === "series" ? "Phim bộ" : "Phim lẻ";
    typeStatus.textContent = `${typeLabel} · ${movie.status}`;
  }
  if (summary) summary.textContent = movie.summary;
  if (plotSummary) {
    plotSummary.textContent = movie.summary;
    const plotParagraphs = plotSummary.closest("section")?.querySelectorAll("p");
    if (plotParagraphs?.[1]) plotParagraphs[1].hidden = true;
  }
  if (watchLink) {
    watchLink.href = watchUrl(movie.id);
    const label = movie.type === "series" ? "Xem tập 1" : "Xem phim";
    watchLink.replaceChildren(
      Object.assign(document.createElement("i"), {
        className: "bi bi-play-fill",
      }),
      document.createTextNode(` ${label}`),
    );
  }
  if (favoriteButton) {
    favoriteButton.dataset.favorite = movie.id;
    setFavoriteButton(favoriteButton, isFavorite(movie.id));
  }

  if (meta) {
    meta.replaceChildren();
    const score = document.createElement("span");
    score.className = "pill";
    const star = document.createElement("i");
    star.className = "bi bi-star-fill text-accent";
    star.setAttribute("aria-hidden", "true");
    score.append(star, document.createTextNode(` ${movie.score} IMDb`));
    meta.append(score);
    const metaValues = [movie.year];
    if (movie.type === "series" && movie.episodes > 0) {
      metaValues.push(`${movie.episodes} tập`);
    }
    metaValues.forEach((value) => {
      const badge = document.createElement("span");
      badge.className = "pill";
      badge.textContent = value;
      meta.append(badge);
    });
  }

  const hasEpisodes = movie.type === "series" && movie.episodes > 0;
  if (episodeSection) episodeSection.hidden = !hasEpisodes;
  if (episodeList) {
    episodeList.replaceChildren();
    if (hasEpisodes) {
      for (let episode = 1; episode <= movie.episodes; episode += 1) {
        const link = document.createElement("a");
        link.className = episode === 1 ? "active" : "";
        link.href = watchUrl(movie.id, episode);
        link.textContent = `Tập ${episode}`;
        episodeList.append(link);
      }
    }
  }

  const cast = Array.isArray(movie.cast) ? movie.cast : [];
  const infoRows = new Map(
    [...(infoList?.querySelectorAll("dt") || [])].map((label) => [
      label.textContent.trim(),
      { label, value: label.nextElementSibling },
    ]),
  );
  const setInfo = (label, value) => {
    const row = infoRows.get(label);
    if (!row?.value) return;
    const valueText = Array.isArray(value) ? value.join(", ") : value || "";
    const text = valueText || "Đang cập nhật";
    row.label.hidden = false;
    row.value.hidden = false;
    row.value.textContent = text;
  };
  setInfo("Trạng thái", movie.statusText);
  setInfo("Thời lượng", movie.duration);
  setInfo("Quốc gia", categoryLabels[movie.country]);
  setInfo(
    "Thể loại",
    (movie.genres || []).map((genre) => categoryLabels[genre] || genre),
  );
  setInfo("Đạo diễn", movie.director);
  setInfo(
    "Diễn viên",
    cast.map((person) => person.name).filter(Boolean),
  );
  if (castSection) castSection.hidden = cast.length === 0;
  if (castList) {
    castList.replaceChildren();
    cast.forEach((person) => {
      const column = document.createElement("div");
      column.className = "col";
      const card = document.createElement("a");
      card.className = "cast-card";
      card.href = "actors.html";
      const nameAndRole = document.createElement("span");
      const name = document.createElement("strong");
      name.textContent = person.name;
      nameAndRole.append(name);
      const role = document.createElement("small");
      role.textContent = person.role || "Đang cập nhật";
      nameAndRole.append(role);

      const image = document.createElement("img");
      image.alt = "";
      image.loading = "lazy";
      if (person.image) {
        image.src = person.image.startsWith("assets/")
          ? `../${person.image}`
          : `../assets/images/${person.image}`;
      } else {
        image.hidden = true;
        card.style.gridTemplateColumns = "minmax(0, 1fr)";
      }
      card.append(image, nameAndRole);
      column.append(card);
      castList.append(column);
    });
  }

  if (relatedList) {
    relatedList.replaceChildren();
    const genreSet = new Set(movie.genres || []);
    const otherMovies = MOVIES.filter(
      (relatedMovie) => relatedMovie.id !== movie.id,
    );
    const sameGenreMovies = otherMovies.filter((relatedMovie) =>
      relatedMovie.genres?.some((genre) => genreSet.has(genre)),
    );
    const recommendations = [
      ...sameGenreMovies,
      ...otherMovies.filter((relatedMovie) => !sameGenreMovies.includes(relatedMovie)),
    ].slice(0, 6);
    recommendations.forEach((relatedMovie) => {
      const column = document.createElement("div");
      column.className = "col";
      const card = document.createElement("a");
      card.className = "movie-card";
      card.href = moviePageUrl(relatedMovie.id);
      const posterFrame = document.createElement("div");
      posterFrame.className = "movie-card__poster";
      const image = document.createElement("img");
      image.src = `${assetPath()}${relatedMovie.image}`;
      image.alt = relatedMovie.title;
      const status = document.createElement("span");
      status.className = "movie-card__status";
      status.textContent = relatedMovie.episodes
        ? `Tập ${relatedMovie.episodes}`
        : relatedMovie.status;
      posterFrame.append(image, status);
      const info = document.createElement("div");
      info.className = "movie-card__info";
      const relatedTitle = document.createElement("h3");
      relatedTitle.className = "movie-card__title";
      relatedTitle.textContent = relatedMovie.title;
      const subtitle = document.createElement("span");
      subtitle.className = "movie-card__sub";
      subtitle.textContent = `${relatedMovie.originalTitle} · ${relatedMovie.year}`;
      info.append(relatedTitle, subtitle);
      card.append(posterFrame, info);
      column.append(card);
      relatedList.append(column);
    });
  }
}

function initWatchPage() {
  const watchContent = document.querySelector("[data-watch-content]");
  const emptyState = document.querySelector("[data-watch-empty]");
  const episodeList = document.querySelector(".episode-list");
  const playerShell = document.querySelector(".player-shell");
  const watchTitle = document.querySelector("[data-watch-title]");
  const notice = document.querySelector("[data-watch-notice]");
  const breadcrumb = document.querySelector("[data-watch-breadcrumb]");
  const originalTitle = document.querySelector("[data-watch-original-title]");
  const movieLinks = document.querySelectorAll("[data-watch-movie-link]");
  const favoriteButton = document.querySelector(".watch-info [data-favorite]");
  const nextEpisodeLink = document.querySelector("[data-next-episode]");
  const nextEpisodeNote = document.querySelector("[data-next-episode-note]");

  if (!watchContent || !emptyState || !episodeList || !playerShell || !watchTitle || !notice) return;

  const params = getWatchParams();
  if (!params) {
    watchContent.hidden = true;
    emptyState.hidden = false;
    return;
  }
  const movie = getMovie(params.id);

  watchContent.hidden = false;
  emptyState.hidden = true;
  document.title = `${movie.title} | RoPhim`;
  playerShell.setAttribute("aria-label", `Trình phát ${movie.title}`);
  if (originalTitle) {
    originalTitle.textContent = `${movie.originalTitle} · Phụ đề Việt`;
  }
  movieLinks.forEach((link) => {
    link.href = moviePageUrl(movie.id);
  });
  const breadcrumbMovieLink = document.querySelector(
    ".site-breadcrumb [data-watch-movie-link]",
  );
  if (breadcrumbMovieLink) breadcrumbMovieLink.textContent = movie.title;
  if (favoriteButton) {
    favoriteButton.dataset.favorite = movie.id;
    setFavoriteButton(favoriteButton, isFavorite(movie.id));
  }

  episodeList.replaceChildren();
  for (let episode = 1; episode <= movie.episodes; episode += 1) {
    const link = document.createElement("a");
    link.href = watchUrl(movie.id, episode);
    link.dataset.episode = String(episode);
    link.textContent = String(episode);
    episodeList.append(link);
  }

  const episodeButtons = [...episodeList.querySelectorAll("[data-episode]")];
  const selectEpisode = (episode, updateUrl = true) => {
    episodeButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.episode === String(episode));
    });
    watchTitle.textContent = `${movie.title} · Tập ${episode}`;
    notice.textContent = `Đang phát Tập ${episode}.`;
    if (breadcrumb) breadcrumb.textContent = `Tập ${episode}`;
    document.title = `${movie.title} · Tập ${episode} | RoPhim`;

    const nextEpisode = Number(episode) + 1;
    if (nextEpisodeLink && nextEpisodeNote) {
      const hasNextEpisode = nextEpisode <= movie.episodes;
      nextEpisodeLink.hidden = !hasNextEpisode;
      nextEpisodeNote.textContent = hasNextEpisode
        ? "Tiếp tục hành trình với tập tiếp theo của bộ phim."
        : "Bạn đã xem đến tập cuối của bộ phim.";
      if (hasNextEpisode) {
        nextEpisodeLink.href = watchUrl(movie.id, nextEpisode);
        nextEpisodeLink.innerHTML = `Xem Tập ${nextEpisode} <i class="bi bi-arrow-right"></i>`;
      }
    }
    if (updateUrl) {
      window.history.replaceState(
        {},
        "",
        `?id=${encodeURIComponent(movie.id)}&tap=${episode}`,
      );
    }
    renderPlayer(pickSource(movie, Number(episode)), movie, Number(episode));
  };

  episodeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      selectEpisode(button.dataset.episode);
    });
  });

  const episode = params.tap <= movie.episodes ? params.tap : 1;
  selectEpisode(episode, params.tap !== episode);
}

function initCommentCarousel() {
  const carousel = document.querySelector("[data-comment-carousel]");
  const previousButton = document.querySelector('[data-comment-scroll="previous"]');
  const nextButton = document.querySelector('[data-comment-scroll="next"]');

  if (!carousel || !previousButton || !nextButton) return;

  const scrollCarousel = (direction) => {
    const firstCard = carousel.querySelector(".comment-card");
    const gap = Number.parseFloat(window.getComputedStyle(carousel).gap) || 0;
    const scrollDistance = (firstCard?.clientWidth || 260) + gap;

    carousel.scrollBy({
      left: direction * scrollDistance,
      behavior: "smooth",
    });
  };

  previousButton.addEventListener("click", () => scrollCarousel(-1));
  nextButton.addEventListener("click", () => scrollCarousel(1));
}

function initNavigationMenus() {
  const menus = [...document.querySelectorAll(".nav-dropdown")];

  menus.forEach((menu) => {
    menu.addEventListener("toggle", () => {
      if (!menu.open) return;
      menus.forEach((otherMenu) => {
        if (otherMenu !== menu) otherMenu.open = false;
      });
    });
  });
}

function initSchedule() {
  const tabs = [...document.querySelectorAll("[data-schedule-day]")];
  const items = [...document.querySelectorAll("[data-schedule-item]")];
  const message = document.querySelector("[data-schedule-message]");

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const sunday = new Date(today);
  sunday.setDate(sunday.getDate() + ((7 - sunday.getDay()) % 7));
  const dates = { today, tomorrow, weekend: sunday };
  const formatDate = (date) =>
    `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
  const setDateTime = (time, date) => {
    const [hours, minutes] = time.textContent.trim().split(":");
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    time.dateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  tabs.forEach((tab) => {
    const dateLabel = tab.querySelector("small");
    const date = dates[tab.dataset.scheduleDay];
    if (dateLabel && date) dateLabel.textContent = formatDate(date);
  });
  document.querySelectorAll(".home-schedule .schedule-item time").forEach((time) => {
    setDateTime(time, today);
  });

  if (tabs.length === 0 || items.length === 0) return;

  const labels = {
    today: "hôm nay",
    tomorrow: "ngày mai",
    weekend: "Chủ nhật",
  };

  const selectDay = (day) => {
    let visibleItems = 0;
    tabs.forEach((tab) => {
      const isSelected = tab.dataset.scheduleDay === day;
      tab.classList.toggle("active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
    });
    items.forEach((item) => {
      const isVisible = item.dataset.scheduleItem.split(" ").includes(day);
      item.hidden = !isVisible;
      const time = item.querySelector("time");
      if (time) setDateTime(time, dates[day]);
      if (isVisible) visibleItems += 1;
    });
    if (message) {
      message.textContent = `${visibleItems} tựa phim được cập nhật ${labels[day]}.`;
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => selectDay(tab.dataset.scheduleDay));
  });

  selectDay(tabs.find((tab) => tab.classList.contains("active"))?.dataset.scheduleDay || "today");
}

function placeCommunitySection() {
  const topTenSection = document.querySelector(".top-ten-section");
  const communitySection = document.querySelector(".community-section");

  if (topTenSection && communitySection) topTenSection.after(communitySection);
}

document.addEventListener("DOMContentLoaded", () => {
  placeCommunitySection();
  initHeroSlider();
  initFavorites();
  initMovieDetailPage();
  initWatchPage();
  renderFavoritesPage();
  initSearch();
  initCatalogFilters();
  initActorSearch();
  initCommentCarousel();
  initNavigationMenus();
  initSchedule();
});
