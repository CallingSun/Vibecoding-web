/* Demo only: client-side credentials are public, not real authentication. */
(() => {
  "use strict";
  const SESSION_KEY = "rophim-demo-session";
  const USER_FAVORITES = "rophim-favorites-user";
  const seedIds = ["can-this-love-be-translated", "my-bias-my-boss", "serendipitys-embrace", "seven-days-of-romance", "spooky-in-love"];
  const pageUrl = (file) => (window.location.pathname.includes("/pages/") ? "" : "pages/") + file;
  const isLoggedIn = () => {
    try { return sessionStorage.getItem(SESSION_KEY) === "user"; }
    catch (_) { return false; }
  };
  const favoritesKey = () => isLoggedIn() ? USER_FAVORITES : "rophim-favorites";
  const login = (username, password) => {
    if (username.trim() !== "user" || password !== "123") {
      return { ok: false, message: "Tên đăng nhập hoặc mật khẩu không đúng." };
    }
    try {
      // Test both stores before reporting success or navigating away.
      const probe = "rophim-auth-storage-check";
      sessionStorage.setItem(probe, "1");
      sessionStorage.removeItem(probe);
      localStorage.setItem(probe, "1");
      localStorage.removeItem(probe);
      if (localStorage.getItem(USER_FAVORITES) === null) {
        const ids = seedIds.filter((id) => typeof MOVIES !== "undefined" && MOVIES.some((movie) => movie.id === id));
        if (ids.length !== 5) throw new Error("Missing demo movies");
        localStorage.setItem(USER_FAVORITES, JSON.stringify(ids));
      }
      sessionStorage.setItem(SESSION_KEY, "user");
      return { ok: true };
    } catch (_) {
      return { ok: false, message: "Không thể lưu phiên đăng nhập. Hãy cho phép bộ nhớ trình duyệt và thử chạy website bằng Live Server hoặc máy chủ tĩnh." };
    }
  };
  const logout = () => {
    try { sessionStorage.removeItem(SESSION_KEY); }
    catch (_) { return false; }
    return true;
  };
  window.RoAuth = { isLoggedIn, favoritesKey, login, logout };

  const updateAccount = () => {
    const signedIn = isLoggedIn();
    document.querySelectorAll("[data-account-login]").forEach((link) => { link.hidden = signedIn; });
    document.querySelectorAll("[data-account-menu]").forEach((menu) => { menu.hidden = !signedIn; menu.open = false; });
    const note = document.querySelector("[data-account-favorites-note]");
    if (note) note.textContent = signedIn
      ? "Danh sách của user · Tài khoản demo. Bạn có thể thêm hoặc bỏ phim tùy thích."
      : "Danh sách của khách · Bạn vẫn có thể lưu phim mà không cần đăng nhập.";
  };
  const init = () => {
    updateAccount();
    document.querySelectorAll("[data-account-logout]").forEach((button) => {
      button.addEventListener("click", () => {
        if (logout()) window.location.assign(pageUrl("favorites.html"));
      });
    });
    document.addEventListener("click", (event) => {
      document.querySelectorAll("[data-account-menu][open]").forEach((menu) => {
        if (!menu.contains(event.target)) menu.open = false;
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      document.querySelectorAll("[data-account-menu][open]").forEach((menu) => {
        menu.open = false;
        menu.querySelector("summary").focus();
      });
    });
    const form = document.querySelector("[data-login-form]");
    if (!form) return;
    const username = form.elements.username;
    const password = form.elements.password;
    const feedback = document.querySelector("[data-login-feedback]");
    const showFeedback = (message, error = false) => {
      feedback.textContent = message;
      feedback.classList.toggle("is-error", error);
    };
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const result = login(username.value, password.value);
      if (!result.ok) { showFeedback(result.message, true); return; }
      password.value = "";
      window.location.assign(pageUrl("favorites.html"));
    });
    form.addEventListener("input", () => showFeedback(""));
    form.querySelector('[type="submit"]').disabled = false;
    const toggle = document.querySelector("[data-password-toggle]");
    toggle.addEventListener("click", () => {
      const visible = password.type === "password";
      password.type = visible ? "text" : "password";
      toggle.textContent = visible ? "Ẩn" : "Hiện";
      toggle.setAttribute("aria-label", visible ? "Ẩn mật khẩu" : "Hiện mật khẩu");
      toggle.setAttribute("aria-pressed", String(visible));
    });
    document.querySelector("[data-register-demo]").addEventListener("click", () => {
      showFeedback("Chức năng đăng ký chưa khả dụng. Vui lòng sử dụng tài khoản demo.");
    });
    if (isLoggedIn()) showFeedback("Bạn đang đăng nhập với tài khoản user.");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
  window.addEventListener("pageshow", () => {
    updateAccount();
    // Back/forward cache may restore a page from before login/logout.
    if (typeof setFavoriteButton === "function" && typeof isFavorite === "function") {
      document.querySelectorAll("[data-favorite]").forEach((button) => {
        setFavoriteButton(button, isFavorite(button.dataset.favorite));
      });
    }
    if (typeof renderFavoritesPage === "function") renderFavoritesPage();
  });
})();