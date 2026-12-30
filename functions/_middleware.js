// Khóa cả trang bằng mật khẩu, chạy trên Cloudflare Pages. Mật khẩu nằm ở biến MAT_KHAU trong cài đặt Cloudflare, KHÔNG ghi vào đây.
// Chưa đặt MAT_KHAU (hoặc ngắn dưới 10 ký tự) thì khóa hết, không ai vào được.
const TEN = 'ting_vao', NGAY = 180, ma = new TextEncoder();
const MO = /^\/hub\/(manifest\.webmanifest|anh\/app-[\w-]+\.png)$/; // máy tải hai thứ này không kèm đăng nhập khi cài app: chỉ có tên và biểu tượng

const ky = async (khoa, chu) => {
  const k = await crypto.subtle.importKey('raw', ma.encode(khoa), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, ma.encode(chu)))].map((x) => x.toString(16).padStart(2, '0')).join('');
};
const bang = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i % (b.length || 1)); return d === 0; };

const trang = (loi) => new Response(`<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Trang riêng</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;background:#140a3f;color:#fff;font:17px/1.5 system-ui,sans-serif;padding:20px;text-align:center}form{display:grid;gap:12px;width:min(300px,86vw)}input,button{font:inherit;padding:13px;border-radius:12px;border:0}button{background:#fbbf24;color:#1a1033;font-weight:700}p{margin:0;color:#ffb3bf;min-height:1.5em}</style></head>
<body><form method="post"><label for="mk">Trang riêng, nhập mật khẩu</label><input id="mk" name="mk" type="password" autocomplete="current-password" required autofocus><button>Vào</button><p>${loi}</p></form></body></html>`,
{ status: 401, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer' } });

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url), mk = env.MAT_KHAU ?? '';
  if (mk.length < 10) return new Response('Trang đang khóa: chưa đặt MAT_KHAU.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (request.method === 'GET' && MO.test(url.pathname)) return next();

  const [han = '', chuKy = ''] = (request.headers.get('Cookie') ?? '').split(/;\s*/).find((c) => c.startsWith(`${TEN}=`))?.slice(TEN.length + 1).split('.') ?? [];
  if (/^\d{13}$/.test(han) && +han > Date.now() && bang(await ky(mk, `vao|${han}`), chuKy)) {
    const r = await next(), moi = new Response(r.body, r);
    moi.headers.set('Cache-Control', 'private, no-cache'); moi.headers.set('X-Robots-Tag', 'noindex'); // đừng để máy chủ trung gian giữ bản sao
    return moi;
  }

  if (request.method === 'POST') {
    let nhap = ''; try { nhap = String((await request.formData()).get('mk') ?? ''); } catch { /* không phải form của trang này */ }
    if (nhap && bang(await ky(mk, 'so'), await ky(nhap, 'so'))) {
      const den = String(Date.now() + NGAY * 864e5);
      return new Response(null, { status: 303, headers: { Location: url.href, 'Cache-Control': 'no-store', 'Set-Cookie': `${TEN}=${den}.${await ky(mk, `vao|${den}`)}; Path=/; Max-Age=${NGAY * 86400}; HttpOnly; Secure; SameSite=Lax` } });
    }
    await new Promise((r) => setTimeout(r, 1000)); // sai thì bắt chờ, dò mật khẩu chậm lại
    return trang('Sai mật khẩu, thử lại.');
  }
  return trang('');
}
