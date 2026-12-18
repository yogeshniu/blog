/* Fit a curve to pasted x, y data: polynomials of degree 1 to 5, power, exponential, logarithmic and more. */
(function () {
  var need = F.need, n = F.n;
  function sig(v) { if (v === 0) return '0'; var s = Number(v.toPrecision(6)); return Math.abs(s) >= 1e7 || Math.abs(s) < 1e-4 ? s.toExponential(5).replace(/\.?0+e/, 'e').replace('e+', 'e') : String(s); }
  function term(c, body, first) { var s = sig(Math.abs(c)) + body; return first ? (c < 0 ? '−' : '') + s : (c < 0 ? ' − ' : ' + ') + s; }
  function solve(A, b) {
    var m = b.length, i, j, k, t;
    for (i = 0; i < m; i++) {
      var p = i; for (j = i + 1; j < m; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      if (Math.abs(A[p][i]) < 1e-14) return null;
      t = A[i]; A[i] = A[p]; A[p] = t; t = b[i]; b[i] = b[p]; b[p] = t;
      for (j = i + 1; j < m; j++) { var f = A[j][i] / A[i][i]; for (k = i; k < m; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; }
    }
    var out = []; for (i = m - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < m; j++) s -= A[i][j] * out[j]; out[i] = s / A[i][i]; }
    return out;
  }
  function linear(X, Y) { var m = X.length, mx = 0, my = 0, i; for (i = 0; i < m; i++) { mx += X[i] / m; my += Y[i] / m; } var sxx = 0, sxy = 0; for (i = 0; i < m; i++) { sxx += (X[i] - mx) * (X[i] - mx); sxy += (X[i] - mx) * (Y[i] - my); } if (sxx === 0) return null; var b = sxy / sxx; return [my - b * mx, b]; }
  /* least squares polynomial: fitted on a centred, scaled x, then written in x itself */
  function poly(xs, ys, deg) {
    var m = xs.length, mean = xs.reduce(function (a, b) { return a + b; }, 0) / m, sc = Math.max.apply(null, xs.map(function (v) { return Math.abs(v - mean); })) || 1, z = xs.map(function (v) { return (v - mean) / sc; }), i, j, k;
    var A = [], b = []; for (i = 0; i <= deg; i++) { A.push([]); b.push(0); for (j = 0; j <= deg; j++) A[i].push(0); }
    for (k = 0; k < m; k++) for (i = 0; i <= deg; i++) { b[i] += ys[k] * Math.pow(z[k], i); for (j = 0; j <= deg; j++) A[i][j] += Math.pow(z[k], i + j); }
    var c = solve(A, b); if (!c) return null;
    /* expand sum c_k ((x - mean) / sc)^k into powers of x */
    var out = []; for (i = 0; i <= deg; i++) out.push(0);
    var base = [1]; for (k = 0; k <= deg; k++) { for (i = 0; i < base.length; i++) out[i] += c[k] * base[i] / Math.pow(sc, k); var nx = []; for (i = 0; i <= base.length; i++) nx.push(0); for (i = 0; i < base.length; i++) { nx[i + 1] += base[i]; nx[i] -= base[i] * mean; } base = nx; }
    return { c: out, centre: mean, scale: sc, z: c, u: c.map(function (v, i) { return v / Math.pow(sc, i); }), far: Math.abs(mean) > 3 * sc };
  }
  var MODELS = [
    { id: 'p1', name: 'Straight line', k: 2, deg: 1 },
    { id: 'p2', name: 'Polynomial, degree 2', k: 3, deg: 2 }, { id: 'p3', name: 'Polynomial, degree 3', k: 4, deg: 3 }, { id: 'p4', name: 'Polynomial, degree 4', k: 5, deg: 4 }, { id: 'p5', name: 'Polynomial, degree 5', k: 6, deg: 5 },
    { id: 'pow', name: 'Power', k: 2, ok: function (x, y) { return x.every(function (v) { return v > 0; }) && y.every(function (v) { return v > 0; }); }, fit: function (x, y) { var l = linear(x.map(Math.log), y.map(Math.log)); return l && { a: Math.exp(l[0]), b: l[1] }; }, f: function (P, x) { return P.a * Math.pow(x, P.b); }, eq: function (P) { return 'y = ' + sig(P.a) + ' x^' + sig(P.b); }, xl: function (P) { return P.a + '*x^' + P.b; }, note: 'needs x and y above zero' },
    { id: 'exp', name: 'Exponential', k: 2, ok: function (x, y) { return y.every(function (v) { return v > 0; }); }, fit: function (x, y) { var l = linear(x, y.map(Math.log)); return l && { a: Math.exp(l[0]), b: l[1] }; }, f: function (P, x) { return P.a * Math.exp(P.b * x); }, eq: function (P) { return 'y = ' + sig(P.a) + ' e^(' + sig(P.b) + ' x)'; }, xl: function (P) { return P.a + '*EXP(' + P.b + '*x)'; }, note: 'needs y above zero' },
    { id: 'log', name: 'Logarithmic', k: 2, ok: function (x) { return x.every(function (v) { return v > 0; }); }, fit: function (x, y) { var l = linear(x.map(Math.log), y); return l && { a: l[0], b: l[1] }; }, f: function (P, x) { return P.a + P.b * Math.log(x); }, eq: function (P) { return 'y = ' + sig(P.a) + term(P.b, ' ln x', false); }, xl: function (P) { return P.a + '+' + P.b + '*LN(x)'; }, note: 'needs x above zero' },
    { id: 'rec', name: 'Reciprocal', k: 2, ok: function (x) { return x.every(function (v) { return v !== 0; }); }, fit: function (x, y) { var l = linear(x.map(function (v) { return 1 / v; }), y); return l && { a: l[0], b: l[1] }; }, f: function (P, x) { return P.a + P.b / x; }, eq: function (P) { return 'y = ' + sig(P.a) + term(P.b, ' / x', false); }, xl: function (P) { return P.a + '+' + P.b + '/x'; }, note: 'needs x not zero' },
    { id: 'hyp', name: 'Saturating (x / (a + b x))', k: 2, ok: function (x, y) { return x.every(function (v) { return v !== 0; }) && y.every(function (v) { return v !== 0; }); }, fit: function (x, y) { var l = linear(x.map(function (v) { return 1 / v; }), y.map(function (v) { return 1 / v; })); return l && { a: l[1], b: l[0] }; }, f: function (P, x) { return x / (P.a + P.b * x); }, eq: function (P) { return 'y = x / (' + sig(P.a) + term(P.b, ' x', false) + ')'; }, xl: function (P) { return 'x/(' + P.a + '+' + P.b + '*x)'; }, note: 'needs x and y not zero' },
    { id: 'off', name: 'Power with offset (rating curve)', k: 3, ok: function (x, y) { return y.every(function (v) { return v > 0; }); }, fit: function (x, y) {
      var lo = Math.min.apply(null, x), hi = Math.max.apply(null, x), sp = hi - lo, best = null, k, ly = y.map(Math.log);
      if (!(sp > 0)) return null;
      for (k = 1; k <= 1500; k++) { var c = lo - sp * 1.5 * k / 1500, l = linear(x.map(function (v) { return Math.log(v - c); }), ly); if (!l) continue; var sse = 0, i; for (i = 0; i < x.length; i++) sse += Math.pow(ly[i] - l[0] - l[1] * Math.log(x[i] - c), 2); if (!best || sse < best.sse) best = { sse: sse, a: Math.exp(l[0]), b: l[1], c: c }; }
      return best; }, f: function (P, x) { return x > P.c ? P.a * Math.pow(x - P.c, P.b) : NaN; }, eq: function (P) { return 'y = ' + sig(P.a) + ' (x ' + (P.c < 0 ? '+ ' + sig(-P.c) : '− ' + sig(P.c)) + ')^' + sig(P.b); }, xl: function (P) { return P.a + '*(x-(' + P.c + '))^' + P.b; }, note: 'stage and discharge: Q = a (h − h₀)^b' }
  ];
  MODELS.forEach(function (m) {
    if (m.deg) {
      m.fit = function (x, y) { return poly(x, y, m.deg); };
      m.f = function (P, x) { var s = 0, i, u = (x - P.centre) / P.scale; for (i = P.z.length - 1; i >= 0; i--) s = s * u + P.z[i]; return s; };
      m.eq = function (P) { var co = P.far ? P.u : P.c, v = P.far ? '(x − ' + sig(P.centre) + ')' : 'x', s = (P.far ? 'y = ' : 'y = '), i, first = true; for (i = m.deg; i >= 0; i--) { if (co[i] === 0 && !first) continue; s += term(co[i], i === 0 ? '' : i === 1 ? ' ' + v : ' ' + v + '^' + i, first); first = false; } return s; };
      m.xl = function (P) { var co = P.far ? P.u : P.c, v = P.far ? '(x-' + P.centre + ')' : 'x'; return co.map(function (c, i) { return c + (i ? '*' + v + '^' + i : ''); }).join('+'); };
    }
  });
  function stats(m, P, x, y) { var my = y.reduce(function (a, b) { return a + b; }, 0) / y.length, sse = 0, sst = 0, i; for (i = 0; i < x.length; i++) { var e = y[i] - m.f(P, x[i]); sse += e * e; sst += (y[i] - my) * (y[i] - my); } var r2 = sst ? 1 - sse / sst : 1; return { r2: r2, adj: x.length > m.k ? 1 - (1 - r2) * (x.length - 1) / (x.length - m.k) : NaN, rmse: Math.sqrt(sse / x.length) }; }
  F.tool({ id: 'curve-fitter',
    fields: [['show', 'Equation to use', 'best', [['best', 'The best fit (highest adjusted R², not over-fitted)']].concat(MODELS.map(function (m) { return [m.id, m.name]; }))], ['xq', 'Find y for this x (optional)', '1.6', null, 'text'], ['yq', 'Find x for this y (optional)', '', null, 'text']],
    table: { label: 'Your data: x, y', help: 'One pair per line. Examples: stage and discharge, depth and area, year and rainfall, any measurements.', example: '0.52, 1.1\n0.68, 2.3\n0.83, 4.0\n1.02, 6.8\n1.25, 11.2\n1.48, 17.0\n1.90, 30.5\n2.35, 49' },
    run: function (v, rows) {
      var pts = rows.map(function (r) { return [F.number(r[r.length - 2], 'x'), F.number(r[r.length - 1], 'y')]; });
      need(pts.length >= 3, 'Enter at least three x, y pairs.');
      var xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; }), res = [];
      need(Math.max.apply(null, xs) > Math.min.apply(null, xs), 'All the x values are the same.');
      MODELS.forEach(function (m) {
        if (xs.length < m.k + 0 || (m.deg && xs.length <= m.deg)) { res.push({ m: m, why: 'needs more points' }); return; }
        if (m.ok && !m.ok(xs, ys)) { res.push({ m: m, why: m.note }); return; }
        var P = m.fit(xs, ys); if (!P) { res.push({ m: m, why: 'could not be fitted' }); return; }
        var s = stats(m, P, xs, ys); if (!isFinite(s.r2)) { res.push({ m: m, why: 'could not be fitted' }); return; }
        res.push({ m: m, P: P, s: s });
      });
      var ok = res.filter(function (r) { return r.P; });
      need(ok.length, 'No equation could be fitted to these data.');
      var score = function (r) { return isFinite(r.s.adj) ? r.s.adj : r.s.r2 - 1; }, ranked = ok.slice().sort(function (a, b) { return score(b) - score(a); });
      var sane = ranked.filter(function (r) { return xs.length >= 2 * r.m.k; }), pick = v.show === 'best' ? (sane[0] || ranked[0]) : ok.filter(function (r) { return r.m.id === v.show; })[0];
      if (!pick) { var bad = res.filter(function (r) { return r.m.id === v.show; })[0]; need(false, 'That equation cannot be fitted to these data' + (bad && bad.why ? ': ' + bad.why : '') + '.'); }
      var warn = [], lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs), xq = String(v.xq).trim(), yq = String(v.yq).trim(), yAt = null, xAt = null;
      if (xq !== '') { var q = Number(xq); need(isFinite(q), 'Enter x as a number, or leave it empty.'); yAt = pick.m.f(pick.P, q); if (q < lo || q > hi) warn.push('x = ' + q + ' is outside your data (' + n(lo) + ' to ' + n(hi) + '): this is extrapolation and can be far wrong.'); }
      if (yq !== '') { var t = Number(yq); need(isFinite(t), 'Enter y as a number, or leave it empty.'); var prev = null, N = 4000, k; xAt = []; for (k = 0; k <= N; k++) { var xx = lo + (hi - lo) * k / N, d = pick.m.f(pick.P, xx) - t; if (isFinite(d) && prev !== null && prev.d * d <= 0) { var a = prev.x, b = xx, i; for (i = 0; i < 50; i++) { var mid = (a + b) / 2; if ((pick.m.f(pick.P, a) - t) * (pick.m.f(pick.P, mid) - t) <= 0) b = mid; else a = mid; } xAt.push((a + b) / 2); } prev = isFinite(d) ? { x: xx, d: d } : prev; } }
      if (pick.m.deg && pick.m.deg >= 4 && xs.length < 3 * pick.m.k) warn.push('A degree ' + pick.m.deg + ' curve through only ' + xs.length + ' points can wiggle between them and mislead. Prefer the simplest equation that fits well.');
      if (ranked.length > 1 && pick.s.r2 > 0.999 && xs.length <= pick.m.k + 1) warn.push('The fit is nearly exact because there are almost as many unknowns as points; it proves little.');
      var curve = [], N2 = 200, i; for (i = 0; i <= N2; i++) { var x2 = lo - (hi - lo) * 0.03 + (hi - lo) * 1.06 * i / N2, y2 = pick.m.f(pick.P, x2); if (isFinite(y2)) curve.push([x2, y2]); }
      var resid = pts.map(function (q) { return [q[0], q[1] - pick.m.f(pick.P, q[0])]; });
      var centred = pick.P.far ? 'Your x values are far from zero (for example years), so the equation is written in x − ' + sig(pick.P.centre) + ', which keeps the numbers small and exact.' : '';
      var tiles = [['Equation', pick.m.eq(pick.P)], ['R²', sig(pick.s.r2)], ['Adjusted R²', isFinite(pick.s.adj) ? sig(pick.s.adj) : 'needs more points'], ['Typical error (RMSE)', sig(pick.s.rmse)], ['Points', String(xs.length)]];
      if (yAt !== null) tiles.push(['y at x = ' + xq, isFinite(yAt) ? sig(yAt) : 'not defined here']);
      if (xAt !== null) tiles.push(['x for y = ' + yq, xAt.length ? xAt.map(sig).join(' or ') : 'none within your data']);
      tiles.push(['Excel formula, with x in cell A2', '=' + pick.m.xl(pick.P).replace(/\(x-/g, '(A2-').replace(/\bx\b/g, 'A2').replace(/\*x\^/g, '*A2^').replace(/\+-/g, '-').replace(/\^1(?![\d.])/g, '').replace(/e\+?(-?\d)/gi, 'E$1')]);
      var table = { head: ['Equation type', 'Equation', 'R²', 'Adjusted R²', 'Typical error'], rows: ranked.map(function (r) { return [r.m.name + (xs.length < 2 * r.m.k ? ' (too many constants for ' + xs.length + ' points)' : ''), r.m.eq(r.P), sig(r.s.r2), isFinite(r.s.adj) ? sig(r.s.adj) : '', sig(r.s.rmse)]; }).concat(res.filter(function (r) { return !r.P; }).map(function (r) { return [r.m.name, 'not possible: ' + r.why, '', '', '']; })) };
      var out = pts.map(function (q, i) { var f = pick.m.f(pick.P, q[0]); return [q[0], q[1], f, q[1] - f]; });
      return { tiles: tiles, warn: warn.concat(centred ? [centred] : []),
        plots: [{ title: 'Data and fitted curve', xl: 'x', yl: 'y', series: [{ name: pick.m.name, pts: curve }, { name: 'Your data', dots: true, color: 1, pts: pts }] }, { title: 'Residuals (data minus curve): a good fit scatters evenly about zero', xl: 'x', yl: 'y − fitted', series: [{ name: 'Residual', dots: true, color: 2, pts: resid }, { name: 'Zero', dash: true, color: 0, pts: [[lo, 0], [hi, 0]] }] }],
        table: table,
        files: [{ name: 'fit-' + pick.m.id + '.csv', text: F.csv(['x', 'y', 'fitted', 'residual'], out.map(function (r) { return r.map(function (c) { return Number(c.toPrecision(10)); }); })) }, { name: 'all-equations.csv', text: F.csv(table.head, table.rows) }],
        note: 'R² is worked out on your own y values for every type, so the types can be compared fairly (Excel reports R² for power and exponential trendlines in log form). Adjusted R² penalises extra constants: a higher degree always raises R², so judge by adjusted R² and common sense, and never trust a curve far outside your data.' };
    } });
})();
