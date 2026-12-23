# Checklist trước khi phát hành

## Chữ trên landing hứa tính năng BE chưa có
Giữ theo mẫu `docs/design/poster/index.html`. BE chưa có API sân và đặt sân: đổi chữ hoặc xác nhận tính năng đã chạy.

| Ở đâu | Câu | Cần gì | Đổi / xác nhận |
|---|---|---|---|
| Hero | "Tìm sân cầu lông gần bạn, xem giờ trống và đặt luôn." | tìm theo vị trí, lịch trống, đặt sân | ☐ |
| Ba nhịp, bước 1 | "Lọc theo quận, ngày và khung giờ bạn rảnh." | bộ lọc ngày và giờ | ☐ |
| Ba nhịp, bước 2 | "Giữ sân còn trống. Xem lịch từng sân, chọn đúng ô giờ cần đánh." | lịch sân, giữ chỗ | ☐ |
| Ba nhịp, bước 3 | "Lịch đặt nằm trong tài khoản, mở ra là thấy." | danh sách booking của user | ☐ |
| Cho chủ sân | "Đưa lịch sân lên RallyHub để người chơi tự xem giờ trống, bạn đỡ phải nghe điện thoại cả buổi." | đăng ký chủ sân, quản lý lịch | ☐ |
| Meta `index.html` | "Tìm sân cầu lông gần bạn, xem giờ trống và đặt sân." | như hero | ☐ |

## Khác
- ☐ Đăng nhập Google: đặt `VITE_GOOGLE_CLIENT_ID` ở môi trường build và `Google:ClientId` ở BE (cùng giá trị); thêm domain production vào Authorized JavaScript origins.
- ☐ Trang Tìm sân đang chạy trên dữ liệu mẫu (`features/courts/mock.ts`): thay bằng API thật hoặc gỡ trang.
