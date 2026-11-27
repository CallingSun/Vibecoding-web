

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
    episodes: 12,
    status: "T16",
    genre: "Tình cảm, hài hước",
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
    duration: "10 tập",
    episodes: 10,
    status: "T16",
    genre: "Tình cảm, hài hước",
    summary:
      "Một cô gái vào công ty thời trang để được gần thần tượng, rồi liên tục chạm mặt vị CEO lạnh lùng nhưng tốt bụng.",
  },
  {
    id: "serendipitys-embrace",
    title: "Phải Chăng Là Định Mệnh?",
    originalTitle: "Serendipity's Embrace",
    image: "korean-romance/serendipitys-embrace.webp",
    backdrop: "korean-romance/serendipitys-embrace-backdrop.webp",
    focusTop: true,
    score: "8.4",
    year: "2024",
    duration: "8 tập",
    episodes: 8,
    status: "T13",
    genre: "Tình cảm",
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
    episodes: 10,
    status: "T16",
    genre: "Tình cảm",
    summary:
      "Một cuộc hoán đổi bất ngờ khiến hai cô gái phải sống cuộc đời của nhau, kéo theo những rung động không thể lường trước.",
  },
  {
    id: "terius-behind-me",
    title: "Điệp Viên Terius",
    originalTitle: "Terius Behind Me",
    image: "korean-romance/terius-behind-me.jpg",
    backdrop: "korean-romance/terius-behind-me-backdrop.jpg",
    wideArt: true,
    mobileFocus: "80% center",
    score: "8.1",
    year: "2018",
    duration: "16 tập",
    episodes: 16,
    status: "T13",
    genre: "Hành động, tình cảm",
    summary:
      "Một cựu điệp viên sống ẩn mình bất ngờ trở thành người trông trẻ cho gia đình hàng xóm và bị cuốn vào một bí mật nguy hiểm.",
  },
  {
    id: "saimdang-lights-diary",
    title: "Saimdang, Nhật Ký Ánh Sáng",
    originalTitle: "Saimdang, Lights Diary",
    image: "korean-romance/saimdang-lights-diary.jpg",
    backdrop: "korean-romance/saimdang-lights-diary-backdrop.jpg",
    wideArt: true,
    score: "8.0",
    year: "2017",
    duration: "30 tập",
    episodes: 30,
    status: "T13",
    genre: "Cổ trang, tình cảm",
    summary:
      "Một cuốn nhật ký cổ đưa nữ giảng viên nghệ thuật lần theo cuộc đời của Saimdang và những câu chuyện bị thời gian lãng quên.",
  },
];

