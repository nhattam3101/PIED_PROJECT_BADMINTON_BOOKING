# Đề nghị cho team BE

Đối chiếu `badminton-booking-be` `origin/develop` @ a712869 (2026-12-24). FE đã bỏ các giao diện chưa có API.

## Thiếu API
| Cần | Hiện trạng ở FE |
|---|---|
| Sửa hồ sơ (họ tên, số điện thoại, khu vực, trình độ) | Profile chỉ hiển thị `/auth/me` |
| Đổi mật khẩu | Đã bỏ |
| Quên mật khẩu | Đã bỏ link ở màn đăng nhập |
| Upload avatar | Chỉ hiển thị `avatarUrl` |
| Đăng ký chủ sân | Đã bỏ |
| `Google:ClientId` | FE đã có nút Google. BE cần đặt cùng giá trị với `VITE_GOOGLE_CLIENT_ID`, để trống thì trả `Identity.InvalidGoogleToken` |

## Lỗi
- `POST /auth/resend-verification` bind `VerifyEmailRequest` thay vì `ResendVerificationRequest` (`AuthEndpoints.cs`). FE chỉ gửi `email`.

## Câu hỏi
- Role `STAFF` có khu vực riêng không? FE đang xử lý như `CUSTOMER`.
