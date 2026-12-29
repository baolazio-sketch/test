// Nút "Cài về máy" và bảng hướng dẫn. Điện thoại mở bằng trình duyệt thì bảng tự bật, mỗi ngày tối đa một lần
// (nhớ giờ bật ở localStorage "glt-moi-cai", game Chốt Chặn Cuối cũng đọc để khỏi mời trùng). Không gửi gì đi.
(function () {
  'use strict';
  var nut = document.getElementById('cai'), bang = document.getElementById('cai-bang');
  if (!nut || !bang) return;
  var ua = navigator.userAgent, moi = null;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), android = /Android/.test(ua);
  var daCai = navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui'].some(function (m) { return matchMedia('(display-mode:' + m + ')').matches; });
  if (daCai) return; // đang chạy trong app đã cài: giữ nút ẩn
  nut.hidden = false;

  // Trình duyệt nằm trong app chat. Zalo và app lạ còn được bắt bằng dấu hiệu chung: Android có "; wv)", iPhone thiếu "Safari/"
  var APP = [[/Zalo/i, 'Zalo'], [/Messenger|MessengerForiOS|FB_IAB\/Orca|FB_IAB\/MESSENGER/i, 'Messenger'], [/FBAN|FBAV|FB_IAB/, 'Facebook'], [/Instagram/, 'Instagram'], [/TikTok|musical_ly|Bytedance/i, 'TikTok'], [/Telegram/i, 'Telegram']];
  var app = (APP.filter(function (a) { return a[0].test(ua); })[0] || [])[1] || '';
  var trong = !!app || (android && /; wv\)/.test(ua)) || (ios && !/Safari\//.test(ua));
  var khac = !trong && ios && /CriOS|FxiOS|EdgiOS|OPiOS|OPT\//.test(ua); // iPhone nhưng không phải Safari

  var Y = '#fde047', C = '#22d3ee', M = '#4c3fb0', T = '#c7d2fe';
  var chu = function (x, y, s, f, o) { return '<text x="' + x + '" y="' + y + '" fill="' + (f || T) + '" ' + (o || '') + '>' + s + '</text>'; };
  var hop = function (x, y, w, h, r, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2"' : '') + '/>'; };
  var khung = function (s) { return '<svg viewBox="0 0 160 100" aria-hidden="true">' + hop(1, 1, 158, 98, 10, '#0b0626', M) + s + '</svg>'; };
  var chiaSe = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5H1v9h10V5H9M6 10V0M3 3l3-3 3 3"/></g>'; };
  var cong = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round"><rect width="12" height="12" rx="3"/><path d="M6 3v6M3 6h6"/></g>'; };
  var taiVe = function (x, y, c) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 0v8M3 5l3 3 3-3M0 12h12"/></g>'; };
  var cham = function (x, y, doc, c) { return [0, 5, 10].map(function (d) { return '<circle cx="' + (doc ? x : x + d) + '" cy="' + (doc ? y + d : y) + '" r="1.7" fill="' + c + '"/>'; }).join(''); };
  var icon = function (x, y, w) { return '<image href="./anh/app-192.png" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '"/>'; };
  var dong = function (y, w) { return hop(16, y, w, 5, 2.5, '#ffffff22'); };

  var MAY = {
    iphone: { ten: 'iPhone', tb: 'Safari', buoc: [
      [khung(hop(62, 12, 86, 44, 8, '#1d1557') + hop(66, 16, 78, 18, 5, '#3a2f00', Y) + chiaSe(72, 18, Y) + chu(90, 29, 'Chia sẻ', '#fff') + hop(72, 43, 50, 5, 2.5, '#ffffff22') + hop(12, 70, 104, 20, 10, '#1d1557') + chu(24, 84, 'hub test') + '<circle cx="134" cy="80" r="12" fill="#3a2f00" stroke="' + Y + '" stroke-width="2"/>' + cham(129, 80, 0, Y)),
        'Bấm <b>•••</b> cạnh thanh địa chỉ, chọn <b>Chia sẻ</b>', 'Thấy sẵn nút ô vuông có mũi tên lên thì bấm luôn nút đó.'],
      [khung(dong(14, 70) + dong(28, 96) + hop(8, 42, 144, 24, 6, '#3a2f00', Y) + cong(16, 48, Y) + chu(36, 58, 'Thêm vào MH chính', '#fff') + dong(76, 84)),
        'Kéo xuống, chọn <b>Thêm vào Màn hình chính</b>', ''],
      [khung(chu(12, 22, 'Hủy') + hop(108, 8, 44, 21, 10, '#3a2f00', Y) + chu(130, 22, 'Thêm', '#fff', 'text-anchor="middle"') + icon(12, 38, 24) + chu(44, 54, 'Ting TEST', '#fff') + hop(12, 72, 100, 5, 2.5, '#ffffff22') + hop(122, 67, 28, 16, 8, '#22c55e') + '<circle cx="142" cy="75" r="6" fill="#fff"/>'),
        'Bấm <b>Thêm</b> là xong', 'Cứ để bật mục Mở dưới dạng ứng dụng web.']
    ], ghi: 'Nên cài trước rồi hãy chơi: điểm và tiến trình trong app lưu riêng, không lấy từ Safari qua.' },
    android: { ten: 'Android', tb: 'Chrome', buoc: [
      [khung(hop(10, 10, 116, 20, 10, '#1d1557') + chu(22, 24, 'hub test') + '<circle cx="142" cy="20" r="12" fill="#3a2f00" stroke="' + Y + '" stroke-width="2"/>' + cham(142, 15, 1, Y) + dong(46, 90) + dong(60, 120) + dong(74, 70)),
        'Bấm <b>⋮</b> ở góc trên bên phải', ''],
      [khung(dong(14, 70) + dong(28, 96) + hop(8, 42, 144, 24, 6, '#3a2f00', Y) + taiVe(16, 48, Y) + chu(36, 58, 'Cài đặt và tạo lối tắt', '#fff', 'font-size="10"') + dong(76, 84)),
        'Chọn <b>Cài đặt và tạo lối tắt</b>', 'Có máy ghi là Thêm vào màn hình chính.'],
      [khung(hop(12, 12, 136, 76, 10, '#1d1557') + icon(24, 22, 26) + chu(58, 39, 'Ting TEST', '#fff') + hop(84, 60, 56, 21, 10, '#3a2f00', Y) + chu(112, 74, 'Cài đặt', '#fff', 'text-anchor="middle"')),
        'Bấm <b>Cài đặt</b> là xong', '']
    ], ghi: '' }
  };
  var chon = android ? 'android' : 'iphone', q = function (s) { return bang.querySelector(s); };

  function ve() {
    var m = MAY[chon], la = (ios && chon === 'iphone') || (android && chon === 'android');
    bang.querySelectorAll('[data-may]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.may === chon)); });
    var chan = la && (trong || khac);
    q('.cb-chan').hidden = !chan;
    if (chan) q('.cb-chan p').innerHTML = (trong ? 'Đang mở trong <b>' + (app || 'app khác') + '</b> nên chưa cài được.' : 'Trên iPhone, cài bằng <b>Safari</b> là dễ nhất.') + ' Sao chép link, mở <b>' + m.tb + '</b> rồi dán vào.';
    q('.cb-ngay').hidden = !moi || trong || (ios || (android && chon !== 'android'));
    q('.cb-ngay').textContent = android ? 'CÀI NGAY' : 'CÀI LÊN MÁY TÍNH NÀY';
    q('.cb-buoc').hidden = android && !q('.cb-ngay').hidden;
    q('.cb-buoc').innerHTML = m.buoc.map(function (b, i) { return '<li>' + b[0] + '<div><i>' + (i + 1) + '</i><p>' + b[1] + (b[2] ? '<small>' + b[2] + '</small>' : '') + '</p></div></li>'; }).join('');
    q('.cb-ghi').textContent = m.ghi; q('.cb-ghi').hidden = !m.ghi;
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); moi = e; if (bang.open) ve(); });
  addEventListener('appinstalled', function () { moi = null; nut.hidden = true; if (bang.open) bang.close(); });
  nut.addEventListener('click', function () { ve(); bang.showModal(); q('h2').focus(); });
  bang.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (e.target === bang || (b && b.classList.contains('cb-dong'))) return bang.close();
    if (!b) return;
    if (b.dataset.may) { chon = b.dataset.may; ve(); }
    if (b.classList.contains('cb-ngay')) { var p = moi; moi = null; p.prompt(); p.userChoice.then(ve, ve); }
    if (b.classList.contains('cb-chep')) chep(b);
  });
  // Mời cài: ít người để ý cái nút ở góc
  var nho = { doc: function () { try { return +localStorage.getItem('glt-moi-cai') || 0; } catch (e) { return Date.now(); } }, ghi: function () { try { localStorage.setItem('glt-moi-cai', Date.now()); } catch (e) { /* trình duyệt chặn lưu */ } } };
  if ((ios || android) && Date.now() - nho.doc() > 864e5) setTimeout(function () {
    if (bang.open || document.hidden) return;
    var p = document.createElement('p'); p.className = 'cb-loi'; p.textContent = 'Chơi trên web thì thanh địa chỉ hay che nút. Cài thành app là toàn màn hình, miễn phí, không cần kho ứng dụng.';
    q('.cb-dau').after(p); q('h2').textContent = 'CÀI THÀNH APP ĐỂ CHƠI';
    nho.ghi(); ve(); bang.showModal(); q('h2').focus();
  }, 900);
  function chep(b) {
    var link = location.origin + location.pathname, xong = function (ok) { b.textContent = ok ? 'ĐÃ CHÉP ✓' : 'GIỮ VÀO LINK ĐỂ CHÉP'; q('.cb-link').hidden = ok; setTimeout(function () { b.textContent = 'SAO CHÉP LINK'; }, 2500); };
    q('.cb-link').textContent = link;
    var tay = function () { var t = document.createElement('textarea'), ok = false; t.value = link; t.readOnly = true; bang.appendChild(t); t.select(); t.setSelectionRange(0, 999); try { ok = document.execCommand('copy'); } catch (e) { /* trình duyệt chặn */ } t.remove(); xong(ok); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(function () { xong(true); }, tay); else tay();
  }
})();
