/* Decision matrix: AHP weights from pairwise comparisons (with the consistency check), then a weighted score for your options. */
(function () {
  var need = F.need, n = F.n;
  var RI = [0, 0, 0, 0.58, 0.90, 1.12, 1.24, 1.32, 1.41, 1.45, 1.49, 1.51, 1.48, 1.56, 1.57, 1.59];
  function num(s) {
    s = String(s).trim(); if (s === '' || s === '-' || s === '–') return NaN;
    var m = /^(-?[\d.]+)\s*\/\s*([\d.]+)$/.exec(s); if (m) return parseFloat(m[1]) / parseFloat(m[2]);
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  function parse(text) {
    var lines = String(text).split(/\r?\n/).map(function (l) { return l.trim(); }), i = 0;
    while (i < lines.length && !lines[i]) i++;
    need(i < lines.length, 'Paste your criteria and comparisons first, or press “Show the example”.');
    var names = lines[i++].split(/\s*,\s*|\t/).filter(function (s) { return s; });
    need(names.length >= 2 && names.length <= 15, 'Type 2 to 15 criteria names on the first line, separated by commas.');
    var k = names.length, A = [], r;
    for (r = 0; r < k; r++) {
      while (i < lines.length && !lines[i]) i++;
      need(i < lines.length && !/^scores/i.test(lines[i]), 'The comparison table needs ' + k + ' rows, one for each criterion.');
      var cells = lines[i++].split(/[\s,;\t]+/).filter(function (s) { return s !== ''; });
      need(cells.length === k, 'Row ' + (r + 1) + ' needs ' + k + ' numbers (you gave ' + cells.length + '). Write 1/3 for “one third”. Use - for cells below the diagonal to fill them in automatically.');
      A.push(cells.map(function (c) { var x = num(c); need(!isNaN(x) || /^(-|–|—|\?)$/.test(c), 'Row ' + (r + 1) + ': “' + c + '” is not a number. Write 3, 0.5 or 1/3, or - to fill the cell automatically.'); return x; }));
    }
    for (r = 0; r < k; r++) { for (var c = 0; c < k; c++) { if (r === c) A[r][c] = 1; else if (isNaN(A[r][c])) { need(!isNaN(A[c][r]) && A[c][r] > 0, 'Cell (' + (r + 1) + ', ' + (c + 1) + ') is empty and so is its mirror cell.'); A[r][c] = 1 / A[c][r]; } need(A[r][c] > 0 && isFinite(A[r][c]), 'All comparisons must be above zero (1 to 9, or 1/9 to 1).'); } }
    var alts = [];
    while (i < lines.length && !lines[i]) i++;
    if (i < lines.length && /^scores/i.test(lines[i])) {
      i++;
      for (; i < lines.length; i++) {
        if (!lines[i]) continue; var p = lines[i].split(/\s*,\s*|\t/), sc = p.slice(1).map(num);
        need(p.length === k + 1 && sc.every(isFinite), 'Each option line needs a name and ' + k + ' scores, for example: Option A, 7, 5, 9.');
        alts.push({ name: p[0], s: sc });
      }
    }
    return { names: names, A: A, alts: alts };
  }
  function eigen(A) {
    var k = A.length, w = new Array(k).fill(1 / k), it, i, j;
    for (it = 0; it < 500; it++) { var y = A.map(function (row) { return row.reduce(function (s, a, j2) { return s + a * w[j2]; }, 0); }), s = y.reduce(function (p, q) { return p + q; }, 0), nw = y.map(function (q) { return q / s; }), d = 0; for (i = 0; i < k; i++) d = Math.max(d, Math.abs(nw[i] - w[i])); w = nw; if (d < 1e-14) break; }
    var Aw = A.map(function (row) { return row.reduce(function (s, a, j2) { return s + a * w[j2]; }, 0); }), lam = 0; for (i = 0; i < k; i++) lam += Aw[i] / w[i]; lam /= k;
    return { w: w, lam: lam };
  }
  F.tool({
    id: 'ahp', fields: [],
    table: { label: 'Criteria and comparisons (line 1: criteria names; then one row of numbers per criterion; optional “scores” block for your options)',
      help: '', example: 'Cost, Safety, Time, Environment\n1, 1/3, 2, 3\n3, 1, 4, 5\n1/2, 1/4, 1, 2\n1/3, 1/5, 1/2, 1\n\nscores\nOption A, 7, 5, 8, 6\nOption B, 5, 9, 6, 7\nOption C, 9, 4, 5, 3' },
    run: function (vals, rows, raw) {
      var P = parse(raw.data), k = P.names.length, E = eigen(P.A), w = E.w;
      var gm = P.A.map(function (row) { return Math.pow(row.reduce(function (p, q) { return p * q; }, 1), 1 / k); }), gs = gm.reduce(function (p, q) { return p + q; }, 0), gw = gm.map(function (q) { return q / gs; });
      var CI = k > 2 ? (E.lam - k) / (k - 1) : 0, ri = RI[k] || 1.59, CR = k > 2 ? CI / ri : 0;
      var tiles = [['Criteria', String(k)], ['Largest eigenvalue λmax', n(E.lam, 5)], ['Consistency index CI', n(CI, 4)], ['Consistency ratio CR', k > 2 ? n(CR, 4) + (CR < 0.1 ? ' (good: below 0.10)' : ' (too high: revisit your comparisons)') : 'not needed for 2 criteria']];
      var order = w.map(function (x, i) { return i; }).sort(function (p, q) { return w[q] - w[p]; });
      var table = { head: ['Rank', 'Criterion', 'Weight', 'Weight (%)', 'Geometric-mean check'], rows: order.map(function (i, r) { return [r + 1, P.names[i], n(w[i], 5), n(w[i] * 100, 4) + ' %', n(gw[i], 5)]; }) };
      var plots = [{ title: 'Criteria weights', xl: 'criterion number', yl: 'weight', series: [{ name: 'Weight', pts: P.names.map(function (x, i) { return [i + 1, w[i]]; }), color: 0, dots: true }] }];
      var note = 'Comparisons: 1 = equal, 3 = moderately more important, 5 = strongly, 7 = very strongly, 9 = extremely; use 1/3, 1/5 … for the reverse. Criteria in order: ' + P.names.map(function (x, i) { return (i + 1) + ' ' + x; }).join(', ') + '.';
      if (P.alts.length) {
        var tot = P.alts.map(function (a) { return a.s.reduce(function (s, x, i) { return s + x * w[i]; }, 0); }), ord = tot.map(function (x, i) { return i; }).sort(function (p, q) { return tot[q] - tot[p]; });
        tiles.push(['Best option', P.alts[ord[0]].name + ' (score ' + n(tot[ord[0]], 4) + ')']);
        var res = { head: ['Rank', 'Option', 'Weighted score'].concat(P.names), rows: ord.map(function (i, r) { return [r + 1, P.alts[i].name, n(tot[i], 5)].concat(P.alts[i].s.map(function (x) { return n(x, 3); })); }) };
        order.forEach(function (i) { tiles.push(['Weight: ' + P.names[i], n(w[i], 5) + ' (' + n(w[i] * 100, 3) + ' %)']); });
        return { tiles: tiles, table: res, plots: plots, note: note + ' Scores are weighted by the criteria weights.', files: [{ name: 'ahp-weights.csv', text: F.csv(['criterion', 'weight'], P.names.map(function (x, i) { return [x, w[i]]; })) }] };
      }
      return { tiles: tiles, table: table, plots: plots, note: note, files: [{ name: 'ahp-weights.csv', text: F.csv(['criterion', 'weight'], P.names.map(function (x, i) { return [x, w[i]]; })) }] };
    }
  });
})();
