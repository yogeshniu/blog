/* Keeps lessons readable without internet. Pages come from the network first, so updates always show;
   the saved copy is used only when there is no connection. */
var STORE = 'ysn-learn';
var LESSONS = /^\/(learn|hydraulics|learn-hydrology|numerical-modelling|games|stories|markdown-reader|word-to-markdown)(\/|$)/;
var STATIC = /^\/(fonts|img)\//;   /* fonts and icons: kept after first use */
var DATA = /^\/data\/(nepal-hydro\.json|geoglows\/)/;   /* small files the stories draw their pictures from */
var FIXED = /\.[0-9a-f]{32,}\.(js|css)$/;   /* file names that change whenever their content does */

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  var page = req.mode === 'navigate';
  if (FIXED.test(url.pathname)) {
    e.respondWith(caches.open(STORE).then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  if (STATIC.test(url.pathname) && !page) {
    e.respondWith(caches.open(STORE).then(function (c) {
      return c.match(req).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
      });
    }));
    return;
  }
  if (DATA.test(url.pathname)) {
    e.respondWith(fetch(req).then(function (res) { if (res.ok) { var copy = res.clone(); caches.open(STORE).then(function (c) { c.put(url.pathname, copy); }); } return res; }).catch(function () { return caches.match(url.pathname); }));
    return;
  }
  if (!page) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok && LESSONS.test(url.pathname)) { var copy = res.clone(); caches.open(STORE).then(function (c) { c.put(url.pathname, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(url.pathname).then(function (hit) { return hit || caches.match('/learn/').then(function (l) { return l || Response.error(); }); });
  }));
});
