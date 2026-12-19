/* Integrate and differentiate: trapezoid, Simpson, Boole, Gauss-Legendre, Romberg and adaptive Simpson, and finite-difference slopes. */
(function () {
  var need = F.need, n = F.n;
  var GX = [0, 0.5384693101056831, -0.5384693101056831, 0.9061798459386640, -0.9061798459386640], GW = [0.5688888888888889, 0.4786286704993665, 0.4786286704993665, 0.2369268850561891, 0.2369268850561891];
  function trap(f, a, b, N) { var h = (b - a) / N, s = (f(a) + f(b)) / 2, i; for (i = 1; i < N; i++) s += f(a + i * h); return s * h; }
  function mid(f, a, b, N) { var h = (b - a) / N, s = 0, i; for (i = 0; i < N; i++) s += f(a + (i + 0.5) * h); return s * h; }
  function simp(f, a, b, N) { var h = (b - a) / N, s = f(a) + f(b), i; for (i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  function simp38(f, a, b, N) { var h = (b - a) / N, s = f(a) + f(b), i; for (i = 1; i < N; i++) s += (i % 3 ? 3 : 2) * f(a + i * h); return s * 3 * h / 8; }
  function boole(f, a, b, N) { var h = (b - a) / N, s = 0, i; for (i = 0; i < N; i += 4) { var x = a + i * h; s += 2 * h / 45 * (7 * f(x) + 32 * f(x + h) + 12 * f(x + 2 * h) + 32 * f(x + 3 * h) + 7 * f(x + 4 * h)); } return s; }
  function gauss(f, a, b, N) { var h = (b - a) / N, s = 0, i, j; for (i = 0; i < N; i++) { var c = a + (i + 0.5) * h; for (j = 0; j < 5; j++) s += GW[j] * f(c + GX[j] * h / 2); } return s * h / 2; }
  function romberg(f, a, b, K) {
    var R = [], i, j; R[0] = [trap(f, a, b, 1)];
    for (i = 1; i <= K; i++) { R[i] = [trap(f, a, b, Math.pow(2, i))]; for (j = 1; j <= i; j++) R[i][j] = R[i][j - 1] + (R[i][j - 1] - R[i - 1][j - 1]) / (Math.pow(4, j) - 1); }
    return R;
  }
  function adaptive(f, a, b, eps) {
    var evals = 0;
    function g(x) { evals++; return f(x); }
    function rec(a, b, fa, fm, fb, whole, eps, depth) {
      var m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2, flm = g(lm), frm = g(rm), left = (m - a) / 6 * (fa + 4 * flm + fm), right = (b - m) / 6 * (fm + 4 * frm + fb), d = left + right - whole;
      if (depth <= 0 || Math.abs(d) <= 15 * eps) return left + right + d / 15;
      return rec(a, m, fa, flm, fm, left, eps / 2, depth - 1) + rec(m, b, fm, frm, fb, right, eps / 2, depth - 1);
    }
    var fa = g(a), fb = g(b), fm = g((a + b) / 2), whole = (b - a) / 6 * (fa + 4 * fm + fb);
    return { v: rec(a, b, fa, fm, fb, whole, eps, 40), evals: evals };
  }
  F.tool({
    id: 'integrate',
    fields: [['f', 'f(x) =', 'exp(-x^2)', null, 'text'], ['a', 'From a', 0], ['b', 'To b', 2], ['N', 'Strips N (a multiple of 12 suits every method)', 12], ['ex', 'Exact value, if you know it (optional, a number or formula)', '0.8820813907624215', null, 'text'], ['x0', 'Slope: find f′ at x =', 1], ['h', 'Slope step h', 0.1]],
    run: function (v) {
      var f0 = ME.compile(v.f, ['x']), f = function (x) { return f0(x); }, a = v.a, b = v.b, N = Math.round(v.N);
      need(isFinite(a) && isFinite(b) && a !== b, 'Give two different limits a and b.'); need(N >= 1 && N <= 100000, 'Use between 1 and 100000 strips.');
      need(isFinite(f(a)) && isFinite(f((a + b) / 2)) && isFinite(f(b)), 'f(x) cannot be worked out at a, the middle or b. If it blows up at an end, move that limit in a little.');
      var ad = adaptive(f, a, b, 1e-11), ref, hasExact = false, exs = String(v.ex).trim();
      if (exs) { try { ref = ME.compile(exs, [])(); hasExact = isFinite(ref); } catch (e) { hasExact = false; } }
      if (!hasExact) ref = ad.v;
      var Ne = N % 2 ? N + 1 : N, rows = [], tiles = [], skipped = [];
      function add(name, val, evals, order) { rows.push([name, F.sig(val, 12), F.sig(Math.abs(val - ref), 3), String(evals), order]); }
      add('Midpoint', mid(f, a, b, N), N, '2');
      add('Trapezoid', trap(f, a, b, N), N + 1, '2');
      add('Simpson 1/3' + (Ne !== N ? ' (N raised to ' + Ne + ')' : ''), simp(f, a, b, Ne), Ne + 1, '4');
      if (N % 3 === 0) add('Simpson 3/8', simp38(f, a, b, N), N + 1, '4'); else skipped.push('Simpson 3/8 (N must be a multiple of 3)');
      if (N % 4 === 0) add('Boole', boole(f, a, b, N), N + 1, '6'); else skipped.push('Boole (N must be a multiple of 4)');
      add('Gauss–Legendre (5 points per strip)', gauss(f, a, b, N), 5 * N, '10');
      var K = Math.min(12, Math.max(3, Math.ceil(Math.log2(N)))), R = romberg(f, a, b, K); add('Romberg (' + K + ' levels)', R[K][K], Math.pow(2, K) + 1, 'rises');
      add('Adaptive Simpson (to 1e-11)', ad.v, ad.evals, 'adapts');
      tiles.push(['Best estimate', F.sig(ad.v, 12)]); tiles.push([hasExact ? 'Exact value used' : 'Reference used', F.sig(ref, 12) + (hasExact ? '' : ' (adaptive Simpson)')]);
      if (exs && !hasExact) tiles.push(['Note', 'Could not read the exact value, so the adaptive result is the reference.']);
      // convergence plot
      var series = [{ name: 'Trapezoid', f: trap, color: 2 }, { name: 'Simpson', f: simp, color: 3 }, { name: 'Gauss 5-point', f: gauss, color: 1 }].map(function (m) {
        var pts = [], k; for (k = 1; k <= 8; k++) { var NN = Math.pow(2, k), e = Math.abs(m.f(f, a, b, NN) - ref); pts.push([k, Math.log10(Math.max(e, 1e-17))]); }
        return { name: m.name, pts: pts, color: m.color, dots: true };
      });
      // slopes
      var x0 = v.x0, h = v.h; need(h > 0, 'The slope step h must be above zero.'); need(isFinite(f(x0 + h)) && isFinite(f(x0 - h)), 'f(x) cannot be worked out near the slope point.');
      var fwd = (f(x0 + h) - f(x0)) / h, bwd = (f(x0) - f(x0 - h)) / h, cen = (f(x0 + h) - f(x0 - h)) / (2 * h), five = (-f(x0 + 2 * h) + 8 * f(x0 + h) - 8 * f(x0 - h) + f(x0 - 2 * h)) / (12 * h);
      var c2 = (f(x0 + h / 2) - f(x0 - h / 2)) / h, rich = c2 + (c2 - cen) / 3;
      var best = (function () { var hh = Math.max(Math.abs(x0), 1) * 1e-3, D = function (s) { return (-f(x0 + 2 * s) + 8 * f(x0 + s) - 8 * f(x0 - s) + f(x0 - 2 * s)) / (12 * s); }, d1 = D(hh), d2 = D(hh / 2); return d2 + (d2 - d1) / 15; })();
      var drows = [['Forward', F.sig(fwd, 10), F.sig(Math.abs(fwd - best), 3), '1'], ['Backward', F.sig(bwd, 10), F.sig(Math.abs(bwd - best), 3), '1'], ['Central', F.sig(cen, 10), F.sig(Math.abs(cen - best), 3), '2'], ['Five-point', F.sig(five, 10), F.sig(Math.abs(five - best), 3), '4'], ['Richardson (central, h and h/2)', F.sig(rich, 10), F.sig(Math.abs(rich - best), 3), '4']];
      tiles.push(['Slope at x = ' + n(x0, 4) + ' (reference)', F.sig(best, 10)]);
      var out = { tiles: tiles, plots: [{ title: 'Error against the number of strips (lower is better)', xl: 'strips = 2^k, k', yl: 'log10 of the error', series: series }, { title: 'The curve and the area', xl: 'x', yl: 'f(x)', series: [{ name: 'f(x)', pts: (function () { var d = [], j; for (j = 0; j <= 200; j++) { var xx = a + (b - a) * j / 200, yy = f(xx); if (isFinite(yy)) d.push([xx, yy]); } return d; })(), color: 0 }] }],
        table: { head: ['Method', 'Value', 'Error', 'f evaluations', 'Order'], rows: rows },
        note: (skipped.length ? 'Skipped: ' + skipped.join('; ') + '. ' : '') + 'Slopes, with the error against a careful reference — ' + drows.map(function (r) { return r[0] + ' ' + r[1] + ' (error ' + r[2] + ')'; }).join('; ') + '. For the exact value type a number or a formula such as 2*pi/3.' };
      return out;
    }
  });
})();
