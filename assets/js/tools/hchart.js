/* Small SVG charts with a hover readout: lines (with optional shaded bands) and grouped bars. Exposed as window.HChart.
 * HChart(container, { x: [labels], series: [{name, values, kind: 'line'|'bar'|'dot', color: 1|2}], bands: [{name, low, high}],
 *                     unit: 'm³/s', log: false, xLabel: '', marks: [{value, label}] })
 */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function fmt(v) {
    if (v === null || v === undefined || !isFinite(v)) return '–';
    var a = Math.abs(v);
    return a >= 1000 ? Math.round(v).toLocaleString('en-US') : a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : v.toFixed(2);
  }
  function nice(max, min) {
    var span = max - min || 1, step = Math.pow(10, Math.floor(Math.log(span / 4) / Math.LN10));
    [1, 2, 2.5, 5, 10].some(function (m) { if (span / (step * m) <= 5) { step *= m; return true; } return false; });
    var ticks = [], v;
    for (v = Math.floor(min / step) * step; v < max + step * 0.999; v += step) ticks.push(Math.round(v / step) * step);
    return ticks;
  }

  window.HChart = function (box, o) {
    box.classList.add('hc');
    box.innerHTML = '';
    /* axis titles: the unit up the side, the horizontal quantity underneath */
    var first = String(o.x[0]);
    var xTitle = o.xLabel || (/^(Jan|Feb)/.test(first) ? 'month' : /^(19|20)\d\d$/.test(first) ? 'year' : /^\d\d-\d\d/.test(first) ? 'date' : /^\d{4}-\d\d/.test(first) ? 'month of record' : '');
    var yTitle = o.yLabel || o.unit || (o.series[0] ? o.series[0].name : '');
    var W = Math.max(280, box.clientWidth || 600), H = 268, L = 66, R = 12, T = 10, B = xTitle ? 44 : 28, n = o.x.length;
    var all = [];
    o.series.forEach(function (s) { all = all.concat(s.values); });
    (o.bands || []).forEach(function (b) { all = all.concat(b.low, b.high); });
    (o.marks || []).forEach(function (m) { all.push(m.value); });
    all = all.filter(function (v) { return v !== null && isFinite(v) && (!o.log || v > 0); });
    if (!all.length) { box.textContent = 'No data for this chart.'; return; }
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), ticks;
    if (o.log) {
      lo = Math.pow(10, Math.floor(Math.log(lo) / Math.LN10));
      hi = Math.pow(10, Math.ceil(Math.log(hi) / Math.LN10));
      for (ticks = [], t = lo; t <= hi * 1.001; t *= 10) ticks.push(t);
    } else {
      ticks = nice(hi, Math.min(0, lo));
      lo = ticks[0]; hi = ticks[ticks.length - 1];
      if (hi <= lo) { hi = lo + 1; ticks = [lo, hi]; }
    }
    var t;
    var bars = o.series.filter(function (s) { return s.kind === 'bar'; });
    function X(i) { return bars.length ? L + (i + 0.5) * (W - L - R) / n : L + (n === 1 ? 0.5 : i / (n - 1)) * (W - L - R); }
    function Y(v) {
      var f = o.log ? (Math.log(v) - Math.log(lo)) / (Math.log(hi) - Math.log(lo)) : (v - lo) / (hi - lo);
      return H - B - f * (H - T - B);
    }

    if (o.series.length > 1 || (o.bands || []).length) {
      var legend = document.createElement('div');
      legend.className = 'hc-legend';
      o.series.forEach(function (s) { legend.insertAdjacentHTML('beforeend', '<span><i class="hc-key' + (s.color || 1) + '"></i>' + s.name + '</span>'); });
      (o.bands || []).forEach(function (b, i) { legend.insertAdjacentHTML('beforeend', '<span><i class="hc-band' + (i + 1) + '"></i>' + b.name + '</span>'); });
      box.appendChild(legend);
    }
    var tip = document.createElement('div');
    tip.className = 'hc-tip';
    tip.textContent = 'Move over the graph to read values.';
    box.appendChild(tip);

    var svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': o.title || 'Chart' }, box);
    ticks.forEach(function (v) {
      el('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), class: 'hc-grid' }, svg);
      el('text', { x: L - 6, y: Y(v) + 4, 'text-anchor': 'end', class: 'hc-axis' }, svg).textContent = fmt(v).replace(/\.00?$/, '');
    });
    var every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((W - L) / 70))));
    o.x.forEach(function (label, i) {
      if (i % every === 0) el('text', { x: X(i), y: H - B + 18, 'text-anchor': 'middle', class: 'hc-axis' }, svg).textContent = label;
    });
    if (xTitle) el('text', { x: L + (W - L - R) / 2, y: H - 6, 'text-anchor': 'middle', class: 'hc-title' }, svg).textContent = xTitle;
    if (yTitle) el('text', { x: 12, y: T + (H - T - B) / 2, 'text-anchor': 'middle', transform: 'rotate(-90 12 ' + (T + (H - T - B) / 2) + ')', class: 'hc-title' }, svg).textContent = yTitle;

    (o.bands || []).forEach(function (b, k) {
      var up = [], down = [], i;
      for (i = 0; i < n; i++) if (b.high[i] !== null && b.low[i] !== null) { up.push(X(i) + ',' + Y(b.high[i])); down.unshift(X(i) + ',' + Y(b.low[i])); }
      el('polygon', { points: up.concat(down).join(' '), class: 'hc-fill' + (k + 1) }, svg);
    });
    var slot = (W - L - R) / n, bw = Math.max(1, Math.min(24, (slot - 4) / Math.max(1, bars.length)));
    bars.forEach(function (s, k) {
      s.values.forEach(function (v, i) {
        if (v === null) return;
        var x = X(i) - bw * bars.length / 2 + k * bw, y0 = Y(Math.max(lo, 0)), y1 = Y(v);
        el('rect', { x: x + 1, width: Math.max(1, bw - 2), y: Math.min(y0, y1), height: Math.max(1, Math.abs(y0 - y1)), rx: Math.min(3, bw / 3), class: 'hc-bar' + (s.color || 1) }, svg);
      });
    });
    o.series.forEach(function (s) {
      if (s.kind === 'bar') return;
      if (s.kind === 'dot') {
        s.values.forEach(function (v, i) { if (v !== null && (!o.log || v > 0)) el('circle', { cx: X(i), cy: Y(v), r: 3, class: 'hc-bar' + (s.color || 1) }, svg); });
        return;
      }
      var d = '', pen = 'M';
      s.values.forEach(function (v, i) {
        if (v === null || !isFinite(v) || (o.log && v <= 0)) { pen = 'M'; return; }
        d += pen + X(i).toFixed(1) + ' ' + Y(v).toFixed(1);
        pen = 'L';
      });
      el('path', { d: d, class: 'hc-line' + (s.color || 1) }, svg);
    });
    (o.marks || []).forEach(function (m) {
      el('line', { x1: L, x2: W - R, y1: Y(m.value), y2: Y(m.value), class: 'hc-mark' }, svg);
      el('text', { x: W - R, y: Y(m.value) - 4, 'text-anchor': 'end', class: 'hc-axis' }, svg).textContent = m.label;
    });

    var cross = el('line', { y1: T, y2: H - B, class: 'hc-cross', visibility: 'hidden' }, svg);
    function hover(e) {
      var r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
      var i = bars.length ? Math.floor((px - L) / slot) : Math.round((px - L) / (W - L - R) * (n - 1));
      i = Math.max(0, Math.min(n - 1, i));
      cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('visibility', 'visible');
      tip.textContent = (o.xFull || o.x)[i] + ' — ' + o.series.map(function (s) { return (o.series.length > 1 ? s.name + ' ' : '') + fmt(s.values[i]); }).join(', ') +
        (o.bands || []).map(function (b) { return ', ' + b.name + ' ' + fmt(b.low[i]) + '–' + fmt(b.high[i]); }).join('') + ' ' + (o.unit || '');
    }
    svg.addEventListener('pointermove', hover);
    svg.addEventListener('pointerdown', hover);
  };
  window.HChart.fmt = fmt;
})();
