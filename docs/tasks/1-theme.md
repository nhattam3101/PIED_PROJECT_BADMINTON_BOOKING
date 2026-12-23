# Task 1: bảng màu và font mới

Chỉ đổi màu và font. Không đổi layout, nội dung, logic.

## Ánh xạ màu

| Màu cũ | Vai trò | Token |
|---|---|---|
| `#00C896` `#00CE98` `#00897B`, `emerald-500/600`, `teal` | hành động chính, link, icon, focus | `primary` |
| `#004E43` `#004D40` `#003830` `#00796B` | nền thương hiệu đậm, hover | `court` / `court-deep` |
| Gradient xanh lá | mảng màu phẳng | `court` (khối lớn), `primary` (nút, icon, chữ) |
| Nút CTA gradient ở landing | CTA nổi bật | `shuttle` + chữ `ink` |
| `#26D0CE` `#80DEEA` | điểm nhấn thứ hai | `shuttle` (nền xanh), `shuttle-ink` (chữ trên nền sáng) |
| `#1a1a2e` `#091E1B` `#0B2421` `#374151`, `gray-700/900`, `black` | chữ chính | `foreground` |
| `#6b7280` `#9ca3af` `gray-300..600` | chữ phụ | `muted-foreground` |
| `#e5e7eb` `gray-100/200` (viền) | viền | `border`, viền ô nhập: `input` |
| `#f3f4f6` `#f9fafb` `#fafafa` `#F8FAFC` `#F9FBFA` `#F1F5F9` `gray-50/100` (nền) | nền phụ | `muted` |
| `bg-white` | mặt card, nền | `card` / `background` |
| `#f0fdf9` `emerald-50` | nền nhạt của hành động chính | `secondary` |
| Xanh lá mang nghĩa thành công (`#10B981` `#4CAF50` `#ECFDF5`, "còn trống", tăng trưởng) | trạng thái | `success` (nền nhạt `success/10`) |
| `#F59E0B` `#D97706` `#92400E` `#78350F` `#FFF8E1` `#FDE68A` | cảnh báo | `warning` (nền `warning/10`) |
| `#EF4444` `#DC2626` `#FEF2F2` `#FECACA` `red-*` | lỗi | `destructive` (nền `destructive/10`) |
| `#FFB300` `#FFD700` `#FF7043` `#FF6B35` `orange-*` | sao, điểm nhấn cam | `shuttle`; chữ: `shuttle-ink` |
| `#6366F1` `#EEF2FF` | số liệu/biểu đồ thứ nhất | `primary`, `chart-1` |
| `#FFFFFF` / `text-white` trên nền xanh | chữ trên nền xanh | `cream` hoặc `primary-foreground` |
| `rgba(0,0,0,a)` (bóng, overlay) | bóng | `ink` pha trong suốt |
| Sidebar xanh đen (`#0B2421`) | khung điều hướng | `sidebar-*` (nền `court-deep`, mục chọn `court`, nhấn `shuttle`) |

## Token thêm so với `docs/design/theme.css`

- `success`, `warning`, `shuttle-ink` có giá trị riêng cho dark (giá trị light giữ nguyên theo theme.css); giá trị light quá tối trên nền `#0b1130`.
- `chart-1..5`, `sidebar-*` định nghĩa theo cùng bảng màu.

## Màu còn giữ

| Màu | Ở đâu | Lý do |
|---|---|---|
| `#4285F4` `#34A853` `#FBBC05` `#EA4335` | logo Google trong `LoginForm`, `RegisterForm` | màu thương hiệu |
| `#ddd` `#666` | SVG data URI trong `ImageWithFallback` | data URI không đọc được CSS variable |
| màu trong `public/vite.svg` | favicon | file logo mặc định của Vite, nên thay bằng icon riêng ở task khác |
| màu trong ảnh PNG, emoji | `public/`, giao diện | là ảnh, không phải style |

## Verify (2026-12-24)

- `npm run build`: pass. `npm run lint`: 15 lỗi (bằng baseline). `npm test`: 16/16.
- Chrome (playwright), light và dark, 375px và 1440px: landing, login, register, courts, admin, owner. Dashboard dùng API giả (200 `{}`) và set store trực tiếp, không đăng nhập thật.
- Font đã load: Be Vietnam Pro 400/500/700/800.

## Còn lại

- `courts` ở 375px tràn ngang 78px (HEAD: 77px, có từ trước).
- Landing chưa theo kiểu poster (hero nền xanh tràn viền): cần đổi bố cục và cỡ chữ.
- Emoji làm icon, chữ nhỏ hơn 13px, tên "SmashBook" và số liệu bịa trên landing: ngoài phạm vi task.
- Chưa kiểm tra: trang profile, verify-otp, 404, dialog, menu mobile, trạng thái hover/focus/lỗi form; chưa đo contrast bằng công cụ.
