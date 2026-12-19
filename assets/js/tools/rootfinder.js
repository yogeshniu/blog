/* Root finder: solve f(x) = 0 with bisection, false position, secant and Newton, and compare how fast each one converges. */
(function () {
  var need = F.need, n = F.n;
  function f1(src) { var g = ME.compile(src, ['x']); return function (x) { return g(x); }; }
  F.tool({
    id: 'rootfinder',
    fields: [['f', 'f(x) =', 'x^3 - 2*x - 5', null, 'text'], ['a', 'Left end a', 2], ['b', 'Right end b', 3], ['tol', 'Stop when the step is below', 1e-10], ['maxit', 'Most steps', 60], ['df', 'Derivative f′(x) for Newton (optional; blank = worked out for you)', '', null, 'text']],
    run: function (v) {
      var f = f1(v.f), a = v.a, b = v.b, tol = Math.abs(v.tol) || 1e-10, maxit = Math.round(v.maxit);
      need(isFinite(a) && isFinite(b) && a !== b, 'Give two different ends a and b.'); if (a > b) { var t = a; a = b; b = t; }
      need(maxit >= 1 && maxit <= 500, 'Use between 1 and 500 steps.'); need(tol > 0, 'The tolerance must be above zero.');
      var d = String(v.df).trim() ? f1(v.df) : function (x) { var h = 1e-6 * Math.max(1, Math.abs(x)); return (f(x + h) - f(x - h)) / (2 * h); };
      var fa = f(a), fb = f(b); need(isFinite(fa) && isFinite(fb), 'f(x) cannot be worked out at one of the ends.');
      // look for every sign change in [a, b]
      var N = 400, xs = [], prevx = a, prevf = fa, brackets = [], i;
      for (i = 1; i <= N; i++) { var x = a + (b - a) * i / N, fx = f(x); if (isFinite(fx) && isFinite(prevf) && (prevf === 0 || prevf * fx < 0)) brackets.push([prevx, x]); prevx = x; prevf = fx; }
      var runs = [];
      function rec(name, rows, ok, why) { runs.push({ name: name, rows: rows, ok: ok, why: why, root: rows.length ? rows[rows.length - 1][1] : NaN }); }
      // bisection
      if (fa * fb <= 0) {
        var lo = a, hi = b, flo = fa, rows = [], k, conv = false;
        for (k = 1; k <= maxit; k++) { var m = (lo + hi) / 2, fm = f(m); rows.push([k, m, fm, (hi - lo) / 2]); if (fm === 0 || (hi - lo) / 2 < tol) { conv = true; break; } if (flo * fm < 0) { hi = m; } else { lo = m; flo = fm; } }
        rec('Bisection', rows, conv);
      } else rec('Bisection', [], false, 'needs f(a) and f(b) of opposite signs');
      // false position (Illinois variant keeps it from stalling)
      if (fa * fb <= 0) {
        var l = a, h = b, fl = fa, fh = fb, side = 0, rows2 = [], conv2 = false, last = NaN;
        for (k = 1; k <= maxit; k++) {
          var c = (l * fh - h * fl) / (fh - fl), fc = f(c); rows2.push([k, c, fc, isNaN(last) ? Math.abs(h - l) : Math.abs(c - last)]);
          if (fc === 0 || (!isNaN(last) && Math.abs(c - last) < tol)) { conv2 = true; break; } last = c;
          if (fc * fh > 0) { h = c; fh = fc; if (side === -1) fl /= 2; side = -1; } else { l = c; fl = fc; if (side === 1) fh /= 2; side = 1; }
        }
        rec('False position', rows2, conv2);
      } else rec('False position', [], false, 'needs f(a) and f(b) of opposite signs');
      // secant
      var x0 = a, x1 = b, f0 = fa, f1v = fb, rows3 = [], conv3 = false;
      for (k = 1; k <= maxit; k++) {
        if (f1v === f0) { rec('Secant', rows3, false, 'the two last points gave the same f(x)'); conv3 = null; break; }
        var x2 = x1 - f1v * (x1 - x0) / (f1v - f0), fx2 = f(x2); rows3.push([k, x2, fx2, Math.abs(x2 - x1)]);
        if (!isFinite(x2)) { rec('Secant', rows3, false, 'the steps ran away'); conv3 = null; break; }
        if (fx2 === 0 || Math.abs(x2 - x1) < tol) { conv3 = true; break; } x0 = x1; f0 = f1v; x1 = x2; f1v = fx2;
      }
      if (conv3 !== null) rec('Secant', rows3, conv3);
      // Newton, starting from the middle
      var xn = (a + b) / 2, rows4 = [], conv4 = false, bad = null;
      for (k = 1; k <= maxit; k++) {
        var fx = f(xn), dx = d(xn);
        if (!isFinite(dx) || dx === 0) { bad = 'the slope was zero or undefined at x = ' + n(xn, 6); break; }
        var xnew = xn - fx / dx; rows4.push([k, xnew, f(xnew), Math.abs(xnew - xn)]);
        if (!isFinite(xnew) || Math.abs(xnew) > 1e12) { bad = 'the steps ran away'; break; }
        if (Math.abs(xnew - xn) < tol) { conv4 = true; xn = xnew; break; } xn = xnew;
      }
      rec('Newton', rows4, conv4 && !bad, bad);
      var fscale = Math.max(1, Math.abs(fa), Math.abs(fb));
      runs.forEach(function (r) { if (r.ok && !(Math.abs(f(r.root)) <= 1e-6 * fscale)) { r.ok = false; r.why = 'it settled where f(x) = ' + F.sig(f(r.root), 3) + ', which is a jump or a pole, not a root'; } });
      var best = runs.filter(function (r) { return r.ok; }), ref = best.length ? best.reduce(function (p, q) { return Math.abs(f(q.root)) < Math.abs(f(p.root)) ? q : p; }).root : NaN;
      var tiles = [];
      runs.forEach(function (r) { tiles.push([r.name, r.ok ? 'x = ' + F.sig(r.root, 12) + ' in ' + r.rows.length + ' steps' : 'did not finish: ' + (r.why || 'no convergence in ' + r.rows.length + ' steps')]); });
      tiles.push(['Sign changes found in [a, b]', brackets.length ? brackets.length + (brackets.length === 1 ? ' (one root)' : ' (several roots: try narrower ends)') + ': ' + brackets.slice(0, 4).map(function (q) { return '[' + n(q[0], 4) + ', ' + n(q[1], 4) + ']'; }).join(' ') : 'none, so the ends may not enclose a root']);
      if (!isNaN(ref)) tiles.push(['f at the best root', F.sig(f(ref), 3)]);
      var plots = [], series = [];
      runs.forEach(function (r, ix) { if (r.rows.length && !isNaN(ref)) series.push({ name: r.name, pts: r.rows.map(function (q) { return [q[0], Math.log10(Math.max(Math.abs(q[1] - ref), 1e-17))]; }), color: ix, dots: true }); });
      if (series.length) plots.push({ title: 'How fast each method closes in (lower is better)', xl: 'step', yl: 'log10 of the distance from the root', series: series });
      var dense = [], j, lo2 = a, hi2 = b; for (j = 0; j <= 200; j++) { var xx = lo2 + (hi2 - lo2) * j / 200, yy = f(xx); if (isFinite(yy)) dense.push([xx, yy]); }
      plots.unshift({ title: 'The curve f(x) between a and b', xl: 'x', yl: 'f(x)', series: [{ name: 'f(x)', pts: dense, color: 0 }, { name: 'zero line', pts: [[a, 0], [b, 0]], color: 4, dash: true }] });
      var rowsAll = []; runs.forEach(function (r) { r.rows.slice(0, 12).forEach(function (q) { rowsAll.push([r.name, q[0], F.sig(q[1], 12), F.sig(q[2], 4), F.sig(q[3], 4)]); }); });
      return { tiles: tiles, plots: plots, table: { head: ['Method', 'Step', 'x', 'f(x)', 'Change in x'], rows: rowsAll }, files: [{ name: 'root-steps.csv', text: F.csv(['method', 'step', 'x', 'fx', 'change'], [].concat.apply([], runs.map(function (r) { return r.rows.map(function (q) { return [r.name].concat(q); }); }))) }],
        note: 'Bisection always works when f changes sign but is slow. False position and secant are faster. Newton is fastest near the root but can run away from a bad start. Write powers with ^ and functions like sin(x), exp(x), ln(x).' };
    }
  });
})();
