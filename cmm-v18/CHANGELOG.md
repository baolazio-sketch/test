# CMM - TÌNH TRẠNG THẬT (cập nhật 11/12/2026 09:45, do phiên có quyền vào Apps Script ghi)

ĐỌC PHẦN NÀY TRƯỚC. Phiên voice không vào được code bot nên các đoán bên dưới có chỗ sai.
- Bot Telegram CHẠY TRÊN Google Apps Script của sếp (project "CMM"), dữ liệu ở Google Sheet. Code bot KHÔNG nằm trong repo này.
- Bản đang chạy: Version 17 "gọn nhẹ" (11/12 09:42): cổng có khoá (triển khai "Anyone"), Telegram tự đẩy tin vào bot (webhook, có khoá riêng, chống tin trùng, tự quay về cách cũ nếu trục trặc), app tại cmm-v17/, ghép máy bằng /ghep.
- Tên khoá thật trong Script properties KHÁC với file apps-script-gemini.gs (bot dùng TOKEN, GEMINI_KEY, CHAT...). File apps-script-gemini.gs KHÔNG được dán: nó định nghĩa lại biến TZ (làm hỏng giờ), gọi AI 2 lần, gửi 2 tin xác nhận.
- Bot đã có sẵn: Gemini tách việc + hiểu ngữ cảnh + nghe ghi âm Telegram, nút xác nhận/hoàn tác, đổi giờ nhắc, báo trùng.
- Kế hoạch: Version 18 = gộp phần tốt của v18 (mic ghi âm gửi Gemini trong app, hàng chờ mất mạng, Google Calendar 2 chiều, chọn kênh báo, mức quan trọng) VÀO code bot thật. Làm ở phiên có quyền Apps Script, không dán file rời.

# CMM (Clean My Memory) - CHANGELOG và ghi chú cho AI đọc trước khi làm tiếp

Chủ repo (sếp Bảo) KHÔNG phải dev: giải thích tiếng Việt đơn giản, xưng "em", gọi "sếp". Chỗ nào chưa rõ thì hỏi lại, không tự ý sửa.
Bản test nằm ở repo `test`, thư mục riêng. CHƯA đưa vào repo chính, chỉ đưa khi sếp cho phép. Sau mỗi phần sửa phải gửi lại link test.
Link test: https://baolazio-sketch.github.io/test/cmm-v18/ (bản cũ: cmm-v17/, vỏ PWA: cmm-k7q4x/)

## Kiến trúc (để khỏi đoán lại)
- Giao diện: `cmm-v18/index.html` (một file, không thư viện ngoài), chạy trên GitHub Pages, có PWA (`sw.js`, `manifest.webmanifest`).
- Dữ liệu và logic xếp mục nằm ở Google Apps Script của sếp (KHÔNG nằm trong repo này, AI không vào được). Trang gọi Apps Script bằng fetch POST `{k, fn, a}` tới link `/exec`.
  Mã ghép thiết bị `cmmK` và link `cmmU` lưu trong localStorage, ghép bằng lệnh `/ghep` của bot Telegram. Trang không chứa key hay token nào.
- Các hàm Apps Script trang đang gọi: apiData, apiAdd, apiToggle, apiNote, apiDoi, apiSua, apiXoa. Hàm mới của v18: apiAddAI (file `apps-script-gemini.gs`, sếp phải tự dán).
- Chỗ lưu chung origin `baolazio-sketch.github.io`: mã ghép CMM nằm chung với các game test (đều của sếp). Khi CMM chuyển repo private riêng thì tách ra.

## v18 (11/12/2026) - bản test, chưa lên repo chính
Thêm (giao diện, trong index.html):
- Nút "🎙 Nói" trong khung nhập (bấm robot để mở). Dùng nhận giọng có sẵn của trình duyệt, tiếng Việt vi-VN. Chữ hiện vào ô để sửa, sếp bấm "Ghi việc" mới gửi. Mic KHÔNG tự gửi, KHÔNG nhảy sang Telegram.
  Mic lỗi (không cấp quyền, mất mạng, không nghe thấy, thiếu mic) đều có thông báo tiếng Việt, ô gõ chữ luôn dùng được. Trình duyệt không có mic thì ẩn nút.
- Hàng chờ khi mất mạng: việc gõ lúc mất mạng cất trong localStorage (`cmmQ`, tối đa 50 việc, mỗi việc 2000 ký tự), hiện khung cam "⏳ n việc đang chờ gửi". Tự gửi lại khi có mạng (sự kiện online), khi mở app, mỗi 60 giây nếu đang mở, hoặc bấm "Gửi ngay". App phải đang mở mới gửi.
- App gọi `apiAddAI` trước. Nếu Apps Script chưa có hàm đó (lỗi báo thiếu hàm) thì tự lùi về `apiAdd` cũ trong phiên đó (sessionStorage `cmmNoAI`). Nên app vẫn chạy khi sếp chưa dán file Gemini.
- Khi mất mạng mở app: hiện việc đã lưu trong máy và báo "đang mất mạng". Tên cache service worker: cmm-v18-1.
Thêm (Apps Script, file `apps-script-gemini.gs`, sếp phải dán vào project của sếp):
- Gemini (mặc định gemini-2.5-flash-lite, tên model cần sếp kiểm tra trong AI Studio) tách một câu thành nhiều việc, viết lại gọn đúng kiểu mà apiAdd cũ hiểu, rồi mỗi dòng đưa cho apiAdd cũ xếp mục. Logic xếp mục cũ giữ nguyên.
  Gemini cũng đoán: quan_trong, chac_chan, bat_dau (yyyy-MM-ddTHH:mm giờ VN). Hết lượt (HTTP 429), lỗi, trả sai định dạng, thiếu key: dùng câu gốc cho apiAdd cũ, không mất việc.