const COUNTRY_MOVIES = [
  {
    id: "ngu-phuc-lam-mon",
    title: "Ngũ Phúc Lâm Môn",
    originalTitle: "Perfect Match",
    image: "chinese-drama/ngu-phuc-lam-mon-poster.webp",
    backdrop: "chinese-drama/ngu-phuc-lam-mon-backdrop.webp",
    score: "8.2",
    year: "2025",
    duration: "36 tập",
    episodes: 36,
    status: "P",
    country: "Trung Quốc",
    genre: "Cổ trang, tình cảm",
    tags: "series china historical romance family",
    availability: "Hoàn tất",
    summary: "Bắt đầu cuộc sống ở một kinh thành mới, người mẹ tìm cách giúp năm cô con gái cá tính gặp được tình yêu của riêng mình.",
  },
  {
    id: "di-den-noi-hoa-dao-no-ro",
    title: "Đi Đến Nơi Hoa Đào Nở Rộ",
    originalTitle: "Finding Home in Blossoms",
    image: "chinese-drama/di-den-noi-hoa-dao-no-ro-poster.webp",
    backdrop: "chinese-drama/di-den-noi-hoa-dao-no-ro-backdrop.webp",
    score: "",
    year: "2025",
    duration: "12 tập",
    episodes: 12,
    status: "P",
    country: "Trung Quốc",
    genre: "Chính kịch, gia đình",
    tags: "series china family psychology",
    availability: "Hoàn tất",
    summary: "Một họa sĩ trẻ đến ngôi làng vùng cao để tìm mẹ và dần gắn bó với những con người đang cùng nhau đổi thay quê hương.",
  },
  {
    id: "re-hien",
    title: "Rể Hiền",
    originalTitle: "Royal Upstart",
    image: "chinese-drama/re-hien-poster.webp",
    backdrop: "chinese-drama/re-hien-backdrop.webp",
    score: "6.0",
    year: "2026",
    duration: "26 tập",
    episodes: 26,
    status: "P",
    country: "Trung Quốc",
    genre: "Cổ trang, hài hước",
    tags: "series china historical comedy",
    availability: "Hoàn tất",
    summary: "Sau một tai nạn, Tiêu Ninh lạc đến triều Đại Cảnh và dùng tài kinh doanh để viết nên cuộc đời mới trong nhà họ Tô.",
  },
  {
    id: "nu-hoang-tin-tuc",
    title: "Nữ Hoàng Tin Tức",
    originalTitle: "The QUEEN of News",
    image: "chinese-drama/nu-hoang-tin-tuc-poster.webp",
    backdrop: "chinese-drama/nu-hoang-tin-tuc-backdrop.webp",
    score: "8.1",
    year: "2025",
    duration: "26 tập",
    episodes: 26,
    status: "P",
    country: "Trung Quốc",
    genre: "Chính kịch, tâm lý",
    tags: "series china psychology",
    availability: "Hoàn tất",
    summary: "Những biên tập viên tin tức bước vào cuộc cạnh tranh khốc liệt giữa tham vọng nghề nghiệp, sự thật và cuộc sống riêng.",
  },
  {
    id: "minh-chau-ky-dam",
    title: "Minh Châu Kỳ Đàm",
    originalTitle: "The Secret of the Lost Pearl",
    image: "chinese-drama/minh-chau-ky-dam-poster.webp",
    backdrop: "chinese-drama/minh-chau-ky-dam-backdrop.webp",
    score: "",
    year: "2026",
    duration: "24 tập",
    episodes: 24,
    status: "P",
    country: "Trung Quốc",
    genre: "Phiêu lưu, hành động",
    tags: "series china action mystery",
    availability: "Hoàn tất",
    summary: "Một đôi giày thêu hoa dẫn chuyên gia cổ vật Trần Hữu Hi vào hành trình tìm ngọc Linh Tiêu và khám phá âm mưu phía sau.",
  },
  {
    id: "tru-tien",
    title: "Tru Tiên",
    originalTitle: "Jade Dynasty",
    image: "chinese-drama/tru-tien-poster.webp",
    backdrop: "chinese-drama/tru-tien-backdrop.webp",
    score: "8.5",
    year: "2025",
    duration: "9 tập",
    episodes: 9,
    status: "P",
    country: "Trung Quốc",
    genre: "Hoạt hình, phiêu lưu",
    tags: "series china animation fantasy action",
    availability: "Hoàn tất",
    summary: "Mười năm sau trận chiến chính ma, Trương Tiểu Phàm tiếp tục hành trình giữa những thế lực tranh đoạt dị bảo.",
  },
];

const ALL_MOVIES = [...MOVIES, ...COUNTRY_MOVIES];

const HERO_INTERVAL_MS = 5000;

const assetPath = () =>
  window.location.pathname.includes("/pages/")
    ? "../assets/images/posters/"
    : "assets/images/posters/";

const selectedMovie = () => {
  const movieId = new URLSearchParams(window.location.search).get("phim");
  return ALL_MOVIES.find((movie) => movie.id === movieId) || MOVIES[0];
};

