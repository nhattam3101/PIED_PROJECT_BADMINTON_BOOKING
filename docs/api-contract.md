# API contract BE V2 (đọc từ `develop` @ a712869, 2026-12-23)

Code BE là chuẩn. Trước khi làm feature mới, kiểm tra lại và cập nhật file này.

## Chung
- Prefix `/api/v1`. JSON camelCase. Enum dạng `SNAKE_UPPER`.
- Cookie HttpOnly, `SameSite=Lax`, `Secure` ngoài Development. Access 15 phút, refresh 14 ngày (theo file cấu hình mẫu).
- POST/PUT/PATCH/DELETE: `Origin` phải cùng origin với API hoặc nằm trong `Cors:AllowedOrigins`, sai thì 403 `Common.OriginNotAllowed`.
- `Accept-Language: vi` hoặc `en`.
- Rate limit theo IP: auth 5/phút (register, verify, resend, login, google), toàn cục 100/phút. Quá thì 429 `Common.RateLimited`.
- Thành công trả object trực tiếp, không bọc `{ data }`.

## Lỗi (ProblemDetails)
`{ status, title, detail, code, traceId, errors?: [{ field, code, message }] }`
Validation 422, chưa đăng nhập 401, cấm 403, không thấy 404, trùng 409, lỗi nghiệp vụ khác 400.

## Phân trang
Query `?page=&pageSize=`. Trả `{ items, page, pageSize, totalCount, totalPages, hasPreviousPage, hasNextPage }`.

## Auth
`User = { id, email, fullName, avatarUrl, roles: string[], permissions: string[] }`. Đã thấy role `CUSTOMER`; các role khác cần xác nhận.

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
Login chưa xác thực email trả 403 `Identity.EmailNotVerified`: chuyển sang màn nhập mã.

## Khác
`GET /platform-configs`, `PUT /platform-configs/{key}`: chỉ cho người có quyền cấu hình hệ thống.
Chưa có API tìm sân, đặt sân, thanh toán.
