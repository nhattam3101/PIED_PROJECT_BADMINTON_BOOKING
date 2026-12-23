# Giao diện mới: poster

Mở `index.html`, `courts.html`, `login.html` trong thư mục này để xem mẫu. Đây là chuẩn về bố cục, tỉ lệ, chữ và hình. Layout cũ trong `frontend/` không còn giá trị tham khảo.

## Nguyên tắc
- Mảng màu phẳng, không gradient, không glow, không bóng mờ, không hình sóng, không emoji, không nhãn viên thuốc phía trên tiêu đề.
- Mỗi section một nền: xanh `court`, kem `cream`, cam `shuttle`, xanh đậm `court-deep`. Không lặp lưới 3 thẻ.
- Tiêu đề poster: Archivo (`@fontsource-variable/archivo/standard.css`), weight 900, `font-stretch: 88%`, chữ hoa, line-height 1.12. Chỉ tiêu đề hero và auth được nghiêng (`rotate(-5deg) skewX(-7deg)`). Mọi chữ còn lại: Be Vietnam Pro.
- Trên nền cam chỉ dùng chữ `ink`. Mỗi màn một nút cam.
- Danh sách dùng hàng ngang và đường kẻ, không bọc mỗi mục trong một card.
- Nhân vật `mascot.svg` là hình vẽ riêng của RallyHub: chỉ dùng ở hero, auth, trang trống và 404. Không dùng hình của Late Rally.
- Chuyển động: chỉ nhân vật nhấp nhô nhẹ ở hero, tắt khi `prefers-reduced-motion`.

## Trang
| Trang | Bố cục |
|---|---|
| Landing | Hero, Ba nhịp là có sân (sơ đồ sân), Có sân? Kín lịch đi, footer chữ lớn. Không thêm section khác |
| Tìm sân | Đầu trang xanh có form tìm; kết quả dạng hàng, giờ trống bấm được ngay |
| Login, register, verify | Nửa poster xanh, nửa form trắng; mobile là dải poster trên, form dưới |
| Profile, 404, lỗi, trang trống | Cùng navbar và footer mới, nền trắng |
| Owner, admin | Chưa làm trong task này, chỉ giữ cho không vỡ |

## Nội dung
- Không số liệu, đánh giá, khách hàng, khuyến mãi, app store nếu chưa có thật.
- Sân, giá và giờ trong mẫu là dữ liệu giả để xem bố cục. BE chưa có API sân và đặt sân: giữ dữ liệu mock hiện có, ghi rõ "Dữ liệu mẫu" trên giao diện, không tạo API giả.
- Bộ lọc, nút "Xem lịch" và giờ trống: chỉ làm phần chạy được với mock. Phần chưa có API thì không đặt nút bấm không phản hồi.