function createCountryCard(movie, pagePrefix) {
  const column = document.createElement("div");
  column.className = "col";

  const link = document.createElement("a");
  link.className = "movie-card";
  link.href = `${pagePrefix}movie-detail.html?phim=${encodeURIComponent(movie.id)}`;

  const poster = document.createElement("div");
  poster.className = "movie-card__poster";
  const image = document.createElement("img");
  image.src = `${assetPath()}${movie.image}`;
  image.alt = movie.title;
  image.loading = "lazy";
  const episode = document.createElement("span");
  episode.className = "movie-card__status";
  episode.textContent = movie.duration;
  const quality = document.createElement("span");
  quality.className = "movie-card__quality";
  quality.textContent = "HD";
  poster.append(image, episode, quality);

  const info = document.createElement("div");
  info.className = "movie-card__info";
  const title = document.createElement("h3");
  title.className = "movie-card__title";
  title.textContent = movie.title;
  const subtitle = document.createElement("span");
  subtitle.className = "movie-card__sub";
  subtitle.textContent = `${movie.originalTitle} · ${movie.year}`;
  info.append(title, subtitle);
  link.append(poster, info);
  column.append(link);
  return column;
}

function renderCountryMovies() {
  const pagePrefix = window.location.pathname.includes("/pages/") ? "" : "pages/";
  const homeGrid = document.querySelector("[data-country-grid]");
  const catalogGrid = document.querySelector("[data-catalog-grid]");
  const searchGrid = document.querySelector("[data-search-grid]");

  COUNTRY_MOVIES.forEach((movie) => {
    if (homeGrid) homeGrid.append(createCountryCard(movie, pagePrefix));
    if (catalogGrid) {
      const card = createCountryCard(movie, pagePrefix);
      card.dataset.catalogCard = movie.tags;
      card.dataset.sortScore = movie.score || "0";
      card.dataset.sortYear = movie.year;
      catalogGrid.append(card);
    }
    if (searchGrid) {
      const card = createCountryCard(movie, pagePrefix);
      card.dataset.searchCard = `${movie.title} ${movie.originalTitle} ${movie.year} ${movie.country} ${movie.genre}`;
      searchGrid.append(card);
    }
  });
}

function initKnownMovieLinks() {
  const pagePrefix = window.location.pathname.includes("/pages/") ? "" : "pages/";
  const movieForImage = (image) => {
    const source = image?.getAttribute("src") || "";
    return ALL_MOVIES.find((movie) => source.endsWith(movie.image));
  };
  const detailHref = (movie) =>
    `${pagePrefix}movie-detail.html?phim=${encodeURIComponent(movie.id)}`;

  document.querySelectorAll("a.movie-card, a.top-ten-card, .latest-comments a").forEach((link) => {
    const movie = movieForImage(link.querySelector("img"));
    if (movie) link.href = detailHref(movie);
  });

  document.querySelectorAll(".comment-card, .ranked-list li").forEach((item) => {
    const movie = movieForImage(item.querySelector(".comment-card__poster") || item.querySelector("img"));
    const link = item.querySelector("a");
    if (movie && link) link.href = detailHref(movie);
  });

  document.querySelectorAll(".schedule-item").forEach((item) => {
    const movie = movieForImage(item.querySelector(":scope > img"));
    const link = item.querySelector("a[href*='watch.html']");
    if (!movie || !link) return;
    const episode = Number(item.querySelector(".pill")?.textContent.match(/\d+/)?.[0]) || 1;
    link.href = `${pagePrefix}watch.html?phim=${encodeURIComponent(movie.id)}&tap=${Math.min(episode, movie.episodes)}`;
  });
}

