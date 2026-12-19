/* ODE solver: dy/dx = f(x, y) with Euler, Heun and Runge-Kutta 4. Compare them with an exact answer if you know one. */
(function () {
  var need = F.need, n = F.n;
  var FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, exp: Math.exp, ln: Math.log, log: Math.log10, sqrt: Math.sqrt, abs: Math.abs, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh };
  function compile(src) {                                    // a small, safe expression reader (no eval)
    var s = String(src).replace(/\s+/g, '').replace(/−/g, '-').replace(/\*\*/g, '^'), i = 0, out = [], ops = [], tok = [];
    need(s.length > 0, 'Type the formula.');
    var re = /(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(.)/gy, m;
    while ((m = re.exec(s)) !== null) tok.push(m[1] !== undefined ? { t: 'n', v: parseFloat(m[1]) } : m[2] !== undefined ? { t: 'a', v: m[2] } : { t: 'o', v: m[3] });
    need(tok.length > 0, 'Could not read the formula.');
    var prev = null, PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4, 'u': 3 }, RIGHT = { '^': 1, 'u': 1 };
    function popTo(p, right) { while (ops.length) { var top = ops[ops.length - 1]; if (top === '(' || typeof top === 'object') break; if (PREC[top] > p || (PREC[top] === p && !right)) out.push({ op: ops.pop() }); else break; } }
    tok.forEach(function (k, idx) {
      if (k.t === 'n') { out.push({ n: k.v }); prev = 'v'; }
      else if (k.t === 'a') {
        var nx = tok[idx + 1];
        if (FN[k.v] && nx && nx.v === '(') { ops.push({ f: k.v }); prev = 'f'; }
        else if (k.v === 'pi') { out.push({ n: Math.PI }); prev = 'v'; } else if (k.v === 'e') { out.push({ n: Math.E }); prev = 'v'; }
        else if (k.v === 'x' || k.v === 'y' || k.v === 't') { out.push({ v: k.v === 't' ? 'x' : k.v }); prev = 'v'; }
        else throw new Error('Unknown name “' + k.v + '”. Use x, y, numbers, pi, e and functions like sin(x).');
      } else if (k.v === '(') { ops.push('('); prev = '('; }
      else if (k.v === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push({ op: ops.pop() }); need(ops.length, 'A bracket is missing.'); ops.pop(); if (ops.length && typeof ops[ops.length - 1] === 'object') out.push({ fn: ops.pop().f }); prev = 'v'; }
      else if ('+-*/^'.indexOf(k.v) >= 0) {
        var op = k.v; if ((op === '-' || op === '+') && (prev === null || prev === '(' || prev === 'o')) { if (op === '-') { popTo(PREC.u, true); ops.push('u'); } prev = 'o'; return; }
        popTo(PREC[op], !!RIGHT[op]); ops.push(op); prev = 'o';
      } else throw new Error('Unexpected “' + k.v + '”.');
    });
    while (ops.length) { var o = ops.pop(); need(o !== '(' && typeof o !== 'object', 'A bracket is missing.'); out.push({ op: o }); }
    return function (x, y) {
      var st = [], k, a, b;
      for (k = 0; k < out.length; k++) {
        var q = out[k];
        if (q.n !== undefined) st.push(q.n); else if (q.v) st.push(q.v === 'x' ? x : y);
        else if (q.fn) st.push(FN[q.fn](st.pop()));
        else if (q.op === 'u') st.push(-st.pop());
        else { b = st.pop(); a = st.pop(); need(a !== undefined && b !== undefined, 'The formula is not complete.'); st.push(q.op === '+' ? a + b : q.op === '-' ? a - b : q.op === '*' ? a * b : q.op === '/' ? a / b : Math.pow(a, b)); }
      }
      need(st.length === 1, 'The formula is not complete.'); return st[0];
    };
  }
  function march(f, x0, y0, x1, N, method) {
    var h = (x1 - x0) / N, xs = [x0], ys = [y0], x = x0, y = y0, i;
    for (i = 0; i < N; i++) {
      if (method === 'euler') y += h * f(x, y);
      else if (method === 'heun') { var k1 = f(x, y), k2 = f(x + h, y + h * k1); y += h / 2 * (k1 + k2); }
      else { var a = f(x, y), b = f(x + h / 2, y + h / 2 * a), c = f(x + h / 2, y + h / 2 * b), d = f(x + h, y + h * c); y += h / 6 * (a + 2 * b + 2 * c + d); }
      x = x0 + (i + 1) * h; xs.push(x); ys.push(y);
    }
    return { x: xs, y: ys };
  }
  F.tool({
    id: 'odesolver',
    fields: [['f', 'dy/dx = f(x, y) =', 'x + y', null, 'text'], ['x0', 'Start x', 0], ['y0', 'Start y', 1], ['x1', 'End x', 2], ['N', 'Steps', 10], ['ex', 'Exact answer y(x), if you know it (optional)', '2*exp(x) - x - 1', null, 'text']],
    run: function (v) {
      var f = compile(v.f), N = Math.round(v.N);
      need(N >= 1 && N <= 5000, 'Use between 1 and 5000 steps.'); need(v.x1 !== v.x0, 'The end x must differ from the start x.');
      var ex = String(v.ex).trim() ? compile(v.ex) : null, exact = ex ? function (x) { return ex(x, 0); } : null;
      var E = march(f, v.x0, v.y0, v.x1, N, 'euler'), H = march(f, v.x0, v.y0, v.x1, N, 'heun'), R = march(f, v.x0, v.y0, v.x1, N, 'rk4');
      [E, H, R].forEach(function (s) { need(s.y.every(isFinite), 'The solution blows up or leaves the range of the formula. Try fewer or smaller steps, or a shorter interval.'); });
      var last = N, tiles = [['Euler at the end', n(E.y[last], 6)], ['Heun at the end', n(H.y[last], 6)], ['RK4 at the end', n(R.y[last], 6)]];
      if (exact) {
        var ee = Math.abs(E.y[last] - exact(v.x1)), eh = Math.abs(H.y[last] - exact(v.x1)), er = Math.abs(R.y[last] - exact(v.x1));
        tiles.push(['Exact at the end', n(exact(v.x1), 6)], ['Error: Euler / Heun / RK4', F.sig(ee, 3) + ' / ' + F.sig(eh, 3) + ' / ' + F.sig(er, 3)]);
        if (2 * N <= 20000) {
          var E2 = march(f, v.x0, v.y0, v.x1, 2 * N, 'euler'), H2 = march(f, v.x0, v.y0, v.x1, 2 * N, 'heun'), R2 = march(f, v.x0, v.y0, v.x1, 2 * N, 'rk4'), ord = function (a, b) { return a > 1e-14 && b > 1e-14 ? Math.log(a / b) / Math.LN2 : NaN; };
          tiles.push(['Observed order (halving the step)', n(ord(ee, Math.abs(E2.y[2 * N] - exact(v.x1))), 2) + ' / ' + n(ord(eh, Math.abs(H2.y[2 * N] - exact(v.x1))), 2) + ' / ' + n(ord(er, Math.abs(R2.y[2 * N] - exact(v.x1))), 2)]);
        }
      }
      var pts = function (s) { return s.x.map(function (x, i) { return [x, s.y[i]]; }); }, plots = [], series = [{ name: 'Euler', pts: pts(E), color: 2 }, { name: 'Heun', pts: pts(H), color: 3 }, { name: 'RK4', pts: pts(R), color: 1 }];
      if (exact) { var dense = [], k; for (k = 0; k <= 200; k++) { var xx = v.x0 + (v.x1 - v.x0) * k / 200; dense.push([xx, exact(xx)]); } series.unshift({ name: 'Exact', pts: dense, color: 0 }); }
      plots.push({ title: 'The solutions', xl: 'x', yl: 'y', series: series });
      var rows = [], step = Math.max(1, Math.round(N / 20)), i;
      for (i = 0; i <= N; i += step) rows.push([n(E.x[i], 5), n(E.y[i], 6), n(H.y[i], 6), n(R.y[i], 6)].concat(exact ? [n(exact(E.x[i]), 6), F.sig(Math.abs(R.y[i] - exact(E.x[i])), 3)] : []));
      if (exact) plots.push({ title: 'Error against x (smaller is better)', xl: 'x', yl: 'absolute error', series: [{ name: 'Euler', pts: E.x.map(function (x, k2) { return [x, Math.abs(E.y[k2] - exact(x))]; }), color: 2 }, { name: 'Heun', pts: H.x.map(function (x, k2) { return [x, Math.abs(H.y[k2] - exact(x))]; }), color: 3 }, { name: 'RK4', pts: R.x.map(function (x, k2) { return [x, Math.abs(R.y[k2] - exact(x))]; }), color: 1 }] });
      var csv = F.csv(['x', 'euler', 'heun', 'rk4'], E.x.map(function (x, k3) { return [x, E.y[k3], H.y[k3], R.y[k3]]; }));
      return { tiles: tiles, plots: plots, table: { head: ['x', 'Euler', 'Heun', 'RK4'].concat(exact ? ['Exact', 'RK4 error'] : []), rows: rows }, files: [{ name: 'ode-solution.csv', text: csv }],
        note: 'Euler is first order, Heun second, RK4 fourth: halving the step should cut the error by about 2, 4 and 16 times. Write powers with ^ and functions like sin(x), exp(x), sqrt(x), ln(x).' };
    }
  });
})();
