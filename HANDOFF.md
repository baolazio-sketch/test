# HANDOFF: Game xếp hình (cập nhật 2026-12-06 03:00, giờ VN)

## Trạng thái: phiên bản v2.1 (06/12/2026)
- Link: https://baolazio-sketch.github.io/test/ (Pages: main, root). Menu và Hướng dẫn hiện dòng "Phiên bản v2.1 · cập nhật 06/12/2026" để biết đã lên bản mới chưa.
- File: index.html (toàn bộ game), server/index.js (online, thư viện ws), server/package.json.
- v2.0 = bản cập nhật lớn: bố cục mới theo ảnh mẫu, đồng hồ và thanh % có màu, popup kết thúc 2 phần (trạng thái trên, thống kê dưới).
- v2.1: màn hình chính mới (nút Chơi 1 mình, Online, Cách chơi, Kỷ lục, Âm thanh, "← Sảnh game"), màn chờ tải có thanh chạy + capybara + cách chơi nhanh.
- Luật mới: chỉ đặt 2 mảnh sát nhau khi khớp hình (lồi gặp lõm, phẳng gặp phẳng); sai thì mảnh nháy đỏ và bật về.
- Kéo mảnh theo mọi hướng; khay cuộn bằng nút ◀ ▶ hoặc vuốt khoảng trống. Cầm mảnh: viền xanh neon. Ghép đúng: viền xanh lá. Bàn ghép có chấm giữa mỗi ô trống.
- Tải ảnh nhanh hơn: ảnh 960px, tải ngầm sẵn đúng 1 ảnh kế tiếp (chỉ trong bộ nhớ, không lưu xuống máy).
- Nút "← Sảnh game": hằng HUB trong index.html, để trống = hiện thông báo; khi đưa vào Game-giai-tri thì điền đường dẫn trang sảnh.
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
- v2.1 thêm kiểm: kéo ngang lên bàn, chặn lệch hình, khớp hình sai ảnh không dính, nút cuộn, CSP thật không chặn game, server chặn trang lạ.
- Test bằng Playwright với API Wikimedia giả; bộ lọc chủ đề trên dữ liệu Wikimedia thật mới chỉ thử trên giả.

## Bảo mật (v2.1)
- Không cookie, không tài khoản, không mật khẩu, không thông tin cá nhân. localStorage chỉ giữ ván đang chơi, id ảnh đã xem, 5 kỷ lục; sessionStorage giữ 1 mã ngẫu nhiên cho online.
- Trang có Content-Security-Policy: chỉ tải ảnh từ *.wikimedia.org (ảnh thu nhỏ nằm ở thumb.wikimedia.org), chỉ gọi API commons.wikimedia.org và server wss; không gửi referrer.
- Server chỉ nhận kết nối từ https://baolazio-sketch.github.io (và localhost khi test); thêm trang khác bằng biến môi trường ALLOW_ORIGINS. Gửi quá 20 tin/giây là bị ngắt. Tin tối đa 1 KB.
- Tham số ?server= chỉ nhận dạng ws:// hoặc wss://.
- Mọi chữ lấy từ Wikimedia đều được lọc HTML trước khi hiện.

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
- Đếm ngược 15 phút. Cầm mảnh: viền xanh neon. Ghép đúng: viền xanh lá.
- Chơi đơn: nút "Đổi ảnh" reset đồng hồ, đếm số lần.
- Online: tối đa 2 người, 1 phòng, thanh % hai bên, 60 giây vào lại.
- F5 chơi tiếp, không cookie. Không public, không thống kê.
- Kết thúc: thời gian, số lần đổi, ảnh, link gốc, chủ đề, tóm tắt tối đa 30 chữ (tiếng Anh giữ nguyên). Thua: "Bạn đã dừng bước".
- Duyệt xong mới đưa vào Game-giai-tri (hub/games-registry.js). Không sửa game cũ.

## Lịch sử phiên bản
- v1.0 (06/12/2026): bản đầu, chơi đơn và online cơ bản.
- v2.0 (06/12/2026): bố cục mới, đồng hồ/thanh màu, popup kết thúc mới, kỷ lục 5 ván tốt nhất, lọc chủ đề máy ảnh, lý do kết thúc online.
- v2.1 (06/12/2026): màn hình chính, màn chờ tải capybara, luật khớp hình, kéo mọi hướng + nút cuộn khay, viền neon/xanh lá, chấm ô bàn, tải sẵn 1 ảnh, bảo mật (CSP, chặn origin lạ, giới hạn tin).

## Tiếp theo
1. Chủ repo chơi thử trên iPhone và laptop, góp ý.
2. Tạo server Render, điền SERVER, thử online.
3. Sửa lỗi đã biết, duyệt xong mới đưa vào Game-giai-tri (điền HUB).
