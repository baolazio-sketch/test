# NHẬT KÝ PHIÊN — XE ĐÓN HỌC SINH (game mới, kiểu Bus Jam)
> Dạng: ngày: nội dung. Giữ ~3 ngày gần nhất. Mỗi lần đẩy bản mới PHẢI thêm 1 dòng ở đây.

## Trạng thái
- 2026-12-10 18:50: sếp bảo BỎ game này, dừng phát triển. File vẫn còn trong repo test, chờ sếp quyết xóa hay giữ.
- Bản test: https://baolazio-sketch.github.io/test/xe-don-hoc-sinh/ (v0.1-test). CHƯA đăng ký vào sảnh test hay sảnh chính; nút "← Sảnh game" trỏ ../sanh-test/.
- Một file index.html, không thư viện ngoài, chỉ tải font VT323 từ cdn.jsdelivr.net (không có font thì dùng font hệ thống). Không lưu dữ liệu nào (kể cả số màn), không cookie.

## Luật đã làm
- Hàng học sinh ở cổng trường, mỗi bạn một màu + ký hiệu (● ▲ ■ ★ ◆ ♥) cho người khó phân biệt màu.
- Bãi xe nhiều xe 2/4/6/10 chỗ. Chạm xe đưa ra bến đón (3 bến, từ màn 26 còn 2). Học sinh đầu hàng tự lên xe cùng màu; không có xe hợp và bến đã đầy thì ra ghế chờ (4-5 ghế); ghế chờ đầy = thua. Xe đầy tự chạy đi. Không đồng hồ.
- 30 màn tăng dần (2→6 màu, 3→16 xe). Mỗi màn được bộ giải kiểm tra là giải được. Nút ↻ làm lại, 💡 gợi ý 3 lần/màn (dùng bộ giải), ☰ chọn màn.

## Nhật ký
- 2026-12-10 18:55: v0.1-test dựng lần đầu. Thử giả lập 5 cỡ màn (iPhone, Fold ngoài/trong, laptop, 4K): bố cục không chồng, chơi hết màn 12 bằng click thật đều thắng; thử thua, làm lại, chọn màn, gợi ý, xoay màn giữa ván: không lỗi JS. 30 màn sinh dưới 80ms mỗi màn.

## Việc còn chờ
- Sếp chơi thử trên máy thật (cảm ứng, độ khó, tốc độ hoạt ảnh).
- Chưa có âm thanh. Chưa đăng ký vào sảnh (chờ sếp duyệt).
- Màn 1-9 khá dễ (người chơi bấm bừa vẫn thắng), từ màn 11 trở đi mới khó.
