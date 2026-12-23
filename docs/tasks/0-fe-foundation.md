# Task 0: nền tảng API cho BE V2

Đối chiếu BE: `origin/develop` @ a712869. Plan được duyệt 2026-12-24.

## Quyết định
- Auth (đăng nhập, đăng ký, profile) hỏng tạm đến hết Task 2. **Không merge vào `develop` trước đó.**
- Phiên hết hạn: toast rồi chuyển về `/login`. Khách (`/auth/me` 401) thì im lặng.
- FE dự kiến lên Cloudflare Workers, proxy `/api` về BE V2. Nơi đặt BE chưa chốt.

## Đã xong
- `lib/axios.ts`: `/api/v1`, cookie, một refresh tại một thời điểm (Web Locks), lỗi thành `ApiError` (`lib/api-error.ts`).
- Bỏ lưu token ở localStorage, Vite proxy tới `:5029`, Vitest + MSW + jsdom.
- Xóa `BaseService`, Ritual, `lib/env.ts`.

## Verify (2026-12-24)
- `npm test`: 16/16 pass (trước đó chưa có test).
- `npm run build`: pass (baseline pass).
- `npm run lint`: 15 lỗi (baseline 16).
- Proxy thử với server giả: giữ `Host` và `Origin` là `localhost:3000`.

## Còn lại
- Chưa chạy với BE thật.
- Task 2: màn auth theo contract, thay `useAuthStore` bằng `/auth/me`, gỡ `jwt-decode`, cho logout đi chung lock với refresh.
- Trước khi deploy: proxy `/api` trên Cloudflare. Nếu thiếu, SPA fallback trả `index.html` 200 và client coi là thành công.
- `Dockerfile` (Node 18) và `docker-compose.yml` chưa khớp với Vite 7 và BE V2.
