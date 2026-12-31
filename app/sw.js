const C = 'hoc-tap-v52';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'tuan.json', 'tuan-ktct.json', 'tuan-qtkd.json', 'tuan-qtkd-15.json', 'mon-ktud.json', 'mon-triet.json', 'mon-vimo.json', 'mon-vima.json', 'mon-mkt.json', 'du-lieu.json', 'diem.json', 'thuyet-trinh.json', 'cach-hoc.json', 'nang-cao.json', 'tai-lieu-goc.json', 'nang-cao-ktct.json', 'nang-cao-qtkd.json', 'tien-te.json', 'khai-niem.json', 'icon-192.png', 'icon-512.png',
  'img/hai-mat-lao-dong.svg', 'img/nang-suat.svg', 'img/h-t-h.svg', 'img/trao-doi.svg', 'img/tt-slide-chua-dat.svg', 'img/tt-slide-dat.svg', 'img/so-do-cong-ty-vi-du.svg', 'img/so-do-cong-ty-khung.svg',
  'img/tam-dac-trung.svg', 'img/vi-tri-nhiem-vu.svg', 'img/moc-doi-ngoai.svg', 'img/do-thi-a.svg', 'img/do-thi-b.svg', 'img/do-thi-c.svg', 'img/do-thi-d.svg',
  'img/qt-bon-chuc-nang.svg', 'img/qt-lewin.svg', 'img/qt-nam-luc-luong.svg', 'img/qt-chuc-nang.svg', 'img/qt-nhom.svg', 'img/qt-giao-tiep.svg', 'img/qt-maslow.svg', 'img/qt-kiem-soat.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || /\.(m4a|mp3)$/.test(u.pathname)) return; // dữ liệu Supabase luôn lấy mới
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
