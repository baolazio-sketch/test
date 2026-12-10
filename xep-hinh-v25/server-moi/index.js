// Server online 1 vs 1: mỗi game 1 phòng cố định (xep = Xếp hình, rot = Rót nước), tối đa 2 người, giữ ván trong bộ nhớ tạm
import http from 'node:http';
import { WebSocketServer } from 'ws';

const LIMIT = 15 * 60e3, GRACE = 60e3, COUNT = 3000;
const API = process.env.IMG_API || 'https://commons.wikimedia.org/w/api.php';
// minMs: thời gian nhanh nhất có thể xong ván. Tiến độ người chơi báo lên chỉ được tính dần theo thời gian (chống gửi số giả để thắng ngay)
const CFG = { xep: { total: 48, img: true, minMs: 45e3 }, rot: { total: 8, img: false, minMs: 15e3 } };
const IDLE = 5 * 60e3, MAX_PER_IP = 4, NEW_PER_MIN = 30;
const ipConn = new Map(), ipNew = new Map();
const ipOf = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
const newRoom = game => ({ game, n: 7, total: CFG[game].total, img: null, players: [], phase: 'lobby', round: 0, seed: 0, startsAt: 0, endsAt: 0, winner: null, reason: null, timer: null });
const rooms = { xep: newRoom('xep'), rot: newRoom('rot') };
const seen = [];
// chỉ nhận kết nối từ trang game (chặn web lạ dùng ké server)
const ALLOW = (process.env.ALLOW_ORIGINS || 'https://baolazio-sketch.github.io,https://gamelinkting.pages.dev').split(',').map(x => x.trim());
const okOrigin = o => ALLOW.includes(o) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o || '');
const BAD_CAT = /featured|quality|valued|picture of the day|pictures|potd|cc-|license|gfdl|self-published|taken with|uploaded|photographs by|photos by|images by|files |media |pages |wiki|\bpd\b|created with|supported by|lossless|with coordinates|location|camera|lens|exif|panorama|stitched|edited|retouched|^\d{4}$/i;

const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
async function pickImage() {
  const q = new URLSearchParams({ action: 'query', format: 'json', generator: 'search', gsrnamespace: 6, gsrlimit: 20, gsrsort: 'random', gsrsearch: 'incategory:"Featured pictures on Wikimedia Commons" filetype:bitmap', prop: 'imageinfo', iiprop: 'url|size|extmetadata', iiurlwidth: 1280, iiextmetadatalanguage: 'vi' });
  const res = await fetch(API + '?' + q, { headers: { 'User-Agent': 'xep-hinh-test/1.0 (github.com/baolazio-sketch/test)' } });
  const pages = Object.values((await res.json()).query.pages).sort(() => Math.random() - .5);
  for (const pg of pages) {
    const i = pg.imageinfo?.[0]; if (!i || seen.includes(pg.pageid)) continue;
    const x = i.extmetadata || {}, cats = x.Categories?.value || '', ar = i.width / i.height;
    if (ar < .7 || ar > 1.7 || /nude|nudity|erotic|corpse|execution/i.test(cats + pg.title)) continue;
    seen.unshift(pg.pageid); seen.length = Math.min(seen.length, 60);
    const words = strip(x.ImageDescription?.value).split(' ');
    return {
      url: i.thumburl, page: i.descriptionurl, name: pg.title.replace(/^File:|\.\w+$/g, ''),
      author: strip(x.Artist?.value).slice(0, 80) || 'Không rõ', license: strip(x.LicenseShortName?.value),
      topic: cats.split('|').map(c => c.replace(/_/g, ' ').trim()).find(c => c && c.length < 60 && !BAD_CAT.test(c)) || '',
      desc: words.slice(0, 30).join(' ') + (words.length > 30 ? '…' : '')
    };
  }
  throw new Error('no image');
}
function broadcast(R) {
  const { players, phase, reason, round, img, seed, startsAt, endsAt, winner } = R, n = R.game === 'xep' ? R.n : undefined;
  for (const me of players) {
    if (me.ws.readyState !== 1) continue;
    me.ws.send(JSON.stringify({
      t: 'state', game: R.game, n, phase, reason, round, img, seed, startsAt, endsAt, now: Date.now(),
      winner: winner === null ? null : winner === 'draw' ? 'draw' : winner === me.id ? 'you' : 'other',
      players: players.map(p => ({ you: p === me, ready: p.ready, pct: p.pct, online: p.ws.readyState === 1 }))
    }));
  }
}
// tính tiến độ: không vượt quá mức có thể đạt được theo thời gian đã chơi
function apply(R) {
  if (R.phase !== 'play') return;
  const cap = Math.floor((Date.now() - R.startsAt) / (CFG[R.game].minMs * (R.total / CFG[R.game].total) / R.total));
  let changed = false;
  for (const p of R.players) { const v = Math.max(0, Math.min(p.rep || 0, cap)); if (v !== p.pct) { p.pct = v; changed = true; } }
  const w = R.players.find(p => p.pct === R.total);
  if (w) return end(R, w.id, 'full');
  if (changed) broadcast(R);
}
function end(R, w, why) { clearTimeout(R.timer); clearInterval(R.tick); R.phase = 'over'; R.winner = w; R.reason = why; R.players.forEach(p => p.ready = false); broadcast(R); }
function timeUp(R) {
  const [a, b] = [...R.players].sort((x, y) => y.pct - x.pct);
  end(R, !a || (b && a.pct === b.pct) ? 'draw' : a.id, 'time');
}
async function start(R) {
  R.phase = 'loading'; R.winner = null; R.reason = null; broadcast(R);
  if (CFG[R.game].img) {
    try { R.img = await pickImage(); } catch (e) { console.error(e.message); R.phase = 'lobby'; R.players.forEach(p => p.ready = false); return broadcast(R); }
  }
  if (R.players.length < 2) { R.phase = 'lobby'; return broadcast(R); }
  R.round = Date.now(); R.seed = Math.random() * 1e9 | 0; R.startsAt = Date.now() + COUNT; R.endsAt = R.startsAt + (R.game === 'xep' ? Math.round(15 * R.n * R.n / 49) * 60e3 : LIMIT);
  R.players.forEach(p => { p.pct = 0; p.rep = 0; p.ready = false; });
  R.phase = 'play'; clearTimeout(R.timer); R.timer = setTimeout(() => timeUp(R), R.endsAt - Date.now()); clearInterval(R.tick); R.tick = setInterval(() => apply(R), 1000); broadcast(R);
}
function remove(R, p) {
  R.players = R.players.filter(x => x !== p);
  if (R.phase === 'play' && R.players.length === 1) return end(R, R.players[0].id, 'left');
  if (R.phase !== 'loading') { R.phase = 'lobby'; R.players.forEach(x => x.ready = false); clearTimeout(R.timer); clearInterval(R.tick); }
  broadcast(R);
}

