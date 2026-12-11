/* Hydrological statistics for daily series. Pure functions, exposed as window.RS.
 * A series is { dates: ['YYYY-MM-DD', ...], values: [number|null, ...] }.
 */
(function () {
  function clean(a) { return a.filter(function (v) { return v !== null && isFinite(v); }); }
  function mean(a) { a = clean(a); return a.length ? a.reduce(function (s, v) { return s + v; }, 0) / a.length : null; }
  function sum(a) { return clean(a).reduce(function (s, v) { return s + v; }, 0); }
  function sd(a) {
    a = clean(a);
    var m = mean(a);
    return a.length > 1 ? Math.sqrt(a.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / (a.length - 1)) : 0;
  }

  /* group by calendar year, keeping only nearly complete years */
  function years(series) {
    var by = {};
    series.dates.forEach(function (d, i) {
      var v = series.values[i];
      if (v === null || !isFinite(v)) return;
      var y = d.slice(0, 4);
      (by[y] = by[y] || []).push(v);
    });
    return Object.keys(by).sort().filter(function (y) { return by[y].length >= 360; }).map(function (y) { return { year: +y, values: by[y] }; });
  }

  /* mean (or mean monthly total) for January ... December */
  function monthly(series, total) {
    var by = {};
    series.dates.forEach(function (d, i) {
      var v = series.values[i];
      if (v === null || !isFinite(v)) return;
      var key = d.slice(0, 7);
      (by[key] = by[key] || []).push(v);
    });
    var months = [], m;
    for (m = 0; m < 12; m++) months.push([]);
    Object.keys(by).forEach(function (key) {
      if (by[key].length >= 27) months[+key.slice(5) - 1].push(total ? sum(by[key]) : mean(by[key]));
    });
    return months.map(mean);
  }

  /* flow that is equalled or exceeded p percent of the time (Weibull plotting position) */
  function exceeded(sortedDescending, p) {
    var n = sortedDescending.length, pos = p / 100 * (n + 1) - 1;
    if (pos <= 0) return sortedDescending[0];
    if (pos >= n - 1) return sortedDescending[n - 1];
    var i = Math.floor(pos);
    return sortedDescending[i] + (pos - i) * (sortedDescending[i + 1] - sortedDescending[i]);
  }
  function durationCurve(values) {
    var s = clean(values).sort(function (a, b) { return b - a; });
    var points = [0.5, 1, 2, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 98, 99, 99.5];
    return { p: points, q: points.map(function (p) { return exceeded(s, p); }), at: function (p) { return exceeded(s, p); } };
  }

  /* Gumbel (EV1) fit of annual maxima by the method of moments */
  function gumbel(maxima) {
    var beta = sd(maxima) * Math.sqrt(6) / Math.PI, mu = mean(maxima) - 0.5772 * beta;
    return { value: function (T) { return mu - beta * Math.log(-Math.log(1 - 1 / T)); }, n: maxima.length };
  }

  /* Log-Pearson type III fit of annual maxima (moments of the logarithms, Wilson-Hilferty frequency factor) */
  function logPearson(maxima) {
    var logs = clean(maxima).filter(function (v) { return v > 0; }).map(function (v) { return Math.log(v) / Math.LN10; });
    var n = logs.length, m = mean(logs), s = sd(logs);
    var g = n > 2 && s ? n * logs.reduce(function (a, v) { return a + Math.pow((v - m) / s, 3); }, 0) / ((n - 1) * (n - 2)) : 0;
    /* standard normal value exceeded with probability p */
    function normal(p) {
      var t = Math.sqrt(-2 * Math.log(p));
      return t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
    }
    return { skew: g, value: function (T) {
      var z = T === 2 ? 0 : normal(1 / T), k = Math.abs(g) < 0.01 ? z : 2 / g * (Math.pow(1 + g * z / 6 - g * g / 36, 3) - 1);
      return Math.pow(10, m + k * s);
    } };
  }

  /* Mann-Kendall trend test and Sen's slope (per step of x) */
  function trend(x, y) {
    var n = y.length, s = 0, slopes = [], i, j;
    if (n < 8) return null;
    for (i = 0; i < n - 1; i++) for (j = i + 1; j < n; j++) {
      s += y[j] > y[i] ? 1 : y[j] < y[i] ? -1 : 0;
      slopes.push((y[j] - y[i]) / (x[j] - x[i]));
    }
    var variance = n * (n - 1) * (2 * n + 5) / 18;
    var z = s > 0 ? (s - 1) / Math.sqrt(variance) : s < 0 ? (s + 1) / Math.sqrt(variance) : 0;
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var p = 2 * 0.3989423 * Math.exp(-z * z / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    slopes.sort(function (a, b) { return a - b; });
    var k = slopes.length, slope = k % 2 ? slopes[(k - 1) / 2] : (slopes[k / 2 - 1] + slopes[k / 2]) / 2;
    return { slope: slope, p: Math.min(1, p), significant: p < 0.05 };
  }

  /* baseflow index with the Lyne-Hollick digital filter (alpha 0.925, forward then backward) */
  function baseflowIndex(values) {
    var q = clean(values), a = 0.925;
    function pass(input) {
      var quick = 0, base = [input[0]], i;
      for (i = 1; i < input.length; i++) {
        quick = a * quick + (1 + a) / 2 * (input[i] - input[i - 1]);
        if (quick < 0) quick = 0;
        base.push(Math.min(input[i], input[i] - quick));
      }
      return base;
    }
    var base = pass(pass(q).reverse());
    return sum(base) / sum(q);
  }

  /* lowest 7-day mean flow of a year */
  function sevenDayMin(values) {
    var s = 0, best = Infinity, i;
    for (i = 0; i < values.length; i++) {
      s += values[i];
      if (i >= 7) s -= values[i - 7];
      if (i >= 6) best = Math.min(best, s / 7);
    }
    return best;
  }

  /* standardized anomaly of the 12-month precipitation total (a simple drought index) */
  function drought(series) {
    var totals = {}, counts = {};
    series.dates.forEach(function (d, i) {
      var key = d.slice(0, 7);
      totals[key] = (totals[key] || 0) + (series.values[i] || 0);
      counts[key] = (counts[key] || 0) + 1;
    });
    var keys = Object.keys(totals).sort().filter(function (k) { return counts[k] >= 27; });
    var rolling = [], i, j, s;
    for (i = 11; i < keys.length; i++) {
      for (s = 0, j = i - 11; j <= i; j++) s += totals[keys[j]];
      rolling.push({ month: keys[i], total: s });
    }
    var byMonth = {};
    rolling.forEach(function (r) { (byMonth[r.month.slice(5)] = byMonth[r.month.slice(5)] || []).push(r.total); });
    return rolling.map(function (r) {
      var group = byMonth[r.month.slice(5)], dev = sd(group);
      return { month: r.month, z: dev ? (r.total - mean(group)) / dev : 0 };
    });
  }

  window.RS = { mean: mean, sum: sum, sd: sd, years: years, monthly: monthly, durationCurve: durationCurve, gumbel: gumbel, logPearson: logPearson,
    trend: trend, baseflowIndex: baseflowIndex, sevenDayMin: sevenDayMin, drought: drought };
})();
