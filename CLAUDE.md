# RallyHub Web: rule cho Claude Code

Đặt file này ở gốc repo `PIED_PROJECT_BADMINTON_BOOKING`. Trả lời người dùng bằng tiếng Việt, giữ thuật ngữ English.

## Phạm vi
- Chỉ code trong `frontend/`. `backend/` trong repo này là bản V1 cũ: không đọc làm chuẩn, không sửa.
- Backend thật là repo `badminton-booking/badminton-booking-be` (.NET 8), chỉ đọc. Đường dẫn trên máy: `../badminton-booking-be` (không thấy thì hỏi người dùng).
- Cần đổi API thì viết đề xuất cho team BE, không tự sửa BE.
- BE (badminton-booking-be) tuyệt đối chỉ đọc: không sửa, tạo, xóa file; không checkout, pull, merge, stash, commit, push. Chỉ được git fetch, git show, git grep, git ls-tree. BE có lỗi hoặc thiếu API thì ghi vào docs/be-requests.md trong repo FE, không tự sửa BE.
- FE không bắt buộc theo FE cũ: được thay layout, component, cấu trúc feature khi có lý do rõ và nằm trong phạm vi task. Phải khớp API của BE và bảng màu trong frontend/.impeccable.md.

## Thứ tự ưu tiên khi các chỉ dẫn mâu thuẫn
1. Yêu cầu của người dùng trong phiên.
2. File này và `docs/api-contract.md`.
3. Skill quy trình (Superpowers): brainstorm, plan, test, verify.
4. Ponytail: giải pháp nhỏ nhất đáp ứng yêu cầu, không thêm dependency hay abstraction chưa cần.

## Quy trình cho mỗi task
1. **Hiểu:** đọc code liên quan và contract. Thiếu thông tin làm đổi kết quả thì hỏi.
2. **Đối chiếu BE:** mở `*Endpoints.cs`, DTO, validator tương ứng. Endpoint chưa có thì dừng lại và báo, không đoán, không tự mock.
3. **Plan:** liệt kê file sẽ tạo/sửa, chờ người dùng duyệt. Sửa lỗi nhỏ (1 file) thì bỏ qua bước này.
4. **Code:** làm từng lát nhỏ chạy được. Logic (api client, hook, schema) viết test trước.
5. **Verify:** `npm run build`, `npm run lint`, `npm test` (khi đã có); UI thì mở trình duyệt kiểm tra ở 375px và desktop.
6. **Báo cáo:** đã làm gì, bằng chứng (output lệnh), phần chưa làm, rủi ro. Không nói "xong" khi chưa chạy.

## Skill (`.claude/skills/`)
- UI mới: `impeccable`. Chưa có design system thì dùng `ui-ux-pro-max`, nhưng màu và phong cách trong `.impeccable.md` được ưu tiên.
- Feature mới: `code-feature`. Auth hoặc input: `security-and-hardening`. Trước khi báo xong UI: `audit`.

## Trạng thái task
Mỗi task có `docs/tasks/<số>-<tên>.md`: plan đã duyệt, việc đã xong, kết quả verify, việc còn lại. Đầu phiên đọc file mới nhất, cuối phiên cập nhật.

## Kiến trúc
- Stack giữ nguyên: React 19, TypeScript, Vite, React Router, TanStack Query, Zustand, axios, React Hook Form + Zod, Tailwind 4 + shadcn/ui, sonner.
- `src/features/<feature>/{components,hooks,pages}` + `services.ts`, `schema.ts`, `types.ts`, `index.ts`, `store.ts` (chỉ khi cần).
- Dùng chung đặt ở `src/shared/`, UI primitive ở `src/shared/components/ui/`. Import bằng alias `@/`.
- Component không gọi axios trực tiếp: component → hook → service → `lib/axios.ts`.
- Dữ liệu server nằm trong TanStack Query, không copy sang Zustand. Zustand chỉ cho UI state.
- Không `any`. Không tăng số lỗi ESLint đang có (16 lỗi tại commit e03b9e0).

## Auth và API (bắt buộc)
- Token nằm trong cookie HttpOnly. Không lưu token hay user vào localStorage, không gắn header `Authorization`, không `jwtDecode`.
- `baseURL` là `/api/v1`, `withCredentials: true`. Local dùng Vite proxy tới `http://localhost:5029`.
- Trạng thái đăng nhập lấy từ `GET /auth/me`.
- Refresh token chỉ dùng được một lần, dùng lại sẽ mất cả phiên: toàn app (kể cả nhiều tab) chỉ được có một request `/auth/refresh` đang chạy.
- Lỗi đọc từ ProblemDetails: `detail` để hiển thị, `code` để rẽ nhánh, `errors[]` để gắn vào field.
- Guard ở FE chỉ để điều hướng; quyền thật do BE kiểm tra.

## Thiết kế
- Theo `frontend/.impeccable.md` và `docs/design/theme.css`. Không hard-code hex trong component. Trên nền cam dùng chữ `ink`.
- Mọi màn hình có đủ 4 trạng thái: loading, empty, error, success.
- Mobile trước; control tối thiểu 44px; input có label; focus nhìn thấy được.
- Animation chỉ khi có mục đích, tôn trọng `prefers-reduced-motion`.

## Git
- Không commit hay push khi chưa được yêu cầu. Không commit lên `develop`/`main` trực tiếp.
- Conventional Commits, ví dụ `feat(auth): ...`. Không commit `.env` hay secret.
