/* Shared frame for the field and office tools: inputs, pasted tables, results, plots and downloads.
 * F.tool({ id, fields: [[key, label, default, options?]], table: {label, help, example}, run(values, rows) })
 * run returns { tiles, warn, note, plots: [{title, xl, yl, series: [{name, pts, color, dash, dots}]}], table: {head, rows}, files: [{name, text, type}] }
 */
window.F = (function () {
  var esc = T.esc;
  function need(ok, msg) { if (!ok) throw new Error(msg); }
  function n(v, d) { return !isFinite(v) ? '–' : Number(v.toFixed(d === undefined ? (Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 1 ? 2 : 3) : d)).toLocaleString('en-US', { maximumFractionDigits: 6 }); }
  /* commas or tabs keep empty cells; otherwise split on spaces */
  function parse(text) {
    return String(text).split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== '#'; })
      .map(function (l) { return (/[,;\t]/.test(l) ? l.split(/[,;\t]/) : l.split(/\s+/)).map(function (c) { return c.trim(); }); });
  }
  function number(c, what) { var x = c === undefined || c === '' || c === '-' ? NaN : Number(c); need(isFinite(x), 'Not a number' + (what ? ' for ' + what : '') + ': "' + (c === undefined ? '' : c) + '"'); return x; }
  function ticks(lo, hi) {
    var span = hi - lo || 1, step = Math.pow(10, Math.floor(Math.log(span / 4) / Math.LN10)), out = [], v;
    [1, 2, 2.5, 5, 10].some(function (m) { if (span / (step * m) <= 6) { step *= m; return true; } return false; });
    for (v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-6; v += step) out.push(Math.round(v / step) * step);
    return out;
  }
  var COL = ['var(--accent)', 'var(--accent2)', 'var(--secondary)', '#2e9e5b'];
  function plot(p) {
    var xs = [], ys = [];
    p.series.forEach(function (s) { s.pts.forEach(function (q) { if (isFinite(q[0]) && isFinite(q[1])) { xs.push(q[0]); ys.push(q[1]); if (s.bars) { xs.push(q[0] - s.w / 2, q[0] + s.w / 2); ys.push(0); } } }); });
    if (!xs.length) return '';
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var W = 620, H = 320, L = 66, R = 14, Tp = 10, B = 44;
    if (x1 === x0) x1 = x0 + 1; if (y1 === y0) y1 = y0 + 1;
    var pad = (y1 - y0) * 0.07; y0 -= pad; y1 += pad;
    if (p.equal) { var s = Math.max((x1 - x0) / (W - L - R), (y1 - y0) / (H - Tp - B)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; x0 = cx - s * (W - L - R) / 2; x1 = cx + s * (W - L - R) / 2; y0 = cy - s * (H - Tp - B) / 2; y1 = cy + s * (H - Tp - B) / 2; }
    function X(v) { return L + (v - x0) / (x1 - x0) * (W - L - R); }
    function Y(v) { return H - B - (v - y0) / (y1 - y0) * (H - Tp - B); }
    var g = '';
    ticks(x0, x1).forEach(function (v) { g += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="' + Tp + '" y2="' + (H - B) + '" stroke="var(--border)"/><text x="' + X(v) + '" y="' + (H - B + 16) + '" text-anchor="middle">' + n(v, 6) + '</text>'; });
    ticks(y0, y1).forEach(function (v) { g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--border)"/><text x="' + (L - 6) + '" y="' + (Y(v) + 4) + '" text-anchor="end">' + n(v, 6) + '</text>'; });
    p.series.forEach(function (s, i) {
      var c = COL[s.color === undefined ? i % COL.length : s.color], pts = s.pts.filter(function (q) { return isFinite(q[0]) && isFinite(q[1]); });
      if (s.bars) pts.forEach(function (q) { g += '<rect x="' + X(q[0] - s.w / 2).toFixed(1) + '" y="' + Y(q[1]).toFixed(1) + '" width="' + Math.max(1, X(q[0] + s.w / 2) - X(q[0] - s.w / 2) - 1).toFixed(1) + '" height="' + Math.max(0, Y(0) - Y(q[1])).toFixed(1) + '" fill="' + c + '" opacity=".8"><title>' + esc(n(q[0]) + ': ' + n(q[1])) + '</title></rect>'; });
      else if (!s.dots) g += '<polyline fill="none" stroke="' + c + '" stroke-width="2"' + (s.dash ? ' stroke-dasharray="6 5"' : '') + ' points="' + pts.map(function (q) { return X(q[0]).toFixed(1) + ',' + Y(q[1]).toFixed(1); }).join(' ') + '"/>';
      else pts.forEach(function (q) { g += '<circle cx="' + X(q[0]).toFixed(1) + '" cy="' + Y(q[1]).toFixed(1) + '" r="4" fill="' + c + '"><title>' + esc((q[2] ? q[2] + ': ' : '') + n(q[0]) + ', ' + n(q[1])) + '</title></circle>' + (q[2] ? '<text x="' + (X(q[0]) + 6) + '" y="' + (Y(q[1]) - 6) + '">' + esc(q[2]) + '</text>' : ''); });
    });
    g += '<text x="' + (L + (W - L - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(p.xl) + '</text><text transform="rotate(-90)" x="' + -(Tp + (H - Tp - B) / 2) + '" y="13" text-anchor="middle">' + esc(p.yl) + '</text>';
    var legend = p.series.map(function (s, i) { return '<span style="display:inline-block;margin-right:14px"><i style="display:inline-block;width:14px;height:4px;vertical-align:middle;background:' + COL[s.color === undefined ? i % COL.length : s.color] + '"></i> ' + esc(s.name) + '</span>'; }).join('');
    return '<div class="tcard"><h2>' + esc(p.title) + '</h2><div class="thint">' + legend + '</div><svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;font-size:11px;fill:var(--secondary)" role="img" aria-label="' + esc(p.title) + '">' + g + '</svg></div>';
  }
  function download(name, text, type) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/csv;charset=utf-8' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function csv(head, rows) { return [head].concat(rows).map(function (r) { return r.map(function (c) { c = String(c); if (/^[=+\-@]/.test(c) && !isFinite(Number(c.replace(/,/g, '')))) c = "'" + c; return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n'); }
  function tool(o) {
    var root = o.root || T.root, $ = function (s) { return root.querySelector(s); }, saved = T.store.get('field-' + o.id, null) || {};
    var defaults = {}; o.fields.forEach(function (f) { defaults[f[0]] = f[2]; }); if (o.table) defaults.data = o.table.example;
    var v = {}; Object.keys(defaults).forEach(function (k) { v[k] = saved[k] === undefined ? defaults[k] : saved[k]; });
    function field(f) {
      if (f[3]) return '<label class="tfield">' + esc(f[1]) + '<select data-k="' + f[0] + '">' + f[3].map(function (p) { return '<option value="' + esc(p[0]) + '"' + (String(p[0]) === String(v[f[0]]) ? ' selected' : '') + '>' + esc(p[1]) + '</option>'; }).join('') + '</select></label>';
      return '<label class="tfield">' + esc(f[1]) + '<input class="tinput" data-k="' + f[0] + '" inputmode="decimal" value="' + esc(v[f[0]]) + '"></label>';
    }
    function build() {
      root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide">' + o.fields.map(field).join('') + '</div>' +
        (o.table ? '<label class="tfield" style="display:block;margin-top:14px">' + esc(o.table.label) + '<textarea class="tinput" data-k="data" rows="9" spellcheck="false" style="width:100%;font-family:monospace;white-space:pre">' + esc(v.data) + '</textarea></label><p class="thint">' + esc(o.table.help) + ' Paste straight from a spreadsheet.</p>' : '') +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="tbtn" id="ex">Show the example</button>' + (o.table ? '<button type="button" class="tbtn" id="clr">Clear the table</button>' : '') + '</div></div><div id="out" aria-live="polite"></div>';
      $('#ex').addEventListener('click', function () { Object.keys(defaults).forEach(function (k) { v[k] = defaults[k]; }); T.store.set('field-' + o.id, v); build(); });
      if (o.table) $('#clr').addEventListener('click', function () { v.data = ''; T.store.set('field-' + o.id, v); build(); });
      calc();
    }
    var files = [];
    function calc() {
      var out = $('#out');
      try {
        var values = {}; o.fields.forEach(function (f) { values[f[0]] = f[3] || f[4] === 'text' ? v[f[0]] : number(String(v[f[0]]).replace(/,/g, ''), f[1]); });
        var r = o.run(values, o.table ? parse(v.data) : [], v);
        files = r.files || (r.table ? [{ name: o.id + '.csv', text: csv(r.table.head, r.table.rows) }] : []);
        out.innerHTML = (r.tiles ? '<div class="hl-tiles">' + r.tiles.map(function (t) { return '<div><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>'; }).join('') + '</div>' : '') +
          (r.warn && r.warn.length ? '<div class="tcard">' + r.warn.map(function (w) { return '<p style="margin:0 0 6px">⚠ ' + esc(w) + '</p>'; }).join('') + '</div>' : '') +
          (r.plots || []).map(plot).join('') +
          (r.table ? '<div class="tcard"><h2>Table</h2><div style="overflow-x:auto;max-height:420px"><table style="width:100%;border-collapse:collapse;font-size:.85rem;font-variant-numeric:tabular-nums"><thead><tr>' + r.table.head.map(function (h) { return '<th style="text-align:right;padding:5px 8px;border-bottom:2px solid var(--border);position:sticky;top:0;background:var(--entry)">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + r.table.rows.map(function (row) { return '<tr>' + row.map(function (c) { return '<td style="text-align:right;padding:4px 8px;border-bottom:1px solid var(--border)">' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div>' : '') +
          (files.length ? '<p style="display:flex;gap:8px;flex-wrap:wrap">' + files.map(function (f, i) { return '<button type="button" class="tbtn tbtn--primary" data-f="' + i + '">Download ' + esc(f.name) + '</button>'; }).join('') + '</p>' : '') +
          (r.note ? '<p class="thint">' + esc(r.note) + '</p>' : '');
      } catch (e) { files = []; out.innerHTML = '<div class="tcard"><p>⚠ ' + esc(e.message) + '</p></div>'; }
    }
    function change(e) { var k = e.target.getAttribute('data-k'); if (!k) return; v[k] = e.target.value; T.store.set('field-' + o.id, v); calc(); }
    root.addEventListener('input', change);
    root.addEventListener('change', change);
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (b) { var f = files[+b.getAttribute('data-f')]; download(f.name, f.text, f.type); } });
    build();
  }
  /* significant digits, with e-notation for very small or very large values (good for errors) */
  function sig(v, s) { if (!isFinite(v)) return '–'; if (v === 0) return '0'; s = s || 6; var a = Math.abs(v); if (a >= 1e-3 && a < 1e9) return String(Number(v.toPrecision(s))); return v.toExponential(Math.max(0, s - 1)).replace(/\.?0+e/, 'e').replace('e+', 'e'); }
  return { tool: tool, need: need, n: n, sig: sig, number: number, parse: parse, csv: csv, plot: plot, download: download };
})();
