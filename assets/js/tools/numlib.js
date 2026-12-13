/* Small maths and chart helpers shared by the lesson scripts (hydraulics, hydrology, numerical modelling). */
window.NL = (function () {
  /* stop with a message the page shows to the visitor */
  function need(ok, message) { if (!ok) throw new Error(message); }
  function zeros(k) { var a = [], i; for (i = 0; i < k; i++) a.push(0); return a; }
  /* n + 1 evenly spaced values from a to b */
  function span(a, b, n) { var out = [], i; for (i = 0; i <= n; i++) out.push(a + (b - a) * i / n); return out; }
  /* short axis label */
  function lab(v) { if (typeof v === 'string') return v; return Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 1000) / 1000); }
  function chartOf(title, xs, series, unit, xName) { return { title: title, x: xs.map(lab), series: series, unit: unit, xLabel: xName }; }
  function sum(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
  function mean(a) { return sum(a) / a.length; }
  /* sample standard deviation */
  function sd(a) { var m = mean(a); return Math.sqrt(a.reduce(function (s, v) { return s + (v - m) * (v - m); }, 0) / (a.length - 1)); }
  /* "3, 4.5; 7" gives [3, 4.5, 7]; refuses anything that is not a list of at least `min` numbers */
  function nums(text, min) {
    var out = String(text).split(/[\s,;]+/).filter(Boolean).map(Number);
    need(out.every(isFinite) && out.length >= (min || 1), 'Enter at least ' + (min || 1) + ' numbers separated by commas.');
    return out;
  }
  /* root of f between lo and hi, which must have opposite signs */
  function bisect(f, lo, hi) {
    var flo = f(lo), i, m, fm;
    for (i = 0; i < 80; i++) { m = (lo + hi) / 2; fm = f(m); if ((fm < 0) === (flo < 0)) { lo = m; flo = fm; } else hi = m; }
    return (lo + hi) / 2;
  }
  /* tridiagonal system: a below the diagonal, b on it, c above it, d the right-hand side */
  function tdma(a, b, c, d) {
    var k = d.length, p = [], q = [], x = zeros(k), i, m;
    p[0] = c[0] / b[0]; q[0] = d[0] / b[0];
    for (i = 1; i < k; i++) { m = b[i] - a[i] * p[i - 1]; p[i] = c[i] / m; q[i] = (d[i] - a[i] * q[i - 1]) / m; }
    x[k - 1] = q[k - 1];
    for (i = k - 2; i >= 0; i--) x[i] = q[i] - p[i] * x[i + 1];
    return x;
  }
  /* gamma function (Lanczos approximation) */
  function gamma(x) {
    if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x));
    var c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], a = c[0], i, t;
    x -= 1; t = x + 7.5;
    for (i = 1; i < 9; i++) a += c[i] / (x + i);
    return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
  }
  return { gamma: gamma, need: need, zeros: zeros, span: span, lab: lab, chartOf: chartOf, sum: sum, mean: mean, sd: sd, nums: nums, bisect: bisect, tdma: tdma };
})();
