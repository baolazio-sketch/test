# HANDOFF: Game xếp hình (cập nhật 2026-12-06 02:00, giờ VN)

## Trạng thái: phiên bản v2.0 (06/12/2026)
- Link: https://baolazio-sketch.github.io/test/ (Pages: main, root). Menu và Hướng dẫn hiện dòng "Phiên bản v2.0 · cập nhật 06/12/2026" để biết đã lên bản mới chưa.
- File: index.html (toàn bộ game), server/index.js (online, thư viện ws), server/package.json.
- v2.0 = bản cập nhật lớn: bố cục mới theo ảnh mẫu, đồng hồ và thanh % có màu, popup kết thúc 2 phần (trạng thái trên, thống kê dưới).
- Online: đã thử 2 người trên server chạy nội bộ. CHƯA có server thật; hằng SERVER trong index.html đang để trống.
- CHƯA thử cảm giác kéo thả trên iPhone thật.
- Chủ repo không phải dev: giải thích bằng tiếng Việt đơn giản. Đẩy code qua trình duyệt có sẵn của app Claude trên PC.

## Bố cục tự chọn theo khung (hàm layout)
- Rộng (từ 900px và đủ chỗ): cột trái (4 ô số, "Kỷ lục của bạn" hoặc "Đang đua", hướng dẫn), giữa là dải "Đã nối x/48 · còn y cụm | 7×7 | Tiến độ z%", bàn ghép viền neon, khay mảnh nằm DƯỚI bàn, trải hết chiều ngang.
- Dọc (cao >= 0.9 rộng): bàn ghép trên, khay dưới, cuộn ngang nếu không đủ chỗ.
- Ngang thấp (điện thoại xoay ngang): bàn ghép bên trái, bảng + khay bên phải; hiện nhắc "Xoay dọc để mảnh to hơn" (tắt được, tự ẩn sau 10 giây).
- Đổi bố cục khi xoay có animation 0.3 giây; đang kéo thì huỷ kéo. Mảnh đã ghép giữ nguyên.
- Đồng hồ: xanh trên 5 phút, vàng 2 đến 5 phút, đỏ nhấp nháy dưới 2 phút, kèm thanh mảnh co dần.

## Kiểm thử đã chạy (v2.0)
- 11 cỡ khung (iPhone 16, SE, Android, iPhone ngang, iPad dọc/ngang, laptop 1366x650 và 1366x768, PC 1920x960, cửa sổ thấp/hẹp): không chồng mảnh, không tràn khung.
- Xoay dọc/ngang giữ mảnh đã ghép. F5 giữ ván. Popup thắng/thua chạy. Online 2 máy: popup kết quả và % đối thủ chạy. Không lỗi JS.
- Test bằng Playwright với API Wikimedia giả; bộ lọc chủ đề trên dữ liệu Wikimedia thật mới chỉ thử trên giả.

## Khác so với yêu cầu ban đầu
- Online dùng ws thay Colyseus; server chọn ảnh và phân thắng thua, còn cắt mảnh và chấm nối ở máy người chơi (không chống gian lận).
- Online chưa lọc ảnh mảng trơn.
- Chưa có chụm 2 ngón phóng to bàn ghép.

## Lỗi/hạn chế đã biết
- Mảnh trong khay khá nhỏ trên laptop thấp (1366x650, ô khay khoảng 43px).
- Tải ảnh lần đầu có thể mất khoảng 10 giây (API Wikimedia).
- Server miễn phí Render ngủ sau 15 phút rảnh; lần đầu thức mất khoảng 1 phút.

## Tạo server online (Render, gói Free)
1. New > Web Service > repo test.
2. Root Directory: server. Build: npm install. Start: npm start. Region: Singapore.
3. Lấy URL, sửa trong index.html: const SERVER = 'wss://TEN-SERVICE.onrender.com';
4. Không đụng service bóng chuyền.

## Yêu cầu đã chốt
- 7x7 = 49 mảnh có khớp, không xoay, 48 mối nối. Không xem mẫu, không gợi ý.
- Đếm ngược 15 phút. Ghép đúng: khung xanh dương neon.
- Chơi đơn: nút "Đổi ảnh" reset đồng hồ, đếm số lần.
- Online: tối đa 2 người, 1 phòng, thanh % hai bên, 60 giây vào lại.
- F5 chơi tiếp, không cookie. Không public, không thống kê.
- Kết thúc: thời gian, số lần đổi, ảnh, link gốc, chủ đề, tóm tắt tối đa 30 chữ (tiếng Anh giữ nguyên). Thua: "Bạn đã dừng bước".
- Duyệt xong mới đưa vào Game-giai-tri (hub/games-registry.js). Không sửa game cũ.

## Lịch sử phiên bản
- v1.0 (06/12/2026): bản đầu, chơi đơn và online cơ bản.
- v2.0 (06/12/2026): bố cục mới, đồng hồ/thanh màu, popup kết thúc mới, kỷ lục 5 ván tốt nhất, lọc chủ đề máy ảnh, lý do kết thúc online.

## Tiếp theo
1. Chủ repo chơi thử trên iPhone và laptop, góp ý.
2. Tạo server Render, điền SERVER, thử online.
3. Sửa lỗi đã biết, duyệt xong mới đưa vào Game-giai-tri.
