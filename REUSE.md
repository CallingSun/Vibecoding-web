# Quy ước tái sử dụng CSS và JavaScript

## Trước khi viết mới

1. Tìm tên chức năng, selector và các thuộc tính liên quan trong toàn bộ mã nguồn.
2. Đọc implementation hiện có và các nơi sử dụng; không kết luận trùng chỉ vì tên giống nhau.
3. Dùng component/helper hiện có nếu hợp mục đích. Nếu khác nhẹ, thêm tùy chọn hoặc modifier.
4. Chỉ tạo abstraction khi có nhiều nơi sử dụng thực tế. Không tạo một hàm chung với hàng loạt cờ cho các chức năng không liên quan.
5. Kiểm tra HTML tĩnh lẫn class do JavaScript sinh ra trước khi xóa selector.
6. Chạy kiểm thử và kiểm tra desktop/mobile sau mỗi nhóm thay đổi.

## JavaScript dùng chung

`window.RoUtils` là namespace chung, cung cấp bởi `assets/js/utils.js`.
Thứ tự script thường: `data.js` → `utils.js` → `config.js` (nếu có) → `comments.js` (nếu có) → `app.js`.
Các script này dùng `defer`; không đổi thành `async`. `scroll-to-top.js` vẫn độc lập.
Không cần bundler, module import hoặc máy chủ để nạp helper.

| API | Sử dụng |
| --- | --- |
| `pageUrl(file, params)` | Tạo URL trang con từ trang chủ/trang con, mã hóa khóa và giá trị query |
| `moviePageUrl(id)` | URL chi tiết phim |
| `watchUrl(id, episode = 1)` | URL xem phim |
| `assetPath()` | Tiền tố thư mục poster |
| `getMovie(id)` | Tra cứu dữ liệu hiện tại; trả `undefined` nếu không có |
| `storage.get/set` | Đọc/ghi chuỗi; fallback trong bộ nhớ khi storage không dùng được |
| `storage.getJSON(key, fallback, validate)` | Parse và kiểm tra kiểu dữ liệu; không tin JSON hợp lệ là đúng schema |
| `storage.setJSON(key, value)` | Lưu dữ liệu JSON-serializable |
| `el(tag, props, ...children)` | Tạo DOM an toàn, text không bị parse thành HTML |
| `escapeHtml(text)` | Escape văn bản khi bắt buộc dùng template HTML; không phải bộ kiểm tra URL |
| `filterElements(items, predicate, target?)` | Bật/tắt `hidden`, trả số phần tử khớp; target mặc định là item |

Ví dụ:

```js
const { pageUrl, el, filterElements } = window.RoUtils;
const link = el("a", { href: pageUrl("category.html", { loc: "romance" }), text: "Tình cảm" });
const count = filterElements(cards, (card) => card.dataset.category === "romance");
```

`el` hỗ trợ `class`, `text`, `dataset`, event dạng `onclick` và thuộc tính HTML.
Không truyền tên thuộc tính/event từ dữ liệu người dùng. Với URL ngoài dự án, vẫn phải kiểm tra scheme/nguồn trước khi gán.
Fallback storage chỉ tồn tại trong trang hiện tại, không được mô tả là lưu bền vững.

### Thành phần nghiệp vụ hiện có

- `createMovieCard(movie, options)` trong `app.js`: thẻ phim liên quan/yêu thích.
  - `removable`: thêm nút bỏ lưu, đổi wrapper thành `article` để không lồng button vào link.
  - `quality`: nhãn chất lượng tùy chọn.
  - `status`: ghi đè nhãn tập/trạng thái; mặc định lấy từ phim.
- `setFavoriteButton`: cập nhật nhãn, icon, class và `aria-pressed` cùng một chỗ.
- `getSavedMovies/saveMovies`: giữ tên storage và schema danh sách yêu thích tại một nơi.
- Các hàm khởi tạo trang vẫn ở `app.js`; không đưa logic phim/bình luận vào helper DOM tổng quát.

