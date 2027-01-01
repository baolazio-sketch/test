// Tu sinh boi scripts/pwa.mjs, khong sua tay.
const FILES = {"assets/index-Bg2a5HYP.js":"157fcabc00","assets/index-BGGnjIUG.css":"3cf202776f","assets/saira-latin-ext-wdth-normal-3Ba4ICIc.woff2":"b2494ed894","assets/saira-latin-wdth-normal-X2eA-qfZ.woff2":"d5f1ee1ce8","assets/saira-vietnamese-wdth-normal-Dabr_kLY.woff2":"11ba665a57","characters/bich_lan_moi.glb":"d2d761b5e8","characters/chuong_phong_moi.glb":"009e573480","characters/huyen_am_moi.glb":"642dc1ba60","characters/huyet_dao_moi.glb":"4c2999c59c","characters/kiem_vu_moi.glb":"a10ca51236","characters/lang_van_moi.glb":"6de1e2adb1","characters/loi_chan_moi.glb":"c2f2e76329","characters/ngo_khong.glb":"b65f641933","characters/pha_quan_moi.glb":"af04a79039","characters/phi_hong.glb":"cc3b363b48","characters/phi_hong_nguoi.glb":"2fb14a61fc","characters/phong_ho.glb":"33a2104b13","characters/thuy_nguyet_moi.glb":"39ea662d8b","characters/tran_son_moi.glb":"10b1fe9bd5","characters/tuyet_anh_moi.glb":"d0d12f2623","characters/viem_long_moi.glb":"ef379d3d78","effects/ban.webp":"f16ec650b9","effects/chat_da.webp":"345bc5735b","effects/chat_gach.webp":"55db225f43","effects/chat_go.webp":"dab22d4299","effects/cong_am.glb":"c92d0169c9","effects/cong_tang.glb":"cdbe81bafb","effects/dragon.glb":"1de4fb8f85","effects/et_lua.webp":"ce96086cc7","effects/et_no.webp":"545c27bdc5","effects/et_set.webp":"8b60c32e05","effects/hon.webp":"a1df7c05f7","effects/hon_no.webp":"6150bf1725","effects/ho_ly.glb":"7be9a16749","effects/khoi.webp":"1c34eeaa63","effects/lua.webp":"5e92dfb8e0","effects/lua_day.webp":"ee6b2e0455","effects/net_co.webp":"05e92e6f5a","effects/nhieu_lua.webp":"6a27b7aa77","effects/sao.webp":"6963bc6446","effects/van_gio.webp":"71f17263f1","effects/van_nuoc.webp":"eeb54deee3","effects/xoay.webp":"264ae39bc2","index.html":"0eb1b9daea","manifest.webmanifest":"7c1b83566f","maps/cong_chua.glb":"7f48afba5c","maps/hem_bang.glb":"9f5cd5cbea","maps/kit_hem_bang.glb":"29e7db49bf","maps/kit_lo_dung_nham.glb":"7086cd0460","maps/kit_phao_dai.glb":"7959909ba8","maps/kit_pho_dem.glb":"08cd4f716d","maps/kit_vo_hiep.glb":"bef08a0c4e","maps/lo_dung_nham.glb":"294cb7eea1","maps/phao_dai.glb":"62b3bc9c07","maps/pho_dem.glb":"d3c999e0b9","maps/vat.glb":"334e9219c3","monsters/bom_lan.glb":"7784967125","monsters/bo_cao_moi.glb":"a4d51e5a13","monsters/cuong_thi.glb":"fe756fb25f","monsters/hon_ho_phap.glb":"72c0d2b9ff","monsters/hon_soi_thep.glb":"6bfaa3759c","monsters/hon_sua_dien.glb":"feffaed41b","monsters/ho_phap.glb":"88fd0b9cb8","monsters/khien_thep.glb":"7e9ba69d39","monsters/lo_chua.glb":"5fa0459884","monsters/me_bo.glb":"cee1096da7","monsters/ong_doc.glb":"2e7863eb80","monsters/soi_thep.glb":"b9c8e5275f","monsters/sua_dien.glb":"e9f6312c9f","monsters/thay_may.glb":"be98cc60b1","monsters/xa_thu.glb":"b34f4e0b87","ui/bia.jpg":"691bef6e71","ui/bia_doc.jpg":"4d1db5a217","ui/bich_lan.webp":"e2ba66296e","ui/chuong_phong.webp":"79bf8916c6","ui/huyen_am.webp":"ca76db1022","ui/huyet_dao.webp":"de72db0fe5","ui/icon_180.png":"4d53877d5b","ui/icon_512.png":"dec8290fef","ui/kiem_vu.webp":"8cd99ad6d4","ui/lang_van.webp":"8a0d6a68c0","ui/loi_chan.webp":"7f5b3fc612","ui/map_chiem_trai.jpg":"b5ae27b84c","ui/map_hem_bang.jpg":"051fffc451","ui/map_loi_dai.jpg":"7556619243","ui/map_lo_dung_nham.jpg":"fd7f679055","ui/map_phao_dai.jpg":"e01daea945","ui/map_pho_dem.jpg":"27003449d9","ui/map_thap.jpg":"91bea020ba","ui/ngo_khong.webp":"4fc9cc02e4","ui/pha_quan.webp":"fe2cc94f5e","ui/phi_hong.webp":"76c2cd27d8","ui/phi_hong_nguoi.webp":"8bf71071fe","ui/phong_ho.webp":"5df280b4f3","ui/ten_game.webp":"d78bf7eddb","ui/thuy_nguyet.webp":"7fbebc2b30","ui/tran_son.webp":"a6d7c013ca","ui/tuyet_anh.webp":"0f854c7153","ui/viem_long.webp":"2ebc00aa8a"};
const BOX = 'chot-chan-cuoi', HERE = new URL('./', self.location).href;
const key = (n) => HERE + n + '?h=' + FILES[n];
// Cloudflare chuyen huong index.html ve './'. Safari khong mo trang tu ban luu co dau chuyen huong, nen luu ban sao sach.
const clean = (r) => r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
// Luc may chu dang phat ban moi thi co the tra lan file cu: chi luu khi dung ma bam. Sai thi cho roi tai lai, van sai thi giu ban cu, lan mo sau thu tiep.
const wait = (t) => new Promise((ok) => setTimeout(ok, t));
const good = async (r, n) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()))].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 10) === FILES[n];
const take = async (n) => {
  for (let i = 0; i < 6; i++) {
    if (i) await wait(5000);
    const r = await fetch(HERE + n + (i ? '?h=' + FILES[n] + '-' + i : ''), { cache: i ? 'reload' : 'no-cache' }).catch(() => null);
    if (r && r.ok && await good(r, n)) return r;
  }
  throw new Error('chua dung ban: ' + n);
};
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const box = await caches.open(BOX), need = [];
  for (const n of Object.keys(FILES)) { const old = await box.match(key(n)); if (!old || old.redirected || !(await good(old, n))) need.push(n); }
  const one = async () => { while (need.length) { const n = need.shift(); await box.put(key(n), clean(await take(n))); } };
  await Promise.all([one(), one(), one(), one()]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const box = await caches.open(BOX), keep = new Set(Object.keys(FILES).map(key));
  for (const r of await box.keys()) if (!keep.has(r.url)) await box.delete(r);
  await self.clients.claim();
})()));
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.href.startsWith(HERE)) return;
  const n = r.mode === 'navigate' ? 'index.html' : decodeURIComponent(u.href.slice(HERE.length).split(/[?#]/)[0]);
  if (!FILES[n]) return;
  e.respondWith(caches.open(BOX).then((box) => box.match(key(n))).then((hit) => hit ? clean(hit) : fetch(r)));
});
