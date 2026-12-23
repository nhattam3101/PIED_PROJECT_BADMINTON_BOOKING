# Task 4: animation cho trang người chơi

Plan duyệt 2026-12-24. Thư viện: `@animate-ui/react` + `motion`. Hero "expressive", còn lại "subtle". Không đổi bố cục, màu, chữ, logic.

## Điều chỉnh khi duyệt
Menu mobile nổi đè lên trang (inert khi đang đóng); animate span trong từng dòng tiêu đề; quả cầu bay dừng đúng chỗ quả cầu trong mascot; đường cầu vẽ bằng mask; nhấn nút chỉ ở trang người chơi; lọc sân không chạy ở lần tải đầu; "Gửi lại mã" và "Thử lại" 17px; không nới test cũ.

## Đã làm
- Toàn bộ plan và 8 điều chỉnh. Component dùng chung mới: `src/shared/components/motion/{SubmitLabel,FadeIn}.tsx`.
- Sửa thêm khi kiểm trình duyệt: quả cầu ẩn tới lúc bay (trước đó đứng đè lên đoạn mô tả); xếp lại lớp để nhân vật nằm trên quả cầu như hình gốc.

## Kết quả verify
- `npm run build`: pass. `npm run lint`: 4 lỗi cũ (dashboard). `npm test`: 95/95 (89 cũ giữ nguyên).
- JS landing tải: 178,48 → 221,58 kB gzip (+43,1; raw 555,82 → 670,90 kB).
- Chromium 375/1440, có và không reduced motion: không tràn ngang, không lỗi JS; menu không đẩy nội dung; tìm dồn không sót hàng; hero trạng thái cuối trùng ảnh Task 3 từng pixel.
- Layout shift đo được chủ yếu do font swap (tối đa 0,008 khi tái hiện); một lần đo ra 0,044 ở 1440 reduced motion, chưa tái hiện được nguồn.

## Chưa kiểm
- BE thật, điện thoại thật, Safari/Firefox, trình đọc màn hình.
