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
      // Move keyboard focus back to the beginning before the button is hidden.
      const skipLink = document.querySelector(".skip-link");
      if (skipLink) skipLink.focus({ preventScroll: true });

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