// CMM - tram trung chuyen: Telegram -> tram nay -> Google Apps Script.
// Tram KHONG giu ma bot, KHONG luu tin nhan. Chi tra "ok" ngay cho Telegram roi chuyen tin sang cong CMM.
const CONG = 'https://script.google.com/macros/s/AKfycby7WagxE976qJQ7bkHw9rP2j48DUhQh5VCOfALtbcrvSzVx7mrQSMS65QVfA15RRsE/exec';

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (req.method !== 'POST' || u.pathname !== '/tg') return new Response('CMM');
    const k = u.searchParams.get('k') || '';
    if (!/^[a-f0-9]{64}$/.test(k)) return new Response('ok');      // sai dang khoa: bo qua
    const body = await req.text();
    if (body.length > 20000) return new Response('ok');
    ctx.waitUntil(chuyen(k, body));
    return new Response('ok');
  }
};

async function chuyen(k, body) {
  for (let i = 0; i < 2; i++) {                                   // loi mang thi thu lai 1 lan (CMM tu bo tin trung)
    try {
      const r = await fetch(CONG + '?tg=' + k, { method: 'POST', headers: { 'content-type': 'application/json' }, body, redirect: 'follow' });
      if (r.ok) return;
    } catch (e) {}
  }
}
