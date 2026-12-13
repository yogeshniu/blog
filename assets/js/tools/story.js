/* Interactive pictures for the hydropower stories. Each one is placed in a story with
 *   <div class="story-widget" data-widget="power"></div>
 * All of it is written for this site; the plant data (data/nepal-hydro.json) comes from the Nepal Energy Wiki (MIT licence).
 */
(function () {
  var g = 9.81, NS = 'http://www.w3.org/2000/svg';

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
      var d = ln.pts.filter(function (p) { return p[1] >= Y0 * (yl ? 1 : -Infinity) && isFinite(p[1]); }).map(function (p, i) { return (i ? 'L' : 'M') + sx(p[0]).toFixed(1) + ' ' + sy(Math.min(Math.max(p[1], yl ? Y0 : -1e9), Y1)).toFixed(1); }).join('');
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

  var WIDGETS = { scheme: scheme, power: power, fdc: fdc, turbine: turbine, hammer: hammer, money: money };
  T.$$('.story-widget').forEach(function (box) { var f = WIDGETS[box.getAttribute('data-widget')]; if (f) f(box); });
})();
