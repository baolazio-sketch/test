/**
 * CMM v18 - Gemini + Google Calendar + tin Telegram có nút
 * DÁN VÀO PROJECT APPS SCRIPT CỦA CMM: thêm file mới, KHÔNG sửa code cũ (trừ 2 dòng nhỏ ở mục "NỐI VÀO").
 *
 * Luồng:
 *  1. Sếp giao việc (app hoặc Telegram) -> apiAddAI(text).
 *  2. Gemini tách thành từng việc, viết lại gọn, và đoán: quan trọng không, chắc không, giờ bắt đầu.
 *  3. Mỗi dòng đã viết lại được đưa cho apiAdd cũ xếp mục (logic cũ giữ nguyên).
 *  4. Việc QUAN TRỌNG + CHẮC CHẮN + có giờ  -> tự thêm Google Calendar (chuông nhắc trước 30 phút).
 *  5. Mọi việc đều có 1 tin Telegram xác nhận kèm nút:
 *        đã lên lịch      -> [❌ Bỏ lịch] [🗑 Hủy việc]
 *        chưa lên lịch    -> [📅 Báo vào lịch] (chỉ khi có giờ) [🗑 Hủy việc]
 *        đã có trong lịch -> tin ghi "đã có trong lịch, không thêm trùng"
 *  6. Gemini hết lượt / lỗi / trả sai -> dùng câu gốc cho apiAdd cũ, không mất việc.
 *
 * AN TOÀN LỊCH: code chỉ TẠO sự kiện mới và chỉ XÓA đúng sự kiện nó đã tạo (nhớ theo mã sự kiện).
 * Không đọc, không liệt kê, không sửa bất kỳ sự kiện nào khác trong lịch của sếp.
 *
 * SCRIPT PROPERTIES cần có (Project Settings > Script properties). KHÔNG ghi key vào code:
 *    GEMINI_API_KEY    key Google AI Studio (gói miễn phí)
 *    TELEGRAM_TOKEN    token bot (nếu bot cũ đang lưu tên khác thì sửa 2 hằng số bên dưới cho khớp)
 *    TELEGRAM_CHAT_ID  số chat của sếp. Nút chỉ nghe lệnh từ đúng chat này.
 *    GEMINI_MODEL      (tuỳ chọn) mặc định gemini-2.5-flash-lite, kiểm tra tên đúng trong AI Studio
 *    CAL_REMIND_MIN    (tuỳ chọn) nhắc trước bao nhiêu phút, mặc định 30
 *
 * NỐI VÀO (làm 1 lần):
 *  a) Trong hàm xử lý tin Telegram của bot cũ (doPost nhận update từ Telegram), thêm ở ĐẦU:
 *        if (update.callback_query) { cmmTelegramCallback_(update.callback_query); return ContentService.createTextOutput('ok'); }
 *     và chỗ bot cũ gọi apiAdd(text) cho tin nhắn của sếp thì đổi thành apiAddAI(text).
 *  b) Nếu doPost của app có danh sách hàm được phép gọi, thêm 'apiAddAI'.
 *  c) Lần đầu chạy, Google sẽ hỏi quyền Lịch (Calendar) và gửi yêu cầu ra ngoài: bấm Cho phép.
 */

var GEMINI_DEFAULT_MODEL = 'gemini-2.5-flash-lite';
var GEMINI_MAX_LINES = 8;
var GEMINI_MAX_CHARS = 1500;
var TZ = 'Asia/Ho_Chi_Minh';
var P_TOKEN = 'TELEGRAM_TOKEN', P_CHAT = 'TELEGRAM_CHAT_ID';
var KEEP_DAYS = 3;               // dọn dữ liệu nút bấm cũ hơn 3 ngày

