/* Age and date calculator for English (AD) and Nepali (BS) dates. */
(function () {
  var need = F.need, n = F.n, BS = window.BS;
  var WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function adDim(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function bsDim(y, m) { return BS.daysInMonth(y, m); }
  function days(a) { return Math.round(Date.UTC(a.y, a.m - 1, a.d) / 864e5); }
  /* years, months and days between two dates written in the same calendar (b is the later one) */
  function ymd(a, b, dim) {
    var y = b.y - a.y, m = b.m - a.m, d = b.d - a.d;
    if (d < 0) { m--; var pm = b.m - 1, py = b.y; if (pm < 1) { pm = 12; py--; } d += dim(py, pm); }
    if (m < 0) { y--; m += 12; }
    return { y: y, m: m, d: d };
  }
  function show(r) { return r.y + ' years, ' + r.m + ' months, ' + r.d + ' days'; }
  function fmtAd(a) { return a.d + ' ' + BS.AD_MONTHS[a.m - 1] + ' ' + a.y; }
  function fmtBs(a) { var b = BS.adToBs(a.y, a.m, a.d); return b ? b.d + ' ' + BS.MONTHS_EN[b.m - 1] + ' ' + b.y + ' BS' + (BS.isEstimated(b.y) ? ' (estimate)' : '') : 'outside the supported years'; }
  function readDate(str, cal, what) {
    var m = String(str).trim().match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/); need(m, 'Write ' + what + ' as YYYY-MM-DD, for example ' + (cal === 'bs' ? '2057-10-01' : '2000-01-15') + '.');
    var y = +m[1], mo = +m[2], d = +m[3];
    if (cal === 'bs') { need(BS.validBs(y, mo, d), what + ' is not a real Nepali (BS) date between 2000 and 2090.'); var a = BS.bsToAd(y, mo, d); return { y: a.y, m: a.m, d: a.d }; }
    var t = new Date(Date.UTC(y, mo - 1, d)); need(t.getUTCFullYear() === y && t.getUTCMonth() === mo - 1 && t.getUTCDate() === d, what + ' is not a real date.'); return { y: y, m: mo, d: d };
  }
  F.tool({
    id: 'agedate',
    fields: [['mode', 'What do you want?', 'age', [['age', 'Age from a date of birth'], ['diff', 'Days between two dates'], ['add', 'Add or take away days']]], ['cal', 'Dates are written in', 'ad', [['ad', 'English calendar (AD)'], ['bs', 'Nepali calendar (BS)']]],
      ['d1', 'First date (birth date or start)', '2000-01-15', null, 'text'], ['d2', 'Second date (leave empty for today in Nepal)', '', null, 'text'], ['plus', 'Days to add (negative to take away)', 100]],
    run: function (v) {
      var t0 = BS.todayAd(), tiles = [], note = '', a = readDate(v.d1, v.cal, 'The first date'), b = String(v.d2).trim() ? readDate(v.d2, v.cal, 'The second date') : { y: t0.y, m: t0.m, d: t0.d };
      var bsA = BS.adToBs(a.y, a.m, a.d), bsB = BS.adToBs(b.y, b.m, b.d), est = (bsA && BS.isEstimated(bsA.y)) || (bsB && BS.isEstimated(bsB.y));
      if (v.mode === 'add') {
        var r = new Date(Date.UTC(a.y, a.m - 1, a.d) + Math.round(v.plus) * 864e5), res = { y: r.getUTCFullYear(), m: r.getUTCMonth() + 1, d: r.getUTCDate() };
        tiles = [['Start', fmtAd(a) + ' · ' + fmtBs(a)], ['After ' + Math.round(v.plus) + ' days', fmtAd(res) + ' · ' + fmtBs(res)], ['Weekday', WD[r.getUTCDay()]]];
      } else {
        need(days(b) >= days(a), 'The second date must be the same as or later than the first.');
        var dd = days(b) - days(a), ad = ymd(a, b, adDim);
        if (v.mode === 'age') {
          var nb = { y: b.y, m: a.m, d: a.d }; if (a.m === 2 && a.d === 29 && adDim(b.y, 2) < 29) nb.d = 28; if (days(nb) <= days(b)) { nb.y++; if (a.m === 2 && a.d === 29 && adDim(nb.y, 2) < 29) nb.d = 28; }
          tiles = [['Age (English calendar)', show(ad)]];
          if (bsA && bsB) tiles.push(['Age (Nepali calendar)', show(ymd(bsA, bsB, bsDim))]);
          tiles.push(['Total days lived', dd.toLocaleString('en-US')], ['Total weeks', n(dd / 7, 1)], ['Born on a', WD[new Date(Date.UTC(a.y, a.m - 1, a.d)).getUTCDay()]], ['Next birthday', fmtAd(nb) + ' · ' + (days(nb) - days(b)) + ' days to go']);
        } else {
          var wk = 0, i; for (i = days(a); i < days(b); i++) { var wd = (new Date(i * 864e5).getUTCDay()); if (wd !== 6) wk++; }
          tiles = [['Days between', dd.toLocaleString('en-US')], ['Weeks and days', Math.floor(dd / 7) + ' weeks, ' + dd % 7 + ' days'], ['Years, months, days (English calendar)', show(ad)]];
          if (bsA && bsB) tiles.push(['Years, months, days (Nepali calendar)', show(ymd(bsA, bsB, bsDim))]);
          tiles.push(['Working days (Sunday to Friday)', String(wk)]);
        }
        tiles.unshift(['From – to', fmtAd(a) + ' → ' + fmtAd(b)]);
      }
      if (est) note = 'Some of these Nepali dates are in 2084 to 2090 BS, which are estimates until the official calendar is published.';
      return { tiles: tiles, note: note || 'Today means today in Nepal. Ages count a full year on the birthday, as people usually do.' };
    }
  });
})();
