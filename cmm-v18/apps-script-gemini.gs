/**
 * CMM v18 - Gemini xếp việc (DÁN VÀO PROJECT APPS SCRIPT CỦA CMM, thêm file mới, đừng sửa code cũ)
 *
 * Cách hoạt động:
 *  - Trang CMM gọi apiAddAI(text) thay cho apiAdd(text).
 *  - Gemini chỉ VIẾT LẠI + TÁCH câu sếp nói thành các dòng gọn, đúng kiểu code cũ đã hiểu
 *    ("mai 9h họp", "đón con 17h", "đóng tiền điện ngày 10 hằng tháng"), rồi mỗi dòng
 *    được đưa cho apiAdd cũ xử lý. Nghĩa là: không đụng logic xếp mục cũ, ít rủi ro.
 *  - Hết lượt miễn phí / lỗi mạng / Gemini trả sai định dạng  =>  tự dùng nguyên văn câu gốc
 *    cho apiAdd cũ. Sếp không bao giờ mất việc.
 *
 * Key Gemini: KHÔNG viết vào code. Vào Project Settings > Script properties, thêm
 *    GEMINI_API_KEY = (key lấy ở Google AI Studio, gói miễn phí)
 *    GEMINI_MODEL   = (tuỳ chọn) tên model nhẹ, ví dụ gemini-2.5-flash-lite. Xem tên đúng trong AI Studio.
 *
 * Nếu hàm doPost của CMM có danh sách hàm được phép gọi, thêm 'apiAddAI' vào danh sách đó.
 */

var GEMINI_DEFAULT_MODEL = 'gemini-2.5-flash-lite';
var GEMINI_MAX_LINES = 8;      // một câu nói tối đa tách ra 8 việc
var GEMINI_MAX_CHARS = 1500;   // câu quá dài thì bỏ qua Gemini cho đỡ tốn lượt

function apiAddAI(text) {
  text = String(text == null ? '' : text);
  var lines = null;
  try {
    lines = geminiSplit_(text);
  } catch (e) {
    lines = null;            // lỗi bất kỳ => dùng cách cũ
  }
  if (!lines || !lines.length) return apiAdd(text);

  var last = null;
  for (var i = 0; i < lines.length; i++) {
    last = apiAdd(lines[i]);
    // nếu cmm báo trùng/lỗi cho một dòng thì vẫn thử tiếp các dòng sau
  }
  return last;
}

function geminiSplit_(text) {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('GEMINI_API_KEY');
  if (!key || !text.trim() || text.length > GEMINI_MAX_CHARS) return null;
  var model = props.getProperty('GEMINI_MODEL') || GEMINI_DEFAULT_MODEL;

  var now = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', "EEEE dd/MM/yyyy HH:mm");
  var prompt =
    'Bạn là trợ lý ghi việc cho một người dùng Việt Nam. Hôm nay là ' + now + ' (giờ Việt Nam).\n' +
    'Nhiệm vụ: đọc đoạn người dùng nói/gõ, tách thành từng việc riêng, mỗi việc viết lại thành MỘT dòng ngắn, ' +
    'tiếng Việt có dấu, theo đúng kiểu mẫu sau (giờ viết dạng 9h, 17h30, 13h):\n' +
    '  "mai 9h họp với bên kho"\n  "đón con 17h"\n  "đóng tiền điện ngày 10 hằng tháng"\n  "thứ sáu gửi báo cáo cho sếp Hùng"\n' +
    'Quy tắc: giữ nguyên tên người, tên công ty, số, link. Không bịa thêm việc, không bịa giờ. ' +
    'Nếu người dùng không nói giờ thì không thêm giờ. Giờ mơ hồ như "1 giờ" thì dựa vào việc ' +
    '(đi bơi, ăn trưa => 13h; dậy sớm, bay => sáng) và nếu vẫn không chắc thì giữ nguyên chữ người dùng nói. ' +
    'Bỏ các từ thừa như "nhắc tao", "nhắc em", "à", "ờ". Tối đa ' + GEMINI_MAX_LINES + ' việc.\n' +
    'Chỉ trả về JSON dạng {"viec":["dòng 1","dòng 2"]}.\n\nĐoạn người dùng:\n"""' + text + '"""';

  var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
  var res = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': key },
    muteHttpExceptions: true,
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: { viec: { type: 'ARRAY', items: { type: 'STRING' } } },
          required: ['viec']
        }
      }
    })
  });
  var code = res.getResponseCode();
  if (code !== 200) {          // 429 = hết lượt miễn phí, 4xx/5xx khác = lỗi
    console.log('Gemini HTTP ' + code);
    return null;
  }
  var body = JSON.parse(res.getContentText());
  var out = body.candidates && body.candidates[0] && body.candidates[0].content &&
            body.candidates[0].content.parts && body.candidates[0].content.parts[0].text;
  if (!out) return null;
  var arr = JSON.parse(out).viec;
  if (!Array.isArray(arr)) return null;
  arr = arr.map(function (x) { return String(x || '').trim(); })
           .filter(function (x) { return x.length > 0 && x.length <= 300; })
           .slice(0, GEMINI_MAX_LINES);
  return arr.length ? arr : null;
}