// ---------- ĐIỂM VÀO ----------
function apiAddAI(text) {
  text = String(text == null ? '' : text);
  var items = null;
  try { items = geminiSplit_(text); } catch (e) { items = null; }
  if (!items || !items.length) {
    var d0 = apiAdd(text);
    tgSafe_(function () { tgConfirm_({ dong: text, quan_trong: false, chac_chan: false, bat_dau: '' }, d0, null); });
    return d0;
  }
  var d00 = safeData_(), canId = !!d00, before = idsOf_(d00);   // không đọc được danh sách thì KHÔNG đoán mã việc (tránh xóa nhầm)
  var last = null;
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    var d = apiAdd(it.dong);
    var after = idsOf_(d), fresh = [];
    for (var id in after) { if (!(id in before)) fresh.push(id); }
    var taskId = (canId && fresh.length === 1) ? fresh[0] : '';
    var isDup = canId && fresh.length === 0;
    before = after; last = d;
    var evId = '', calNote = '';
    if (it.quan_trong && it.chac_chan && it.bat_dau && !isDup) {
      var r = calAdd_(it.dong, it.bat_dau);
      evId = r.id || ''; calNote = r.note || '';   // note 'dup' = đã có sự kiện CMM tạo trước đó
    }
    var rec = { t: it.dong, s: it.bat_dau || '', task: taskId, ev: evId, at: Date.now() };
    tgSafe_(function () { tgConfirm_(it, d, rec, calNote, isDup); });
  }
  return last;
}

// ---------- GEMINI ----------
function geminiSplit_(text) {
  var props = PropertiesService.getScriptProperties();
  var key = props.getProperty('GEMINI_API_KEY');
  if (!key || !text.trim() || text.length > GEMINI_MAX_CHARS) return null;
  var model = props.getProperty('GEMINI_MODEL') || GEMINI_DEFAULT_MODEL;
  var now = Utilities.formatDate(new Date(), TZ, "EEEE dd/MM/yyyy HH:mm");
  var prompt =
    'Bạn là trợ lý ghi việc cho một người dùng Việt Nam. Bây giờ là ' + now + ' (giờ Việt Nam).\n' +
    'Đọc đoạn người dùng nói/gõ, tách thành từng việc riêng. Với mỗi việc trả về:\n' +
    '- dong: MỘT dòng ngắn tiếng Việt có dấu, kiểu "mai 9h họp với bên kho", "đón con 17h", ' +
    '"đóng tiền điện ngày 10 hằng tháng". Giữ nguyên tên người, công ty, số, link. Bỏ từ thừa như "nhắc tao", "ờ".\n' +
    '- quan_trong: true nếu là việc có hậu quả khi quên (họp, hẹn bác sĩ, hạn nộp, giờ bay, đưa đón con, thanh toán), ' +
    'false nếu là việc vặt (mua đồ ăn sáng, đi bơi, ăn trưa).\n' +
    '- chac_chan: true chỉ khi bạn chắc về quan_trong. Không chắc thì false.\n' +
    '- bat_dau: ngày giờ bắt đầu dạng yyyy-MM-ddTHH:mm giờ Việt Nam, CHỈ khi người dùng nói rõ cả ngày lẫn giờ ' +
    '(hoặc "chiều nay 4 giờ" thì lấy hôm nay). Không rõ thì để chuỗi rỗng. Giờ mơ hồ như "1 giờ" thì dựa theo việc ' +
    '(đi bơi, ăn trưa là 13h); vẫn không chắc thì để rỗng. Không bịa giờ.\n' +
    'Không bịa thêm việc. Tối đa ' + GEMINI_MAX_LINES + ' việc.\n\nĐoạn người dùng:\n"""' + text + '"""';
  var res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
    method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': key }, muteHttpExceptions: true,
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1, responseMimeType: 'application/json',
        responseSchema: { type: 'OBJECT', required: ['viec'], properties: { viec: { type: 'ARRAY', items: {
          type: 'OBJECT', required: ['dong', 'quan_trong', 'chac_chan', 'bat_dau'],
          properties: { dong: { type: 'STRING' }, quan_trong: { type: 'BOOLEAN' }, chac_chan: { type: 'BOOLEAN' }, bat_dau: { type: 'STRING' } } } } } }
      }
    })
  });
  if (res.getResponseCode() !== 200) { console.log('Gemini HTTP ' + res.getResponseCode()); return null; }   // 429 = hết lượt
  var body = JSON.parse(res.getContentText());
  var out = body.candidates && body.candidates[0] && body.candidates[0].content && body.candidates[0].content.parts && body.candidates[0].content.parts[0].text;
  if (!out) return null;
  var arr = JSON.parse(out).viec;
  if (!Array.isArray(arr)) return null;
  var list = [];
  arr.forEach(function (x) {
    var dong = String((x && x.dong) || '').trim();
    if (!dong || dong.length > 300) return;
    var bd = String((x && x.bat_dau) || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(bd)) bd = '';
    list.push({ dong: dong, quan_trong: x.quan_trong === true, chac_chan: x.chac_chan === true, bat_dau: bd });
  });
  return list.slice(0, GEMINI_MAX_LINES);
}

