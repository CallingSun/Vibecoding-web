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
    director: "",
    cast: [
      { name: "Kim Seon-ho", role: "Vai Joo Ho-jin", image: "" },
      { name: "Go Youn-jung", role: "Vai Cha Mu-hee", image: "" },
    ],
    statusText: "Đang cập nhật",
    sources: [
      {
        type: "external",
        src: "https://www.netflix.com/title/81697769",
      },
    ],
    summary:
      "Một cuộc gặp gỡ tình cờ biến những khác biệt về ngôn ngữ thành khởi đầu dịu dàng cho một chuyện tình không ai ngờ tới.",
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 12,
    topRank: 1,
    votes: { hot: 1, favorite: null },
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
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary:
      "Một cô gái vào công ty thời trang để được gần thần tượng, rồi liên tục chạm mặt vị CEO lạnh lùng nhưng tốt bụng.",
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 10,
    topRank: 2,
    votes: { hot: 3, favorite: 2 },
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
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary:
      "Sau nhiều năm, một mối tình đầu chưa kịp nói thành lời lại đưa hai người trở về cùng một nơi chốn.",
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 8,
    topRank: 3,
    votes: { hot: 2, favorite: null },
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
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary:
      "Một cuộc hoán đổi bất ngờ khiến hai cô gái phải sống cuộc đời của nhau, kéo theo những rung động không thể lường trước.",
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 10,
    topRank: 4,
    votes: { hot: 4, favorite: 4 },
  },
  {
    id: "spooky-in-love",
    title: "Chuyện tình ma quái",
    originalTitle: "Spooky in Love",
    image: "korean-romance/spooky-in-love.webp",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2025",
    duration: "12 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 12,
    topRank: 5,
    votes: { hot: 5, favorite: null },
  },
  {
    id: "sin-and-love",
    title: "Tình Yêu Và Tội Lỗi",
    originalTitle: "Sin And Love",
    image: "korean-romance/sin-and-love.webp",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2025",
    duration: "10 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 10,
    topRank: 6,
    votes: { hot: null, favorite: 1 },
  },
  {
    id: "terius-behind-me",
    title: "Điệp Viên Terius",
    originalTitle: "Terius Behind Me",
    image: "korean-romance/terius-behind-me.jpg",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2018",
    duration: "16 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["action"], // mẫu
    type: "series",
    country: "korea",
    episodes: 16,
    topRank: 7,
    votes: { hot: null, favorite: 3 },
  },
  {
    id: "mirror-of-the-witch",
    title: "Phù Thủy Trong Gương",
    originalTitle: "Mirror Of The Witch",
    image: "korean-romance/mirror-of-the-witch.jpg",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2016",
    duration: "20 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["historical", "fantasy"], // mẫu
    type: "series",
    country: "korea",
    episodes: 20,
    topRank: 8,
    votes: { hot: null, favorite: 5 },
  },
  {
    id: "saimdang-lights-diary",
    title: "Saimdang, Nhật Ký Ánh Sáng",
    originalTitle: "Saimdang, Lights Diary",
    image: "korean-romance/saimdang-lights-diary.jpg",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2017",
    duration: "30 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["historical"], // mẫu
    type: "series",
    country: "korea",
    episodes: 30,
    topRank: 9,
    votes: { hot: null, favorite: null },
  },
  {
    id: "transit-love",
    title: "Transit Love",
    originalTitle: "EXchange",
    image: "korean-romance/transit-love.jpg",
    backdrop: "",
    score: "8.0", // mẫu
    year: "2025",
    duration: "20 tập", // mẫu
    status: "T16", // mẫu
    director: "",
    cast: [],
    statusText: "",
    sources: [], // TODO
    summary: "Thông tin phim đang được cập nhật.", // mẫu
    genres: ["romance"], // mẫu
    type: "series",
    country: "korea",
    episodes: 20,
    topRank: 10,
    votes: { hot: null, favorite: null },
  },
];

const SCHEDULE = [
  {
    movieId: "can-this-love-be-translated",
    time: "09:00",
    episode: 12,
    days: ["today", "tomorrow"],
  },
  {
    movieId: "my-bias-my-boss",
    time: "12:00",
    episode: 10,
    days: ["today", "weekend"],
  },
  {
    movieId: "serendipitys-embrace",
    time: "18:30",
    episode: 8,
    days: ["today", "tomorrow", "weekend"],
  },
  {
    movieId: "spooky-in-love",
    time: "21:00",
    episode: 12,
    days: ["today", "tomorrow"],
  },
];