function initMovieDetail() {
  const hero = document.querySelector("[data-detail-hero]");
  if (!hero) return;

  const movie = selectedMovie();
  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  document.title = `${movie.title} | RoPhim`;
  hero.style.backgroundImage = `url("${assetPath()}${movie.backdrop || movie.image}")`;
  const poster = document.querySelector("[data-detail-poster]");
  if (poster) {
    poster.src = `${assetPath()}${movie.image}`;
    poster.alt = `Poster ${movie.title}`;
  }
  setText("[data-detail-breadcrumb]", movie.title);
  setText("[data-detail-badge]", `Phim bộ · ${movie.status}`);
  setText("[data-detail-title]", movie.title);
  setText("[data-detail-original]", movie.originalTitle);
  setText("[data-detail-description]", movie.summary);
  setText("[data-detail-episode-count]", movie.duration);
  setText("[data-detail-genre]", movie.genre);
  setText("[data-detail-country]", movie.country || "Hàn Quốc");
  setText("[data-detail-release-status]", movie.availability || "Đang cập nhật");

  const meta = document.querySelector("[data-detail-meta]");
  if (meta) {
    meta.innerHTML = `<span class="pill"><i class="bi bi-star-fill text-accent"></i> ${movie.score ? `${movie.score} IMDb` : "Chưa đánh giá"}</span><span class="pill">${movie.year}</span><span class="pill">${movie.duration}</span><span class="pill">Phụ đề Việt</span>`;
  }

  const watchLink = document.querySelector("[data-detail-watch]");
  if (watchLink) watchLink.href = `watch.html?phim=${encodeURIComponent(movie.id)}&tap=1`;
  const favoriteButton = document.querySelector("[data-detail-hero] [data-favorite]");
  if (favoriteButton) favoriteButton.dataset.favorite = movie.id;

  const episodeList = document.querySelector("[data-detail-episodes]");
  if (episodeList) {
    episodeList.replaceChildren();
    for (let episode = 1; episode <= movie.episodes; episode += 1) {
      const link = document.createElement("a");
      link.href = `watch.html?phim=${encodeURIComponent(movie.id)}&tap=${episode}`;
      link.textContent = `Tập ${episode}`;
      if (episode === 1) link.className = "active";
      episodeList.append(link);
    }
  }

  if (movie !== MOVIES[0]) {
    setText("[data-detail-summary-first]", movie.summary);
    const secondParagraph = document.querySelector("[data-detail-summary-second]");
    if (secondParagraph) secondParagraph.hidden = true;
    const cast = document.querySelector("[data-detail-cast]");
    if (cast) cast.hidden = true;
    ["[data-detail-director-label]", "[data-detail-director]", "[data-detail-actors-label]", "[data-detail-actors]"].forEach((selector) => {
      const element = document.querySelector(selector);
      if (element) element.hidden = true;
    });
  }

  initMovieGallery(movie);
}

