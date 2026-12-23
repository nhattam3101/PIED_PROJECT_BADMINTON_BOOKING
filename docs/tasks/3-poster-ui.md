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
