/* Shows today's Nepali date (Nepal time) on the home page. */
(function () {
  var link = document.querySelector('.hero__today'), BS = window.BS;
  if (!link || !BS) return;
  var a = BS.todayAd(), b = BS.adToBs(a.y, a.m, a.d);
  if (!b) return;
  link.textContent = '🪔 आज ' + BS.toDigits(b.d, true) + ' ' + BS.MONTHS_NE[b.m - 1] + ' ' + BS.toDigits(b.y, true) + ', ' + BS.WD_NE[b.wd] + ' · पात्रो हेर्नुहोस् →';
  link.hidden = false;
})();
