# HANDOFF: Game xếp hình (cập nhật 2026-12-06 01:15, giờ VN)

## Trạng thái
- Đã build. Link: https://baolazio-sketch.github.io/test/ (Pages: main, root).
- File: index.html (toàn bộ game), server/index.js (online, thư viện ws), server/package.json.
- Chơi đơn: đã chạy thử tự động nhiều cỡ màn; link thật tải được ảnh Wikimedia.
- Online: đã thử 2 người trên server chạy nội bộ. CHƯA có server thật; hằng SERVER trong index.html đang trống.
- CHƯA thử cảm giác kéo thả trên iPhone thật.
- Chủ repo không phải dev: giải thích bằng tiếng Việt đơn giản. Đẩy code qua trình duyệt có sẵn của app Claude trên PC.

## Khác so với yêu cầu ban đầu
- Online dùng ws thay Colyseus; server chọn ảnh và phân thắng thua, còn cắt mảnh và chấm nối ở máy người chơi (không chống gian lận).
- Online chưa lọc ảnh mảng trơn.
- Chưa có chụm 2 ngón phóng to bàn ghép.

## Lỗi đã biết, cần sửa
- "Chủ đề" có thể hiện tên máy ảnh (vd "Taken with Canon EOS 6D"). Cần lọc thêm Taken with|Files|Uploaded ở cả index.html và server.
- Tải ảnh lần đầu có thể mất khoảng 10 giây (API Wikimedia).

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

## Tiếp theo
1. Chủ repo chơi thử trên iPhone và laptop, góp ý.
2. Sửa lỗi đã biết.
3. Tạo server Render, điền SERVER, thử online.
