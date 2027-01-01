/* New Year 2027 Bundle offline support: network first (so updates arrive), cache fallback (so it opens offline). */
var CACHE = 'new-year-2027-hqzmwrtk-v1';
var FILES = ["./", "./index.html", "./inter.woff2", "./t/planner-2027.webp", "./t/new-year-planner.webp", "./t/vision-board.webp", "./t/budget-planner.webp", "./t/habit-tracker.webp", "./t/selfcare-planner.webp", "./t/reading-journal.webp"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && /^new-year-2027-hqzmwrtk-v\d+$/.test(k); }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match('./index.html'); });
  }));
});