- Việc quan trọng + chắc chắn + có giờ: tự thêm Google Calendar cá nhân của sếp, chuông nhắc trước 30 phút (CAL_REMIND_MIN). Chống trùng. Chỉ TẠO sự kiện mới và chỉ XÓA đúng sự kiện CMM đã tạo (nhớ theo mã sự kiện). Không đọc, không liệt kê, không sửa sự kiện khác.
- Mọi việc (giao từ app hay Telegram) có một tin Telegram xác nhận kèm nút: Báo vào lịch / Bỏ lịch / Hủy việc. Nút chỉ nghe lệnh từ đúng TELEGRAM_CHAT_ID của sếp. Dữ liệu nút lưu 3 ngày rồi tự dọn.
- Mọi key (GEMINI_API_KEY, TELEGRAM_TOKEN, TELEGRAM_CHAT_ID) chỉ nằm trong Script properties, không bao giờ viết vào code hay repo.

Đã tự thử (Playwright + dịch vụ giả, KHÔNG phải máy thật): 4 cỡ màn hình (Fold mở 884x1104, Fold gập 360x800, iPhone Air 420x912, PC 1920x960), chế độ máy bay + gửi lại, mic giả với 4 trạng thái, lùi về apiAdd; 21 tình huống Calendar/Telegram/Gemini/chat lạ/trùng/Gemini hỏng/Telegram hỏng.
CHƯA thử: máy thật (Fold, iPhone), mic thật tiếng Việt, Apps Script thật, Telegram thật, Calendar thật.

## Việc sếp phải làm tay để v18 chạy đủ
1. Dán `apps-script-gemini.gs` vào Apps Script, đặt Script properties (GEMINI_API_KEY, TELEGRAM_TOKEN, TELEGRAM_CHAT_ID; tên khác thì sửa hằng số trong file).
2. Nối 2 dòng vào bot cũ (hướng dẫn ở đầu file .gs): gọi `cmmTelegramCallback_` khi có callback_query, và đổi chỗ bot gọi apiAdd thành apiAddAI. Thêm 'apiAddAI' vào danh sách hàm cho phép nếu doPost có danh sách.
3. Chạy thử một lần, cấp quyền Lịch.

## Quyết định và lý do (đừng làm ngược lại khi chưa hỏi sếp)
- Mic từng làm ở bản trước theo kiểu bấm robot thì nhảy sang Telegram, không dùng được, sếp đã yêu cầu gỡ (theo lời sếp; repo này không có changelog bản đó). Bản v18 làm lại: mic ngay trong khung nhập, không có đường nào ra Telegram.
- Không làm app cài thật: iPhone cần Apple Developer (hơn 90 đô/năm), trái nguyên tắc miễn phí. Giữ web app.
- iPhone: mic chạy trên Safari, app cài ra màn hình chính thường không chạy mic. Khi đó dùng ô gõ chữ.
- Không làm múi giờ riêng: nhắc theo giờ điện thoại, sếp tự quy đổi khi đi nước ngoài (sếp chốt, vì chỉ đi một lần).
- Web không tự đặt báo thức/chuông trên điện thoại khi mất mạng. Việc cực quan trọng lúc không mạng sếp đặt báo thức riêng.
- Nhận giọng của trình duyệt gửi giọng qua Google (Chrome/Samsung Internet) hoặc Apple (Safari). Sếp chấp nhận cho việc vặt, chuyện nội bộ Tiki thì gõ tay. Có ghi chú nhỏ dưới ô nhập.
- Không bỏ hạn chế 500 lượt/ngày của Gemini bậc miễn phí: sếp dùng dưới 100 lượt/ngày. Không dùng dịch vụ tốn phí.

## Nguyên tắc sếp đặt cho mọi dự án app (tóm tắt)
Hợp 4 màn hình/4 thiết bị; đánh giá khả thi trước khi làm; bảo mật tối đa (không token/key trong code, không lưu thông tin cá nhân); tự rà, tự thử, tự sửa lỗi trước khi gửi; luôn đề xuất cải tiến; phản bác đề xuất không khả thi; luôn nêu rủi ro; không rõ thì hỏi, không đụng dữ liệu cá nhân; bản test ở repo test và gửi link; ghi nhật ký phiên (giữ 3 ngày); tiết kiệm token; ưu tiên miễn phí. App công việc không dùng font 8-bit. Giao diện CMM: nền xanh rêu và be, font kiểu Apple semibold.

## Rủi ro và việc còn mở
- Chưa biết bot Telegram hiện chạy ở đâu (Apps Script hay chỗ khác). Nếu không ở Apps Script thì nút bấm Telegram chưa làm được; cần sếp cho biết trước khi sửa.
- Nếu bot cũ tự nhắn xác nhận thì sếp nhận 2 tin cho một việc.
- Gửi lại khi mạng chập chờn có thể ghi trùng một việc nếu Apps Script đã nhận trước đó (apiAdd cũ có báo trùng).
- Gemini đoán sai độ quan trọng: chỉ tự thêm lịch khi chắc chắn, còn lại để nút cho sếp.
- Đề xuất để dành: tin tóm tắt cuối ngày việc còn tồn qua Telegram.

## Lịch sử
- v18 (11/12/2026): như trên.
- v17 (11/12/2026 00:08): app trên GitHub Pages, icon mới, ghép bằng /ghep.
- cmm-k7q4x: trang vỏ PWA chuyển hướng tới web Apps Script (mở nhanh, safe-area, preconnect).
