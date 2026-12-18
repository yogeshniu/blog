/* Level book: reduced levels by rise and fall, with the arithmetic check and closing error. */
(function () {
  var need = F.need, n = F.n;
  F.tool({ id: 'level-book',
    fields: [['rl', 'Reduced level of the first point (m)', 1000], ['close', 'Known level of the last point (m)', 1000], ['K', 'Length of the level run (km)', 0.6]],
    table: { label: 'Station, back sight, intermediate sight, fore sight', help: 'Keep the commas and leave unused columns empty. A change point has both a fore sight and a back sight on one line.', example: 'BM1, 1.425, ,\nA, , 1.860,\nB, , 2.105,\nCP1, 0.985, , 2.640\nC, , 1.320,\nD, , 1.015,\nCP2, 2.310, , 0.745\nE, , 1.560,\nCP3, 1.870, , 1.205\nBM1, , , 1.996' },
    run: function (v, rows) {
      need(rows.length >= 2, 'Enter at least two lines.');
      var s = rows.map(function (r) { function c(i) { return r[i] === undefined || r[i] === '' || r[i] === '-' ? null : F.number(r[i], 'a staff reading'); } return { name: r[0], bs: c(1), is: c(2), fs: c(3) }; });
      need(s[0].bs !== null && s[0].is === null && s[0].fs === null, 'The first line needs a back sight only.');
      need(s[s.length - 1].fs !== null && s[s.length - 1].bs === null, 'The last line needs a fore sight and no back sight.');
      var prev = s[0].bs, rl = v.rl, sb = s[0].bs, sf = 0, sr = 0, sfl = 0;
      s[0].rl = rl;
      s.slice(1).forEach(function (q, i) {
        var now = q.fs !== null ? q.fs : q.is;
        need(now !== null && !(q.fs !== null && q.is !== null) && !(q.bs !== null && q.fs === null), 'Line ' + (i + 2) + ': give an intermediate sight, or a fore sight (with a back sight only at a change point).');
        var d = prev - now; if (d >= 0) { q.rise = d; sr += d; } else { q.fall = -d; sfl -= d; }
        rl += d; q.rl = rl;
        if (q.fs !== null) sf += q.fs;
        if (q.bs !== null) { sb += q.bs; prev = q.bs; } else prev = now;
      });
      var err = (rl - v.close) * 1000, allow = 24 * Math.sqrt(Math.max(v.K, 0)), warn = [];
      if (Math.abs(err) > allow) warn.push('Closing error ' + n(err, 0) + ' mm is larger than the allowable ' + n(allow, 0) + ' mm (24√K). Level the run again.');
      function m(x) { return x === null || x === undefined ? '' : x.toFixed(3); }
      var chk = Math.abs((sb - sf) - (sr - sfl)) < 1e-6 && Math.abs((sr - sfl) - (rl - v.rl)) < 1e-6;
      return { tiles: [['Last reduced level', rl.toFixed(3) + ' m'], ['Closing error', n(err, 0) + ' mm'], ['Allowable (24√K)', n(allow, 0) + ' mm'], ['Σ BS − Σ FS', (sb - sf).toFixed(3)], ['Σ rise − Σ fall', (sr - sfl).toFixed(3)], ['Arithmetic check', chk ? 'agrees' : 'does not agree']], warn: warn,
        plots: [{ title: 'Profile of the points', xl: 'point number', yl: 'reduced level (m)', series: [{ name: 'Ground', pts: s.map(function (q, i) { return [i + 1, q.rl]; }) }, { name: 'Stations', dots: true, color: 1, pts: s.map(function (q, i) { return [i + 1, q.rl, q.name]; }) }] }],
        table: { head: ['Station', 'BS', 'IS', 'FS', 'Rise', 'Fall', 'Reduced level'], rows: s.map(function (q) { return [q.name, m(q.bs), m(q.is), m(q.fs), m(q.rise), m(q.fall), q.rl.toFixed(3)]; }) } };
    } });
})();
