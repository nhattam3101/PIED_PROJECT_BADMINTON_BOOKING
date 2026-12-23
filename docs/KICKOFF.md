# Prompt cho Claude Code (chạy lần lượt, mỗi task một phiên)

## Trước khi bắt đầu
    git switch -c feature/fe-foundation
    git clone -b develop https://github.com/badminton-booking/badminton-booking-be ../badminton-booking-be
Trong Claude Code: `/add-dir ../badminton-booking-be`

## Task 0: nền tảng API
    Đọc CLAUDE.md và docs/api-contract.md, đối chiếu contract với BE.
    Task 0: chuyển frontend/ sang nền tảng khớp BE V2: lib/axios.ts theo cookie và ProblemDetails,
    Vite proxy /api tới http://localhost:5029, thêm Vitest + MSW, xóa code thừa của project cũ (Ritual, BaseService nếu không dùng).
    Lập plan trước, chờ tôi duyệt rồi mới sửa.

## Task 1: theme mới
    Task 1: áp docs/design/theme.css và font Be Vietnam Pro (@fontsource/be-vietnam-pro).
    Thay toàn bộ màu hex hard-code trong src/ (khoảng 38 file .tsx) bằng token theo frontend/.impeccable.md.
    Không đổi layout và logic. Xong thì grep lại hex còn sót và chụp landing, login ở 375px và desktop.

## Task 2: auth
    Task 2: làm auth theo contract: register, verify-email, resend, login, logout, /auth/me, route guard.
    Bỏ lưu token trong localStorage và jwtDecode. Viết test trước cho api client và luồng auth.

## Task 3: landing
    Task 3: thiết kế lại landing theo chế độ poster trong frontend/.impeccable.md, dùng skill impeccable.
    Bỏ số liệu và đánh giá không có thật (ví dụ "500+ sân"), cả trong index.html.
    Đưa tôi xem bản phác hero trước khi làm cả trang.
