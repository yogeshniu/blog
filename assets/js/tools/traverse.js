/* Closed traverse adjusted by the Bowditch rule. */
(function () {
  var need = F.need, n = F.n, R = Math.PI / 180;
  function bearing(t) {
    var p = String(t).split(/[°'"\s:-]+/).filter(Boolean).map(Number);
    need(p.length >= 1 && p.length <= 3 && p.every(isFinite), 'Write bearings as 45.5 or 45-30-00: "' + t + '"');
    var d = p[0] + (p[1] || 0) / 60 + (p[2] || 0) / 3600;
    need(d >= 0 && d < 360, 'Bearings run from 0 to 360 degrees: "' + t + '"');
    return d;
  }
  F.tool({ id: 'traverse-adjustment', fields: [['E', 'Easting of the first station (m)', 1000], ['N', 'Northing of the first station (m)', 1000]],
    table: { label: 'Line, whole circle bearing, distance (m)', help: 'Go once round and back to the start. Bearings as 45-30-20 or 45.5.', example: 'AB, 30-00-13, 120.51\nBC, 110-00-08, 98.06\nCD, 185-31-29, 101.84\nDE, 254-56-39, 76.42\nEA, 306-13-40, 85.29' },
    run: function (v, rows) {
      need(rows.length >= 3, 'A closed traverse needs at least three lines.');
      var s = rows.map(function (r) { var b = bearing(r[1]), d = F.number(r[2], 'distance'); need(d > 0, 'Distances must be above zero.'); return { name: r[0], b: b, d: d, dN: d * Math.cos(b * R), dE: d * Math.sin(b * R) }; });
      var P = 0, sN = 0, sE = 0; s.forEach(function (q) { P += q.d; sN += q.dN; sE += q.dE; });
      var e = Math.hypot(sN, sE), E = v.E, N = v.N, pts = [[E, N]], raw = [[E, N]], rE = E, rN = N, area = 0;
      s.forEach(function (q) { q.aN = q.dN - sN * q.d / P; q.aE = q.dE - sE * q.d / P; var E2 = E + q.aE, N2 = N + q.aN; area += E * N2 - E2 * N; q.from = [E, N]; E = E2; N = N2; pts.push([E, N]); rE += q.dE; rN += q.dN; raw.push([rE, rN]); });
      var ratio = e > 1e-9 ? P / e : Infinity, warn = [];
      if (ratio < 3000) warn.push('The misclosure is large (worse than 1 in 3000). Check bearings and distances before adjusting.');
      return { tiles: [['Perimeter', n(P) + ' m'], ['Closing error', n(e, 3) + ' m'], ['Accuracy', isFinite(ratio) ? '1 in ' + n(ratio, 0) : 'exact'], ['Area', n(Math.abs(area) / 2, 1) + ' m²'], ['In ropani', n(Math.abs(area) / 2 / 508.737, 3)], ['Error in northing, easting', n(sN, 3) + ', ' + n(sE, 3)]], warn: warn,
        plots: [{ title: 'Adjusted traverse', xl: 'easting (m)', yl: 'northing (m)', equal: true, series: [{ name: 'Adjusted', pts: pts }, { name: 'Stations', dots: true, color: 1, pts: s.map(function (q) { return [q.from[0], q.from[1], q.name.charAt(0)]; }) }] }],
        table: { head: ['Line', 'Bearing°', 'Length m', 'ΔN adjusted', 'ΔE adjusted', 'Easting of start', 'Northing of start'], rows: s.map(function (q) { return [q.name, n(q.b, 4), q.d.toFixed(3), q.aN.toFixed(3), q.aE.toFixed(3), q.from[0].toFixed(3), q.from[1].toFixed(3)]; }) },
        note: 'Bowditch rule: each line takes a share of the error in proportion to its length.' };
    } });
})();