export function createServer(port = process.env.PORT || 2567) {
  const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('{"ok":true}'); });
  const wss = new WebSocketServer({ server, maxPayload: 1024, verifyClient: ({ origin, req }) => {
    if (!okOrigin(origin)) return false;
    // giới hạn theo IP: tối đa 4 kết nối cùng lúc, 30 kết nối mới mỗi phút
    const ip = ipOf(req), now = Date.now(), hist = (ipNew.get(ip) || []).filter(t => now - t < 60e3);
    if ((ipConn.get(ip) || 0) >= MAX_PER_IP || hist.length >= NEW_PER_MIN) return false;
    hist.push(now); ipNew.set(ip, hist); return true;
  } });
  wss.on('connection', (ws, req) => {
    let me = null, R = null, t0 = Date.now(), n = 0, last = Date.now();
    const ip = ipOf(req); ipConn.set(ip, (ipConn.get(ip) || 0) + 1);
    // vào rồi mà không tham gia phòng trong 10 giây, hoặc treo ở sảnh quá 5 phút: ngắt để không giữ chỗ
    const idle = setInterval(() => {
      if (!me && Date.now() - last > 10e3) return ws.close();
      if (me && R && R.phase !== 'play' && Date.now() - last > IDLE) { remove(R, me); ws.close(); }
    }, 5e3);
    ws.on('error', () => {});
    ws.on('message', raw => {
      if (Date.now() - t0 > 1000) { t0 = Date.now(); n = 0; }
      if (++n > 20) return ws.close(); // gửi dồn dập: ngắt
      let m; try { m = JSON.parse(raw); } catch { return; }
      last = Date.now();
      if (m?.t === 'join' && !me) {
        const id = String(m.id || '').slice(0, 40);
        if (!/^[a-z0-9]{4,40}$/i.test(id)) return ws.close(); // chặn id rỗng / lạ (game thật luôn gửi id ngẫu nhiên)
        R = rooms[m.game === 'rot' ? 'rot' : 'xep'];
        me = R.players.find(p => p.id === id);
        if (me) { clearTimeout(me.drop); me.ws = ws; }
        else if (R.players.length >= 2) return ws.send('{"t":"full"}');
        else R.players.push(me = { id, ws, ready: false, pct: 0 });
        return broadcast(R);
      }
      if (!me || !R.players.includes(me) || me.ws !== ws) return;
      if (m.t === 'leave') remove(R, me);
      else if (m.t === 'size' && R.game === 'xep' && (R.phase === 'lobby' || R.phase === 'over') && R.players[0] === me && [7, 8, 9].includes(m.n | 0)) {
        // chỉ người tạo phòng (người vào đầu tiên) được đổi cỡ bàn 7×7 / 8×8 / 9×9; đổi thì mọi người phải bấm Sẵn sàng lại
        R.n = m.n | 0; R.total = R.n * R.n - 1; if (R.phase === 'over') R.phase = 'lobby';
        R.players.forEach(p => p.ready = false); broadcast(R);
      }
      else if (m.t === 'ready' && (R.phase === 'lobby' || R.phase === 'over')) {
        if (R.phase === 'over') R.phase = 'lobby';
        me.ready = true;
        R.players.length === 2 && R.players.every(p => p.ready) ? start(R) : broadcast(R);
      } else if (m.t === 'pct' && R.phase === 'play' && Date.now() >= R.startsAt) {
        me.rep = Math.max(0, Math.min(R.total, m.v | 0));
        apply(R);
      }
    });
    ws.on('close', () => {
      clearInterval(idle);
      const c = (ipConn.get(ip) || 1) - 1; c > 0 ? ipConn.set(ip, c) : ipConn.delete(ip);
      if (!me || me.ws !== ws || !R.players.includes(me)) return;
      const p = me; p.drop = setTimeout(() => remove(R, p), GRACE); broadcast(R);
    });
  });
  server.listen(port);
  return server;
}
if (process.argv[1]?.endsWith('index.js')) createServer();
