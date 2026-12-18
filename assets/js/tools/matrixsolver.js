/* Matrix and equation solver: linear systems with every step, inverse, determinant, eigenvalues and polynomial roots. */
(function () {
  var root = T.root, esc = T.esc, F_ = window.F;
  var saved = T.store.get('matrix', null) || {};
  var EX = { solve: { A: '2 1 -1\n-3 -1 2\n-2 1 2', b: '8\n-11\n-3' }, inv: { A: '4 7 2\n3 6 1\n2 5 3' }, eig: { A: '2 -1 0\n-1 2 -1\n0 -1 2' }, poly: { p: '1 -6 11 -6' } };
  var v = { mode: saved.mode || 'solve', A: saved.A || EX.solve.A, b: saved.b || EX.solve.b, p: saved.p || EX.poly.p };
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">What do you want to do?<select data-k="mode"><option value="solve">Solve linear equations A x = b (with steps)</option><option value="inv">Determinant, inverse and rank of A</option><option value="eig">Eigenvalues and eigenvectors of A</option><option value="poly">Roots of a polynomial</option></select></label></div>' +
    '<div id="mx-a" style="margin-top:12px"><label class="tfield" style="display:block">Matrix A: one row per line<textarea class="tinput" data-k="A" rows="5" spellcheck="false" style="width:100%;font-family:monospace"></textarea></label></div>' +
    '<div id="mx-b" style="margin-top:12px"><label class="tfield" style="display:block">Right-hand side b: one value per line<textarea class="tinput" data-k="b" rows="4" spellcheck="false" style="width:100%;font-family:monospace"></textarea></label></div>' +
    '<div id="mx-p" style="margin-top:12px"><label class="tfield" style="display:block">Coefficients from the highest power down (x³ − 6x² + 11x − 6 is 1 −6 11 −6)<input class="tinput" data-k="p" style="width:100%;font-family:monospace"></label></div>' +
    '<p class="thint">Numbers can be written as fractions such as 1/3. Up to 8 × 8. Paste from a spreadsheet.</p><button type="button" class="tbtn" id="mx-ex">Show an example</button></div><div id="mx-out" aria-live="polite"></div>';
  var out = root.querySelector('#mx-out');
  function el(k) { return root.querySelector('[data-k="' + k + '"]'); }
  ['mode', 'A', 'b', 'p'].forEach(function (k) { el(k).value = v[k]; });

  function cell(c) {
    var t = String(c).trim().replace('−', '-'), m = /^(-?[\d.]+)\s*\/\s*(-?[\d.]+)$/.exec(t), x = m ? Number(m[1]) / Number(m[2]) : Number(t);
    if (!isFinite(x) || t === '') throw new Error('"' + c + '" is not a number.');
    if (Math.abs(x) > 1e100) throw new Error('"' + c + '" is too large to work with.');
    return x;
  }
  function grid(text, what) {
    var rows = String(text).split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) { return l.split(/[\s,;\t]+/).map(cell); });
    if (!rows.length) throw new Error('Enter ' + what + '.');
    rows.forEach(function (r) { if (r.length !== rows[0].length) throw new Error('Every row of ' + what + ' needs the same number of values.'); });
    if (rows.length > 8 || rows[0].length > 8) throw new Error('Please keep ' + what + ' to 8 rows and 8 columns.');
    return rows;
  }
  function sig(x) { if (Math.abs(x) < 1e-12) return '0'; var s = Number(x.toPrecision(7)); return Math.abs(s) >= 1e9 || Math.abs(s) < 1e-5 ? s.toExponential(4) : String(s); }
  function cx(re, im) { if (Math.abs(im) < 1e-9 * Math.max(1, Math.abs(re))) return sig(re); return sig(re) + (im < 0 ? ' − ' : ' + ') + sig(Math.abs(im)) + 'i'; }
  function mat(M, hi) { var w = 0, s = M.map(function (r) { return r.map(function (x) { var t = sig(x); w = Math.max(w, t.length); return t; }); }); return s.map(function (r, i) { return r.map(function (t, j) { return (hi && hi[1] === j ? '| ' : '') + t.padStart(w); }).join('  '); }).join('\n'); }
  function pre(t) { return '<pre style="margin:6px 0 12px;padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--entry);overflow-x:auto;font-size:.85rem">' + esc(t) + '</pre>'; }
  function tiles(a) { return '<div class="hl-tiles">' + a.map(function (t) { return '<div><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>'; }).join('') + '</div>'; }
  function card(h, body) { return '<div class="tcard"><h2>' + esc(h) + '</h2>' + body + '</div>'; }
  var EPS = 1e-10;
  /* Gaussian elimination to reduced form; returns rank, pivots and (optionally) the written steps */
  function reduce(M, aug, steps) {
    var A = M.map(function (r) { return r.slice(); }), n = A.length, m = A[0].length, r = 0, c, i, j, piv = [], scale = Math.max.apply(null, [].concat.apply([], A).map(Math.abs)) || 1;
    if (steps) steps.push('Start with the augmented matrix [A | b]:\n' + mat(A, aug ? [0, m - 1] : null));
    for (c = 0; c < (aug ? m - 1 : m) && r < n; c++) {
      var p = r; for (i = r + 1; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
      if (Math.abs(A[p][c]) < EPS * scale) continue;
      if (p !== r) { var t = A[p]; A[p] = A[r]; A[r] = t; if (steps) steps.push('Swap row ' + (r + 1) + ' and row ' + (p + 1) + ' so the pivot is the largest value in column ' + (c + 1) + '.\n' + mat(A, aug ? [0, m - 1] : null)); }
      var d = A[r][c]; if (Math.abs(d - 1) > 1e-12) { for (j = 0; j < m; j++) A[r][j] /= d; if (steps) steps.push('Divide row ' + (r + 1) + ' by ' + sig(d) + ' to make the pivot 1.\n' + mat(A, aug ? [0, m - 1] : null)); }
      var did = []; for (i = 0; i < n; i++) if (i !== r && Math.abs(A[i][c]) > EPS * scale) { var f = A[i][c]; for (j = 0; j < m; j++) A[i][j] -= f * A[r][j]; did.push('R' + (i + 1) + ' − (' + sig(f) + ') R' + (r + 1)); }
      if (steps && did.length) steps.push('Clear column ' + (c + 1) + ': ' + did.join(', ') + '.\n' + mat(A, aug ? [0, m - 1] : null));
      piv.push(c); r++;
    }
    return { A: A, rank: r, piv: piv };
  }
  function det(M) { var A = M.map(function (r) { return r.slice(); }), n = A.length, d = 1, i, j, k; for (i = 0; i < n; i++) { var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; if (Math.abs(A[p][i]) < 1e-14) return 0; if (p !== i) { var t = A[p]; A[p] = A[i]; A[i] = t; d = -d; } d *= A[i][i]; for (j = i + 1; j < n; j++) { var f = A[j][i] / A[i][i]; for (k = i; k < n; k++) A[j][k] -= f * A[i][k]; } } return d; }
  function inverse(M) { var n = M.length, aug = M.map(function (r, i) { return r.concat(M.map(function (_, j) { return i === j ? 1 : 0; })); }), R = reduce(aug, false); if (R.rank < n || R.piv[n - 1] !== n - 1) return null; return R.A.map(function (r) { return r.slice(n); }); }
  function mul(A, B) { return A.map(function (r) { return B[0].map(function (_, j) { return r.reduce(function (s, x, k) { return s + x * B[k][j]; }, 0); }); }); }
  /* polynomial roots (Durand–Kerner), coefficients highest power first */
  function roots(c) {
    while (c.length > 1 && c[0] === 0) c = c.slice(1);
    var n = c.length - 1, zeros = 0; while (n > 0 && c[c.length - 1] === 0) { c = c.slice(0, -1); n--; zeros++; }
    var out = []; for (var z = 0; z < zeros; z++) out.push([0, 0]);
    if (n < 1) return out;
    var a = c.map(function (x) { return x / c[0]; }), R = [], i, j, it, radius = 1 + Math.max.apply(null, a.slice(1).map(Math.abs));
    for (i = 0; i < n; i++) R.push([radius * 0.5 * Math.cos(2 * Math.PI * i / n + 0.4), radius * 0.5 * Math.sin(2 * Math.PI * i / n + 0.4)]);
    function ev(x) { var re = 1, im = 0, k; for (k = 1; k <= n; k++) { var t = re * x[0] - im * x[1] + a[k]; im = re * x[1] + im * x[0]; re = t; } return [re, im]; }
    for (it = 0; it < 800; it++) {
      var moved = 0;
      for (i = 0; i < n; i++) {
        var p = ev(R[i]), dre = 1, dim = 0;
        for (j = 0; j < n; j++) if (j !== i) { var xr = R[i][0] - R[j][0], xi = R[i][1] - R[j][1], t = dre * xr - dim * xi; dim = dre * xi + dim * xr; dre = t; }
        var den = dre * dre + dim * dim || 1e-300, qr = (p[0] * dre + p[1] * dim) / den, qi = (p[1] * dre - p[0] * dim) / den;
        R[i][0] -= qr; R[i][1] -= qi; moved = Math.max(moved, Math.abs(qr) + Math.abs(qi));
      }
      if (moved < 1e-14 * radius) break;
    }
    R.forEach(function (r) { if (Math.abs(r[1]) < 1e-9 * Math.max(1, Math.abs(r[0]))) r[1] = 0; out.push(r); });
    return out;
  }
  function charPoly(M) { /* Faddeev–LeVerrier, highest power first */ var n = M.length, c = [1], Mk = M.map(function (r) { return r.map(function () { return 0; }); }), k, i; var I = M.map(function (_, i) { return M.map(function (_, j) { return i === j ? 1 : 0; }); }); var Ak = I; for (k = 1; k <= n; k++) { Ak = k === 1 ? M : mul(M, Mk); var tr = 0; for (i = 0; i < n; i++) tr += Ak[i][i]; var ck = -tr / k; c.push(ck); Mk = Ak.map(function (r, a) { return r.map(function (x, b) { return x + (a === b ? ck : 0); }); }); } return c; }
  function nullvec(M, lam) { var n = M.length, B = M.map(function (r, i) { return r.map(function (x, j) { return x - (i === j ? lam : 0); }); }), R = reduce(B, false); if (R.rank >= n) return null; var free = -1, j; for (j = 0; j < n; j++) if (R.piv.indexOf(j) === -1) { free = j; break; } if (free < 0) return null; var x = []; for (j = 0; j < n; j++) x.push(0); x[free] = 1; R.piv.forEach(function (c, i) { x[c] = -R.A[i][free]; }); var nm = Math.hypot.apply(null, x); return x.map(function (q) { return q / nm; }); }

  function show() {
    try {
      var h = '';
      if (v.mode === 'poly') {
        var co = String(v.p).trim().split(/[\s,;]+/).map(cell); if (co.length < 2 || co.length > 21) throw new Error('Give between 2 and 21 coefficients.'); if (co.every(function (x) { return x === 0; })) throw new Error('All the coefficients are zero.');
        var rs = roots(co), deg = co.length - 1 - (function () { var z = 0; while (co[z] === 0) z++; return z; })();
        var name = co.map(function (c, i) { var p = co.length - 1 - i; return c === 0 ? '' : (c < 0 ? ' − ' : (i ? ' + ' : '')) + (Math.abs(c) === 1 && p ? '' : sig(Math.abs(c))) + (p ? 'x' + (p > 1 ? '^' + p : '') : ''); }).join('').trim();
        var res = co.map(function (_, i) { return i; });
        h = tiles([['Polynomial', name || '0'], ['Degree', String(deg)], ['Roots found', String(rs.length)]]) + card('Roots', '<table style="width:100%;border-collapse:collapse"><tbody>' + rs.map(function (r, i) { var re = r[0], im = r[1], ev = 0, k, xr = 1, xi = 0; for (k = 0; k < co.length; k++) { ev = ev; } var rr = 0, ri = 0; co.forEach(function (c) { var t = rr * re - ri * im + c; ri = rr * im + ri * re; rr = t; }); return '<tr><th scope="row" style="text-align:left;padding:6px 8px 6px 0;border-bottom:1px solid var(--border)">x<sub>' + (i + 1) + '</sub></th><td style="padding:6px;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums">' + esc(cx(re, im)) + '</td><td style="padding:6px 0;border-bottom:1px solid var(--border);text-align:right;color:var(--secondary)">check: |p(x)| = ' + esc(Math.hypot(rr, ri).toExponential(1)) + '</td></tr>'; }).join('') + '</tbody></table>') + '<p class="thint">A real polynomial has complex roots in pairs. A check value near zero means the root is accurate.</p>';
      } else {
        var A = grid(v.A, 'matrix A'), n = A.length, m = A[0].length;
        if (v.mode === 'solve') {
          var bb = grid(v.b, 'the right-hand side b'); if (bb.length !== n || bb[0].length !== 1) throw new Error('b needs one value for each row of A (' + n + ' values, one per line).');
          var aug = A.map(function (r, i) { return r.concat(bb[i]); }), steps = [], R = reduce(aug, true, n <= 5 && m <= 5 ? steps : null);
          var rankA = reduce(A, false).rank, rankAug = reduce(aug, false).rank;
          if (rankA < rankAug) h = card('No solution', '<p>The equations contradict each other (the rank of A is ' + rankA + ' but the rank of [A | b] is ' + rankAug + '), so no values of the unknowns satisfy all of them.</p>');
          else if (rankA < m) h = card('Infinitely many solutions', '<p>There are ' + (m - rankA) + ' free variable(s): the equations do not pin down every unknown. Rank ' + rankA + ' with ' + m + ' unknowns.</p>');
          else {
            var xs = []; R.piv.forEach(function (c, i) { xs[c] = R.A[i][m]; });
            var resid = Math.max.apply(null, A.map(function (r, i) { return Math.abs(r.reduce(function (s, a, j) { return s + a * xs[j]; }, 0) - bb[i][0]); }));
            h = tiles(xs.map(function (x, i) { return ['x' + (i + 1), sig(x)]; }).concat([['Largest residual', resid.toExponential(1)], ['Determinant of A', n === m ? sig(det(A)) : '–']])) + (steps.length ? card('Steps (Gauss–Jordan elimination)', steps.map(function (s) { return pre(s); }).join('') + '<p>Each row now reads x = value, so the solution is read straight from the last column.</p>') : '');
          }
        } else if (v.mode === 'inv') {
          var rk = reduce(A, false).rank, d = n === m ? det(A) : null, inv = n === m ? inverse(A) : null;
          h = tiles([['Size', n + ' × ' + m], ['Rank', String(rk)], ['Determinant', d === null ? 'needs a square matrix' : sig(d)], ['Trace', n === m ? sig(A.reduce(function (s, r, i) { return s + r[i]; }, 0)) : '–'], ['Invertible', n !== m ? 'no (not square)' : inv ? 'yes' : 'no (determinant is zero)']]);
          if (inv) { h += card('Inverse of A', pre(mat(inv))) + card('Check: A × inverse', pre(mat(mul(A, inv).map(function (r) { return r.map(function (x) { return Math.abs(x) < 1e-10 ? 0 : x; }); })))); }
          h += card('A transposed', pre(mat(A[0].map(function (_, j) { return A.map(function (r) { return r[j]; }); }))));
        } else {
          if (n !== m) throw new Error('Eigenvalues need a square matrix.');
          var cp = charPoly(A), ev = roots(cp), sym = A.every(function (r, i) { return r.every(function (x, j) { return Math.abs(x - A[j][i]) < 1e-12; }); });
          ev.sort(function (a, b2) { return Math.hypot(b2[0], b2[1]) - Math.hypot(a[0], a[1]); });
          h = tiles([['Size', n + ' × ' + n], ['Symmetric', sym ? 'yes: all eigenvalues are real' : 'no'], ['Determinant', sig(det(A))], ['Trace', sig(A.reduce(function (s, r, i) { return s + r[i]; }, 0))]]) +
            card('Eigenvalues and eigenvectors', '<table style="width:100%;border-collapse:collapse"><tbody>' + ev.map(function (r, i) { var vec = r[1] === 0 ? nullvec(A, r[0]) : null; return '<tr><th scope="row" style="text-align:left;padding:6px 8px 6px 0;border-bottom:1px solid var(--border);vertical-align:top">λ<sub>' + (i + 1) + '</sub> = ' + esc(cx(r[0], r[1])) + '</th><td style="padding:6px;border-bottom:1px solid var(--border);font-variant-numeric:tabular-nums">' + (vec ? 'eigenvector (' + esc(vec.map(sig).join(', ')) + ')' : r[1] === 0 ? '' : 'complex pair: no real eigenvector') + '</td></tr>'; }).join('') + '</tbody></table>') +
            card('Characteristic polynomial', pre('λ' + (n > 1 ? '^' + n : '') + ' coefficients: ' + cp.map(sig).join('  ')));
        }
      }
      out.innerHTML = h;
    } catch (e) { out.innerHTML = '<div class="tcard"><p>⚠ ' + esc(e.message) + '</p></div>'; }
  }
  function layout() { root.querySelector('#mx-b').hidden = v.mode !== 'solve'; root.querySelector('#mx-a').hidden = v.mode === 'poly'; root.querySelector('#mx-p').hidden = v.mode !== 'poly'; }
  root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (!k) return; v[k] = e.target.value; T.store.set('matrix', v); if (k === 'mode') layout(); show(); });
  root.addEventListener('change', function (e) { if (e.target.getAttribute('data-k') === 'mode') { v.mode = e.target.value; if (EX[v.mode] && EX[v.mode].A) { v.A = EX[v.mode].A; el('A').value = v.A; if (EX[v.mode].b) { v.b = EX[v.mode].b; el('b').value = v.b; } } T.store.set('matrix', v); layout(); show(); } });
  root.querySelector('#mx-ex').addEventListener('click', function () { var e = EX[v.mode]; if (e.A) { v.A = e.A; el('A').value = e.A; } if (e.b) { v.b = e.b; el('b').value = e.b; } if (e.p) { v.p = e.p; el('p').value = e.p; } T.store.set('matrix', v); show(); });
  layout(); show();
})();
