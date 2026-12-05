# HANDOFF: Game xếp hình (2026-12-06, giờ VN)

## Trạng thái
- Mới chốt yêu cầu. CHƯA viết code. CHỈ build khi chủ repo nhắn "build".
- Đẩy code qua trình duyệt có sẵn của app Claude trên PC.
- Chủ repo không phải dev: giải thích bằng tiếng Việt đơn giản.

## Phạm vi
- Không public. Làm ở repo thử này, duyệt xong mới đưa vào Game-giai-tri (hub/games-registry.js).
- Không sửa game cũ, không đụng server bóng chuyền. Không thống kê, không màn nhập mã.
- Làm trọn chơi đơn và online rồi mới giao.

## Luật chơi
- 7x7 = 49 mảnh có khớp, không xoay, 48 mối nối. Không xem mẫu, không gợi ý.
- Đếm ngược 15 phút, luôn hiện.
- Ghép đúng: khung xanh dương neon quanh cụm, lóe nhẹ rồi giữ viền mảnh.
- Trạng thái: "Đã nối x/48 · còn y cụm · z%".
- Ảnh ngẫu nhiên mỗi ván từ ảnh chọn lọc Wikimedia Commons; hạn chế lặp; loại ảnh mảng trơn lớn.

## Chơi 1 mình (không cần server)
- Nút "Đổi ảnh": hỏi lại nếu đang ghép dở, reset 15:00, đếm số lần đổi.

## Online 1v1
- Tối đa 2 người, 1 phòng cố định, 1 link. Cùng ảnh, cùng kiểu xáo; thanh % hai bên.
- "Sẵn sàng", đếm 3-2-1, "Đấu lại". Người thứ ba thấy "Phòng đầy".
- Đạt 100% trước thắng; hết giờ thì % cao hơn thắng. Mất kết nối: 60 giây vào lại.
- Server chọn ảnh, cắt mảnh, chấm đúng sai (Colyseus; server thử riêng trên Render).
- PC nhà làm server: để sau (Tailscale Funnel).

## F5 / lưu ván
- Không cookie. Lưu vài KB ở trình duyệt: link ảnh, vị trí mảnh, giờ kết thúc, số lần đổi.
- Chỉ 1 ván, xong thì xóa. F5 không reset đồng hồ. Online: server giữ trong bộ nhớ tạm.

## Giao diện
- Nền xanh đậm, font rõ, bàn ghép vuông, khay xếp theo ô (lấy mảnh ra thì ô để trống).
- Màn dọc: đồng hồ/nút, thanh %, bàn, khay vuốt ngang. Cạnh bàn = min(rộng - 16, 56% cao).
- PC: trạng thái trái, bàn giữa, khay phải.
- Kéo thả mượt; mảnh đang kéo phóng nhẹ, nổi trên ngón tay; gần đúng tự hút.
- Mobile: chặn cuộn/zoom trang; khay vuốt ngang, bàn chụm để phóng.

## Bảng kết quả
- Hoàn thành: thời gian. Thua hoặc hết giờ: "Bạn đã dừng bước" kèm %.
- Số lần đổi ảnh, ảnh đầy đủ, tên, tác giả, link gốc.
- Chủ đề + tóm tắt 2-3 dòng, tối đa 30 chữ; chỉ có tiếng Anh thì giữ, không dịch.
- Nút "Chơi ván mới". Thông tin ảnh chỉ hiện sau khi kết thúc.

## Quy ước
- Sau mỗi bước, cập nhật file này và đẩy cùng code.

## Tiếp theo
- Chờ "build": chơi đơn, rồi online, rồi thử trên iPhone và laptop.
