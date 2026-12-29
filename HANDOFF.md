# HANDOFF: Game xếp hình (cập nhật 2026-12-06 03:00, giờ VN)

> CMM (Clean My Memory) là dự án khác, nằm ở thư mục `cmm-v18/`. Ghi chú CMM không để ở kho công khai này, hỏi chủ dự án.

## Trạng thái: phiên bản v2.4 (06/12/2026)
- Link: https://baolazio-sketch.github.io/test/ (Pages: main, root). Menu và Hướng dẫn hiện dòng "Phiên bản v2.4 · cập nhật 06/12/2026" để biết đã lên bản mới chưa.
- File: index.html (toàn bộ game), server/index.js (online, thư viện ws), server/package.json.
- v2.0 = bản cập nhật lớn: bố cục mới theo ảnh mẫu, đồng hồ và thanh % có màu, popup kết thúc 2 phần (trạng thái trên, thống kê dưới).
- v2.1: màn hình chính mới (nút Chơi 1 mình, Online, Cách chơi, Kỷ lục, Âm thanh, "← Sảnh game"), màn chờ tải có thanh chạy + capybara + cách chơi nhanh.
- Luật mới: chỉ đặt 2 mảnh sát nhau khi khớp hình (lồi gặp lõm, phẳng gặp phẳng); sai thì mảnh nháy đỏ và bật về.
- Kéo mảnh theo mọi hướng; khay cuộn bằng nút ◀ ▶ hoặc vuốt khoảng trống. Cầm mảnh: viền xanh neon. Ghép đúng: viền xanh lá. Bàn ghép có chấm giữa mỗi ô trống.
- Tải ảnh nhanh hơn: ảnh 960px, tải ngầm sẵn đúng 1 ảnh kế tiếp (chỉ trong bộ nhớ, không lưu xuống máy).
- Nút "← Sảnh game": hằng HUB trong index.html, để trống = hiện thông báo; khi đưa vào Game-giai-tri thì điền đường dẫn trang sảnh.
- Online: server thật trên Render, service "xep-hinh-test" (gói Free $0, Singapore), địa chỉ wss://xep-hinh-test.onrender.com, đã điền vào hằng SERVER trong index.html. Đã thử thật 2 tab: vào phòng, sẵn sàng, cùng ảnh, % đối thủ cập nhật, thắng/thua đúng, người thứ 3 thấy "Phòng đầy".
- Render: Root Directory server, Build npm install, Start npm start, tự deploy khi có commit đổi thư mục server/. Service bóng chuyền "Game-giai-tri-1" để nguyên.
- Gói Free: ngủ sau 15 phút không ai chơi, lần đầu vào mất khoảng 1 phút để thức (game có báo). 750 giờ chạy/tháng dùng chung cho cả tài khoản, server ngủ thì không tính giờ.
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

## v2.3 - v2.4
- Mọi nút bấm, chip, nhãn dùng font 8-bit VT323. Chữ nhỏ đổi từ Inter sang Inconsolata 700/800 (dễ đọc trên màn nhỏ, hợp phong cách retro). Nền xanh dương + lưới pixel mờ.
- Màn hình chính: robot pixel nói câu thoại trong khung pixel (chữ 8-bit nghiêng). 4 ô 2x2 bằng nhau, bấm ra ghi chú (7×7 mảnh, 15 phút, nguồn ảnh Wikimedia, Đấu 1 vs 1).
- Màn chờ tải chỉ hiện nếu chờ quá 0,35 giây (ảnh đã tải sẵn thì vào thẳng).
- Phòng chờ online: 2 ô Bạn/Đối thủ (đang chờ, đã vào, sẵn sàng), 3 bước, nút "📤 Mời bạn" (điện thoại: bảng chia sẻ Zalo/Messenger; máy tính: tự chép link).

## v2.2
- Sửa lỗi: về màn hình chính khi đang chơi thì mảnh ghép vẫn hiện và bị nút đè (mảnh có visibility riêng; màn hình chính trong suốt). Giờ màn hình chính phủ kín, mảnh ẩn theo khung game.
- Menu ☰ trong game: Chơi tiếp, Cách chơi, Về màn hình chính (giữ ván, chỉ chơi 1 mình), Chịu thua (hiện bảng kết quả thua), Thoát game (bỏ ván, xóa lưu). Online: chịu thua/thoát = rời phòng.
- Font (v2.2, đã đổi ở v2.4): tiêu đề và số dùng VT323 (8-bit, đủ dấu tiếng Việt) có bóng 3D; chữ nhỏ dùng Inter 700/800. Tải từ cdn.jsdelivr.net bản ghim @fontsource 5.3.0, chỉ tải phần latin/latin-ext/vietnamese. Các font 8-bit khác (Pixelify Sans, Jersey 10, Tiny5, Sixtyfour) thiếu chữ có dấu như ế, ộ, ư nên không dùng.
- Mở lại link: ván chưa xong thì vào tiếp; ván đã thua/thắng/thoát thì đã xóa lưu, về màn hình chính.

## Bảo mật (v2.1)
- Không cookie, không tài khoản, không mật khẩu, không thông tin cá nhân. localStorage chỉ giữ ván đang chơi, id ảnh đã xem, 5 kỷ lục; sessionStorage giữ 1 mã ngẫu nhiên cho online.
- Trang có Content-Security-Policy: font chỉ từ cdn.jsdelivr.net; chỉ tải ảnh từ *.wikimedia.org (ảnh thu nhỏ nằm ở thumb.wikimedia.org), chỉ gọi API commons.wikimedia.org và server wss; không gửi referrer.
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

## Tạo lại server online nếu cần (Render, gói Free)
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
- v2.4 (06/12/2026): robot + khung thoại, 4 ô ghi chú, phòng chờ có nút Mời bạn, chữ nhỏ Inconsolata, màn tải chỉ hiện khi chậm.
- v2.3 (06/12/2026): nút bấm font 8-bit, câu thoại, nền xanh lưới pixel.
- v2.2 (06/12/2026): sửa lỗi màn hình chính lộ game, nút Chịu thua / Thoát game, font 8-bit VT323 3D + Inter đậm.
- v2.1 (06/12/2026): màn hình chính, màn chờ tải capybara, luật khớp hình, kéo mọi hướng + nút cuộn khay, viền neon/xanh lá, chấm ô bàn, tải sẵn 1 ảnh, bảo mật (CSP, chặn origin lạ, giới hạn tin).

## Tiếp theo
1. Chủ repo chơi thử trên iPhone và laptop, góp ý.
2. Chơi online thật với bạn, góp ý.
3. Sửa lỗi đã biết, duyệt xong mới đưa vào Game-giai-tri (điền HUB).
