# NHẬT KÝ PHIÊN — GAME XẾP HÌNH
> Đọc file này đầu tiên khi bàn về Xếp hình. Dạng: ngày: nội dung. Giữ ~3 ngày gần nhất, cũ hơn thì gộp vào mục "Tóm tắt trước đó".
> Mỗi lần đẩy bản mới (repo test hoặc sảnh chính) PHẢI thêm 1 dòng ở đây.

## Trạng thái hiện tại
- Bản test mới nhất: **v3.9-test** — https://baolazio-sketch.github.io/test/xep-hinh-v25/
- Sảnh chính (Game-Link-Ting, games/xep-hinh/): vẫn là **v3.7**, CHƯA cập nhật.
- Server online trên Render: vẫn chạy server cũ `server/index.js` (chỉ 7×7). Server mới nằm ở `xep-hinh-v25/server-moi/index.js` — CHƯA deploy, chờ sếp cho phép.
- Dữ liệu: chỉ lưu trên máy (localStorage). Sếp đã chốt KHÔNG làm database / Google Sheet.

## Nhật ký
- 2026-12-10 07:52: v3.8-test (phiên khác) — chọn cỡ bàn 7/8/9, solo 10 phút (7×7, tự nhân theo cỡ bàn), sửa chạm và kéo mảnh vượt rìa, chặn vuốt tải lại; thêm server-moi (người tạo phòng chọn cỡ bàn).
- 2026-12-10 10:10: v3.8.1-test — online: mỗi ván chỉ 1 bộ đếm ngược 3-2-1 (trước đây tin server đến dồn sẽ tạo nhiều bộ đếm chồng nhau, mở khóa kéo mảnh sớm). server-moi: chặn mã người chơi rỗng/lạ.
- 2026-12-10 10:45: v3.9-test — laptop/màn 1080p (cao dưới 1100px): khay mảnh chuyển sang DỌC BÊN PHẢI bàn ghép. Laptop 1366×768: bàn 355px → 604px (ô 9×9: 39px → 67px), mảnh trong khay ~53px. Màn 2K/4K và điện thoại giữ nguyên. Đã thử kéo mảnh khay → bàn chạy đúng.

## Việc còn chờ
- Sếp chơi thử v3.9 trên laptop thật, nhất là 9×9.
- Deploy server-moi (cần sếp cho phép).
- Đưa bản test lên sảnh chính khi sếp duyệt: điền HUB, cập nhật VDATE.
- Chưa sửa (ưu tiên thấp): bố cục gọn khi màn cảm ứng nhưng trình duyệt báo chuột (DeX); tai thỏ iPhone khi xoay ngang.
