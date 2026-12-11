# CMM - nhật ký phiên (giữ 3 ngày gần nhất, cũ hơn thì xóa)

- 11/12/2026: (chi tiết đầy đủ xem CHANGELOG.md) CMM v18 test. Thêm mic tiếng Việt trong khung nhập (chữ hiện để sửa rồi mới ghi), hàng chờ khi mất mạng (cất trong máy, có mạng tự gửi), file apps-script-gemini.gs (Gemini tách việc + đoán quan trọng, tự thêm Google Calendar nhắc trước 30 phút, tin Telegram xác nhận có nút Báo vào lịch / Bỏ lịch / Hủy việc). Chưa nối vào repo chính. Sếp cần: dán file vào Apps Script, đặt Script properties (GEMINI_API_KEY, TELEGRAM_TOKEN, TELEGRAM_CHAT_ID), thêm 2 dòng nối vào bot cũ, cấp quyền Lịch.
  - Chưa làm: chuông nhắc đúng giờ khi mất mạng (web không làm được), thử trên máy thật.
