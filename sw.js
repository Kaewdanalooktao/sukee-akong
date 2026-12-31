// ทำให้ติดตั้งเป็นแอปได้ และเปิดตัวเกมได้เร็วแม้เน็ตไม่ดี
// ไฟล์เกม: ขอของใหม่จากเน็ตก่อนเสมอ ไม่ได้จึงใช้ที่เก็บไว้  ไลบรารีและฟอนต์: ใช้ที่เก็บไว้ก่อน  ข้อมูล Supabase: ไม่เก็บ
const C = 'sukee-v1';
const CORE = ['./', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
const LIB = ['https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js'];
const LIBHOST = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(async c => {
    await c.addAll(CORE.map(u => new Request(u, { cache: 'no-cache' })));
    await Promise.allSettled(LIB.map(async u => c.put(u, await fetch(u, { mode: 'no-cors' }))));
  }));
});
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('sukee-') && k !== C) await caches.delete(k);
  await self.clients.claim();
})()));

const save = (e, key, r) => { if (r.ok || r.type === 'opaque') { const x = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(key, x))); } return r; };
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.pathname.includes('/snd/')) return; // เพลงให้เครื่องโหลดเองเป็นช่วงๆ iPad ต้องการแบบนี้
  if (u.origin === location.origin) {
    const key = q.mode === 'navigate' ? new URL('./', location).href : q;
    e.respondWith((async () => {
      try { return save(e, key, await fetch(q.mode === 'navigate' ? q.url : q, { cache: 'no-cache' })); }
      catch (x) { const m = await caches.match(key); if (m) return m; throw x; }
    })());
  } else if (LIBHOST.includes(u.hostname)) {
    e.respondWith((async () => (await caches.match(q)) || save(e, q, await fetch(q)))());
  }
});
