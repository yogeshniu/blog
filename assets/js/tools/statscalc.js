/* Statistics calculator: describe data, probabilities, confidence intervals, t-tests and correlation. */
(function () {
  var root = T.root, esc = T.esc, n = F.n;
  /* ---- special functions ---- */
  function lgamma(x) { var c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5], y = x, t = x + 5.5, s = 1.000000000190015, j; t -= (x + 0.5) * Math.log(t); for (j = 0; j < 6; j++) s += c[j] / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  function gser(a, x) { var sum = 1 / a, del = sum, ap = a, i; for (i = 0; i < 500; i++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-15) break; } return sum * Math.exp(-x + a * Math.log(x) - lgamma(a)); }
  function gcf(a, x) { var b = x + 1 - a, c = 1e300, d = 1 / b, h = d, i; for (i = 1; i < 500; i++) { var an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break; } return Math.exp(-x + a * Math.log(x) - lgamma(a)) * h; }
  function gammaP(a, x) { return x <= 0 ? 0 : x < a + 1 ? gser(a, x) : 1 - gcf(a, x); }
  function betacf(a, b, x) { var qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap, m; if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; var h = d; for (m = 1; m <= 500; m++) { var m2 = 2 * m, aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; var del = d * c; h *= del; if (Math.abs(del - 1) < 1e-15) break; } return h; }
  function betai(a, b, x) { if (x <= 0) return 0; if (x >= 1) return 1; var bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; }
  function erf(x) { return x >= 0 ? gammaP(0.5, x * x) : -gammaP(0.5, x * x); }
  function phi(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  function invphi(p) { /* Acklam, refined */ var a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], x, q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    var e = phi(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2); return x - u / (1 + x * u / 2); }
  function tcdf(t, df) { var x = df / (df + t * t), ib = 0.5 * betai(df / 2, 0.5, x); return t > 0 ? 1 - ib : ib; }
  function tinv(p, df) { var lo = -1e3, hi = 1e3, i; for (i = 0; i < 200; i++) { var m = (lo + hi) / 2; if (tcdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function sig(v) { if (!isFinite(v)) return '–'; if (v === 0) return '0'; var s = Number(v.toPrecision(6)); return Math.abs(s) >= 1e9 || Math.abs(s) < 1e-5 ? s.toExponential(3) : String(s); }
  function nums(text, min, what) { var a = String(text).split(/[\s,;\t]+/).filter(Boolean).map(Number); if (a.some(function (x) { return !isFinite(x); })) throw new Error('Some of ' + what + ' are not numbers.'); if (a.length < min) throw new Error('Enter at least ' + min + ' values for ' + what + '.'); return a; }
  function cols(text) { return String(text).split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split(/[\s,;\t]+/).map(Number); }); }
  function stats(a) {
    var m = a.length, s = a.slice().sort(function (p, q) { return p - q; }), sum = a.reduce(function (p, q) { return p + q; }, 0), mean = sum / m, ss = a.reduce(function (p, q) { return p + (q - mean) * (q - mean); }, 0), var1 = m > 1 ? ss / (m - 1) : NaN, sd = Math.sqrt(var1);
    function Q(p) { var h = (m - 1) * p, lo = Math.floor(h); return s[lo] + (h - lo) * ((s[lo + 1] === undefined ? s[lo] : s[lo + 1]) - s[lo]); }
    var count = {}; a.forEach(function (x) { count[x] = (count[x] || 0) + 1; }); var best = Math.max.apply(null, Object.keys(count).map(function (k) { return count[k]; })), mode = best > 1 ? Object.keys(count).filter(function (k) { return count[k] === best; }).map(Number).sort(function (p, q) { return p - q; }) : [];
    var m3 = a.reduce(function (p, q) { return p + Math.pow(q - mean, 3); }, 0) / m, m4 = a.reduce(function (p, q) { return p + Math.pow(q - mean, 4); }, 0) / m, pv = ss / m;
    return { n: m, s: s, sum: sum, mean: mean, median: Q(0.5), q1: Q(0.25), q3: Q(0.75), Q: Q, min: s[0], max: s[m - 1], var1: var1, sd: sd, sdp: Math.sqrt(pv), sem: sd / Math.sqrt(m), mode: mode, skew: pv > 0 ? m3 / Math.pow(pv, 1.5) : NaN, kurt: pv > 0 ? m4 / (pv * pv) - 3 : NaN, ss: ss };
  }
  var saved = T.store.get('stats', null) || {};
  var v = { tab: saved.tab || 'describe', data: saved.data || '12.5 14.1 13.8 15.2 11.9 16.4 14.7 13.3 15.8 12.2 14.9 13.6 17.1 14.4 13.0', mu: saved.mu === undefined ? '100' : saved.mu, sd: saved.sd === undefined ? '15' : saved.sd, x1: saved.x1 === undefined ? '85' : saved.x1, x2: saved.x2 === undefined ? '130' : saved.x2, pp: saved.pp === undefined ? '0.95' : saved.pp, df: saved.df === undefined ? '9' : saved.df, tv: saved.tv === undefined ? '2.1' : saved.tv,
    s1: saved.s1 || '23.1 25.4 22.8 26.0 24.3 25.1 23.7 24.9 22.5 25.8', s2: saved.s2 || '21.4 22.9 20.8 23.5 22.1 21.7 23.0 20.9 22.6 21.9', test: saved.test || 'two', mu0: saved.mu0 === undefined ? '24' : saved.mu0, alpha: saved.alpha || '0.05', xy: saved.xy || '1, 2.1\n2, 3.9\n3, 6.2\n4, 7.8\n5, 10.1\n6, 12.2\n7, 13.8\n8, 16.1' };
  var TABS = [['describe', 'Describe data'], ['prob', 'Probability'], ['test', 'Confidence interval and t-test'], ['corr', 'Correlation and trend']];
  root.innerHTML = '<div class="g-row" role="tablist" style="justify-content:flex-start;margin-bottom:14px">' + TABS.map(function (t) { return '<button type="button" class="tbtn" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div><div id="st-in"></div><div id="st-out" aria-live="polite"></div>';
  var inp = root.querySelector('#st-in'), out = root.querySelector('#st-out');
  function tf(k, label, tag) { return tag === 'ta' ? '<label class="tfield" style="display:block;margin-top:10px">' + label + '<textarea class="tinput" data-k="' + k + '" rows="5" spellcheck="false" style="width:100%;font-family:monospace">' + esc(v[k]) + '</textarea></label>' : '<label class="tfield">' + label + '<input class="tinput" data-k="' + k + '" inputmode="decimal" value="' + esc(v[k]) + '"></label>'; }
  function form() {
    var h = '';
    if (v.tab === 'describe') h = tf('data', 'Your numbers (separated by spaces, commas or lines)', 'ta');
    if (v.tab === 'prob') h = '<div class="tgrid">' + tf('mu', 'Mean μ') + tf('sd', 'Standard deviation σ') + tf('x1', 'Value x₁') + tf('x2', 'Value x₂ (for “between”)') + tf('pp', 'Probability for the reverse question (0 to 1)') + '</div><div class="tgrid" style="margin-top:10px">' + tf('df', 'Degrees of freedom (t distribution)') + tf('tv', 'A t value') + '</div>';
    if (v.tab === 'test') h = '<div class="tgrid tgrid--wide"><label class="tfield">Question<select data-k="test"><option value="one">One sample against a known value</option><option value="two">Two separate groups (Welch)</option><option value="pair">Paired before and after</option></select></label>' + tf('mu0', 'Value to compare with (one sample)') + tf('alpha', 'Significance level α') + '</div>' + tf('s1', v.test === 'pair' ? 'Before (or first measurement)' : 'Sample 1', 'ta') + (v.test === 'one' ? '' : tf('s2', v.test === 'pair' ? 'After (same order and count)' : 'Sample 2', 'ta'));
    if (v.tab === 'corr') h = tf('xy', 'x and y: one pair per line', 'ta');
    inp.innerHTML = '<div class="tcard">' + h + '</div>';
    var sel = inp.querySelector('select[data-k="test"]'); if (sel) sel.value = v.test;
    root.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('tbtn--primary', b.getAttribute('data-tab') === v.tab); });
  }
  function tiles(a) { return '<div class="hl-tiles">' + a.map(function (t) { return '<div><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>'; }).join('') + '</div>'; }
  function warn(a) { return a.length ? '<div class="tcard">' + a.map(function (w) { return '<p style="margin:0 0 4px">ℹ ' + esc(w) + '</p>'; }).join('') + '</div>' : ''; }
  function show() {
    try {
      var h = '';
      if (v.tab === 'describe') {
        var a = nums(v.data, 2, 'your data'), s = stats(a), k = Math.max(5, Math.min(20, Math.ceil(Math.log2(s.n) + 1))), w = (s.max - s.min) / k || 1, bins = [], i;
        for (i = 0; i < k; i++) bins.push(0); a.forEach(function (x) { bins[Math.min(k - 1, Math.floor((x - s.min) / w))]++; });
        var iqr = s.q3 - s.q1, outl = a.filter(function (x) { return x < s.q1 - 1.5 * iqr || x > s.q3 + 1.5 * iqr; });
        h = tiles([['Count', String(s.n)], ['Sum', sig(s.sum)], ['Mean', sig(s.mean)], ['Median', sig(s.median)], ['Mode', s.mode.length ? s.mode.map(sig).join(', ') : 'none repeats'], ['Smallest', sig(s.min)], ['Largest', sig(s.max)], ['Range', sig(s.max - s.min)], ['Lower quartile Q1', sig(s.q1)], ['Upper quartile Q3', sig(s.q3)], ['Interquartile range', sig(iqr)], ['Standard deviation (sample)', sig(s.sd)], ['Standard deviation (whole population)', sig(s.sdp)], ['Variance (sample)', sig(s.var1)], ['Standard error of the mean', sig(s.sem)], ['Coefficient of variation', s.mean ? sig(s.sd / Math.abs(s.mean) * 100) + ' %' : '–'], ['Skewness', sig(s.skew)], ['Excess kurtosis', sig(s.kurt)]]) +
          F.plot({ title: 'Histogram', xl: 'value', yl: 'count', series: [{ name: 'Count', bars: true, w: w * 0.96, color: 0, pts: bins.map(function (c, j) { return [s.min + (j + 0.5) * w, c]; }) }] }) +
          warn((outl.length ? ['Possible outliers (beyond 1.5 × IQR from the quartiles): ' + outl.map(sig).join(', ') + '.'] : []).concat(['Quartiles use linear interpolation, the same as Excel’s QUARTILE.INC.']));
      } else if (v.tab === 'prob') {
        var mu = Number(v.mu), sd = Number(v.sd), x1 = Number(v.x1), x2 = Number(v.x2), pp = Number(v.pp), df = Number(v.df), tv = Number(v.tv);
        if (![mu, sd, x1, x2, pp, df, tv].every(isFinite)) throw new Error('Every box needs a number.'); if (sd <= 0) throw new Error('The standard deviation must be above zero.'); if (pp <= 0 || pp >= 1) throw new Error('The probability must be between 0 and 1.'); if (df < 1) throw new Error('Degrees of freedom must be at least 1.');
        var z1 = (x1 - mu) / sd, z2 = (x2 - mu) / sd, lo = Math.min(x1, x2), hi = Math.max(x1, x2), pdf = function (x) { return Math.exp(-0.5 * Math.pow((x - mu) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI)); }, curve = [], shade = [], j;
        for (j = 0; j <= 160; j++) { var xx = mu - 4 * sd + 8 * sd * j / 160; curve.push([xx, pdf(xx)]); if (xx >= lo && xx <= hi) shade.push([xx, pdf(xx)]); }
        h = '<div class="tcard"><h2>Normal distribution</h2>' + tiles([['z-score of x₁', sig(z1)], ['P(X < x₁)', sig(phi(z1))], ['P(X > x₁)', sig(1 - phi(z1))], ['P(x₁ < X < x₂)', sig(Math.abs(phi(z2) - phi(z1)))], ['Value with probability ' + pp + ' below it', sig(mu + sd * invphi(pp))], ['Middle 95 % lies between', sig(mu - 1.959964 * sd) + ' and ' + sig(mu + 1.959964 * sd)]]) + '</div>' +
          F.plot({ title: 'Normal curve; the thick part is between x₁ and x₂', xl: 'x', yl: 'density', series: [{ name: 'Density', pts: curve, color: 2 }, { name: 'Between x₁ and x₂', pts: shade, color: 0 }] }) +
          '<div class="tcard"><h2>Student’s t distribution with ' + sig(df) + ' degrees of freedom</h2>' + tiles([['P(T < t)', sig(tcdf(tv, df))], ['P(T > t)', sig(1 - tcdf(tv, df))], ['Two-sided p-value for |t|', sig(2 * (1 - tcdf(Math.abs(tv), df)))], ['Critical t for 95 % (two-sided)', sig(tinv(0.975, df))], ['Critical t for 99 % (two-sided)', sig(tinv(0.995, df))], ['Critical t for 90 % (two-sided)', sig(tinv(0.95, df))]]) + '</div>';
      } else if (v.tab === 'test') {
        var al = Number(v.alpha); if (!(al > 0 && al < 1)) throw new Error('α must be between 0 and 1, for example 0.05.');
        var A = nums(v.s1, 2, 'sample 1'), tt, dfv, diff, se, label, p, mean1;
        if (v.test === 'one') { var m0 = Number(v.mu0); if (!isFinite(m0)) throw new Error('Enter the value to compare with.'); var sa = stats(A); mean1 = sa.mean; diff = sa.mean - m0; se = sa.sem; dfv = sa.n - 1; label = 'Mean of the sample minus ' + sig(m0); }
        else if (v.test === 'pair') { var B = nums(v.s2, 2, 'the “after” values'); if (B.length !== A.length) throw new Error('The two lists need the same number of values (' + A.length + ' and ' + B.length + ').'); var dd = A.map(function (x, i) { return B[i] - x; }), sd2 = stats(dd); mean1 = sd2.mean; diff = sd2.mean; se = sd2.sem; dfv = sd2.n - 1; label = 'Mean change (after − before)'; }
        else { var B2 = nums(v.s2, 2, 'sample 2'), sa2 = stats(A), sb2 = stats(B2); mean1 = sa2.mean; diff = sa2.mean - sb2.mean; se = Math.sqrt(sa2.var1 / sa2.n + sb2.var1 / sb2.n); dfv = Math.pow(sa2.var1 / sa2.n + sb2.var1 / sb2.n, 2) / (Math.pow(sa2.var1 / sa2.n, 2) / (sa2.n - 1) + Math.pow(sb2.var1 / sb2.n, 2) / (sb2.n - 1)); label = 'Mean 1 − mean 2 (' + sig(sa2.mean) + ' − ' + sig(sb2.mean) + ')'; }
        if (!(se > 0)) throw new Error('The values do not vary, so the test cannot be worked out.');
        tt = diff / se; p = 2 * (1 - tcdf(Math.abs(tt), dfv)); var crit = tinv(1 - al / 2, dfv);
        h = tiles([[label, sig(diff)], ['Standard error', sig(se)], ['t statistic', sig(tt)], ['Degrees of freedom', sig(dfv)], ['Two-sided p-value', sig(p)], [(100 * (1 - al)).toFixed(0).replace(/\.0+$/, '') + ' % confidence interval for that', sig(diff - crit * se) + ' to ' + sig(diff + crit * se)]]) +
          '<div class="tcard"><p style="margin:0"><b>' + (p < al ? 'The difference is statistically significant' : 'No significant difference') + '</b> at α = ' + esc(String(al)) + ': ' + (p < al ? 'if there were really no difference, a result this large would happen only ' + (p * 100 < 0.01 ? 'rarely' : 'about ' + sig(p * 100) + ' % of the time') + '.' : 'a result this large could easily happen by chance (p = ' + sig(p) + ').') + '</p></div>' +
          warn(['A small p-value shows the difference is unlikely to be chance, not that it is large or important: look at the interval. The test assumes roughly bell-shaped data and independent measurements.']);
      } else {
        var P = cols(v.xy); if (P.length < 3) throw new Error('Enter at least three x, y pairs.'); if (P.some(function (r) { return r.length < 2 || !r.every(isFinite); })) throw new Error('Each line needs two numbers: x and y.');
        var X = P.map(function (r) { return r[0]; }), Y = P.map(function (r) { return r[1]; }), sx = stats(X), sy = stats(Y), nn = X.length, sxy = 0, q;
        for (q = 0; q < nn; q++) sxy += (X[q] - sx.mean) * (Y[q] - sy.mean);
        if (!(sx.ss > 0) || !(sy.ss > 0)) throw new Error('x and y both need to vary.');
        var r = sxy / Math.sqrt(sx.ss * sy.ss), slope = sxy / sx.ss, icpt = sy.mean - slope * sx.mean, df2 = nn - 2, tr = r * Math.sqrt(df2 / Math.max(1e-300, 1 - r * r)), pr = df2 > 0 ? 2 * (1 - tcdf(Math.abs(tr), df2)) : NaN, sse = 0;
        for (q = 0; q < nn; q++) sse += Math.pow(Y[q] - icpt - slope * X[q], 2);
        var line = [[sx.min, icpt + slope * sx.min], [sx.max, icpt + slope * sx.max]];
        h = tiles([['Correlation r', sig(r)], ['R²', sig(r * r)], ['Trend line', 'y = ' + sig(slope) + ' x ' + (icpt < 0 ? '− ' : '+ ') + sig(Math.abs(icpt))], ['Slope', sig(slope)], ['Intercept', sig(icpt)], ['p-value for r', sig(pr)], ['Typical error about the line', sig(Math.sqrt(sse / Math.max(1, df2)))], ['Pairs', String(nn)]]) +
          F.plot({ title: 'Data and straight-line trend', xl: 'x', yl: 'y', series: [{ name: 'Trend', pts: line, color: 0 }, { name: 'Data', dots: true, color: 1, pts: P.map(function (rr) { return [rr[0], rr[1]]; }) }] }) +
          warn(['Correlation shows the two move together, not that one causes the other. For curves rather than straight lines use the Curve Fitter.']);
      }
      out.innerHTML = h;
    } catch (e) { out.innerHTML = '<div class="tcard"><p>⚠ ' + esc(e.message) + '</p></div>'; }
  }
  root.addEventListener('click', function (e) { var b = e.target.closest('[data-tab]'); if (!b) return; v.tab = b.getAttribute('data-tab'); T.store.set('stats', v); form(); show(); });
  root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (!k) return; v[k] = e.target.value; T.store.set('stats', v); show(); });
  root.addEventListener('change', function (e) { if (e.target.getAttribute('data-k') === 'test') { v.test = e.target.value; T.store.set('stats', v); form(); show(); } });
  form(); show();
})();
