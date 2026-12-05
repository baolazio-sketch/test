// Server online 1 vs 1: 1 phòng cố định, tối đa 2 người, giữ ván trong bộ nhớ tạm
import http from 'node:http';
import { WebSocketServer } from 'ws';

const TOTAL = 48, LIMIT = 15 * 60e3, GRACE = 60e3, COUNT = 3000;
const API = process.env.IMG_API || 'https://commons.wikimedia.org/w/api.php';
let players = [], phase = 'lobby', round = 0, img = null, seed = 0, startsAt = 0, endsAt = 0, winner = null, reason = null, timer = null;
const seen = [];
// chỉ nhận kết nối từ trang game (chặn web lạ dùng ké server)
const ALLOW = (process.env.ALLOW_ORIGINS || 'https://baolazio-sketch.github.io').split(',').map(x => x.trim());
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
function broadcast() {
  for (const me of players) {
    if (me.ws.readyState !== 1) continue;
    me.ws.send(JSON.stringify({
      t: 'state', phase, reason, round, img, seed, startsAt, endsAt, now: Date.now(),
      winner: winner === null ? null : winner === 'draw' ? 'draw' : winner === me.id ? 'you' : 'other',
      players: players.map(p => ({ you: p === me, ready: p.ready, pct: p.pct, online: p.ws.readyState === 1 }))
    }));
  }
}
function end(w, why) { clearTimeout(timer); phase = 'over'; winner = w; reason = why; players.forEach(p => p.ready = false); broadcast(); }
function timeUp() {
  const [a, b] = [...players].sort((x, y) => y.pct - x.pct);
  end(!a || (b && a.pct === b.pct) ? 'draw' : a.id, 'time');
}
async function start() {
  phase = 'loading'; winner = null; reason = null; broadcast();
  try { img = await pickImage(); } catch (e) { console.error(e.message); phase = 'lobby'; players.forEach(p => p.ready = false); return broadcast(); }
  if (players.length < 2) { phase = 'lobby'; return broadcast(); }
  round = Date.now(); seed = Math.random() * 1e9 | 0; startsAt = Date.now() + COUNT; endsAt = startsAt + LIMIT;
  players.forEach(p => { p.pct = 0; p.ready = false; });
  phase = 'play'; clearTimeout(timer); timer = setTimeout(timeUp, endsAt - Date.now()); broadcast();
}
function remove(p) {
  players = players.filter(x => x !== p);
  if (phase === 'play' && players.length === 1) return end(players[0].id, 'left');
  if (phase !== 'loading') { phase = 'lobby'; players.forEach(x => x.ready = false); clearTimeout(timer); }
  broadcast();
}

export function createServer(port = process.env.PORT || 2567) {
  const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json' }); res.end('{"ok":true}'); });
  const wss = new WebSocketServer({ server, maxPayload: 1024, verifyClient: ({ origin }) => okOrigin(origin) });
  wss.on('connection', ws => {
    let me = null, t0 = Date.now(), n = 0;
    ws.on('error', () => {});
    ws.on('message', raw => {
      if (Date.now() - t0 > 1000) { t0 = Date.now(); n = 0; }
      if (++n > 20) return ws.close(); // gửi dồn dập: ngắt
      let m; try { m = JSON.parse(raw); } catch { return; }
      if (m?.t === 'join' && !me) {
        const id = String(m.id || '').slice(0, 40);
        me = players.find(p => p.id === id);
        if (me) { clearTimeout(me.drop); me.ws = ws; }
        else if (players.length >= 2) return ws.send('{"t":"full"}');
        else players.push(me = { id, ws, ready: false, pct: 0 });
        return broadcast();
      }
      if (!me || !players.includes(me) || me.ws !== ws) return;
      if (m.t === 'leave') remove(me);
      else if (m.t === 'ready' && (phase === 'lobby' || phase === 'over')) {
        if (phase === 'over') phase = 'lobby';
        me.ready = true;
        players.length === 2 && players.every(p => p.ready) ? start() : broadcast();
      } else if (m.t === 'pct' && phase === 'play' && Date.now() >= startsAt) {
        me.pct = Math.max(0, Math.min(TOTAL, m.v | 0));
        me.pct === TOTAL ? end(me.id, 'full') : broadcast();
      }
    });
    ws.on('close', () => {
      if (!me || me.ws !== ws || !players.includes(me)) return;
      const p = me; p.drop = setTimeout(() => remove(p), GRACE); broadcast();
    });
  });
  server.listen(port);
  return server;
}
if (process.argv[1]?.endsWith('index.js')) createServer();
