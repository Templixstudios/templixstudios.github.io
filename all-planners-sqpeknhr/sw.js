/* All Planners Bundle offline support: network first (so updates arrive), cache fallback (so it opens offline). */
var CACHE = 'all-planners-sqpeknhr-v2';
var FILES = ["./", "./index.html", "./inter.woff2", "./t/budget-planner.webp", "./t/paycheck-budget.webp", "./t/bills-subscriptions.webp", "./t/debt-payoff-planner.webp", "./t/savings-tracker.webp", "./t/net-worth-tracker.webp", "./t/expense-tracker.webp", "./t/budget-planner-couples.webp", "./t/adhd-budget-planner.webp", "./t/savings-challenge-tracker.webp", "./t/tax-deduction-tracker.webp", "./t/shift-pay-tracker.webp", "./t/small-business.webp", "./t/bookkeeping.webp", "./t/client-crm.webp", "./t/project-planner.webp", "./t/work-planner.webp", "./t/social-media-planner.webp", "./t/maker-shop.webp", "./t/reseller-tracker.webp", "./t/job-application-tracker.webp", "./t/realtor-crm.webp", "./t/rental-tracker.webp", "./t/host-planner.webp", "./t/contractor-estimate.webp", "./t/farm-bookkeeping.webp", "./t/fitness-coach.webp", "./t/family-planner.webp", "./t/meal-planner.webp", "./t/cleaning-planner.webp", "./t/kids-routine.webp", "./t/garden-planner.webp", "./t/home-renovation.webp", "./t/move-planner.webp", "./t/pregnancy-planner.webp", "./t/baby-tracker.webp", "./t/coparenting-planner.webp", "./t/family-tree.webp", "./t/estate-organiser.webp", "./t/habit-tracker.webp", "./t/selfcare-planner.webp", "./t/fitness-tracker.webp", "./t/weight-loss-tracker.webp", "./t/health-symptom-tracker.webp", "./t/reading-journal.webp", "./t/planner-2027.webp", "./t/adhd-planner.webp", "./t/life-planner.webp", "./t/new-year-planner.webp", "./t/adhd-new-year-planner.webp", "./t/vision-board.webp", "./t/college-planner.webp", "./t/college-applications.webp", "./t/homeschool-planner.webp", "./t/teacher-planner.webp", "./t/clinical-hours.webp", "./t/wedding-planner.webp", "./t/trip-planner.webp", "./t/group-trip-planner.webp", "./t/party-planner.webp", "./t/party-baby-shower.webp", "./t/party-engagement.webp", "./t/party-kids-birthday.webp", "./t/party-quinceanera.webp", "./t/party-class-reunion.webp", "./t/christmas-planner.webp"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && /^all-planners-sqpeknhr-v\d+$/.test(k); }).map(function (k) { return caches.delete(k); }));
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
