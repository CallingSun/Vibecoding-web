/*
  Client-side interactions for the RoPhim interface.
  Each feature is intentionally independent so the file stays easy to maintain.
*/

const MOVIES = [
  {
    id: "can-this-love-be-translated",
    title: "Tiếng yêu này anh dịch được không?",
    originalTitle: "Can This Love Be Translated?",
    image: "korean-romance/can-this-love-be-translated.webp",
    backdrop: "korean-romance/can-this-love-be-translated-backdrop.webp",
    score: "8.6",
    year: "2026",
    duration: "12 tập",
    status: "T16",
    summary:
      "Một cuộc gặp gỡ tình cờ biến những khác biệt về ngôn ngữ thành khởi đầu dịu dàng cho một chuyện tình không ai ngờ tới.",
  },
  {
    id: "my-bias-my-boss",
    title: "Sếp Chính Là Thần Tượng",
    originalTitle: "My Bias, My Boss",
    image: "korean-romance/my-bias-my-boss.webp",
    backdrop: "korean-romance/my-bias-my-boss-backdrop.webp",
    score: "8.3",
    year: "2026",
    duration: "1 giờ 10 phút / tập",
    status: "T16",
    summary:
      "Một cô gái vào công ty thời trang để được gần thần tượng, rồi liên tục chạm mặt vị CEO lạnh lùng nhưng tốt bụng.",
  },
  {
    id: "serendipitys-embrace",
    title: "Phải Chăng Là Định Mệnh?",
    originalTitle: "Serendipity's Embrace",
    image: "korean-romance/serendipitys-embrace.webp",
    backdrop: "korean-romance/serendipitys-embrace-backdrop.webp",
    score: "8.4",
    year: "2024",
    duration: "8 tập",
    status: "T13",
    summary:
      "Sau nhiều năm, một mối tình đầu chưa kịp nói thành lời lại đưa hai người trở về cùng một nơi chốn.",
  },
  {
    id: "seven-days-of-romance",
    title: "7 Ngày Lãng Mạn",
    originalTitle: "7 Days of Romance",
    image: "korean-romance/seven-days-of-romance.jpg",
    backdrop: "korean-romance/seven-days-of-romance-backdrop.jpg",
    score: "8.1",
    year: "2020",
    duration: "10 tập",
    status: "T16",
    summary:
      "Một cuộc hoán đổi bất ngờ khiến hai cô gái phải sống cuộc đời của nhau, kéo theo những rung động không thể lường trước.",
  },
];

const HERO_INTERVAL_MS = 5000;

const assetPath = () =>
  window.location.pathname.includes("/pages/")
    ? "../assets/images/posters/"
    : "assets/images/posters/";

const getSavedMovies = () => {
  try {
    return JSON.parse(localStorage.getItem("rophim-favorites")) || [];
  } catch {
    return [];
  }
};

const saveMovies = (movieIds) => {
  try {
    localStorage.setItem("rophim-favorites", JSON.stringify(movieIds));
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
    const { favorite: movieId } = button.dataset;
    setFavoriteButton(button, isFavorite(movieId));

    button.addEventListener("click", () => {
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
        <a href="movie-detail.html" class="movie-card__poster">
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
  const hero = document.querySelector("[data-hero]");
  const backdrop = document.querySelector("[data-hero-image]");
  const title = document.querySelector("[data-hero-title]");
  const meta = document.querySelector("[data-hero-meta]");
  const summary = document.querySelector("[data-hero-summary]");
  const dots = document.querySelector("[data-hero-dots]");

  if (!hero || !backdrop || !title || !meta || !summary || !dots) return;

  let currentIndex = 0;
  let timerId;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderHero = (index) => {
    const movie = MOVIES[index];
    hero.classList.add("is-switching");

    window.setTimeout(() => {
      backdrop.src = `${assetPath()}${movie.backdrop || movie.image}`;
      backdrop.alt = "";
      title.textContent = movie.title;
      meta.innerHTML = `<span><i class="bi bi-star-fill text-accent"></i> ${movie.score}</span><span>${movie.year}</span><span>${movie.duration}</span><span class="pill pill--accent">${movie.status}</span>`;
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
        currentIndex = (currentIndex + 1) % MOVIES.length;
        renderHero(currentIndex);
      }, HERO_INTERVAL_MS);
    }
  };

  MOVIES.forEach((movie, index) => {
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

function initEpisodePicker() {
  const episodeButtons = document.querySelectorAll("[data-episode]");
  const watchTitle = document.querySelector("[data-watch-title]");
  const notice = document.querySelector("[data-watch-notice]");
  const breadcrumb = document.querySelector("[data-watch-breadcrumb]");
  const nextEpisodeLink = document.querySelector("[data-next-episode]");
  const nextEpisodeNote = document.querySelector("[data-next-episode-note]");

  if (episodeButtons.length === 0 || !watchTitle || !notice) return;

  const selectEpisode = (episode, updateUrl = true) => {
    episodeButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.episode === episode);
    });
    watchTitle.textContent = `Tiếng yêu này anh dịch được không? · Tập ${episode}`;
    notice.textContent = `Đang phát Tập ${episode}.`;
    if (breadcrumb) breadcrumb.textContent = `Tập ${episode}`;

    const nextEpisode = Number(episode) + 1;
    if (nextEpisodeLink && nextEpisodeNote) {
      const hasNextEpisode = nextEpisode <= episodeButtons.length;
      nextEpisodeLink.hidden = !hasNextEpisode;
      nextEpisodeNote.textContent = hasNextEpisode
        ? "Tiếp tục hành trình với tập tiếp theo của bộ phim."
        : "Bạn đã xem đến tập cuối của bộ phim.";
      if (hasNextEpisode) {
        nextEpisodeLink.href = `?tap=${nextEpisode}`;
        nextEpisodeLink.innerHTML = `Xem Tập ${nextEpisode} <i class="bi bi-arrow-right"></i>`;
      }
    }
    if (updateUrl) window.history.replaceState({}, "", `?tap=${episode}`);
  };

  episodeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      selectEpisode(button.dataset.episode);
    });
  });

  const episodeFromUrl = new URLSearchParams(window.location.search).get("tap");
  if (episodeFromUrl && [...episodeButtons].some((item) => item.dataset.episode === episodeFromUrl)) {
    selectEpisode(episodeFromUrl, false);
  }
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
  renderFavoritesPage();
  initSearch();
  initCatalogFilters();
  initActorSearch();
  initEpisodePicker();
  initCommentCarousel();
  initNavigationMenus();
  initSchedule();
});
