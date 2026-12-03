/* Офлайн-режим «Капитал Без Суеты».
   Файлы сайта берутся из сети, а если интернета нет — из сохранённой копии.
   После крупных изменений сайта можно увеличить номер версии ниже. */
const CACHE = "kbs-v9";
const CORE = ["./", "index.html", "style.css?v=9", "finance.js?v=9", "script.js?v=10", "init.js?v=9", "intro.js?v=8", "tree.html", "tree-init.js?v=8", "tree.js?v=7", "tree3d.js?v=7",
  "fonts/onest-cyrillic-wght-normal.woff2", "fonts/onest-latin-wght-normal.woff2", "fonts/onest-latin-ext-wght-normal.woff2",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co")) return; // отзывы всегда берутся из сети

  if (url.origin === self.location.origin && url.pathname.includes("/vendor/")) {
    // Библиотека Three.js не меняется — сразу из копии, без ожидания сети
    e.respondWith(caches.match(req).then(m => m || fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })));
    return;
  }

  if (url.origin === self.location.origin) {
    // Сначала сеть (чтобы обновления сайта приходили сразу), без сети — копия
    e.respondWith(
      // cache: "no-cache" — не берём страницу из HTTP-кэша браузера (GitHub Pages держит его 10 минут),
      // поэтому после публикации обновление видно сразу
      fetch(req, { cache: "no-cache" }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("index.html") : Response.error())))
    );
    return;
  }

});
