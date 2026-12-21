/* Shows today's Nepali date (Nepal time) on the home page. */
(function () {
  var link = document.querySelector('.hero__today'), BS = window.BS;
  if (!link || !BS) return;
  var a = BS.todayAd(), b = BS.adToBs(a.y, a.m, a.d);
  if (!b) return;
  link.textContent = '🪔 Today: ' + b.d + ' ' + BS.MONTHS_EN[b.m - 1] + ' ' + b.y + ', ' + BS.WD_EN[b.wd] + ' · See the calendar →';
  link.hidden = false;
})();
