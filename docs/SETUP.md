# Thiết lập Claude Code cho RallyHub Web

## Đánh giá skill (đọc repo ngày 2026-12-23)
| Nguồn | Kết luận | Lý do |
|---|---|---|
| obra/superpowers | **Dùng** | Quy trình brainstorm, plan, TDD, debug, verify. Đúng thứ còn thiếu khi vibe code |
| DietrichGebert/ponytail | **Giữ** (đã cài) | Chống over-engineering, để mức `lite` hoặc `full` |
| addyosmani/agent-skills | Lấy lẻ | Trùng nhiều với Superpowers. Chỉ lấy `security-and-hardening`, `browser-testing-with-devtools` khi cần |
| nextlevelbuilder/ui-ux-pro-max-skill | **Dùng** | Sinh design system; cần Python. Màu thương hiệu đã có trong `.impeccable.md` |
| Leonxlnx/taste-skill | Lấy phong cách | Kit là HTML/JS thuần, không hợp React Router + Tailwind; phong cách poster đã ghi vào `.impeccable.md` |
| bergside/awesome-design-skills | Chỉ tham khảo | Danh mục 67 phong cách, chọn nhiều phong cách sẽ làm UI lệch nhau |
| animate-ui | Sau này | Là thư viện component, không phải skill. Hợp cho landing page. License MIT + Commons Clause |
| 21st-dev/magic-mcp | Chưa cần | Đã đổi thành 21st MCP, cần tài khoản |
| RinDig/icm-architect | Bỏ qua | Tổ chức folder làm việc cho agent, không phải kiến trúc code React |

Nhiều skill cùng việc thì Claude khó chọn đúng và tốn context, nên chỉ cài ít.

## Cài
1. Ở gốc repo: `unzip -o rallyhub-kit.zip` (ghi đè `frontend/.impeccable.md` cũ; lấy lại được bằng git).
2. Trong Claude Code: `/plugin install superpowers@claude-plugins-official` (Ponytail đã có).
3. Mở phiên mới, hỏi "liệt kê các skill đang có" để kiểm tra, rồi làm theo `docs/KICKOFF.md`.

| Skill trong zip | Dùng khi |
|---|---|
| impeccable | Thiết kế, dựng UI |
| ui-ux-pro-max | Lập design system ban đầu (cần Python) |
| code-feature | Tạo feature mới đúng cấu trúc |
| audit | Rà a11y, responsive, performance |
| security-and-hardening | Auth, input, dữ liệu người dùng |
| browser-testing-with-devtools | Kiểm tra trên trình duyệt (cần Chrome DevTools MCP) |

Bản `impeccable` trong zip đã bỏ bước "cleanup" tự xóa file skill.
Animate UI: cài sau, khi làm landing page (`npx @animate-ui/cli@latest animate all` sửa mọi component shadcn, nên commit trước).
Plugin chạy hook trên máy bạn: chỉ cài từ nguồn tin cậy.

## Deploy
- **Render (hiện tại, BE):** free web service ngủ sau 15 phút không có request, dậy mất khoảng 1 phút; Postgres free hết hạn sau 30 ngày; Redis free mất dữ liệu khi restart. Đủ cho dev, không dùng cho prod.
- **Cloudflare (đề xuất cho FE):** Workers static assets cho SPA, Worker chuyển tiếp `/api/*` tới BE (`run_worker_first: ["/api/*"]`, `not_found_handling: "single-page-application"`). BE .NET vẫn ở Render, sau này VPS (workflow deploy của BE ghi prod chạy VPS).
- **Không** để FE gọi thẳng `*.onrender.com` từ domain `*.workers.dev`: khác site nên cookie `Lax` không được gửi. Cách khác là domain riêng `app.x.vn` + `api.x.vn`.
- Thêm origin của FE vào `Cors__AllowedOrigins__0` trên BE.
- Rủi ro cần test (suy ra từ code): BE giới hạn theo IP; đi qua Worker, nhiều người dùng có thể bị tính chung một IP và gặp 429.
