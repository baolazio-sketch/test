# NHẬT KÝ PHIÊN — GAME XẾP HÌNH
> Đọc file này đầu tiên khi bàn về Xếp hình. Dạng: ngày: nội dung. Giữ ~3 ngày gần nhất, cũ hơn thì gộp vào mục "Tóm tắt trước đó".
> Mỗi lần đẩy bản mới (repo test hoặc sảnh chính) PHẢI thêm 1 dòng ở đây.

## Trạng thái hiện tại
- Bản test mới nhất: **v4.1-test** — https://baolazio-sketch.github.io/test/xep-hinh-v25/
- Sảnh chính (Game-Link-Ting, games/xep-hinh/): **v4.1** (đẩy 16/12 theo lệnh sếp; trước đó v4.0 đẩy 10/12 18:50 theo lệnh duyệt của sếp; trước đó v3.9), đẩy 10/12 theo lệnh sếp (client giống v3.9-test, HUB='../../'). Online vẫn dùng server cũ nên chỉ 7×7.
- Server online trên Render: vẫn chạy server cũ `server/index.js` (chỉ 7×7). Server mới nằm ở `xep-hinh-v25/server-moi/index.js` — CHƯA deploy, chờ sếp cho phép.
- Dữ liệu: chỉ lưu trên máy (localStorage). Sếp đã chốt KHÔNG làm database / Google Sheet.

## Nhật ký
- 2026-12-10 07:52: v3.8-test (phiên khác) — chọn cỡ bàn 7/8/9, solo 10 phút (7×7, tự nhân theo cỡ bàn), sửa chạm và kéo mảnh vượt rìa, chặn vuốt tải lại; thêm server-moi (người tạo phòng chọn cỡ bàn).
- 2026-12-10 10:10: v3.8.1-test — online: mỗi ván chỉ 1 bộ đếm ngược 3-2-1 (trước đây tin server đến dồn sẽ tạo nhiều bộ đếm chồng nhau, mở khóa kéo mảnh sớm). server-moi: chặn mã người chơi rỗng/lạ.
- 2026-12-10 10:45: v3.9-test — laptop/màn 1080p (cao dưới 1100px): khay mảnh chuyển sang DỌC BÊN PHẢI bàn ghép. Laptop 1366×768: bàn 355px → 604px (ô 9×9: 39px → 67px), mảnh trong khay ~53px. Màn 2K/4K và điện thoại giữ nguyên. Đã thử kéo mảnh khay → bàn chạy đúng.
- 2026-12-10 10:55: ĐÃ ĐẨY v3.9 lên sảnh chính (commit 68a87b8, phiên Claude Code; em chưa test máy thật, chỉ test giả lập 6 cỡ màn hình × 3 cỡ bàn, không lỗi).

- 2026-12-10 18:40: v4.0-test — kéo tay nắm ở mép trái/phải bàn ghép để chỉnh to nhỏ (min 60%, max theo chỗ còn lại của khay; chạm 2 lần = mặc định; lưu 1 con số tỉ lệ trên máy, key xephinh_bsize). Đã thử 6 cỡ màn hình × 2 cỡ bàn bằng giả lập: không chồng, không tràn, không lỗi JS. Chưa thử cảm ứng thật. Giờ 7×7 10 phút + bù giờ 5 phút + đếm ngược đã có từ v3.8, không đổi.
- 2026-12-10 18:50: sếp duyệt v4.0 → đã đẩy lên sảnh chính (HUB='../../'). Game Xe đón học sinh: sếp bảo BỎ, đã dừng.
- 2026-12-16 13:05: v4.1 (đẩy thẳng sảnh chính theo lệnh sếp, sau đó đồng bộ repo test) — thêm nút "Tải ảnh offline" ở màn hình chính: bấm 1 lần lúc có mạng để lưu 30 ảnh Wikimedia vào máy (dùng được cho 7×7, 8×8, 9×9). Không bỏ ảnh vào repo (mạng sandbox không tải được Wikimedia, và tránh phình repo). Test giả lập có ảnh giả, chưa thử Wikimedia thật.

## Việc còn chờ
- Sếp chơi thử v3.9 trên laptop thật, nhất là 9×9.
- Deploy server-moi (cần sếp cho phép).
- Chưa sửa (ưu tiên thấp): bố cục gọn khi màn cảm ứng nhưng trình duyệt báo chuột (DeX); tai thỏ iPhone khi xoay ngang.
