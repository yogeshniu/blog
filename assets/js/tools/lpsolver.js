/* Linear programming solver: two-phase simplex. Write the problem in plain words, for example
 *   max 3x + 2y
 *   x + y <= 4
 *   x + 3y <= 6
 * All variables are zero or more. Gives the best values, shadow prices and, for two variables, a picture. */
(function () {
  var need = F.need, n = F.n, EPS = 1e-9;
  function terms(s) {
    s = s.replace(/\s+/g, '').replace(/−/g, '-'); var out = { c: {}, k: 0 }, m = s.match(/[+-]?[^+-]+/g) || [], i;
    if (s && !m.length) throw new Error('Could not read “' + s + '”.');
    for (i = 0; i < m.length; i++) {
      var t = m[i].match(/^([+-]?)(\d*\.?\d*)\*?([A-Za-z_]\w*)?$/);
      if (!t || (t[2] === '' && !t[3]) || t[2] === '.') throw new Error('Could not read the term “' + m[i] + '”.');
      var sign = t[1] === '-' ? -1 : 1, num = t[2] === '' ? 1 : parseFloat(t[2]);
      if (t[3]) out.c[t[3]] = (out.c[t[3]] || 0) + sign * num; else out.k += sign * num;
    }
    return out;
  }
  function parse(rows) {
    need(rows.length >= 2, 'Write the objective on the first line (for example  max 3x + 2y) and at least one constraint below it.');
    var first = rows[0].join(' ').replace(/−/g, '-'), mo = first.match(/^\s*(max|min|maximi[sz]e|minimi[sz]e)\w*\s*:?\s*(?:[A-Za-z_]\w*\s*=)?\s*(.+)$/i);
    need(mo, 'The first line must start with max or min, for example  max 3x + 2y');
    var maximise = /^max/i.test(mo[1]), obj = terms(mo[2]), cons = [], names = [];
    function see(o) { Object.keys(o.c).forEach(function (v) { if (names.indexOf(v) < 0) names.push(v); }); }
    see(obj);
    rows.slice(1).forEach(function (r, i) {
      var line = r.join(' ').replace(/−/g, '-').replace(/\s+/g, ' ').trim(), m = line.match(/^(.*?)(<=|=<|>=|=>|<|>|=)(.*)$/);
      need(m, 'Constraint ' + (i + 1) + ' needs <=, >= or =:  ' + line);
      var L = terms(m[1]), R = terms(m[3]), rel = m[2] === '<' ? '<=' : m[2] === '>' ? '>=' : m[2] === '=<' ? '<=' : m[2] === '=>' ? '>=' : m[2], coef = {};
      Object.keys(L.c).forEach(function (v) { coef[v] = (coef[v] || 0) + L.c[v]; }); Object.keys(R.c).forEach(function (v) { coef[v] = (coef[v] || 0) - R.c[v]; });
      cons.push({ coef: coef, rel: rel, b: R.k - L.k, text: line }); see({ c: coef });
    });
    need(names.length >= 1 && names.length <= 12, 'Use between 1 and 12 variables.'); need(cons.length <= 25, 'Use at most 25 constraints.');
    return { maximise: maximise, obj: obj.c, objK: obj.k, cons: cons, names: names };
  }
  function simplex(P) {
    var names = P.names, nv = names.length, m = P.cons.length, i, j, A = [], b = [], rel = [], flip = [];
    for (i = 0; i < m; i++) {
      var row = names.map(function (v) { return P.cons[i].coef[v] || 0; }), bi = P.cons[i].b, r = P.cons[i].rel, f = false;
      if (bi < 0) { row = row.map(function (x) { return -x; }); bi = -bi; r = r === '<=' ? '>=' : r === '>=' ? '<=' : '='; f = true; }
      A.push(row); b.push(bi); rel.push(r); flip.push(f);
    }
    var ns = 0, na = 0, slackCol = [], artCol = [];
    rel.forEach(function (r) { if (r !== '=') ns++; if (r !== '<=') na++; });
    var N = nv + ns + na, T = [], basis = [], isArt = Array(N).fill(false), sc = nv, ac = nv + ns;
    for (i = 0; i < m; i++) {
      var t = A[i].slice(); while (t.length < N + 1) t.push(0);
      if (rel[i] === '<=') { t[sc] = 1; slackCol[i] = sc; basis[i] = sc; sc++; }
      else if (rel[i] === '>=') { t[sc] = -1; slackCol[i] = sc; sc++; t[ac] = 1; isArt[ac] = true; basis[i] = ac; ac++; }
      else { slackCol[i] = -1; t[ac] = 1; isArt[ac] = true; basis[i] = ac; ac++; }
      t[N] = b[i]; T.push(t);
    }
    var iters = 0;
    function pivot(pr, pc) {
      var pv = T[pr][pc], k, q; for (k = 0; k <= N; k++) T[pr][k] /= pv;
      for (q = 0; q < m; q++) { if (q === pr) continue; var f = T[q][pc]; if (Math.abs(f) > 0) for (k = 0; k <= N; k++) T[q][k] -= f * T[pr][k]; }
      basis[pr] = pc; iters++;
    }
    function reduced(cost) { var rc = [], k, q; for (k = 0; k < N; k++) { var z = 0; for (q = 0; q < m; q++) z += cost[basis[q]] * T[q][k]; rc[k] = cost[k] - z; } return rc; }
    function run(cost, allowArt) {
      for (var guard = 0; guard < 5000; guard++) {
        var rc = reduced(cost), pc = -1, k, q;
        for (k = 0; k < N; k++) if ((allowArt || !isArt[k]) && rc[k] < -1e-9) { pc = k; break; }       // Bland's rule: the first improving column
        if (pc < 0) return 'optimal';
        var pr = -1, best = Infinity;
        for (q = 0; q < m; q++) if (T[q][pc] > 1e-9) { var ratio = T[q][N] / T[q][pc]; if (ratio < best - 1e-12 || (Math.abs(ratio - best) <= 1e-12 && basis[q] < basis[pr])) { best = ratio; pr = q; } }
        if (pr < 0) return 'unbounded';
        pivot(pr, pc);
      }
      return 'cycling';
    }
    if (na) {
      var c1 = Array(N).fill(0); for (j = 0; j < N; j++) if (isArt[j]) c1[j] = 1;
      run(c1, true);
      var sum = 0; for (i = 0; i < m; i++) if (isArt[basis[i]]) sum += T[i][N];
      if (sum > 1e-7) return { status: 'infeasible', iters: iters };
      for (i = 0; i < m; i++) if (isArt[basis[i]]) { for (j = 0; j < N; j++) if (!isArt[j] && Math.abs(T[i][j]) > 1e-9) { pivot(i, j); break; } }
    }
    var c2 = Array(N).fill(0); for (j = 0; j < nv; j++) c2[j] = (P.maximise ? -1 : 1) * (P.obj[names[j]] || 0);
    var st = run(c2, false);
    if (st !== 'optimal') return { status: st, iters: iters };
    var x = Array(nv).fill(0); for (i = 0; i < m; i++) if (basis[i] < nv) x[basis[i]] = T[i][N];
    var rc = reduced(c2), duals = [];
    for (i = 0; i < m; i++) {
      if (rel[i] === '=') { duals.push(null); continue; }
      var y = rel[i] === '<=' ? -rc[slackCol[i]] : rc[slackCol[i]];
      duals.push((P.maximise ? -1 : 1) * y * (flip[i] ? -1 : 1));
    }
    var obj = P.objK; for (j = 0; j < nv; j++) obj += (P.obj[names[j]] || 0) * x[j];
    return { status: 'optimal', x: x, obj: obj, duals: duals, iters: iters };
  }
  function polygon(P, res) {
    var lines = [], xv = P.names[0], yv = P.names[1], xs = [], ys = [];
    P.cons.forEach(function (c) { lines.push([c.coef[xv] || 0, c.coef[yv] || 0, c.b, c.rel]); });
    lines.push([1, 0, 0, '>=']); lines.push([0, 1, 0, '>=']);
    var pts = [], i, j;
    function ok(x, y) { return lines.every(function (l) { var v = l[0] * x + l[1] * y; return l[3] === '<=' ? v <= l[2] + 1e-7 : l[3] === '>=' ? v >= l[2] - 1e-7 : Math.abs(v - l[2]) < 1e-7; }); }
    for (i = 0; i < lines.length; i++) for (j = i + 1; j < lines.length; j++) {
      var a = lines[i], b = lines[j], det = a[0] * b[1] - a[1] * b[0]; if (Math.abs(det) < 1e-12) continue;
      var x = (a[2] * b[1] - a[1] * b[2]) / det, y = (a[0] * b[2] - a[2] * b[0]) / det; if (ok(x, y)) pts.push([x, y]);
    }
    return pts;
  }
  F.tool({
    id: 'lpsolver', fields: [],
    table: { label: 'Your problem (first line: max or min and the objective; then one constraint per line)', help: '', example: 'max 3x + 2y\nx + y <= 4\nx + 3y <= 6\nx <= 3' },
    run: function (v, rows) {
      var P = parse(rows), r = simplex(P), tiles, warn = [];
      if (r.status !== 'optimal') {
        return { tiles: [['Result', r.status === 'infeasible' ? 'No solution: the constraints contradict each other' : r.status === 'unbounded' ? 'Unbounded: the objective can grow without limit' : 'Stopped (cycling)'], ['Pivots', String(r.iters)]], note: 'Check the signs of the constraints and that every variable is limited. Variables are always zero or more.' };
      }
      var table = { head: ['Variable', 'Best value'], rows: P.names.map(function (nm, i) { return [nm, n(r.x[i], 6)]; }) }, cons = P.cons.map(function (c, i) {
        var act = P.names.reduce(function (s, nm, k) { return s + (c.coef[nm] || 0) * r.x[k]; }, 0), slack = c.rel === '<=' ? c.b - act : c.rel === '>=' ? act - c.b : 0;
        return [i + 1, c.text, n(act, 6), n(Math.abs(slack) < 1e-7 ? 0 : slack, 6), Math.abs(slack) < 1e-7 ? 'binding' : 'slack left', r.duals[i] === null ? '–' : n(Math.abs(r.duals[i]) < 1e-9 ? 0 : r.duals[i], 6)];
      });
      var out = { tiles: [['Status', 'Optimal'], [P.maximise ? 'Largest value' : 'Smallest value', n(r.obj, 6)]].concat(P.names.map(function (nm, i) { return [nm, n(r.x[i], 6)]; })).concat([['Pivots', String(r.iters)]]), table: { head: ['#', 'Constraint', 'Left side at the answer', 'Unused room', 'State', 'Shadow price'], rows: cons }, files: [{ name: 'lp-solution.csv', text: F.csv(['Variable', 'Value'], P.names.map(function (nm, i) { return [nm, r.x[i]]; })) }],
        note: 'The shadow price is how much the best value changes if the right-hand side of that constraint grows by 1. A constraint with room left has a shadow price of 0.' };
      if (P.names.length === 2) {
        var pts = polygon(P, r), cx = pts.reduce(function (s, p) { return s + p[0]; }, 0) / (pts.length || 1), cy = pts.reduce(function (s, p) { return s + p[1]; }, 0) / (pts.length || 1);
        pts.sort(function (a, b) { return Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx); }); if (pts.length) pts.push(pts[0]);
        var span = Math.max.apply(null, pts.map(function (p) { return Math.max(p[0], p[1]); }).concat([1])) * 1.15, ser = [{ name: 'Feasible region', pts: pts, color: 0 }];
        var cxv = P.obj[P.names[0]] || 0, cyv = P.obj[P.names[1]] || 0, level = r.obj - P.objK;
        if (Math.abs(cxv) + Math.abs(cyv) > 0) { var line = []; if (Math.abs(cyv) > 1e-12) { line = [[0, level / cyv], [span, (level - cxv * span) / cyv]]; } else line = [[level / cxv, 0], [level / cxv, span]]; ser.push({ name: 'Objective line at the answer', pts: line, color: 1, dash: true }); }
        ser.push({ name: 'Best point', pts: [[r.x[0], r.x[1], 'best']], dots: true, color: 1 });
        out.plots = [{ title: 'Feasible region and the best point', xl: P.names[0], yl: P.names[1], series: ser }];
      }
      return out;
    }
  });
})();