function initMovieGallery(movie) {
  const gallery = document.querySelector("[data-detail-gallery]");
  const dialog = document.querySelector("[data-gallery-dialog]");
  if (!gallery || !dialog) return;

  const fullImage = dialog.querySelector("[data-gallery-full]");
  const caption = dialog.querySelector("[data-gallery-caption]");
  const photos = [
    { source: movie.backdrop, label: `Ảnh phim ${movie.title}`, style: "backdrop" },
    { source: movie.image, label: `Poster ${movie.title}`, style: "poster" },
  ];

  gallery.replaceChildren();
  photos.forEach((photo) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `gallery-tile gallery-tile--${photo.style}`;
    button.setAttribute("aria-label", `Xem ${photo.label.toLocaleLowerCase("vi")}`);
    const image = document.createElement("img");
    image.src = `${assetPath()}${photo.source}`;
    image.alt = photo.label;
    image.loading = "lazy";
    const expandIcon = document.createElement("i");
    expandIcon.className = "bi bi-arrows-angle-expand";
    expandIcon.setAttribute("aria-hidden", "true");
    button.append(image, expandIcon);
    button.addEventListener("click", () => {
      fullImage.src = image.src;
      fullImage.alt = photo.label;
      caption.textContent = photo.label;
      dialog.showModal();
    });
    gallery.append(button);
  });

  dialog.querySelector("[data-gallery-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initWatchMovie() {
  const title = document.querySelector("[data-watch-title]");
  if (!title) return;

  const movie = selectedMovie();
  document.title = `Xem ${movie.title} | RoPhim`;
  const detailHref = `movie-detail.html?phim=${encodeURIComponent(movie.id)}`;
  const breadcrumbLink = document.querySelector("[data-watch-detail]");
  if (breadcrumbLink) {
    breadcrumbLink.href = detailHref;
    breadcrumbLink.textContent = movie.title;
  }
  const infoLink = document.querySelector("[data-watch-info-link]");
  if (infoLink) infoLink.href = detailHref;
  const originalTitle = document.querySelector("[data-watch-original]");
  if (originalTitle) originalTitle.textContent = `${movie.originalTitle} · Phụ đề Việt`;
  const player = document.querySelector(".player-shell");
  if (player) player.setAttribute("aria-label", `Trình phát ${movie.title}`);
  const favoriteButton = document.querySelector(".watch-info [data-favorite]");
  if (favoriteButton) favoriteButton.dataset.favorite = movie.id;
  const commentsSection = document.querySelector("[data-watch-comments]");
  if (commentsSection) commentsSection.dataset.movieId = movie.id;
}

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

  const savedMovies = ALL_MOVIES.filter((movie) => isFavorite(movie.id));
  grid.innerHTML = "";
  emptyState.hidden = savedMovies.length > 0;

  savedMovies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "col";
    card.innerHTML = `
      <article class="movie-card">
        <a href="movie-detail.html?phim=${encodeURIComponent(movie.id)}" class="movie-card__poster">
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
  const originalTitle = document.querySelector("[data-hero-original-title]");
  const meta = document.querySelector("[data-hero-meta]");
  const summary = document.querySelector("[data-hero-summary]");
  const thumbnails = document.querySelector("[data-hero-thumbnails]");
  const watchLink = document.querySelector("[data-hero-watch]");
  const detailLink = document.querySelector("[data-hero-detail]");

  if (!hero || !backdrop || !title || !originalTitle || !meta || !summary || !thumbnails || !watchLink || !detailLink) return;

  let currentIndex = 0;
  let timerId;
  let switchTimer;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderHero = (index, animate = true) => {
    const movie = MOVIES[index];
    window.clearTimeout(switchTimer);
    if (animate && !reduceMotion) hero.classList.add("is-switching");

    const update = () => {
      hero.classList.add("has-landscape-backdrop");
      hero.classList.toggle("has-wide-art", Boolean(movie.wideArt));
      hero.classList.toggle("focus-top", Boolean(movie.focusTop));
      hero.style.setProperty("--hero-landscape", `url("${assetPath()}${movie.backdrop}")`);
      hero.style.setProperty("--hero-mobile-position", movie.mobileFocus || "62% center");
      backdrop.src = `${assetPath()}${movie.backdrop}`;
      backdrop.alt = "";
      title.textContent = movie.title;
      originalTitle.textContent = movie.originalTitle;
      meta.innerHTML = `<span><i class="bi bi-star-fill text-accent"></i> ${movie.score}</span><span>${movie.year}</span><span>${movie.duration}</span><span class="pill pill--accent">${movie.status}</span>`;
      summary.textContent = movie.summary;
      watchLink.href = `pages/watch.html?phim=${encodeURIComponent(movie.id)}&tap=1`;
      detailLink.href = `pages/movie-detail.html?phim=${encodeURIComponent(movie.id)}`;
      thumbnails.querySelectorAll("button").forEach((button, buttonIndex) => {
        button.setAttribute("aria-current", String(buttonIndex === index));
        if (buttonIndex === index && thumbnails.scrollWidth > thumbnails.clientWidth) {
          thumbnails.scrollTo({
            left: button.offsetLeft - (thumbnails.clientWidth - button.clientWidth) / 2,
            behavior: reduceMotion ? "instant" : "smooth",
          });
        }
      });
      hero.classList.remove("is-switching");
    };
    if (animate && !reduceMotion) switchTimer = window.setTimeout(update, 180);
    else update();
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
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hero-thumbnail";
    button.setAttribute("aria-label", `Hiển thị ${movie.title}`);
    button.setAttribute("aria-current", String(index === 0));
    const image = document.createElement("img");
    image.src = `${assetPath()}${movie.backdrop}`;
    image.alt = "";
    button.append(image);
    button.addEventListener("click", () => {
      currentIndex = index;
      renderHero(currentIndex);
      restartTimer();
    });
    thumbnails.append(button);
  });

  renderHero(0, false);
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

function initEpisodePicker() {
  const episodeList = document.querySelector(".watch-page .episode-list");
  const movie = selectedMovie();
  const watchTitle = document.querySelector("[data-watch-title]");
  const notice = document.querySelector("[data-watch-notice]");
  const breadcrumb = document.querySelector("[data-watch-breadcrumb]");
  const nextEpisodeLink = document.querySelector("[data-next-episode]");
  const nextEpisodeNote = document.querySelector("[data-next-episode-note]");
  const commentsSection = document.querySelector("[data-watch-comments]");

  if (!episodeList || !watchTitle || !notice) return;

  episodeList.replaceChildren();
  const episodeButtons = [];
  for (let episode = 1; episode <= movie.episodes; episode += 1) {
    const button = document.createElement("a");
    button.href = `?phim=${encodeURIComponent(movie.id)}&tap=${episode}`;
    button.dataset.episode = String(episode);
    button.textContent = String(episode);
    episodeList.append(button);
    episodeButtons.push(button);
  }

  const selectEpisode = (episode, updateUrl = true) => {
    episodeButtons.forEach((item) => {
      item.classList.toggle("active", item.dataset.episode === episode);
    });
    watchTitle.textContent = `${movie.title} · Tập ${episode}`;
    notice.textContent = `Đang phát Tập ${episode}.`;
    if (breadcrumb) breadcrumb.textContent = `Tập ${episode}`;
    if (commentsSection) {
      commentsSection.dataset.currentEpisode = episode;
      commentsSection.dispatchEvent(new Event("watch:episode-change"));
    }

    const nextEpisode = Number(episode) + 1;
    if (nextEpisodeLink && nextEpisodeNote) {
      const hasNextEpisode = nextEpisode <= movie.episodes;
      nextEpisodeLink.hidden = !hasNextEpisode;
      nextEpisodeNote.textContent = hasNextEpisode
        ? "Tiếp tục hành trình với tập tiếp theo của bộ phim."
        : "Bạn đã xem đến tập cuối của bộ phim.";
      if (hasNextEpisode) {
        nextEpisodeLink.href = `?phim=${encodeURIComponent(movie.id)}&tap=${nextEpisode}`;
        nextEpisodeLink.innerHTML = `Xem Tập ${nextEpisode} <i class="bi bi-arrow-right"></i>`;
      }
    }
    if (updateUrl) window.history.replaceState({}, "", `?phim=${encodeURIComponent(movie.id)}&tap=${episode}`);
  };

  episodeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      selectEpisode(button.dataset.episode);
    });
  });

  const episodeFromUrl = new URLSearchParams(window.location.search).get("tap");
  const validEpisode = episodeFromUrl &&
    episodeButtons.some((item) => item.dataset.episode === episodeFromUrl);
  selectEpisode(validEpisode ? episodeFromUrl : "1", false);
}

function initWatchComments() {
  const section = document.querySelector("[data-watch-comments]");
  if (!section) return;

  const form = section.querySelector("[data-comment-form]");
  const input = section.querySelector("[data-comment-input]");
  const submitButton = section.querySelector("[data-comment-submit]");
  const list = section.querySelector("[data-comment-list]");
  const emptyState = section.querySelector("[data-comment-empty]");
  const count = section.querySelector("[data-comment-count]");
  const status = section.querySelector("[data-comment-status]");
  if (!form || !input || !submitButton || !list || !emptyState || !count || !status) return;

  const commentsByEpisode = new Map();
  const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const storageKey = (episode) =>
    `rophim-comments-${section.dataset.movieId || selectedMovie().id}-${episode}`;

  const getComments = (episode) => {
    if (!commentsByEpisode.has(episode)) {
      let saved = [];
      try {
        const parsed = JSON.parse(localStorage.getItem(storageKey(episode)));
        if (Array.isArray(parsed)) {
          saved = parsed.filter(
            (comment) =>
              typeof comment?.text === "string" &&
              comment.text.trim() &&
              comment.text.length <= 1000 &&
              Number.isFinite(comment.createdAt) &&
              Math.abs(comment.createdAt) <= 8.64e15,
          );
        }
      } catch {
        // Comments can still be used during this visit if storage is unavailable.
      }
      commentsByEpisode.set(episode, saved);
    }
    return commentsByEpisode.get(episode);
  };

  const renderComments = () => {
    const comments = getComments(section.dataset.currentEpisode);
    list.replaceChildren();
    count.textContent = comments.length;
    emptyState.hidden = comments.length > 0;

    comments.forEach(({ text, createdAt }) => {
      const item = document.createElement("li");
      item.className = "watch-comment-item";

      const avatar = document.createElement("span");
      avatar.className = "watch-comment-avatar";
      avatar.setAttribute("aria-hidden", "true");
      avatar.innerHTML = '<i class="bi bi-person-fill"></i>';

      const body = document.createElement("div");
      body.className = "watch-comment-item__body";
      const meta = document.createElement("div");
      meta.className = "watch-comment-item__meta";
      const author = document.createElement("strong");
      author.textContent = "Bạn";
      const time = document.createElement("time");
      time.dateTime = new Date(createdAt).toISOString();
      time.textContent = dateFormatter.format(createdAt);
      const message = document.createElement("p");
      message.textContent = text;

      meta.append(author, time);
      body.append(meta, message);
      item.append(avatar, body);
      list.append(item);
    });
  };

  input.addEventListener("input", () => {
    submitButton.disabled = !input.value.trim();
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const episode = section.dataset.currentEpisode;
    const comments = [{ text, createdAt: Date.now() }, ...getComments(episode)].slice(0, 100);
    try {
      localStorage.setItem(storageKey(episode), JSON.stringify(comments));
    } catch {
      status.textContent = "Không thể gửi bình luận. Vui lòng thử lại.";
      return;
    }

    commentsByEpisode.set(episode, comments);
    input.value = "";
    submitButton.disabled = true;
    status.textContent = "Đã gửi bình luận.";
    renderComments();
  });

  section.addEventListener("watch:episode-change", () => {
    input.value = "";
    submitButton.disabled = true;
    status.textContent = "";
    renderComments();
  });

  renderComments();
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

function initAuthForm() {
  const form = document.querySelector("[data-auth-form]");
  if (!form) return;

  const password = form.querySelector('input[type="password"]');
  const confirmation = form.querySelector("[data-password-confirmation]");
  const submit = form.querySelector('[type="submit"]');
  const status = form.querySelector("[data-auth-status]");

  const hidePasswords = [...form.querySelectorAll("[data-password-toggle]")].map((toggle) => {
    const input = document.getElementById(toggle.getAttribute("aria-controls"));
    const icon = toggle.querySelector(".bi");
    const label = toggle.dataset.passwordLabel || "mật khẩu";
    const setVisible = (visible) => {
      input.type = visible ? "text" : "password";
      toggle.setAttribute("aria-label", `${visible ? "Ẩn" : "Hiện"} ${label}`);
      icon.classList.toggle("bi-eye", !visible);
      icon.classList.toggle("bi-eye-slash", visible);
    };
    toggle.addEventListener("click", () => setVisible(input.type === "password"));
    toggle.hidden = false;
    return () => {
      setVisible(false);
      input.value = "";
    };
  });

  form.addEventListener("input", (event) => {
    if (confirmation && (event.target === password || event.target === confirmation)) {
      confirmation.setCustomValidity("");
    }
    status.textContent = "";
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (confirmation && confirmation.value !== password.value) {
      confirmation.setCustomValidity("Hai mật khẩu chưa khớp.");
      confirmation.reportValidity();
      return;
    }
    hidePasswords.forEach((clearPassword) => clearPassword());
    status.textContent = confirmation
      ? "Đây là giao diện mẫu. Tính năng tạo tài khoản chưa được kết nối."
      : "Đây là giao diện mẫu. Tính năng xác thực chưa được kết nối.";
  });

  submit.disabled = false;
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

function initHomeHeader() {
  const header = document.querySelector(".home-page .site-header");
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initSchedule() {
  const tabs = [...document.querySelectorAll("[data-schedule-day]")];
  const items = [...document.querySelectorAll("[data-schedule-item]")];
  const message = document.querySelector("[data-schedule-message]");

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
  initHomeHeader();
  placeCommunitySection();
  renderCountryMovies();
  initKnownMovieLinks();
  initHeroSlider();
  initMovieDetail();
  initWatchMovie();
  initFavorites();
  renderFavoritesPage();
  initSearch();
  initCatalogFilters();
  initEpisodePicker();
  initWatchComments();
  initCommentCarousel();
  initAuthForm();
  initNavigationMenus();
  initSchedule();
});
