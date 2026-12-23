# API contract BE V2 (đọc từ `develop` @ a712869, đối chiếu lại 2026-12-24)

Code BE là chuẩn. Trước khi làm feature mới, kiểm tra lại và cập nhật file này.

## Chung
- Prefix `/api/v1`. JSON camelCase. Enum dạng `SNAKE_UPPER`.
- Cookie HttpOnly, `SameSite=Lax`, `Secure` ngoài Development. Access 15 phút, refresh 14 ngày (theo file cấu hình mẫu).
- Cookie `access_token` có `Path=/`, `refresh_token` có `Path=/api/v1/auth`. Proxy không được đổi path.
- POST/PUT/PATCH/DELETE: `Origin` phải cùng origin với API hoặc nằm trong `Cors:AllowedOrigins`, sai thì 403 `Common.OriginNotAllowed`. Không có `Origin` thì xét `Referer`; không có cả hai mà cũng không mang cookie đăng nhập thì được qua.
- `Accept-Language: vi` (mặc định) hoặc `en`.
- Rate limit theo IP: auth 5/phút (register, verify, resend, login, google), toàn cục 100/phút. Quá thì 429 `Common.RateLimited`.
- Thành công trả object trực tiếp, không bọc `{ data }`.

## Lỗi (ProblemDetails)
`{ status, title, detail, code, traceId, errors?: [{ field, code, message }] }`
Validation 422, 401 (xem bảng dưới), cấm 403, không thấy 404, trùng 409, lỗi nghiệp vụ khác 400. `errors` chỉ có ở 422.

| Code | Status | Ý nghĩa |
|---|---|---|
| `Auth.Unauthorized` | 401 | Chưa đăng nhập hoặc access token hết hạn. **Chỉ mã này mới gọi refresh** |
| `Identity.InvalidRefreshToken` | 401 | Refresh thất bại |
| `Identity.InvalidCredentials` | 401 | Sai email hoặc mật khẩu khi login |
| `Identity.VerificationFailed` | 401 | Sai email, mật khẩu hoặc mã khi verify-email |
| `Identity.InvalidGoogleToken` | 401 | Google idToken không hợp lệ |
| `Auth.Forbidden` | 403 | Thiếu quyền |

Phản hồi không phải ProblemDetails (BE tắt, proxy trả 500 rỗng) do FE tự gán mã `Client.*`.

## Phân trang
Query `?page=&pageSize=` (`pageSize` mặc định 10, tối đa 100). Trả `{ items, page, pageSize, totalCount, totalPages, hasPreviousPage, hasNextPage }`.

## Auth
`User = { id, email, fullName, avatarUrl, roles: string[], permissions: string[] }`. Role: `CUSTOMER`, `OWNER`, `STAFF`, `ADMIN`.

| Method | Path | Body | Trả về |
|---|---|---|---|
| POST | /auth/register | email, password, fullName | 204 |
| POST | /auth/verify-email | email, password, code | 200 User + cookie |
| POST | /auth/resend-verification | email | 204 |
| POST | /auth/login | email, password | 200 User + cookie |
| POST | /auth/google | idToken | 200 User + cookie |
| POST | /auth/refresh | (cookie) | 200 User + cookie |
| POST | /auth/logout | (cookie) | 204 |
| GET | /auth/me | (cookie) | 200 User |

Validate: email tối đa 320; password đăng ký 8-128 ký tự, có chữ cái không dấu và chữ số; fullName tối đa 150; code đúng 6 chữ số.
- Refresh thất bại vì bất kỳ lý do gì đều trả 401 và **xóa cả hai cookie**. Refresh token dùng lại sẽ thu hồi cả chuỗi phiên. FE chỉ được có một request refresh tại một thời điểm, kể cả nhiều tab.
- Lỗi nghiệp vụ: `Identity.EmailTaken` và `Identity.EmailAlreadyVerified` 409; `Identity.CodeRequestTooMany` 400 (chưa đủ 60 giây, hoặc quá 10 lần trong 24 giờ); `Identity.VerificationCodeExpired` 400 (từ `verify-email`); `Identity.EmailNotRegistered` 404.
- Login không gửi mã. Người dùng phải bấm gửi lại.
- FE chạy login, verify-email, logout, refresh trong cùng một lock.
- Đề xuất cho team BE: `resend-verification` đang bind `VerifyEmailRequest` thay vì `ResendVerificationRequest`. FE chỉ gửi `email` (suy ra từ code là chạy được, chưa thử).

Login chưa xác thực email trả 403 `Identity.EmailNotVerified`: chuyển sang màn nhập mã.

## Khác
`GET /platform-configs`, `PUT /platform-configs/{key}`: chỉ cho người có quyền cấu hình hệ thống.
Chưa có API tìm sân, đặt sân, thanh toán.