// ---------- LỊCH (chỉ tạo + xóa sự kiện của CMM) ----------
function calAdd_(title, startStr) {
  var start;
  try { start = Utilities.parseDate(startStr, TZ, "yyyy-MM-dd'T'HH:mm"); } catch (e) { return { note: 'giờ không đọc được' }; }
  var now = Date.now();
  if (start.getTime() < now - 5 * 60000) return { note: 'giờ đã qua nên chưa thêm lịch' };
  if (start.getTime() > now + 400 * 86400000) return { note: 'giờ quá xa nên chưa thêm lịch' };
  var dupKey = 'cmmE_' + Utilities.base64EncodeWebSafe(title + '|' + startStr).slice(0, 60);
  var props = PropertiesService.getScriptProperties();
  var old = props.getProperty(dupKey);
  if (old) return { note: 'dup', id: old.split('|')[0] };      // chỉ so với sự kiện CMM đã tạo, không đọc lịch của sếp
  var min = parseInt(props.getProperty('CAL_REMIND_MIN') || '30', 10) || 30;
  var ev = CalendarApp.getDefaultCalendar().createEvent(title, start, new Date(start.getTime() + 30 * 60000), { description: 'Tạo bởi CMM' });
  ev.removeAllReminders(); ev.addPopupReminder(min);
  props.setProperty(dupKey, ev.getId() + '|' + Date.now());
  return { id: ev.getId(), min: min };
}
function calRemove_(evId) {
  if (!evId) return false;
  try { var ev = CalendarApp.getEventById(evId); if (ev) { ev.deleteEvent(); return true; } } catch (e) {}
  return false;
}

