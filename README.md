# RoPhim — giao diện xem phim

Website tĩnh mô phỏng nền tảng khám phá và xem phim, thực hiện cho bài tập lớn môn Thiết kế Web.

## Chức năng nổi bật

- Banner phim nổi bật, danh mục, tìm kiếm và lịch chiếu.
- Lọc/sắp xếp phim theo thể loại, quốc gia, điểm đánh giá và năm phát hành.
- Xem thông tin phim, chọn tập và lưu danh sách yêu thích bằng `localStorage`.
- Giao diện responsive cho điện thoại, máy tính bảng và desktop.

## Công nghệ sử dụng

- HTML5, CSS3 và JavaScript thuần.
- [Bootstrap 5.3.3](https://getbootstrap.com/) và Bootstrap Icons qua CDN.
- Font [Quicksand](https://fonts.google.com/specimen/Quicksand) qua Google Fonts.

## Cách chạy dự án

Mở `index.html` bằng trình duyệt, hoặc chạy máy chủ tĩnh:

```bash
python -m http.server 4173
```

Sau đó truy cập `http://localhost:4173`.

Trang xem phim hiện dùng khung xem trước vì dự án chưa có nguồn video phù hợp. Có thể tích hợp
nguồn phát hợp lệ vào `pages/watch.html` khi có nội dung video.

## Cấu trúc thư mục

```text
index.html          Trang chủ
pages/              Các trang danh mục, tìm kiếm, chi tiết, xem phim, yêu thích,
                    lịch chiếu, diễn viên và giới thiệu
assets/css/         CSS giao diện và responsive
assets/images/      Poster, hình nền phim
assets/logo/        Logo
assets/js/utils.js  Helper URL, storage, DOM và lọc danh sách dùng chung
assets/js/app.js    Các tương tác phía trình duyệt và renderer thẻ phim
assets/js/data.js   Dữ liệu phim và lịch chiếu
```

## Quy ước tái sử dụng và kiểm thử

Đọc `REUSE.md` trước khi thêm CSS hoặc hàm mới: tài liệu liệt kê component/helper hiện có,
cách tạo biến thể, thứ tự nạp script và các trường hợp cố ý giữ riêng.

Chạy kiểm thử helper và tích hợp HTML bằng Node.js (không cần cài thư viện):

```bash
node --test tests/shared.test.cjs
```
