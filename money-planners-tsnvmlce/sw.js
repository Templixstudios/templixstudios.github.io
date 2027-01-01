/* Money Planner Bundle offline support: network first (so updates arrive), cache fallback (so it opens offline). */
var CACHE = 'money-planners-tsnvmlce-v1';
var FILES = ["./", "./index.html", "./inter.woff2", "./t/budget-planner.webp", "./t/paycheck-budget.webp", "./t/bills-subscriptions.webp", "./t/debt-payoff-planner.webp", "./t/savings-tracker.webp", "./t/net-worth-tracker.webp", "./t/expense-tracker.webp"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && /^money-planners-tsnvmlce-v\d+$/.test(k); }).map(function (k) { return caches.delete(k); }));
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