// ---------- TELEGRAM ----------
function tgApi_(method, payload) {
  var tok = PropertiesService.getScriptProperties().getProperty(P_TOKEN);
  if (!tok) return null;
  var r = UrlFetchApp.fetch('https://api.telegram.org/bot' + tok + '/' + method, { method: 'post', contentType: 'application/json', muteHttpExceptions: true, payload: JSON.stringify(payload) });
  try { return JSON.parse(r.getContentText()); } catch (e) { return null; }
}
function tgSafe_(fn) { try { fn(); } catch (e) { console.log('Telegram loi: ' + e); } }   // Telegram hỏng không được làm mất việc
function whenText_(s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + ' ' + s.slice(11, 16) : ''; }
function kb_(key, hasCal, hasTime, hasTask) {
  var row = [];
  if (hasCal) row.push({ text: '❌ Bỏ lịch', callback_data: 'u|' + key });
  else if (hasTime) row.push({ text: '📅 Báo vào lịch', callback_data: 'c|' + key });
  if (hasTask) row.push({ text: '🗑 Hủy việc', callback_data: 'x|' + key });
  return { inline_keyboard: [row] };
}
function tgConfirm_(it, d, rec, calNote, isDup) {
  var chat = PropertiesService.getScriptProperties().getProperty(P_CHAT);
  if (!chat) return;
  var when = it.bat_dau ? ' (' + whenText_(it.bat_dau) + ')' : '';
  if (!rec) { tgApi_('sendMessage', { chat_id: chat, text: '✅ Đã ghi: ' + it.dong }); return; }
  if (isDup) { tgApi_('sendMessage', { chat_id: chat, text: 'ℹ️ Việc này đã có rồi nên em không ghi trùng: ' + it.dong }); return; }
  var txt, hasCal = !!rec.ev;
  if (calNote === 'dup' && hasCal) txt = '✅ Đã ghi: ' + it.dong + when + '\n📅 Đã có trong lịch, không thêm trùng.';
  else if (hasCal) txt = '✅ Đã ghi: ' + it.dong + when + '\n📅 Đã lên lịch, nhắc trước ' + (PropertiesService.getScriptProperties().getProperty('CAL_REMIND_MIN') || '30') + ' phút.';
  else txt = '✅ Đã ghi: ' + it.dong + when + (calNote && calNote !== 'dup' ? '\n(' + calNote + ')' : '') +
    (it.quan_trong && !it.chac_chan ? '\nEm chưa chắc việc này có quan trọng không, sếp quyết nhé.' : '');
  var key = Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  PropertiesService.getScriptProperties().setProperty('cmmI_' + key, JSON.stringify(rec));
  tgApi_('sendMessage', { chat_id: chat, text: txt, reply_markup: kb_(key, hasCal, !!it.bat_dau, !!rec.task) });
  tgPrune_();
}
// dọn dữ liệu nút bấm quá 3 ngày để khỏi đầy bộ nhớ
function tgPrune_() {
  var props = PropertiesService.getScriptProperties(), all = props.getProperties(), lim = Date.now() - KEEP_DAYS * 86400000;
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('cmmI_') === 0) { try { if (JSON.parse(all[k]).at < lim) props.deleteProperty(k); } catch (e) { props.deleteProperty(k); } }
    else if (k.indexOf('cmmE_') === 0 && parseInt(String(all[k]).split('|')[1], 10) < lim - 30 * 86400000) props.deleteProperty(k);
  });
}
// Gọi hàm này từ doPost của bot khi update có callback_query
function cmmTelegramCallback_(cb) {
  var props = PropertiesService.getScriptProperties();
  var chat = props.getProperty(P_CHAT);
  var from = cb && cb.message && cb.message.chat && String(cb.message.chat.id);
  if (!chat || from !== String(chat)) { tgSafe_(function () { tgApi_('answerCallbackQuery', { callback_query_id: cb.id, text: 'Không có quyền.' }); }); return; }   // chỉ nghe đúng chat của sếp
  var p = String(cb.data || '').split('|'), act = p[0], key = p[1];
  var raw = props.getProperty('cmmI_' + key);
  if (!raw) { tgApi_('answerCallbackQuery', { callback_query_id: cb.id, text: 'Tin này đã cũ (quá 3 ngày) nên em không xử lý được.' }); return; }
  var rec = JSON.parse(raw), msg = cb.message, text = msg.text || '', note = '';
  if (act === 'c') {
    if (!rec.ev) { var r = calAdd_(rec.t, rec.s); if (r.id) { rec.ev = r.id; note = '📅 Đã báo vào lịch.'; } else note = r.note === 'dup' ? '📅 Đã có trong lịch rồi.' : '⚠️ Chưa thêm được lịch: ' + (r.note || 'lỗi'); }
  } else if (act === 'u') {
    if (calRemove_(rec.ev)) { note = '❌ Đã bỏ lịch (việc nhắc vẫn còn).'; rec.ev = ''; props.deleteProperty('cmmE_' + Utilities.base64EncodeWebSafe(rec.t + '|' + rec.s).slice(0, 60)); }
    else note = '⚠️ Không tìm thấy sự kiện lịch để bỏ.';
  } else if (act === 'x') {
    calRemove_(rec.ev);
    if (rec.task) { try { apiXoa(rec.task); } catch (e) { note = '⚠️ Chưa xóa được việc: ' + e; } }
    if (!note) note = '🗑 Đã hủy việc' + (rec.ev ? ' và bỏ lịch.' : '.');
    props.deleteProperty('cmmI_' + key);
    tgApi_('editMessageText', { chat_id: chat, message_id: msg.message_id, text: text.split('\n')[0] + '\n' + note });
    tgApi_('answerCallbackQuery', { callback_query_id: cb.id, text: 'Xong' });
    return;
  }
  props.setProperty('cmmI_' + key, JSON.stringify(rec));
  tgApi_('editMessageText', { chat_id: chat, message_id: msg.message_id, text: text.split('\n')[0] + '\n' + note, reply_markup: kb_(key, !!rec.ev, !!rec.s, !!rec.task) });
  tgApi_('answerCallbackQuery', { callback_query_id: cb.id, text: 'Xong' });
}

// ---------- phụ ----------
function safeData_() { try { return apiData(); } catch (e) { return null; } }
function idsOf_(d) { var o = {}; if (d && d.groups) Object.keys(d.groups).forEach(function (k) { (d.groups[k] || []).forEach(function (t) { o[t.id] = k; }); }); return o; }
