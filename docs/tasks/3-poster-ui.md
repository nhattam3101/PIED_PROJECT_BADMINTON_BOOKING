# Task 3: giao diện poster

Chuẩn: `docs/design/poster/BRIEF.md` và 3 file mẫu. Chỉ light cho trang người chơi.

## Plan
**Lát 1 (chờ duyệt):** `.impeccable.md`, token/font/focus trong `globals.css`, `SiteNav` + `SiteFooter`, landing 3 section, mascot, favicon, meta trong `index.html`; xóa landing cũ, `LoginPromptDialog`, `ui/dialog`, `features/auth/store`.

**Lát 2 (sau khi duyệt):** tìm sân, login, register, verify-email, profile, 404/lỗi/trang trống; bỏ "SmashBook" ở dashboard; xóa ảnh, component, dependency không còn dùng.

## Lát 1 đã xong, chờ duyệt (2026-12-24)
- Đúng plan. Thêm `@fontsource-variable/archivo`.
- `npm run build` pass; `npm run lint` 4 lỗi (bằng trước, đều ở dashboard); `npm test` 76/76 (thêm 2 test navbar).
- Chromium, `/auth/me` giả: không tràn ngang 375/768/1440; navbar đã đăng nhập một dòng ở 801/1024/1440; menu mobile Enter/Escape; outline focus theo nền; `/#chu-san` từ trang khác cuộn đúng.
- Các trang chưa làm lại (courts, auth, profile, 404) đang dùng navbar/footer mới với thân trang cũ, còn khoảng trống đầu trang do trước đây navbar fixed.

## Lát 2 (duyệt landing 2026-12-24): đã xong
Quyết định: giữ chữ theo mẫu, câu hứa tính năng ghi ở `docs/release-checklist.md`; navbar 801-1279px chỉ hiện avatar (có aria-label).

- Tìm sân: tìm theo tên/khu vực không cần dấu, từ khóa trên URL (`?q=`); bỏ lọc quận dạng nút, ngày, giờ, bản đồ, sao, đánh giá, "FEATURED".
- Login/register/verify: `AuthLayout`; logic và test Task 2 giữ nguyên. Lỗi chung tự cuộn vào màn hình.
- Profile, 404, unauthorized, `ErrorPage` (errorElement).
- Hết phiên: chỉ route có `handle.requiresAuth` mới về `/login?next=`; trang công khai im lặng.
- Dashboard lazy; xóa component, ảnh, hook, 9 package không dùng. Bỏ nút đóng toast (nhỏ hơn 44px).

## Verify (2026-12-24)
- `npm test` 89/89 (trước: 76, không bỏ test nào). `npm run lint` 4 lỗi (bằng trước). `npm run build` pass.
- JS tải đầu: 949 kB (293 gzip) -> 556 kB (179 gzip); recharts ở chunk riêng 348 kB.
- Chromium, API giả, 375/768/1440: trang người chơi không tràn ngang, chữ >= 4.5:1 và >= 13px, control >= 44px, focus thấy được.

## Còn lại
- Chưa chạy với BE thật, chưa thử trên điện thoại thật (bàn phím ảo mới giả lập bằng màn hình cao 400px), chưa thử Safari/Firefox/screen reader.
- Dashboard còn chữ 9-12px, control dưới 44px, emoji (có từ trước).
- Bundle đầu vẫn trên 500 kB.
