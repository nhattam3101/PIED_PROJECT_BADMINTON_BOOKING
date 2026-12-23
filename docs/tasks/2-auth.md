# Task 2: luồng auth khớp BE V2

Đối chiếu BE: `origin/develop` @ a712869. Plan được duyệt 2026-12-24.

## Quyết định
- `useMe()` (`GET /auth/me`) là nguồn duy nhất về user: `User`, `null` (khách, 401) hoặc lỗi (mạng/5xx, có nút thử lại).
- `lib/axios.ts` không import `features/`: `setOnSessionEnd`, `withSessionLock`. Login, verify, logout, refresh chạy trong một lock và dùng client không có interceptor refresh.
- STAFF xử lý như CUSTOMER. Nhiều role: ADMIN, rồi OWNER, rồi còn lại.
- `next` chỉ nhận đường dẫn nội bộ; trang không đủ quyền thì về trang theo role.
- Đếm ngược 60s chỉ sau register hoặc resend thành công. `CodeRequestTooMany` hiện message của BE.
- `EmailTaken`, `EmailAlreadyVerified` dẫn sang login, email điền sẵn.
- Email/password chờ verify chỉ ở bộ nhớ, xóa khi verify xong hoặc rời luồng. Không trim password.
- Thêm devDependency: `@testing-library/react`, `dom`, `user-event`.

## Đã xong
- Theo đúng plan: phiên qua `useMe`, lock chung, guard, register/verify/resend/login/logout, profile chỉ đọc; bỏ nút Google, "Quên mật khẩu?", `jwt-decode`.
- `docs/be-requests.md`, cập nhật `docs/api-contract.md`.

## Verify (2026-12-24)
- `npm test`: 74/74 (baseline 16/16). `npm run build`: pass. `npm run lint`: 4 lỗi (baseline 15), đều ở `features/dashboard`.
- Chrome với API giả, 375px và 1440px: lỗi form, thứ tự Tab, register → verify → profile, F5, logout, EmailNotVerified, CodeRequestTooMany, lỗi 500 có nút thử lại. Không tràn ngang.

## Còn lại
- Chưa chạy với BE thật (cookie, Origin check, rate limit, email mã).
- Logout không chủ động báo tab khác; tab đó về login ở request kế tiếp cần đăng nhập.
- Trang admin/owner chưa kiểm tra trên trình duyệt sau khi đổi layout.
- Trước khi deploy: proxy `/api` trên Cloudflare; BE bật `ReverseProxy:TrustForwardedHeaders` để rate limit theo IP người dùng.
