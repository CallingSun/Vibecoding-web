# RoPhim — giao diện xem phim

Website tĩnh mô phỏng nền tảng khám phá và xem phim, thực hiện cho bài tập lớn môn Thiết kế Web.

## Chức năng nổi bật

- Banner phim nổi bật, ô khám phá chủ đề, danh mục phim Hàn Quốc/Trung Quốc, tìm kiếm và lịch chiếu.
- Lọc/sắp xếp phim theo thể loại, quốc gia, điểm đánh giá và năm phát hành.
- Xem thông tin phim, mở thư viện ảnh, chọn tập, bình luận và lưu danh sách yêu thích bằng `localStorage`.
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

## Cấu trúc thư mục

```text
index.html          Trang chủ
pages/              Các trang danh mục, tìm kiếm, chi tiết, xem phim, yêu thích,
                    lịch chiếu, diễn viên và giới thiệu
assets/css/         CSS giao diện và responsive
assets/images/      Poster, hình nền phim
assets/logo/        Logo
assets/js/app.js    Các tương tác phía trình duyệt
```

## Nguồn ảnh tham khảo

Ảnh minh họa cho hàng phim Trung Quốc được lấy từ các trang phim trên RoPhim: [Ngũ Phúc Lâm Môn](https://rophim10.sbs/phim/ngu-phuc-lam-mon), [Đi Đến Nơi Hoa Đào Nở Rộ](https://rophim10.sbs/phim/di-den-noi-hoa-dao-no-ro), [Rể Hiền](https://rophim10.sbs/phim/re-hien), [Nữ Hoàng Tin Tức](https://rophim10.sbs/phim/nu-hoang-tin-tuc), [Minh Châu Kỳ Đàm](https://rophim10.sbs/phim/minh-chau-ky-dam) và [Tru Tiên](https://rophim10.sbs/phim/tru-tien).
