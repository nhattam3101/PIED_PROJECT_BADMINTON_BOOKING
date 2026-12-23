# Task 6: đăng nhập bằng Google

Trạng thái: **đã code, chờ người dùng thử tài khoản thật** (2026-12-24). Không thêm package, không sửa BE, không commit.

## Đối chiếu BE (chỉ đọc)
- `POST /auth/google` có trên `origin/develop` và `origin/main`, body `{ idToken }`, trả User + cookie, rate limit nhóm auth (5/phút, chung với login và register).
- BE tự liên kết theo email: tài khoản chưa xác thực bị xóa mật khẩu cũ và chuyển thành đã xác thực. FE không cần xử lý thêm.
- `Google:ClientId` của BE phải trùng `VITE_GOOGLE_CLIENT_ID`. Để trống thì BE trả `Identity.InvalidGoogleToken`.

## File (dưới `frontend/`)
| File | Việc |
|---|---|
| `src/features/auth/google.ts` (mới) | Type tối thiểu cho `window.google`; tải script một lần; `initialize` một lần, callback chuyển tới handler của form đang mở. Tải lỗi thì xóa thẻ script để lần vào trang sau thử lại. |
| `src/features/auth/components/GoogleSignIn.tsx` (mới) | Dòng "hoặc" và `renderButton` theo đúng tham số của task. |
| `src/features/auth/services.ts` | `google(idToken)` qua `withSessionLock` + `sessionClient`. |
| `src/features/auth/hooks/useAuthMutations.ts` | `useGoogleLogin`: `gcTime: 0`, `onSuccess: useSignedIn()`. |
| `components/LoginForm.tsx`, `components/RegisterForm.tsx` | Đặt `GoogleSignIn` dưới nút gửi, trên link chuyển trang; lỗi vào `errors.root`; chặn gửi trùng. |
| `src/vite-env.d.ts`, `.env.example` (mới) | `VITE_GOOGLE_CLIENT_ID`. `.env.local` đã bị ignore bởi `*.local` (`.gitignore:13`). |
| `src/features/auth/google.test.ts`, `src/app/google-login.test.tsx` (mới), `services.test.ts` | Test. |
| `../docs/be-requests.md`, `../docs/release-checklist.md` | Sửa dòng "Google ClientId"; thêm việc cấu hình khi phát hành. |

## Quyết định
- **Không nhảy bố cục:** có client id thì giữ sẵn chỗ cao 40px từ lần render đầu. Script lỗi thì ẩn cả khối, link bên dưới dịch lên một lần.
- **Độ rộng:** đo khung form, tối đa 400; vẽ lại khi `resize` để xoay máy không tràn ngang.
- **Dark mode:** khung nút đặt `color-scheme: light` để iframe không có nền trắng ở góc.
- **Chặn trùng:** đang chờ thì khóa nút gửi; khung Google đặt `inert` và callback bỏ qua lần gọi thứ hai.
- **Lỗi cũ:** bấm Google thì xóa lỗi đang hiện, ở `/register` reset cả mutation register (tránh sót link "Đăng nhập với email này").

## Test
Viết trước, dùng `google` giả và MSW:
- Thành công ở `/login`, `/register`; `?next=` đúng.
- `InvalidGoogleToken`, `GoogleEmailNotVerified`, `AccountBanned`, 429: lỗi hiện trong form.
- Thiếu client id: không có nút, không có "hoặc", không tải script.
- Script lỗi: ẩn nút, form email vẫn gửi được.
- Chuyển `/login` ↔ `/register`: một thẻ script, một lần `initialize`.
- Đang chờ BE: không gửi được request thứ hai bằng cả hai cách.
- `authService.google` nhận 401 `Auth.Unauthorized` thì không treo.

Verify: `npm run build`, `npm run lint` (không tăng số lỗi), `npm test`, mở trình duyệt ở 375px và desktop.

## Cần người dùng làm
- Tạo OAuth Client ID (Web), thêm Authorized JavaScript origins `http://localhost` và `http://localhost:3000`, cùng domain production.
- Đặt `VITE_GOOGLE_CLIENT_ID` trong `frontend/.env.local` và `Google:ClientId` ở BE. Biến `VITE_*` nhúng lúc build nên production phải đặt ở môi trường build.
- Chưa có client id thì chỉ kiểm được bằng test giả lập và trạng thái ẩn nút, không kiểm được đăng nhập Google thật.

## Kết quả (2026-12-24)
- Đã làm đủ các file trong plan. `frontend/.env.local` có client id, `.env.example` để trống. Không có client secret ở đâu.
- `npm test`: 111/111 pass (trước đó 95). `npm run lint`: 4 lỗi cũ ở `features/dashboard`, không thêm. `npm run build`: thành công.
- Chrome headless, Google thật, 375 và 1440: nút hiện ở `/login`, `/register`; không tràn ngang; link chuyển trang không xê dịch khi nút hiện; chặn script thì khối Google ẩn.
- Sửa thêm khi kiểm trình duyệt: iframe giữ form không co lại được khi thu cửa sổ (`[contain:inline-size]`). jsdom không bắt được lỗi này.
- Ở 320px nút rộng hơn form khoảng 15px mỗi bên (chữ tiếng Việt của Google dài), vẫn nằm trong lề, không tràn trang.

## Còn lại
- Người dùng thử đăng nhập bằng tài khoản thật (cần `Google:ClientId` ở BE).
- Cấu hình production: xem `docs/release-checklist.md`.