## CSS dùng chung

Giữ thứ tự `base.css` → `components.css` → `pages.css` → `responsive.css`, sau đó CSS tính năng đang có.

| Thành phần | Cách dùng/custom |
| --- | --- |
| Biến màu trong `:root` | Dùng `--surface`, `--text`, `--muted`, `--accent`, `--line`; không chép lại mã màu tương đương |
| `.surface-card` | Khung nền/viền, custom `--card-padding`, `--card-radius` |
| `.empty-panel` | Khung trạng thái rỗng, custom `--empty-padding`, `--empty-border`, `--empty-radius` |
| `.details-panel`, `.about-card`, `.cast-card`, `.review-card`, `.comment-notice` | Tên ngữ nghĩa hiện có dùng cùng rule khung; không cần thêm `.surface-card` vào markup cũ |
| `.empty-state`, `.actors-empty`, `.comment-empty` | Dùng cùng khung trạng thái rỗng, giữ màu/bố cục riêng |
| Icon của `.empty-state`, `.actors-empty` | Dùng chung rule, custom `--empty-icon-size`, `--empty-icon-font-size` |
| `.movie-card` và các phần tử `__poster`, `__info`, `__title`, `__sub` | Giữ cấu trúc thống nhất cho thẻ HTML tĩnh và thẻ do JS tạo |
| `.scroll-to-top` | Nút Quay lại đầu trang, không dùng làm button tổng quát |

Ví dụ tạo biến thể mới, không chép lại border/background:

```html
<section class="surface-card compact-panel">Nội dung</section>
```

```css
.compact-panel {
  --card-padding: 0.75rem;
  --card-radius: 0.6rem;
}
```

Biến thể đặt sau `components.css`. Các biến component được reset trên mỗi khung để tránh kế thừa nhầm từ card cha.
Ưu tiên utility Bootstrap đã dùng trong dự án (`d-flex`, `gap-*`, `text-*`, `row`, `col-*`) trước khi tạo utility giống hệt.
Không gom breakpoint/hover/focus chỉ vì selector giống nhau: đó có thể là override có chủ đích.

## Phạm vi refactor và phần cố ý giữ riêng

Đã gom URL/lookup/storage/DOM, vòng lặp lọc của tìm kiếm phim/danh mục/diễn viên,
renderer thẻ yêu thích/phim liên quan, khung card/panel và trạng thái rỗng.

Giữ riêng:
- Chuẩn hóa tìm kiếm phim và diễn viên: trước đó khác nhau về bỏ dấu; gom sẽ đổi kết quả.
- Header/footer và danh sách phim HTML tĩnh: không đổi sang render bằng JavaScript chỉ để giảm markup.
- Player, slider, lịch chiếu, gọi API/polling bình luận: khác vòng đời/hành vi; không gom vào một initializer nhiều cờ.
- Gradient, kích thước và breakpoint đặc thù: không đổi thiết kế để ép về cùng token.
- `data.js`/`config.js`: dữ liệu/cấu hình, không phải các hàm trùng cần gộp.

Phần bình luận hiện có API Supabase; đợt refactor không thêm backend, không thay đổi API.
Đây không phải cam kết đã loại bỏ mọi đoạn trùng hoặc mọi CSS không dùng: không xóa hàng loạt selector khi chưa có coverage trình duyệt.

## Kiểm thử

Chạy từ thư mục dự án:

```sh
node --test tests/shared.test.cjs
```

Chỉ dùng Node built-in, không cài dependency và không nạp file test vào website.
Kiểm thử DOM mô phỏng không thay thế kiểm tra trình duyệt: cần xem cả 9 trang ở desktop/mobile,
thử lọc/tìm kiếm, thêm/bỏ yêu thích, phim liên quan, bình luận, chế độ giảm chuyển động và scroll-to-top.