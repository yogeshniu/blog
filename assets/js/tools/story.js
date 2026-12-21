/* Interactive pictures for the hydropower stories. Each one is placed in a story with
 *   <div class="story-widget" data-widget="power"></div>
 * All of it is written for this site; the plant data (data/nepal-hydro.json) comes from the Nepal Energy Wiki (MIT licence).
 */
(function () {
  var g = 9.81, HX = window.HX;

  /* ---------- small helpers ---------- */
  function esc(t) { return T.esc(t); }
  function num(v, d) {
    if (!isFinite(v)) return '–';
    var a = Math.abs(v);
    d = d === undefined ? (a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3) : d;
    return Number(v.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
  }
  function slider(id, label, min, max, step, value, unit) {
    return '<label class="sw-field"><span>' + label + ': <b id="' + id + '-v"></b> ' + (unit || '') + '</span><input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '"></label>';
  }
  function logSlider(id, label, min, max, value, unit) {                 /* slider position 0..1000 maps to min..max on a log scale */
    var pos = Math.round(1000 * Math.log(value / min) / Math.log(max / min));
    return '<label class="sw-field"><span>' + label + ': <b id="' + id + '-v"></b> ' + (unit || '') + '</span><input type="range" id="' + id + '" min="0" max="1000" step="1" value="' + pos + '" data-log="' + min + ',' + max + '"></label>';
  }
  function read(box, id) {
    var el = box.querySelector('#' + id), lg = el.getAttribute('data-log');
    if (lg) { var p = lg.split(','), lo = +p[0], hi = +p[1]; return lo * Math.pow(hi / lo, +el.value / 1000); }
    return +el.value;
  }
  function show(box, id, text) { box.querySelector('#' + id + '-v').textContent = text; }
  function niceTicks(lo, hi, n) {
    var span = hi - lo, step = Math.pow(10, Math.floor(Math.log(span / n) / Math.LN10)), err = span / n / step;
    step *= err >= 5 ? 5 : err >= 2 ? 2 : 1;
    var out = [], v = Math.ceil(lo / step) * step;
    for (; v <= hi + step * 1e-6; v += step) out.push(+v.toPrecision(10));
    return out;
  }
  function decades(lo, hi) { var out = [], v = Math.pow(10, Math.ceil(Math.log(lo) / Math.LN10 - 1e-9)); for (; v <= hi * 1.0001; v *= 10) out.push(v); return out; }
  /* a plain SVG chart: lines, dots, vertical/horizontal marks, optional log axes */
  function plot(opt) {
    var W = 560, H = 300, L = 58, R = 14, Tp = 14, B = 46, xl = opt.xlog, yl = opt.ylog;
    var X0 = opt.xmin, X1 = opt.xmax, Y0 = opt.ymin, Y1 = opt.ymax;
    function sx(x) { return L + (xl ? Math.log(x / X0) / Math.log(X1 / X0) : (x - X0) / (X1 - X0)) * (W - L - R); }
    function sy(y) { return H - B - (yl ? Math.log(y / Y0) / Math.log(Y1 / Y0) : (y - Y0) / (Y1 - Y0)) * (H - B - Tp); }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sw-plot" role="img" aria-label="' + esc(opt.label) + '">';
    (xl ? decades(X0, X1) : niceTicks(X0, X1, 6)).forEach(function (v) {
      s += '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="' + Tp + '" y2="' + (H - B) + '" class="sw-grid"/><text x="' + sx(v) + '" y="' + (H - B + 16) + '" text-anchor="middle" class="sw-tick">' + num(v) + '</text>';
    });
    (yl ? decades(Y0, Y1) : niceTicks(Y0, Y1, 5)).forEach(function (v) {
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(v) + '" y2="' + sy(v) + '" class="sw-grid"/><text x="' + (L - 6) + '" y="' + (sy(v) + 4) + '" text-anchor="end" class="sw-tick">' + num(v) + '</text>';
    });
    s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 6) + '" text-anchor="middle" class="sw-axis">' + esc(opt.xlab) + '</text>';
    s += '<text transform="translate(14 ' + ((Tp + H - B) / 2) + ') rotate(-90)" text-anchor="middle" class="sw-axis">' + esc(opt.ylab) + '</text>';
    (opt.areas || []).forEach(function (a) { s += '<rect x="' + sx(a.x0) + '" y="' + Tp + '" width="' + Math.max(0, sx(a.x1) - sx(a.x0)) + '" height="' + (H - B - Tp) + '" fill="' + a.fill + '" opacity=".16"/>'; });
    (opt.lines || []).forEach(function (ln) {
      var d = ln.pts.filter(function (p) { return isFinite(p[1]) && (!yl || p[1] >= Y0); }).map(function (p, i) { return (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(Math.min(Math.max(p[1], yl ? Y0 : -1e9), Y1)).toFixed(1); }).join('');
      s += '<path d="' + d + '" fill="none" stroke="' + ln.color + '" stroke-width="' + (ln.w || 2.2) + '"' + (ln.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
      if (ln.label) { var last = ln.pts[ln.labelAt === undefined ? ln.pts.length - 1 : ln.labelAt]; s += '<text x="' + (sx(last[0]) - 4) + '" y="' + (sy(last[1]) - 6) + '" text-anchor="end" class="sw-lab" fill="' + ln.color + '">' + esc(ln.label) + '</text>'; }
    });
    (opt.marks || []).forEach(function (m) {
      if (m.x !== undefined) s += '<line x1="' + sx(m.x) + '" x2="' + sx(m.x) + '" y1="' + Tp + '" y2="' + (H - B) + '" stroke="' + m.color + '" stroke-width="2" stroke-dasharray="4 3"/><text x="' + (sx(m.x) + 4) + '" y="' + (Tp + 12) + '" class="sw-lab" fill="' + m.color + '">' + esc(m.label || '') + '</text>';
      if (m.y !== undefined) s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(m.y) + '" y2="' + sy(m.y) + '" stroke="' + m.color + '" stroke-width="2" stroke-dasharray="4 3"/><text x="' + (W - R - 4) + '" y="' + (sy(m.y) - 5) + '" text-anchor="end" class="sw-lab" fill="' + m.color + '">' + esc(m.label || '') + '</text>';
    });
    (opt.dots || []).forEach(function (d) {
      s += '<circle cx="' + sx(d.x).toFixed(1) + '" cy="' + sy(d.y).toFixed(1) + '" r="' + (d.r || 4) + '" fill="' + d.fill + '"' + (d.stroke ? ' stroke="' + d.stroke + '" stroke-width="2"' : '') + ' opacity="' + (d.o || 0.85) + '"><title>' + esc(d.title || '') + '</title></circle>';
    });
    if (opt.legend) opt.legend.forEach(function (l, i) { s += '<circle cx="' + (L + 10 + i * 96) + '" cy="' + (Tp + 8) + '" r="4" fill="' + l[1] + '"/><text x="' + (L + 18 + i * 96) + '" y="' + (Tp + 12) + '" class="sw-tick">' + esc(l[0]) + '</text>'; });
    return s + '</svg>';
  }
  var C = { a: 'var(--accent)', b: 'var(--accent2)', g: '#16a34a', y: '#ca8a04', mute: 'var(--secondary)' };
  var plants = null;
  function loadPlants() {
    if (!plants) plants = fetch('/data/nepal-hydro.json').then(function (r) { return r.json(); }).catch(function () { return []; });
    return plants;
  }

  /* ---------- 1. how a scheme is laid out (click the parts) ---------- */
  var PARTS = {
    intake: ['Intake and dam', 'Water is held back or guided into the scheme here. A dam stores water for later; a small weir just turns some of the river aside.'],
    tunnel: ['Headrace tunnel', 'A gently sloping tunnel or canal carries water sideways through the mountain, so it can reach a spot far below the intake. The long, easy slope is what keeps the height we want to use.'],
    surge: ['Surge tank', 'A tall shaft open to the air. When the valves change, it lets the water level rise and fall like a spring, so the long tunnel does not get shocked.'],
    penstock: ['Penstock', 'A strong steel pipe that drops steeply. Here the stored height turns into pressure, often hundreds of times the pressure in a car tyre.'],
    house: ['Powerhouse', 'Inside: the turbine, which the water spins, and the generator, which turns that spin into electricity. Many plants in Nepal and Norway are built inside the mountain.'],
    tail: ['Tailrace', 'The used water, now almost without energy, is returned to the river a few kilometres downstream.']
  };
  function scheme(box) {
    box.innerHTML = '<div class="sw-card"><h3>A hydropower scheme, part by part</h3><p class="sw-hint">Tap a part to read what it does.</p>' +
      '<svg viewBox="0 0 600 300" class="sw-plot" role="img" aria-label="Cross-section of a hydropower scheme from the intake high in the mountain to the powerhouse in the valley">' +
      '<path d="M0 300 L0 70 L110 60 L260 95 L360 150 L470 235 L600 245 L600 300Z" fill="color-mix(in srgb, var(--secondary) 22%, transparent)" stroke="var(--secondary)"/>' +
      '<path d="M0 70 L110 60" stroke="var(--accent)" stroke-width="3"/>' +
      '<g data-part="intake" tabindex="0" role="button" aria-label="Intake and dam"><rect x="92" y="42" width="22" height="40" fill="var(--accent)"/><path d="M0 74 L92 64 L92 42 L0 50Z" fill="var(--accent)" opacity=".28"/><text x="14" y="38" class="sw-lab">Reservoir</text></g>' +
      '<g data-part="tunnel" tabindex="0" role="button" aria-label="Headrace tunnel"><path d="M114 62 L262 98" stroke="var(--accent2)" stroke-width="7" stroke-linecap="round" fill="none"/><text x="140" y="94" class="sw-lab">Headrace tunnel</text></g>' +
      '<g data-part="surge" tabindex="0" role="button" aria-label="Surge tank"><rect x="256" y="58" width="14" height="46" fill="var(--accent2)" opacity=".75"/><text x="238" y="52" class="sw-lab">Surge tank</text></g>' +
      '<g data-part="penstock" tabindex="0" role="button" aria-label="Penstock"><path d="M263 100 L452 232" stroke="var(--primary)" stroke-width="6" stroke-linecap="round" fill="none"/><text x="360" y="168" class="sw-lab">Penstock</text></g>' +
      '<g data-part="house" tabindex="0" role="button" aria-label="Powerhouse"><rect x="440" y="222" width="46" height="30" fill="var(--accent)"/><text x="430" y="268" class="sw-lab">Powerhouse</text></g>' +
      '<g data-part="tail" tabindex="0" role="button" aria-label="Tailrace"><path d="M486 246 L590 248" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" opacity=".6"/><text x="512" y="236" class="sw-lab">Tailrace</text></g>' +
      '<line x1="44" y1="62" x2="44" y2="246" stroke="var(--accent2)" stroke-width="2" marker-end="url(#a)" marker-start="url(#a)"/><text x="52" y="160" class="sw-lab" fill="var(--accent2)">head H</text>' +
      '<line x1="40" y1="246" x2="440" y2="246" stroke="var(--accent2)" stroke-dasharray="3 4" opacity=".5"/>' +
      '<defs><marker id="a" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L6 3L0 6z" fill="var(--accent2)"/></marker></defs></svg>' +
      '<div class="sw-note" id="sc-text" aria-live="polite"><b>The big idea.</b> The height between the intake and the powerhouse is called the <b>head</b>. The more head, the more energy every litre carries.</div></div>';
    function pick(k) { box.querySelector('#sc-text').innerHTML = '<b>' + PARTS[k][0] + '.</b> ' + PARTS[k][1]; }
    Array.prototype.forEach.call(box.querySelectorAll('[data-part]'), function (el) {
      el.addEventListener('click', function () { pick(el.getAttribute('data-part')); });
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(el.getAttribute('data-part')); } });
    });
  }

  /* ---------- 2. power = head x flow ---------- */
  var PRESETS = { 'Old water mill': [3, 0.15, 0.5], 'Village micro-hydro': [40, 0.12, 0.65], 'A mid-size Nepal plant': [270, 14, 0.88], 'Upper Tamakoshi': [822, 66, 0.86] };
  function power(box) {
    box.innerHTML = '<div class="sw-card"><h3>Make your own power plant</h3><div class="sw-presets" id="pw-pre"></div>' +
      logSlider('pw-h', 'Head (the drop)', 1, 1500, 100, 'm') + logSlider('pw-q', 'Flow of water', 0.01, 600, 5, 'm³/s') + slider('pw-e', 'How much energy survives losses', 40, 95, 1, 85, '%') +
      '<div class="sw-out" id="pw-out" aria-live="polite"></div><div id="pw-chart"></div><p class="sw-hint">Each dot is a real Nepal plant (hover to see its name). Your plant is the big ringed dot. Curved lines mark equal power.</p></div>';
    var pre = box.querySelector('#pw-pre');
    Object.keys(PRESETS).forEach(function (k) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tbtn tbtn--small'; b.textContent = k;
      b.addEventListener('click', function () {
        var p = PRESETS[k]; set('pw-h', p[0]); set('pw-q', p[1]); box.querySelector('#pw-e').value = Math.round(p[2] * 100); draw();
      });
      pre.appendChild(b);
    });
    function set(id, v) { var el = box.querySelector('#' + id), p = el.getAttribute('data-log').split(','); el.value = Math.round(1000 * Math.log(v / +p[0]) / Math.log(+p[1] / +p[0])); }
    function draw() {
      var H = read(box, 'pw-h'), Q = read(box, 'pw-q'), e = read(box, 'pw-e') / 100, P = g * Q * H * e;      /* kW */
      show(box, 'pw-h', num(H)); show(box, 'pw-q', num(Q)); show(box, 'pw-e', Math.round(e * 100));
      var homes = P / 0.25;
      box.querySelector('#pw-out').innerHTML = '<div class="sw-big">' + (P >= 1000 ? num(P / 1000) + ' MW' : num(P) + ' kW') + '</div>' +
        '<div>That is enough for roughly <b>' + num(homes, homes < 100 ? 0 : 0) + '</b> small village homes (about 250 W each, on average).</div>' +
        '<div class="sw-math">power = 9.81 × flow × head × efficiency = 9.81 × ' + num(Q) + ' × ' + num(H) + ' × ' + num(e, 2) + '</div>';
      loadPlants().then(function (list) {
        var lines = [0.1, 1, 10, 100, 1000].map(function (mw) {
          var pts = [], h; for (h = 1; h <= 1500; h *= 1.25) pts.push([h, mw * 1000 / (g * 0.85 * h)]);
          return { pts: pts, color: C.mute, dash: true, w: 1.2, label: mw >= 1 ? mw + ' MW' : mw * 1000 + ' kW', labelAt: Math.max(0, Math.round(pts.length * 0.08)) };
        });
        box.querySelector('#pw-chart').innerHTML = plot({
          label: 'Head and flow of Nepal plants', xlog: true, ylog: true, xmin: 1, xmax: 1500, ymin: 0.01, ymax: 600, xlab: 'Head (m)', ylab: 'Design flow (m³/s)', lines: lines,
          dots: list.map(function (p) { return { x: p.head, y: p.q, fill: C.a, title: p.name + ': ' + p.mw + ' MW, ' + p.head + ' m, ' + p.q + ' m³/s' }; }).concat([{ x: H, y: Q, fill: C.b, stroke: 'var(--primary)', r: 7, o: 1, title: 'Your plant' }])
        });
      });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 3. how much river to use (flow duration curve) ---------- */
  var RIVERS = { 441066837: 'Bagmati near Karmaiya', 441201648: 'West Rapti at Kusum', 441236081: 'Arun near Tumlingtar', 441171330: 'Mahakali near Tanakpur' };
  var records = {};
  function fdc(box) {
    box.innerHTML = '<div class="sw-card"><h3>Pick a river, then pick the size of your turbines</h3>' +
      '<label class="sw-field"><span>River (36 years of daily flow)</span><select class="tinput" id="fd-r">' + Object.keys(RIVERS).map(function (k) { return '<option value="' + k + '">' + RIVERS[k] + '</option>'; }).join('') + '</select></label>' +
      slider('fd-p', 'Turbines take the flow available on this share of days', 5, 95, 1, 40, '% of days') + slider('fd-h', 'Head', 20, 600, 5, 120, 'm') + slider('fd-e', 'River water left in the channel (environmental flow)', 0, 30, 1, 10, '% of the average flow') +
      '<div class="sw-out" id="fd-out" aria-live="polite"></div><div id="fd-c1"></div><div id="fd-c2"></div><p class="sw-hint" id="fd-msg"></p></div>';
    function data(id) {
      if (!records[id]) records[id] = fetch('/data/geoglows/' + id + '.json').then(function (r) { return r.json(); }).then(function (d) {
        var v = d.values.filter(function (x) { return x !== null && isFinite(x); }), sorted = v.slice().sort(function (a, b) { return b - a; });
        return { v: v, sorted: sorted, mean: v.reduce(function (s, x) { return s + x; }, 0) / v.length };
      });
      return records[id];
    }
    function energy(d, qd, qe, H) {                /* GWh a year: each day uses the river flow above the left-in-river share, up to the turbine size */
      var sum = 0, i, use; for (i = 0; i < d.v.length; i++) { use = Math.min(Math.max(d.v[i] - qe, 0), qd); sum += use; }
      return g * 0.85 * H * sum * 24 / d.v.length * 365.25 / 1e6;
    }
    function draw() {
      data(+box.querySelector('#fd-r').value).then(function (d) {
        var p = read(box, 'fd-p'), H = read(box, 'fd-h'), env = read(box, 'fd-e'), n = d.sorted.length;
        show(box, 'fd-p', p); show(box, 'fd-h', H); show(box, 'fd-e', env);
        var qe = d.mean * env / 100, raw = d.sorted[Math.min(n - 1, Math.round(n * p / 100))] - qe;
        if (raw <= 0.05) { box.querySelector('#fd-out').innerHTML = '<div class="sw-bad">On that share of days the river carries less water than the amount that must stay in it, so there is nothing left for turbines. Choose a smaller share of days, or lower the environmental flow.</div>'; box.querySelector('#fd-c1').innerHTML = ''; box.querySelector('#fd-c2').innerHTML = ''; box.querySelector('#fd-msg').textContent = ''; return; }
        var qd = raw;
        var E = energy(d, qd, qe, H), MW = g * 0.85 * H * qd / 1000, pf = E * 1e6 / (MW * 1000 * 8766);
        var best = energy(d, 1e9, qe, H);
        box.querySelector('#fd-out').innerHTML = '<div class="sw-grid3"><div><span>Turbine flow</span><b>' + num(qd) + ' m³/s</b></div><div><span>Plant size</span><b>' + num(MW) + ' MW</b></div>' +
          '<div><span>Energy a year</span><b>' + num(E) + ' GWh</b></div><div><span>Plant runs at</span><b>' + num(pf * 100, 0) + ' % of full power</b></div></div>';
        var xs = [], i; for (i = 0; i <= 100; i += 1) xs.push(i);
        var curve = xs.map(function (x) { return [x === 0 ? 0.1 : x, d.sorted[Math.min(n - 1, Math.round(n * x / 100))]]; });
        box.querySelector('#fd-c1').innerHTML = plot({ label: 'Flow duration curve', ylog: true, xmin: 0, xmax: 100, ymin: Math.max(1, Math.pow(10, Math.floor(Math.log(d.sorted[n - 1]) / Math.LN10))), ymax: Math.pow(10, Math.ceil(Math.log(d.sorted[0]) / Math.LN10)),
          xlab: 'Share of days the flow is equalled or exceeded (%)', ylab: 'River flow (m³/s)', lines: [{ pts: curve.filter(function (c) { return c[1] > 0; }), color: C.a }],
          marks: [{ y: qd + qe, color: C.b, label: 'turbine + river flow' }, { y: qe, color: C.g, label: 'left in river' }] });
        var pts = [], k; for (k = 2; k <= 98; k += 4) { var q2 = Math.max(d.sorted[Math.min(n - 1, Math.round(n * k / 100))] - qe, 0.01); pts.push([k, energy(d, q2, qe, H)]); }
        box.querySelector('#fd-c2').innerHTML = plot({ label: 'Energy against turbine size', xmin: 0, xmax: 100, ymin: 0, ymax: best * 1.05, xlab: 'Turbines take the flow of this share of days (%): smaller turbines to the right', ylab: 'Energy a year (GWh)', lines: [{ pts: pts, color: C.b }], marks: [{ x: p, color: C.a, label: 'your choice' }] });
        function flowAt(x) { return Math.max(d.sorted[Math.min(n - 1, Math.round(n * x / 100))] - qe, 0.01); }
        var p2 = p < 50 ? Math.min(95, p + 20) : Math.max(5, p - 20), big = Math.min(p, p2), small = Math.max(p, p2);
        box.querySelector('#fd-msg').textContent = 'Turbines for ' + big + '% of days are ' + num(flowAt(big) / flowAt(small), 1) + ' times larger than turbines for ' + small + '% of days, yet make only ' + num(energy(d, flowAt(big), qe, H) / energy(d, flowAt(small), qe, H), 1) + ' times the energy.';
      });
    }
    box.addEventListener('input', draw); box.addEventListener('change', draw); draw();
  }

  /* ---------- 4. which turbine ---------- */
  var KINDS = [['Kaplan or propeller', 2, 70, '#0ea5e9', 'Low head, lots of water. The blades can tilt like a boat propeller to follow the flow.'],
               ['Francis', 20, 700, '#16a34a', 'The all-rounder for medium heads. Water enters around the runner and leaves through its centre.'],
               ['Pelton', 100, 2000, '#dc2626', 'High head, less water. Jets of water hit small buckets, like a water wheel turned inside out.']];
  function turbine(box) {
    box.innerHTML = '<div class="sw-card"><h3>Which turbine fits your site?</h3>' + logSlider('tb-h', 'Head', 2, 1500, 150, 'm') + logSlider('tb-q', 'Design flow', 0.02, 400, 5, 'm³/s') +
      '<div class="sw-out" id="tb-out" aria-live="polite"></div><div id="tb-chart"></div><p class="sw-hint">Bands show the rough range of head where each kind is used (they overlap, and cost and sediment also matter). Dots are Nepal plants coloured by the turbine they use.</p></div>';
    function draw() {
      var H = read(box, 'tb-h'), Q = read(box, 'tb-q'), P = g * Q * H * 0.88; show(box, 'tb-h', num(H)); show(box, 'tb-q', num(Q));
      var fit = KINDS.filter(function (k) { return H >= k[1] && H <= k[2]; }), main;
      main = H < 25 ? KINDS[0] : H < 60 ? (Q > 20 ? KINDS[0] : KINDS[1]) : H < 250 ? KINDS[1] : (H > 450 || Q < 3 ? KINDS[2] : KINDS[1]);
      var small = P < 1000 && H < 150 ? ' For a very small plant (under 1 MW), a cross-flow turbine is a popular, cheap and robust choice.' : '';
      box.querySelector('#tb-out').innerHTML = '<div class="sw-big">' + main[0] + '</div><div>' + main[4] + '</div><div class="sw-math">Power: about ' + (P >= 1000 ? num(P / 1000) + ' MW' : num(P) + ' kW') + '. Heads where it can work: ' + fit.map(function (k) { return k[0]; }).join(', ') + '.' + small + '</div>';
      loadPlants().then(function (list) {
        var col = { Pelton: '#dc2626', Francis: '#16a34a', Kaplan: '#0ea5e9' };
        box.querySelector('#tb-chart').innerHTML = plot({
          label: 'Turbines used in Nepal by head and power', xlog: true, ylog: true, xmin: 2, xmax: 2000, ymin: 0.01, ymax: 2000, xlab: 'Head (m)', ylab: 'Power (MW)',
          areas: KINDS.map(function (k) { return { x0: Math.max(k[1], 2), x1: Math.min(k[2], 2000), fill: k[3] }; }),
          dots: list.filter(function (p) { return col[p.turbine]; }).map(function (p) { return { x: p.head, y: p.mw, fill: col[p.turbine], title: p.name + ' (' + p.turbine + ')' }; }).concat([{ x: H, y: Math.max(P / 1000, 0.01), fill: 'var(--accent2)', stroke: 'var(--primary)', r: 7, o: 1, title: 'Your site' }]),
          legend: [['Pelton', col.Pelton], ['Francis', col.Francis], ['Kaplan', col.Kaplan]],
          marks: [{ x: H, color: C.b, label: '' }]
        });
      });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 5. the valve that hit back ---------- */
  function hammer(box) {
    box.innerHTML = '<div class="sw-card"><h3>Close the valve, feel the shock</h3>' + slider('hm-l', 'Pipe length', 200, 3000, 50, 1000, 'm') + slider('hm-v', 'Water speed in the pipe', 1, 8, 0.5, 4, 'm/s') +
      logSlider('hm-t', 'Time taken to close the valve', 0.2, 120, 2, 's') + slider('hm-h', 'Normal pressure head', 50, 800, 10, 300, 'm') +
      '<div class="sw-out" id="hm-out" aria-live="polite"></div><div id="hm-chart"></div><p class="sw-hint">A simple textbook estimate, with a pressure wave speed of about 1,000 m/s in a steel pipe. The full lesson solves the real equations along the pipe.</p></div>';
    function rise(L, V, Tc, a) { var tc = 2 * L / a, j = a * V / g; return Tc <= tc ? j : j * tc / Tc; }
    function draw() {
      var L = read(box, 'hm-l'), V = read(box, 'hm-v'), Tc = read(box, 'hm-t'), H0 = read(box, 'hm-h'), a = 1000;
      show(box, 'hm-l', num(L)); show(box, 'hm-v', num(V)); show(box, 'hm-t', num(Tc)); show(box, 'hm-h', num(H0));
      var tc = 2 * L / a, dh = rise(L, V, Tc, a), total = H0 + dh, safe = H0 * 1.5;
      box.querySelector('#hm-out').innerHTML = '<div class="sw-grid3"><div><span>Pressure rise</span><b>' + num(dh) + ' m of water</b></div><div><span>Highest pressure</span><b>' + num(total * 0.0981, 1) + ' bar</b></div><div><span>Danger time</span><b>' + num(tc, 1) + ' s (2L / a)</b></div></div>' +
        '<div class="' + (total > safe ? 'sw-bad' : 'sw-ok') + '">' + (total > safe ? '⚠ The pipe would face more than 1.5 times its normal pressure. Close the valve more slowly, or add a surge tank.' : '✅ Gentle enough: the highest pressure stays within 1.5 times normal.') + '</div>';
      var pts = [], t; for (t = 0.2; t <= 120; t *= 1.12) pts.push([t, rise(L, V, t, a)]);
      box.querySelector('#hm-chart').innerHTML = plot({ label: 'Pressure rise against closing time', xlog: true, xmin: 0.2, xmax: 120, ymin: 0, ymax: Math.max(a * V / g * 1.1, 10), xlab: 'Closing time (s)', ylab: 'Pressure rise (m of water)',
        lines: [{ pts: pts, color: C.b }], marks: [{ x: tc, color: C.mute, label: 'danger time' }, { x: Tc, color: C.a, label: 'you' }, { y: Math.max(safe - H0, 0), color: C.g, label: 'limit' }] });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 6. will it pay for itself ---------- */
  function money(box) {
    box.innerHTML = '<div class="sw-card"><h3>Is this plant worth building?</h3>' + slider('mn-mw', 'Plant size', 1, 200, 1, 30, 'MW') + slider('mn-c', 'Cost to build', 1.5, 6, 0.1, 3, 'million US$ per MW') + slider('mn-f', 'Runs at', 30, 80, 1, 55, '% of full power over a year') +
      slider('mn-r', 'Discount rate (what money could earn elsewhere)', 3, 15, 0.5, 9, '%') + slider('mn-p', 'Price the electricity is sold at', 0.03, 0.12, 0.005, 0.065, 'US$ per kWh') + slider('mn-o', 'Yearly running cost', 0.5, 4, 0.1, 1.8, '% of construction cost') + slider('mn-y', 'Years of operation', 20, 60, 1, 40, 'years') +
      '<div class="sw-out" id="mn-out" aria-live="polite"></div><div id="mn-c1"></div><div id="mn-c2"></div></div>';
    function model(mw, cost, cf, r, price, om, years) {
      var capex = mw * cost * 1e6, kwh = mw * 1000 * 8766 * cf, opex = capex * om, i, pvC = capex, pvE = 0, cum = [-capex], disc = [-capex], cd = -capex, cu = -capex, payback = null, dpayback = null;
      for (i = 1; i <= years; i++) {
        var df = Math.pow(1 + r, -i); pvC += opex * df; pvE += kwh * df;
        var net = kwh * price - opex; cu += net; cd += net * df; cum.push(cu); disc.push(cd);
        if (payback === null && cu >= 0) payback = i; if (dpayback === null && cd >= 0) dpayback = i;
      }
      return { lcoe: pvC / pvE, npv: cd, payback: payback, dpayback: dpayback, cum: cum, disc: disc, kwh: kwh, capex: capex, opex: opex };
    }
    function irr(m, years, price) {
      var lo = -0.2, hi = 1, i, mid;
      function npv(r) { var s = -m.capex, k; for (k = 1; k <= years; k++) s += (m.kwh * price - m.opex) / Math.pow(1 + r, k); return s; }
      if (npv(lo) < 0) return null;
      for (i = 0; i < 80; i++) { mid = (lo + hi) / 2; if (npv(mid) > 0) lo = mid; else hi = mid; }
      return mid;
    }
    function draw() {
      var mw = read(box, 'mn-mw'), cost = read(box, 'mn-c'), cf = read(box, 'mn-f') / 100, r = read(box, 'mn-r') / 100, price = read(box, 'mn-p'), om = read(box, 'mn-o') / 100, years = Math.round(read(box, 'mn-y'));
      show(box, 'mn-mw', num(mw)); show(box, 'mn-c', num(cost, 1)); show(box, 'mn-f', Math.round(cf * 100)); show(box, 'mn-r', num(r * 100, 1)); show(box, 'mn-p', num(price, 3)); show(box, 'mn-o', num(om * 100, 1)); show(box, 'mn-y', years);
      var m = model(mw, cost, cf, r, price, om, years), ir = irr(m, years, price);
      box.querySelector('#mn-out').innerHTML = '<div class="sw-grid3"><div><span>Cost of each kWh over the plant’s life</span><b>US$ ' + num(m.lcoe, 3) + '</b></div><div><span>Gain after discounting</span><b>' + (m.npv >= 0 ? '+' : '−') + 'US$ ' + num(Math.abs(m.npv) / 1e6) + ' million</b></div>' +
        '<div><span>Pays back in</span><b>' + (m.payback ? m.payback + ' years' : 'never') + '</b></div></div>' +
        '<div class="' + (m.lcoe <= price ? 'sw-ok' : 'sw-bad') + '">' + (m.lcoe <= price ? '✅ The electricity costs less to make than it sells for.' : '⚠ Each kWh costs more to make than the price it is sold at.') + ' Return on the money: ' + (ir === null ? 'negative' : num(ir * 100, 1) + ' % a year') + '.</div>';
      box.querySelector('#mn-c1').innerHTML = plot({ label: 'Money over the years', xmin: 0, xmax: years, ymin: Math.min(-m.capex, 0) / 1e6 * 1.05, ymax: Math.max(m.cum[years], m.disc[years], 1) / 1e6 * 1.05, xlab: 'Year', ylab: 'Total so far (million US$)',
        lines: [{ pts: m.cum.map(function (v, i) { return [i, v / 1e6]; }), color: C.a, label: 'plain money' }, { pts: m.disc.map(function (v, i) { return [i, v / 1e6]; }), color: C.b, label: 'discounted', dash: true }], marks: [{ y: 0, color: C.mute, label: '' }] });
      var rs = [], rate; for (rate = 0.03; rate <= 0.15; rate += 0.01) rs.push([rate * 100, model(mw, cost, cf, rate, price, om, years).lcoe]);
      box.querySelector('#mn-c2').innerHTML = plot({ label: 'Cost of electricity against discount rate', xmin: 3, xmax: 15, ymin: Math.min(rs[0][1], price) * 0.9, ymax: Math.max(rs[rs.length - 1][1], price) * 1.1, xlab: 'Discount rate (%)', ylab: 'Cost per kWh (US$)', lines: [{ pts: rs, color: C.b }], marks: [{ y: price, color: C.g, label: 'selling price' }, { x: r * 100, color: C.a, label: 'you' }] });
    }
    box.addEventListener('input', draw); draw();
  }


  /* ---------- 7. slow water and fast water (flow regime) ---------- */
  function regime(box) {
    box.innerHTML = '<div class="sw-card"><h3>Is your channel slow or fast?</h3>' + logSlider('rg-q', 'Water flowing (discharge)', 0.5, 400, 20, 'm³/s') + logSlider('rg-s', 'Slope of the bed', 0.0001, 0.05, 0.001, '') +
      slider('rg-b', 'Width of the channel', 3, 60, 1, 15, 'm') + slider('rg-n', 'Roughness (Manning n: smooth concrete 0.013, grassy earth 0.03, rocky 0.05)', 0.012, 0.06, 0.002, 0.03, '') +
      '<div class="sw-out" id="rg-out" aria-live="polite"></div><div id="rg-chart"></div><p class="sw-hint">The curve is the energy of the water at each depth. Two depths carry the same flow with the same energy: a deep slow one and a shallow fast one. The dashed lines mark the depth the channel really settles at (normal depth) and the dividing line between slow and fast (critical depth).</p></div>';
    function draw() {
      var Q = read(box, 'rg-q'), S = read(box, 'rg-s'), b = read(box, 'rg-b'), n = read(box, 'rg-n'), sec = { shape: 'rect', b: b, z: 0 };
      show(box, 'rg-q', num(Q)); show(box, 'rg-s', num(S, S < 0.001 ? 5 : 4)); show(box, 'rg-b', b); show(box, 'rg-n', num(n, 3));
      var yn = HX.normalDepth(sec, Q, n, S), yc = HX.criticalDepth(sec, Q);
      if (!yn || !yc) { box.querySelector('#rg-out').innerHTML = '<div class="sw-bad">This much water cannot flow in an open channel of this size. Widen the channel.</div>'; box.querySelector('#rg-chart').innerHTML = ''; return; }
      var A = b * yn, V = Q / A, Fr = V / Math.sqrt(g * yn), c = Math.sqrt(g * yn);
      var kind = Math.abs(Fr - 1) < 0.05 ? 'About critical: the water is on the edge' : Fr < 1 ? 'Slow (subcritical)' : 'Fast (supercritical)';
      box.querySelector('#rg-out').innerHTML = '<div class="sw-big">' + kind + '</div><div class="sw-grid3"><div><span>Depth the channel settles at</span><b>' + num(yn, 2) + ' m</b></div><div><span>Dividing depth (critical)</span><b>' + num(yc, 2) + ' m</b></div><div><span>Froude number</span><b>' + num(Fr, 2) + '</b></div><div><span>Water speed</span><b>' + num(V, 2) + ' m/s</b></div></div>' +
        '<div class="sw-math">A ripple travels at √(g × depth) = ' + num(c, 2) + ' m/s across still water. ' + (Fr < 1 ? 'The current (' + num(V, 2) + ' m/s) is slower, so ripples can swim upstream.' : 'The current (' + num(V, 2) + ' m/s) is faster, so ripples are swept downstream and cannot go back.') + '</div>';
      var pts = [], y, top = Math.max(yn, yc) * 3, lo = Math.min(yn, yc) * 0.25;
      for (y = lo; y <= top; y += (top - lo) / 140) pts.push([HX.energy(sec, Q, y), y]);
      var e0 = pts.reduce(function (m, p) { return Math.min(m, p[0]); }, Infinity), e1 = pts.reduce(function (m, p) { return Math.max(m, p[0]); }, 0);
      box.querySelector('#rg-chart').innerHTML = plot({ label: 'Energy against depth', xmin: Math.max(0, e0 * 0.9), xmax: e1, ymin: 0, ymax: top, xlab: 'Energy of the water, measured in metres', ylab: 'Depth (m)', lines: [{ pts: pts, color: C.a }],
        marks: [{ y: yn, color: C.b, label: 'settles at ' + num(yn, 2) + ' m' }, { y: yc, color: C.g, label: 'critical ' + num(yc, 2) + ' m' }] });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 8. water piling up behind a weir (backwater) ---------- */
  function backwater(box) {
    box.innerHTML = '<div class="sw-card"><h3>Build a weir and watch the river back up</h3>' + logSlider('bw-q', 'River flow', 5, 400, 60, 'm³/s') + logSlider('bw-s', 'Slope of the river bed', 0.0002, 0.01, 0.001, '') + slider('bw-h', 'Water depth held at the weir', 1, 12, 0.5, 5, 'm') +
      '<div class="sw-out" id="bw-out" aria-live="polite"></div><div id="bw-chart"></div><p class="sw-hint">A river 30 m wide with Manning n = 0.03. Heights are drawn along the river looking from the side; the vertical scale is much larger than the horizontal one so the water surface is easy to see.</p></div>';
    function draw() {
      var Q = read(box, 'bw-q'), S = read(box, 'bw-s'), y1 = read(box, 'bw-h'), sec = { shape: 'rect', b: 30, z: 0 }, n = 0.03;
      show(box, 'bw-q', num(Q)); show(box, 'bw-s', num(S, S < 0.001 ? 5 : 4)); show(box, 'bw-h', num(y1, 1));
      var yn = HX.normalDepth(sec, Q, n, S), yc = HX.criticalDepth(sec, Q);
      if (!yn || !yc) { box.querySelector('#bw-out').innerHTML = '<div class="sw-bad">This river cannot carry that flow in this size of channel.</div>'; box.querySelector('#bw-chart').innerHTML = ''; return; }
      if (yn < yc * 1.01) { box.querySelector('#bw-out').innerHTML = '<div class="sw-bad">On this steep a slope the river flows fast and a weir does not push water far upstream. Choose a gentler slope.</div>'; box.querySelector('#bw-chart').innerHTML = ''; return; }
      if (y1 <= yn * 1.03) { box.querySelector('#bw-out').innerHTML = '<div class="sw-ok">The natural depth is ' + num(yn, 2) + ' m. The weir holds less water than the river already carries, so nothing backs up. Raise the weir.</div>'; box.querySelector('#bw-chart').innerHTML = ''; return; }
      var steps = HX.directStep(sec, Q, n, S, y1, yn * 1.02, 160), pts = steps.map(function (p) { return { d: -p.x, y: p.y }; }), reach = pts[pts.length - 1].d;
      var bed = [], surf = [], nat = [];
      pts.forEach(function (p) { var z = S * p.d; bed.push([p.d / 1000, z]); surf.push([p.d / 1000, z + p.y]); nat.push([p.d / 1000, z + yn]); });
      box.querySelector('#bw-out').innerHTML = '<div class="sw-big">' + num(reach / 1000, 1) + ' km</div><div>is how far upstream the weir changes the river.</div><div class="sw-grid3"><div><span>Natural depth</span><b>' + num(yn, 2) + ' m</b></div><div><span>Depth at the weir</span><b>' + num(y1, 1) + ' m</b></div><div><span>Extra water at the weir</span><b>+' + num(y1 - yn, 1) + ' m</b></div></div>';
      var zmax = surf.reduce(function (m, p) { return Math.max(m, p[1]); }, 0);
      box.querySelector('#bw-chart').innerHTML = plot({ label: 'Water surface upstream of a weir', xmin: 0, xmax: reach / 1000, ymin: 0, ymax: zmax * 1.05, xlab: 'Distance upstream of the weir (km)', ylab: 'Height above the bed at the weir (m)',
        lines: [{ pts: bed, color: C.mute, w: 2.5, label: 'river bed', labelAt: 130 }, { pts: nat, color: C.g, dash: true, label: 'natural water level', labelAt: 95 }, { pts: surf, color: C.a, w: 3, label: 'with the weir', labelAt: 40 }] });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 9. the jump ---------- */
  function jump(box) {
    box.innerHTML = '<div class="sw-card"><h3>Make a hydraulic jump</h3>' + logSlider('jp-q', 'Water per metre of width', 0.3, 30, 6, 'm³/s per m') + slider('jp-y', 'Depth of the fast shallow water', 0.1, 2, 0.05, 0.4, 'm') +
      '<div class="sw-out" id="jp-out" aria-live="polite"></div><div id="jp-pic"></div><div id="jp-chart"></div><p class="sw-hint">Left: a side view of the water surface. Right: for the same flow, the push of the water (its “specific force”) is equal before and after the jump. That equality decides how high the jump rises.</p></div>';
    function draw() {
      var q = read(box, 'jp-q'), y1 = read(box, 'jp-y'); show(box, 'jp-q', num(q)); show(box, 'jp-y', num(y1, 2));
      var Fr = q / y1 / Math.sqrt(g * y1);
      if (Fr <= 1.05) { box.querySelector('#jp-out').innerHTML = '<div class="sw-bad">Froude number ' + num(Fr, 2) + ': this water is not faster than a ripple, so it cannot jump. Make the water shallower or add more flow.</div>'; box.querySelector('#jp-pic').innerHTML = ''; box.querySelector('#jp-chart').innerHTML = ''; return; }
      var y2 = y1 / 2 * (Math.sqrt(1 + 8 * Fr * Fr) - 1), loss = Math.pow(y2 - y1, 3) / (4 * y1 * y2), e1 = y1 + q * q / (2 * g * y1 * y1);
      box.querySelector('#jp-out').innerHTML = '<div class="sw-big">' + num(y1, 2) + ' m → ' + num(y2, 2) + ' m</div><div class="sw-grid3"><div><span>Froude number before</span><b>' + num(Fr, 2) + '</b></div><div><span>Energy burnt in the jump</span><b>' + num(loss, 2) + ' m (' + num(loss / e1 * 100, 0) + ' %)</b></div><div><span>Length of the roller</span><b>about ' + num(6 * y2, 0) + ' m</b></div></div>' +
        '<div class="sw-math">y₂ = y₁ / 2 × (√(1 + 8 Fr²) − 1) = ' + num(y1, 2) + ' / 2 × (√(1 + 8 × ' + num(Fr, 2) + '²) − 1)</div>';
      var W = 560, H = 170, sc = Math.min(110 / y2, 110 / 1), base = 140, xj = 250, svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="sw-plot" role="img" aria-label="Side view of a hydraulic jump">';
      svg += '<rect x="0" y="' + base + '" width="' + W + '" height="10" fill="var(--secondary)" opacity=".5"/>';
      svg += '<path d="M0 ' + (base - y1 * sc) + ' L' + xj + ' ' + (base - y1 * sc) + ' Q' + (xj + 22) + ' ' + (base - y2 * sc * 1.18) + ' ' + (xj + 52) + ' ' + (base - y2 * sc) + ' L' + W + ' ' + (base - y2 * sc) + ' L' + W + ' ' + base + ' L0 ' + base + 'Z" fill="var(--accent)" opacity=".35" stroke="var(--accent)" stroke-width="2"/>';
      for (var i = 0; i < 9; i++) svg += '<circle cx="' + (xj + 8 + i * 6 + (i % 3) * 4) + '" cy="' + (base - y2 * sc * (0.5 + 0.35 * ((i * 37) % 10) / 10)) + '" r="' + (2.5 + i % 3) + '" fill="#fff" opacity=".7"/>';
      svg += '<text x="20" y="' + (base - y1 * sc - 10) + '" class="sw-lab">fast and shallow</text><text x="' + (W - 160) + '" y="' + (base - y2 * sc - 10) + '" class="sw-lab">slow and deep</text><text x="' + (xj - 24) + '" y="18" class="sw-lab">the jump</text>';
      box.querySelector('#jp-pic').innerHTML = svg + '</svg>';
      var pts = [], y, M = function (d) { return q * q / (g * d) + d * d / 2; };
      for (y = Math.max(0.05, y1 * 0.4); y <= y2 * 1.5; y += (y2 * 1.5) / 160) pts.push([M(y), y]);
      var m0 = pts.reduce(function (m, p) { return Math.min(m, p[0]); }, Infinity), m1 = pts.reduce(function (m, p) { return Math.max(m, p[0]); }, 0);
      box.querySelector('#jp-chart').innerHTML = plot({ label: 'Specific force against depth', xmin: m0 * 0.95, xmax: m1, ymin: 0, ymax: y2 * 1.5, xlab: 'Push of the water per metre of width (specific force)', ylab: 'Depth (m)', lines: [{ pts: pts, color: C.a }], marks: [{ y: y1, color: C.b, label: 'before ' + num(y1, 2) + ' m' }, { y: y2, color: C.g, label: 'after ' + num(y2, 2) + ' m' }, { x: M(y1), color: C.mute, label: 'same push' }] });
    }
    box.addEventListener('input', draw); draw();
  }

  /* ---------- 10. when a dam lets go ---------- */
  function dambreak(box) {
    box.innerHTML = '<div class="sw-card"><h3>The first minutes after a dam fails</h3>' + slider('db-h', 'Water depth behind the dam', 5, 100, 1, 30, 'm') + slider('db-t', 'Time since the dam failed', 5, 600, 5, 120, 's') +
      '<label class="sw-field"><span>The river below the dam is</span><select class="tinput" id="db-d"><option value="0">Dry (the worst case)</option><option value="0.1">A trickle (10 % of the lake depth)</option><option value="0.25">A calm river (25 % of the lake depth)</option></select></label>' +
      slider('db-x', 'A village is this far downstream', 1, 60, 1, 10, 'km') +
      '<div class="sw-out" id="db-out" aria-live="polite"></div><div id="db-chart"></div><p class="sw-hint">An ideal textbook case: a straight, level channel, a dam that disappears at once, and no friction. Real valleys slow the wave down and spread it, so treat the times as the fastest possible, not as a forecast.</p></div>';
    function draw() {
      var h0 = read(box, 'db-h'), t = read(box, 'db-t'), hd = +box.querySelector('#db-d').value * h0, x = read(box, 'db-x');
      show(box, 'db-h', h0); show(box, 'db-t', t); show(box, 'db-x', x);
      var c0 = Math.sqrt(g * h0), pts = [], k, xs = -c0 * t * 1.1, xe = c0 * t * 2.2;
      for (k = 0; k <= 220; k++) { var xx = xs + (xe - xs) * k / 220; pts.push([xx / 1000, HX.damExact(h0, hd, t, xx)]); }
      /* front speed: dry bed 2 c0; wet bed from the same solution, found by scanning for where the depth falls back to hd */
      var front = hd <= 0 ? 2 * c0 : (function () { var S = 0, xx; for (xx = 0; xx < c0 * 2.5; xx += c0 / 400) if (HX.damExact(h0, hd, 1, xx) > hd * 1.001) S = xx; return S; })();
      var arrive = x * 1000 / front, atDam = HX.damExact(h0, hd, t, 0);
      box.querySelector('#db-out').innerHTML = '<div class="sw-big">' + (arrive < 90 ? num(arrive, 0) + ' seconds' : num(arrive / 60, 1) + ' minutes') + '</div><div>for the flood front to reach a village ' + x + ' km below the dam (front speed ' + num(front, 1) + ' m/s, or ' + num(front * 3.6, 0) + ' km/h).</div>' +
        '<div class="sw-grid3"><div><span>Depth at the dam site now</span><b>' + num(atDam, 1) + ' m</b></div><div><span>Lake depth before failure</span><b>' + num(h0, 0) + ' m</b></div><div><span>Wave speed in the lake</span><b>' + num(c0, 1) + ' m/s</b></div></div>';
      box.querySelector('#db-chart').innerHTML = plot({ label: 'Water depth along the valley', xmin: xs / 1000, xmax: xe / 1000, ymin: 0, ymax: h0 * 1.05, xlab: 'Distance from the dam (km); the lake is on the left, the river on the right', ylab: 'Water depth (m)', lines: [{ pts: pts, color: C.a, w: 3 }], marks: [{ x: 0, color: C.mute, label: 'dam' }] });
    }
    box.addEventListener('input', draw); box.addEventListener('change', draw); draw();
  }

  /* ---------- 11. the thin layer that rules (boundary layer) ---------- */
  function boundary(box) {
    box.innerHTML = '<div class="sw-card"><h3>Flow along a flat wall</h3>' + logSlider('bl-u', 'Speed of the flow far from the wall', 0.05, 40, 1, 'm/s') + slider('bl-l', 'Length of the wall', 0.1, 10, 0.1, 2, 'm') +
      '<label class="sw-field"><span>The fluid is</span><select class="tinput" id="bl-f"><option value="1e-6">Water</option><option value="1.5e-5">Air</option></select></label>' +
      '<div class="sw-out" id="bl-out" aria-live="polite"></div><div id="bl-chart"></div><p class="sw-hint">Layer thickness δ is where the flow reaches 99 % of its free speed. The layer starts smooth (laminar). At a certain distance it turns churning (turbulent) and thickens abruptly, as the solid line shows; the dashed line is what a smooth layer would have done. The thickness is far smaller than the length, so the picture is stretched upwards.</p></div>';
    function draw() {
      var U = read(box, 'bl-u'), L = read(box, 'bl-l'), nu = +box.querySelector('#bl-f').value, rho = nu < 1e-5 ? 1000 : 1.2;
      show(box, 'bl-u', num(U)); show(box, 'bl-l', num(L, 1));
      var xt = 5e5 * nu / U, ReL = U * L / nu, pts = [], k;
      function delta(x) {
        var Re = U * x / nu;
        if (x <= xt) return 5 * x / Math.sqrt(Re);
        return 0.37 * x / Math.pow(Re, 0.2);                   /* once turbulent: the usual estimate for a turbulent layer, the same as the lesson uses */
      }
      for (k = 1; k <= 160; k++) { var x = L * k / 160; pts.push([x, delta(x) * 1000]); }
      var lam = []; for (k = 1; k <= 160; k++) { var x2 = L * k / 160; lam.push([x2, 5 * x2 / Math.sqrt(U * x2 / nu) * 1000]); }
      var dEnd = delta(L), cf = ReL < 5e5 ? 1.328 / Math.sqrt(ReL) : Math.max(0.074 / Math.pow(ReL, 0.2) - 1742 / ReL, 0.0005), tau = 0.5 * rho * U * U * cf;
      box.querySelector('#bl-out').innerHTML = '<div class="sw-big">' + (dEnd >= 0.01 ? num(dEnd * 1000, 0) + ' mm' : num(dEnd * 1000, 2) + ' mm') + '</div><div>is the thickness of the layer at the end of the wall (' + num(L, 1) + ' m long).</div><div class="sw-grid3"><div><span>Reynolds number at the end</span><b>' + num(ReL, 0) + '</b></div><div><span>Turns turbulent after</span><b>' + (xt < L ? num(xt, 2) + ' m' : 'not within this wall') + '</b></div><div><span>Average rubbing force</span><b>' + num(tau, 2) + ' N per m²</b></div></div>' +
        '<div class="sw-math">Reynolds number = speed × distance ÷ viscosity. Below about 500,000 the layer stays smooth.</div>';
      var lines = [{ pts: pts, color: C.a, w: 3, label: 'layer thickness' }];
      if (xt < L) lines.push({ pts: lam, color: C.mute, dash: true, w: 1.5, label: 'if it stayed smooth' });
      box.querySelector('#bl-chart').innerHTML = plot({ label: 'Boundary layer thickness along the wall', xmin: 0, xmax: L, ymin: 0, ymax: Math.max(dEnd * 1000, 0.01) * 1.1, xlab: 'Distance along the wall (m)', ylab: 'Layer thickness δ (mm)', lines: lines, marks: xt < L ? [{ x: xt, color: C.b, label: 'turns turbulent' }] : [] });
    }
    box.addEventListener('input', draw); box.addEventListener('change', draw); draw();
  }


  /* ---------- a design calculator from the lessons, placed inside a story ---------- */
  function calc(box) {
    var part = window.DESIGN && window.DESIGN[box.getAttribute('data-key')];
    if (!part) return;
    var v = {}, html = '';
    part.inputs.forEach(function (i) {
      v[i[0]] = i[2];
      if (i[3]) html += '<label class="sw-field"><span>' + esc(i[1]) + '</span><select class="tinput" data-k="' + i[0] + '">' + i[3].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === i[2] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
      else if (i[4] === 'text') html += '<label class="sw-field sw-wide"><span>' + esc(i[1]) + '</span><input class="tinput" type="text" data-k="' + i[0] + '" value="' + esc(i[2]) + '"></label>';
      else html += '<label class="sw-field"><span>' + esc(i[1]) + '</span><input class="tinput" type="number" step="any" data-k="' + i[0] + '" value="' + i[2] + '"></label>';
    });
    box.innerHTML = '<div class="sw-card"><h3>' + esc(part.name.replace(/^\d+\.\s*/, '')) + ': try your own numbers</h3><div class="sw-inputs">' + html + '</div><div class="sw-out" id="out"></div><div class="sw-charts"></div>' +
      (box.getAttribute('data-lesson') ? '<p class="sw-hint"><a href="' + esc(box.getAttribute('data-lesson')) + '">Open the full design lesson, with formulas, steps and practice questions →</a></p>' : '') + '</div>';
    function draw() {
      var out = box.querySelector('.sw-out'), charts = box.querySelector('.sw-charts'), r;
      try { r = part.solve(v); } catch (e) { out.innerHTML = '<div class="sw-bad">' + esc(e.message || 'Check the numbers.') + '</div>'; charts.innerHTML = ''; return; }
      out.innerHTML = '<div class="sw-grid3">' + r.out.map(function (o) { return '<div><span>' + esc(o[0]) + '</span><b>' + esc(typeof o[1] === 'string' ? o[1] : num(o[1]) + (o[2] ? ' ' + o[2] : '')) + '</b></div>'; }).join('') + '</div>' + (r.note ? '<div class="' + (/^✅/.test(r.note) ? 'sw-ok' : /^⚠/.test(r.note) ? 'sw-bad' : 'sw-hint') + '">' + esc(r.note) + '</div>' : '');
      charts.innerHTML = ''; (r.plots || []).slice(0, 2).forEach(function (p) { var d = document.createElement('div'); d.className = 'sw-plotbox'; charts.appendChild(d); window.HChart(d, p); });
    }
    box.addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-k'); if (!k) return;
      if (e.target.tagName === 'SELECT' || e.target.type === 'text') v[k] = e.target.value; else { var x = parseFloat(String(e.target.value).replace(',', '.')); if (!isFinite(x)) return; v[k] = x; }
      draw();
    });
    draw();
  }

  /* ---------- the stages of a hydropower project ---------- */
  var STAGES = [['Reconnaissance', 'Maps, satellite pictures and a walk along the river: is there a promising site at all?'], ['Pre-feasibility', 'First flow data, a rough layout and a first cost guess. Many sites stop here.'], ['Feasibility', 'Field surveys, drilling, flow measurement, environmental study and a careful cost and income estimate.'],
                ['Detailed design and tendering', 'Final drawings, contracts and the money in place. The design is fixed.'], ['Construction', 'Roads, tunnels, dam and powerhouse. By far the most expensive stage.'], ['Commissioning', 'Testing, filling the tunnel with water, the first electricity to the grid.']];
  function stages(box) {
    var spent = [0.5, 2, 6, 12, 90, 100], influence = [100, 90, 70, 40, 10, 0];
    box.innerHTML = '<div class="sw-card"><h3>The stages of a hydropower project</h3><p class="sw-hint">Pick a stage. The chart is an illustration of a common pattern: money is spent late, but most of the cost is decided early.</p><div class="sw-presets" id="st-pre"></div><div class="sw-note" id="st-text" aria-live="polite"></div><div id="st-chart"></div></div>';
    function pick(i) {
      box.querySelector('#st-text').innerHTML = '<b>' + (i + 1) + '. ' + STAGES[i][0] + '.</b> ' + STAGES[i][1];
      box.querySelector('#st-chart').innerHTML = plot({ label: 'Money spent and the power to change the cost', xmin: 1, xmax: 6, ymin: 0, ymax: 100, xlab: 'Stage (1 = reconnaissance, 6 = commissioning)', ylab: 'Per cent',
        lines: [{ pts: spent.map(function (y, k) { return [k + 1, y]; }), color: C.b, label: 'money spent' }, { pts: influence.map(function (y, k) { return [k + 1, y]; }), color: C.a, label: 'power to change the cost' }], marks: [{ x: i + 1, color: C.mute, label: STAGES[i][0] }] });
    }
    STAGES.forEach(function (s, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'tbtn tbtn--small'; b.textContent = (i + 1) + '. ' + s[0]; b.addEventListener('click', function () { pick(i); }); box.querySelector('#st-pre').appendChild(b); });
    pick(0);
  }


  /* ---------- ground investigation ---------- */
  var PICK = {
    'How deep is the bedrock?': ['Seismic refraction (SRT) and ERT along the same line', 'A few boreholes to check the depth', 'Refraction gives velocity, resistivity shows wet or dry. Drilling settles it.'],
    'How stiff is the ground under a foundation?': ['MASW, with MAM for greater depth', 'SPT or plate load test', 'Surface waves give shear-wave velocity, which is stiffness. Tests give strength and settlement.'],
    'Where is the water, or a wet zone?': ['ERT, supported by self-potential (SP)', 'Piezometers and permeability tests', 'Water lowers resistivity strongly. A piezometer measures the actual water pressure.'],
    'Is there a weak or sheared zone across the tunnel?': ['ERT and refraction across the zone; GPR or TSP from inside the tunnel', 'Core drilling and probe holes', 'Low resistivity and low velocity together are a warning. Cores show what it really is.'],
    'How leaky is the rock under the dam?': ['ERT helps to place the holes', 'Lugeon (packer) tests in boreholes', 'Only pumping water into the rock measures leakage.'],
    'Are there buried pipes or cavities near the surface?': ['GPR, electromagnetic survey or magnetics (for iron)', 'A trial pit', 'These are quick and shallow.']
  };
  function groundpick(box) {
    var keys = Object.keys(PICK);
    box.innerHTML = '<div class="sw-card"><h3>What do you want to know?</h3><label class="sw-field"><select id="gp-q" aria-label="Question">' + keys.map(function (k) { return '<option>' + k + '</option>'; }).join('') + '</select></label><div class="sw-note" id="gp-o" aria-live="polite"></div></div>';
    var q = box.querySelector('#gp-q');
    function run() { var a = PICK[q.value]; box.querySelector('#gp-o').innerHTML = '<b>Look first with:</b> ' + a[0] + '.<br><b>Then prove it with:</b> ' + a[1] + '.<br>' + a[2]; }
    q.addEventListener('change', run); run();
  }
  function wenner(box) {
    box.innerHTML = '<div class="sw-card"><h3>Wider electrodes look deeper</h3>' + slider('wn-a', 'Spacing between neighbouring electrodes, a', 1, 40, 1, 5, 'm') + slider('wn-r', 'Measured resistance V / I', 0.5, 50, 0.5, 10, 'Ω') + '<div class="sw-grid3"><div><span>Apparent resistivity 2πaR</span><b id="wn-p"></b></div><div><span>Typical depth seen, about 0.52 a</span><b id="wn-d"></b></div><div><span>Length of the four electrodes, 3a</span><b id="wn-l"></b></div></div></div>';
    function run() { var a = read(box, 'wn-a'), r = read(box, 'wn-r'); show(box, 'wn-a', a); show(box, 'wn-r', r); box.querySelector('#wn-p').textContent = num(2 * Math.PI * a * r, 0) + ' Ωm'; box.querySelector('#wn-d').textContent = num(0.52 * a, 1) + ' m'; box.querySelector('#wn-l').textContent = num(3 * a, 0) + ' m'; }
    box.addEventListener('input', run); run();
  }
  function refraction(box) {
    box.innerHTML = '<div class="sw-card"><h3>Which wave arrives first?</h3>' + slider('rf-1', 'Velocity of the top layer V1', 300, 2000, 50, 600, 'm/s') + slider('rf-2', 'Velocity of the layer below V2', 500, 6000, 100, 2500, 'm/s') + slider('rf-h', 'Thickness of the top layer h', 1, 30, 1, 8, 'm') + '<div id="rf-plot"></div><div class="sw-note" id="rf-o" aria-live="polite"></div></div>';
    function run() {
      var v1 = read(box, 'rf-1'), v2 = read(box, 'rf-2'), h = read(box, 'rf-h'); show(box, 'rf-1', v1); show(box, 'rf-2', v2); show(box, 'rf-h', h);
      var o = box.querySelector('#rf-o'), pl = box.querySelector('#rf-plot');
      var fast = v2 > v1, ti = fast ? 2 * h * Math.sqrt(v2 * v2 - v1 * v1) / (v1 * v2) * 1000 : 0, xc = fast ? 2 * h * Math.sqrt((v2 + v1) / (v2 - v1)) : 0;
      var X = Math.max(60, Math.min(300, Math.ceil((fast ? xc * 2 : 60) / 20) * 20)), Y = Math.ceil(X / v1 * 1000 / 10) * 10;
      var lines = [{ pts: [[0, 0], [X, X / v1 * 1000]], color: C.a, label: 'direct' }];
      if (fast) lines.push({ pts: [[0, ti], [X, ti + X / v2 * 1000]], color: C.b, label: 'refracted' });
      pl.innerHTML = plot({ label: 'Travel time against distance', xmin: 0, xmax: X, ymin: 0, ymax: Y, xlab: 'Distance from the hammer (m)', ylab: 'Arrival time (ms)', lines: lines, marks: fast && xc < X ? [{ x: xc, color: C.g, label: 'crossover' }] : [] });
      o.innerHTML = fast ? 'Beyond <b>' + num(xc, 1) + ' m</b> the wave through the deeper layer arrives first. The bend in the graph gives the velocities, and the crossover gives the depth. Intercept time ' + num(ti, 1) + ' ms.' : '<b>No refraction.</b> The lower layer is not faster, so no wave comes back first and the method cannot see it. This is its main blind spot.';
    }
    box.addEventListener('input', run); run();
  }
  function vs30(box) {
    box.innerHTML = '<div class="sw-card"><h3>Your site class from shear-wave velocity</h3>' + slider('v3-h1', 'Top layer thickness', 1, 15, 1, 5, 'm') + slider('v3-1', 'Top layer Vs', 100, 800, 10, 200, 'm/s') + slider('v3-h2', 'Middle layer thickness', 1, 14, 1, 10, 'm') + slider('v3-2', 'Middle layer Vs', 150, 1200, 10, 350, 'm/s') + slider('v3-3', 'Vs below, down to 30 m', 200, 2500, 10, 700, 'm/s') + '<div class="sw-out" id="v3-o" aria-live="polite"></div></div>';
    function run() {
      var h1 = read(box, 'v3-h1'), h2 = read(box, 'v3-h2'), a = read(box, 'v3-1'), b = read(box, 'v3-2'), c = read(box, 'v3-3');
      [['v3-h1', h1], ['v3-h2', h2], ['v3-1', a], ['v3-2', b], ['v3-3', c]].forEach(function (x) { show(box, x[0], x[1]); });
      var v = 30 / (h1 / a + h2 / b + (30 - h1 - h2) / c), cls = v > 1500 ? 'A, hard rock' : v > 760 ? 'B, rock' : v > 360 ? 'C, very dense soil or soft rock' : v >= 180 ? 'D, stiff soil' : 'E, soft soil';
      box.querySelector('#v3-o').innerHTML = '<div class="sw-big">' + num(v, 0) + ' m/s</div><div>VS30 · NEHRP site class <b>' + cls + '</b></div><div class="sw-math">VS30 = 30 / (h1/V1 + h2/V2 + h3/V3). It is a time average, so a soft layer pulls it down strongly.</div>';
    }
    box.addEventListener('input', run); run();
  }
  function spt(box) {
    box.innerHTML = '<div class="sw-card"><h3>From blow counts to a corrected N</h3>' + slider('sp-1', 'Blows, first 150 mm (seating)', 0, 40, 1, 5, '') + slider('sp-2', 'Blows, second 150 mm', 0, 50, 1, 8, '') + slider('sp-3', 'Blows, third 150 mm', 0, 50, 1, 11, '') + slider('sp-e', 'Hammer energy ratio', 45, 90, 1, 60, '%') + slider('sp-s', 'Effective vertical stress at the test depth', 25, 300, 5, 100, 'kPa') + '<div class="sw-grid3"><div><span>Field N (second + third)</span><b id="sp-n"></b></div><div><span>N60 (energy corrected)</span><b id="sp-60"></b></div><div><span>(N1)60 (also for depth)</span><b id="sp-160"></b></div></div></div>';
    function run() {
      var v = ['sp-1', 'sp-2', 'sp-3', 'sp-e', 'sp-s'].map(function (id) { var x = read(box, id); show(box, id, x); return x; });
      var n = v[1] + v[2], n60 = n * v[3] / 60, cn = Math.min(1.7, Math.sqrt(100 / v[4]));
      box.querySelector('#sp-n').textContent = n; box.querySelector('#sp-60').textContent = num(n60, 1); box.querySelector('#sp-160').textContent = num(n60 * cn, 1);
    }
    box.addEventListener('input', run); run();
  }
  function lugeon(box) {
    box.innerHTML = '<div class="sw-card"><h3>Work out a Lugeon value</h3>' + slider('lu-q', 'Water taken in', 1, 300, 1, 40, 'litres per minute') + slider('lu-l', 'Length of the test section', 1, 10, 0.5, 5, 'm') + slider('lu-p', 'Test pressure in the section', 1, 10, 0.5, 5, 'bar') + '<div class="sw-out" id="lu-o" aria-live="polite"></div></div>';
    function run() {
      var q = read(box, 'lu-q'), l = read(box, 'lu-l'), p = read(box, 'lu-p'); show(box, 'lu-q', q); show(box, 'lu-l', l); show(box, 'lu-p', p);
      var u = q / l * 10 / p, w = u < 1 ? 'very tight' : u < 5 ? 'tight' : u < 15 ? 'moderately open' : u < 50 ? 'open' : 'very open';
      box.querySelector('#lu-o').innerHTML = '<div class="sw-big">' + num(u, 1) + ' Lu</div><div>Rock that is <b>' + w + '</b></div><div class="sw-math">Lu = (litres per minute / metre of section) × (10 bar / test pressure)</div>';
    }
    box.addEventListener('input', run); run();
  }

  var WIDGETS = { groundpick: groundpick, wenner: wenner, refraction: refraction, vs30: vs30, spt: spt, lugeon: lugeon, calc: calc, stages: stages, scheme: scheme, power: power, fdc: fdc, turbine: turbine, hammer: hammer, money: money, regime: regime, backwater: backwater, jump: jump, dambreak: dambreak, boundary: boundary };
  T.$$('.story-widget').forEach(function (box) { var f = WIDGETS[box.getAttribute('data-widget')]; if (f) f(box); });
})();
