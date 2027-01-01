/* Business Planner Bundle offline support: network first (so updates arrive), cache fallback (so it opens offline). */
var CACHE = 'small-business-planners-xbcafxvr-v1';
var FILES = ["./", "./index.html", "./inter.woff2", "./t/small-business.webp", "./t/bookkeeping.webp", "./t/client-crm.webp", "./t/project-planner.webp", "./t/work-planner.webp", "./t/social-media-planner.webp"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && /^small-business-planners-xbcafxvr-v\d+$/.test(k); }).map(function (k) { return caches.delete(k); }));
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
