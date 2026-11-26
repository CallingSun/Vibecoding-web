(function (root) {
  "use strict";

  if (root.RoUtils) return;

  const inPages = () => /\/pages\//.test(String(root.location.pathname).replace(/\\/g, "/"));
  const assetPath = () => (inPages() ? "../" : "") + "assets/images/posters/";
  const pageUrl = (file, params) => {
    const query = params
      ? Object.entries(params).map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`).join("&")
      : "";
    return (inPages() ? "" : "pages/") + file + (query ? "?" + query : "");
  };
  const moviePageUrl = (id) => pageUrl("movie-detail.html", { id });
  const watchUrl = (id, episode = 1) => pageUrl("watch.html", { id, tap: episode });
  const getMovie = (id) =>
    typeof MOVIES !== "undefined" && Array.isArray(MOVIES)
      ? MOVIES.find((movie) => movie.id === id)
      : undefined;

  // Keep writes usable for the current page when browser storage is blocked/full.
  const memory = new Map();
  const storage = {
    get(key) {
      if (memory.has(key)) return memory.get(key);
      try {
        return root.localStorage.getItem(key);
      } catch (_) {
        return null;
      }
    },
    set(key, value) {
      const text = String(value);
      try {
        root.localStorage.setItem(key, text);
        memory.delete(key);
      } catch (_) {
        memory.set(key, text);
      }
    },
    getJSON(key, fallback, validate = () => true) {
      try {
        const raw = storage.get(key);
        if (raw === null) return fallback;
        const value = JSON.parse(raw);
        return validate(value) ? value : fallback;
      } catch (_) {
        return fallback;
      }
    },
    setJSON(key, value) {
      storage.set(key, JSON.stringify(value));
    },
  };

  const escapeHtml = (text) =>
    String(text).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);

  // Text children are never parsed as HTML.
  function el(tag, props, ...kids) {
    const node = document.createElement(tag);
    if (props) {
      for (const [key, value] of Object.entries(props)) {
        if (value == null || value === false) continue;
        if (key === "class") node.className = value;
        else if (key === "text") node.textContent = value;
        else if (key === "dataset") Object.assign(node.dataset, value);
        else if (key.startsWith("on") && typeof value === "function") node.addEventListener(key.slice(2), value);
        else node.setAttribute(key, value === true ? "" : value);
      }
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return node;
  }

  const filterElements = (elements, matches, target = (element) => element) => {
    let count = 0;
    elements.forEach((element) => {
      const visible = Boolean(matches(element));
      target(element).hidden = !visible;
      if (visible) count += 1;
    });
    return count;
  };

  root.RoUtils = Object.freeze({
    assetPath, pageUrl, moviePageUrl, watchUrl, getMovie, storage, escapeHtml, el, filterElements,
  });
})(window);