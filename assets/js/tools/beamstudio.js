/* Beam studio: draw a beam, add supports and loads, and see the reactions, shear force, bending moment and deflection diagrams.
   It solves with the displacement (stiffness) method, so it handles fixed ends, continuous beams, springs and hinges too. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  function f(v, d) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 5e-10) return '0'; var a = Math.abs(v); d = d === undefined ? (a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 3 : 4) : d; return String(Number(v.toFixed(d))); }
  function sg(v, d) { return (v > 0 ? '+' : '') + f(v, d); }
  var PRESETS = {
    'simple-point': { name: 'Simply supported, one point load', L: 6, EI: 20000, supports: [[0, 'support'], [6, 'support']], loads: [['point', 2, 20]] },
    'simple-udl': { name: 'Simply supported, uniform load', L: 6, EI: 20000, supports: [[0, 'support'], [6, 'support']], loads: [['udl', 0, 6, 10]] },
    'simple-uvl': { name: 'Simply supported, triangular load', L: 6, EI: 20000, supports: [[0, 'support'], [6, 'support']], loads: [['uvl', 0, 6, 0, 10]] },
    'simple-two': { name: 'Simply supported, two point loads', L: 8, EI: 20000, supports: [[0, 'support'], [8, 'support']], loads: [['point', 2, 15], ['point', 5, 25]] },
    'simple-moment': { name: 'Simply supported, a moment applied', L: 6, EI: 20000, supports: [[0, 'support'], [6, 'support']], loads: [['moment', 2, 30]] },
    'simple-mixed': { name: 'Simply supported, mixed loads', L: 10, EI: 30000, supports: [[0, 'support'], [10, 'support']], loads: [['udl', 0, 4, 8], ['point', 6, 30], ['uvl', 6, 10, 0, 12]] },
    'cantilever-point': { name: 'Cantilever, load at the tip', L: 4, EI: 20000, supports: [[0, 'fixed']], loads: [['point', 4, 15]] },
    'cantilever-udl': { name: 'Cantilever, uniform load', L: 3, EI: 20000, supports: [[0, 'fixed']], loads: [['udl', 0, 3, 8]] },
    'cantilever-right': { name: 'Cantilever fixed at the right end', L: 4, EI: 20000, supports: [[4, 'fixed']], loads: [['udl', 0, 4, 6], ['point', 0, 10]] },
    'cantilever-udl-6': { name: 'Cantilever 6 m, uniform load (for the force method)', L: 6, EI: 20000, supports: [[0, 'fixed']], loads: [['udl', 0, 6, 10]] },
    'cantilever-prop-force': { name: 'Cantilever 6 m with the prop force 22.5 kN pushing up at the tip', L: 6, EI: 20000, supports: [[0, 'fixed']], loads: [['udl', 0, 6, 10], ['point', 6, -22.5]] },
    'cantilever-point-6': { name: 'Cantilever 6 m, 22.5 kN load at the tip', L: 6, EI: 20000, supports: [[0, 'fixed']], loads: [['point', 6, 22.5]] },
    'overhang': { name: 'Beam with an overhang', L: 8, EI: 25000, supports: [[0, 'support'], [6, 'support']], loads: [['udl', 0, 8, 10], ['point', 8, 20]] },
    'double-overhang': { name: 'Beam with two overhangs', L: 10, EI: 25000, supports: [[2, 'support'], [8, 'support']], loads: [['udl', 0, 10, 12]] },
    'fixed-udl': { name: 'Fixed at both ends, uniform load', L: 6, EI: 20000, supports: [[0, 'fixed'], [6, 'fixed']], loads: [['udl', 0, 6, 10]] },
    'fixed-point': { name: 'Fixed at both ends, point load', L: 6, EI: 20000, supports: [[0, 'fixed'], [6, 'fixed']], loads: [['point', 2, 30]] },
    'propped-udl': { name: 'Propped cantilever, uniform load', L: 6, EI: 20000, supports: [[0, 'fixed'], [6, 'support']], loads: [['udl', 0, 6, 10]] },
    'propped-point': { name: 'Propped cantilever, point load at the middle', L: 6, EI: 20000, supports: [[0, 'fixed'], [6, 'support']], loads: [['point', 3, 30]] },
    'continuous-2': { name: 'Two equal spans, uniform load', L: 10, EI: 20000, supports: [[0, 'support'], [5, 'support'], [10, 'support']], loads: [['udl', 0, 10, 12]] },
    'continuous-3': { name: 'Three equal spans, uniform load', L: 15, EI: 20000, supports: [[0, 'support'], [5, 'support'], [10, 'support'], [15, 'support']], loads: [['udl', 0, 15, 10]] },
    'continuous-pattern': { name: 'Three spans, live load on spans 1 and 3 only', L: 15, EI: 20000, supports: [[0, 'support'], [5, 'support'], [10, 'support'], [15, 'support']], loads: [['udl', 0, 5, 20], ['udl', 10, 15, 20]] },
    'gerber': { name: 'Beam with a hinge (Gerber beam)', L: 8, EI: 20000, supports: [[0, 'fixed'], [8, 'support']], hinges: '4', loads: [['udl', 0, 8, 10]] },
    'spring': { name: 'Beam resting on a spring in the middle', L: 8, EI: 20000, supports: [[0, 'support'], [8, 'support'], [4, 'spring', 3000]], loads: [['udl', 0, 8, 10]] }
  };
  var st = { L: 6, EI: 20000, supports: [], loads: [], hinges: '', tension: true };
  function loadPreset(key) {
    var p = typeof key === 'object' ? key : PRESETS[key] || PRESETS['simple-point'];
    st.L = p.L; st.EI = p.EI; st.hinges = p.hinges || ''; st.supports = p.supports.map(function (s) { return { x: s[0], type: s[1], k: s[2] || 1000 }; });
    st.loads = p.loads.map(function (l) { return l[0] === 'point' ? { type: 'point', x: l[1], P: l[2] } : l[0] === 'udl' ? { type: 'udl', x1: l[1], x2: l[2], w: l[3] } : l[0] === 'uvl' ? { type: 'uvl', x1: l[1], x2: l[2], w1: l[3], w2: l[4] } : { type: 'moment', x: l[1], M: l[2] }; });
  }
  var LOADLAB = { point: 'Point load', udl: 'Uniform load', uvl: 'Trapezoid or triangle load', moment: 'Moment' };
  var SUPLAB = { support: 'Support (pin or roller)', fixed: 'Fixed end', spring: 'Spring' };
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Start from an example<select class="tinput" id="pre">' + Object.keys(PRESETS).map(function (k) { return '<option value="' + k + '">' + esc(PRESETS[k].name) + '</option>'; }).join('') + '</select></label>' +
    '<label class="tfield">Beam length L (m)<input class="tinput" id="L" type="number" step="any" min="0.1"></label><label class="tfield">Stiffness EI (kN·m²)<input class="tinput" id="EI" type="number" step="any" min="1"></label></div>' +
    '<details class="bs-det"><summary>Work out EI from the section (rectangle)</summary><div class="tgrid tgrid--wide"><label class="tfield">E (GPa)<input class="tinput" id="E" type="number" value="25" step="any"></label><label class="tfield">Width b (mm)<input class="tinput" id="b" type="number" value="300" step="any"></label><label class="tfield">Depth h (mm)<input class="tinput" id="h" type="number" value="500" step="any"></label></div><p class="thint" id="eiout"></p><button type="button" class="tbtn" id="useEI">Use this EI</button></details></div>' +
    '<div class="tcard"><h2 style="margin-top:0">Supports</h2><table class="hl-table bs-tab" id="sup"></table><p><button type="button" class="tbtn" id="addS">+ Add a support</button></p><label class="tfield" style="max-width:360px">Internal hinges at x = (metres, separated by commas; leave empty for none)<input class="tinput" id="hing" placeholder="for example 4"></label></div>' +
    '<div class="tcard"><h2 style="margin-top:0">Loads <span class="thint" style="font-weight:400">(downward loads and clockwise moments are positive)</span></h2><table class="hl-table bs-tab" id="lod"></table><p style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="tbtn" data-add="point">+ Point load</button><button type="button" class="tbtn" data-add="udl">+ Uniform load</button><button type="button" class="tbtn" data-add="uvl">+ Triangle or trapezoid</button><button type="button" class="tbtn" data-add="moment">+ Moment</button></p></div>' +
    '<p id="msg" class="thint" aria-live="polite"></p><div id="out"></div>';
  var timer;
  function supTable() {
    $('#sup').innerHTML = '<thead><tr><th>Where, x (m)</th><th>Kind</th><th>Spring k (kN/m)</th><th></th></tr></thead><tbody>' + st.supports.map(function (s, i) {
      return '<tr><td><input class="tinput" data-s="' + i + '" data-k="x" type="number" step="any" value="' + s.x + '"></td><td><select class="tinput" data-s="' + i + '" data-k="type">' + Object.keys(SUPLAB).map(function (k) { return '<option value="' + k + '"' + (s.type === k ? ' selected' : '') + '>' + SUPLAB[k] + '</option>'; }).join('') + '</select></td><td>' + (s.type === 'spring' ? '<input class="tinput" data-s="' + i + '" data-k="k" type="number" step="any" value="' + s.k + '">' : '–') + '</td><td><button type="button" class="tbtn" data-ds="' + i + '" aria-label="Remove this support">✕</button></td></tr>';
    }).join('') + '</tbody>';
  }
  function lodTable() {
    var spec = { point: [['x', 'at x (m)'], ['P', 'load P (kN)']], udl: [['x1', 'from x (m)'], ['x2', 'to x (m)'], ['w', 'w (kN/m)']], uvl: [['x1', 'from x (m)'], ['x2', 'to x (m)'], ['w1', 'w at start (kN/m)'], ['w2', 'w at end (kN/m)']], moment: [['x', 'at x (m)'], ['M', 'M (kN·m, clockwise +)']] };
    $('#lod').innerHTML = '<tbody>' + st.loads.map(function (l, i) {
      return '<tr><td><b>' + LOADLAB[l.type] + '</b></td><td><div style="display:flex;gap:8px;flex-wrap:wrap">' + spec[l.type].map(function (p) { return '<label class="tfield" style="margin:0;min-width:96px;flex:1"><span style="font-size:.78rem">' + p[1] + '</span><input class="tinput" data-l="' + i + '" data-k="' + p[0] + '" type="number" step="any" value="' + l[p[0]] + '"></label>'; }).join('') + '</div></td><td><button type="button" class="tbtn" data-dl="' + i + '" aria-label="Remove this load">✕</button></td></tr>';
    }).join('') + (st.loads.length ? '' : '<tr><td>No loads yet. Add one below.</td></tr>') + '</tbody>';
  }
  function fill() { $('#L').value = st.L; $('#EI').value = st.EI; $('#hing').value = st.hinges; supTable(); lodTable(); eiHelper(); }
  function eiHelper() { var E = +$('#E').value, b = +$('#b').value, h = +$('#h').value, I = b * Math.pow(h, 3) / 12 / 1e12, EI = E * 1e6 * I; $('#eiout').textContent = 'I = b·h³/12 = ' + f(I * 1e6, 2) + ' ×10⁶ mm⁴ = ' + I.toExponential(3) + ' m⁴, so EI = ' + f(EI, 0) + ' kN·m².'; return EI; }
  /* ---------- the maths for the picture ---------- */
  function build() {
    var supports = st.supports.map(function (s) { return { x: +s.x, type: s.type, k: +s.k }; });
    var loads = st.loads.map(function (l) { var o = { type: l.type }; Object.keys(l).forEach(function (k) { if (k !== 'type') o[k] = +l[k]; }); return o; });
    var hing = String(st.hinges).split(/[,\s;]+/).filter(Boolean).map(Number).filter(function (x) { return isFinite(x); });
    if (!supports.length) throw new Error('Add at least one support.');
    loads.forEach(function (l) { Object.keys(l).forEach(function (k) { if (k !== 'type' && !isFinite(l[k])) throw new Error('One of the load values is empty or not a number.'); }); });
    return { L: +st.L, EI: +st.EI, supports: supports, loads: loads, hinges: hing };
  }
  var cur = null;
  function evalAt(res, x) {
    var e = res.els[res.els.length - 1], i; for (i = 0; i < res.els.length; i++) if (x < res.els[i].x0 + res.els[i].l - 1e-12) { e = res.els[i]; break; }
    var s = Math.min(Math.max(x - e.x0, 0), e.l);
    return { V: e.q[0] - e.a * s - e.b * s * s / 2, M: -e.q[1] + e.q[0] * s - e.a * s * s / 2 - e.b * s * s * s / 6, th: e.d[1] + (-e.q[1] * s + e.q[0] * s * s / 2 - e.a * s * s * s / 6 - e.b * s * s * s * s / 24) / res.EI, v: e.d[0] + e.d[1] * s + (-e.q[1] * s * s / 2 + e.q[0] * s * s * s / 6 - e.a * s * s * s * s / 24 - e.b * s * s * s * s * s / 120) / res.EI };
  }
  /* ---------- drawing ---------- */
  var W = 820, ML = 34, MR = 34, PW = W - ML - MR;
  function arrowDown(x, y1, y2, col) { return '<path d="M' + x + ' ' + y1 + 'L' + x + ' ' + y2 + 'M' + (x - 4) + ' ' + (y2 - 7) + 'L' + x + ' ' + y2 + 'L' + (x + 4) + ' ' + (y2 - 7) + '" fill="none" stroke="' + col + '" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function arrowUp(x, y1, y2, col) { return '<path d="M' + x + ' ' + y1 + 'L' + x + ' ' + y2 + 'M' + (x - 4) + ' ' + (y2 + 7) + 'L' + x + ' ' + y2 + 'L' + (x + 4) + ' ' + (y2 + 7) + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function schematic(spec, res, X) {
    var by = 104, o = '', LC = '#c2410c', SC = '#475569';
    o += '<line x1="' + X(0) + '" y1="' + by + '" x2="' + X(spec.L) + '" y2="' + by + '" stroke="var(--primary)" stroke-width="6" stroke-linecap="round"/>';
    res.reactions.forEach(function (r) {
      var x = X(r.x);
      if (r.type === 'fixed') { var side = r.x <= spec.L / 2 ? -1 : 1; o += '<line x1="' + x + '" y1="' + (by - 26) + '" x2="' + x + '" y2="' + (by + 26) + '" stroke="' + SC + '" stroke-width="3"/>'; for (var k = -3; k <= 3; k++) o += '<line x1="' + x + '" y1="' + (by + k * 8) + '" x2="' + (x + side * 9) + '" y2="' + (by + k * 8 + 8) + '" stroke="' + SC + '" stroke-width="1.4"/>'; }
      else if (r.type === 'spring') { var zz = 'M' + x + ' ' + (by + 3); for (var q = 0; q < 6; q++) zz += 'L' + (x + (q % 2 ? 7 : -7)) + ' ' + (by + 9 + q * 5); zz += 'L' + x + ' ' + (by + 40); o += '<path d="' + zz + '" fill="none" stroke="' + SC + '" stroke-width="1.8"/><line x1="' + (x - 12) + '" y1="' + (by + 40) + '" x2="' + (x + 12) + '" y2="' + (by + 40) + '" stroke="' + SC + '" stroke-width="2.5"/>'; }
      else o += '<path d="M' + x + ' ' + (by + 3) + 'L' + (x - 11) + ' ' + (by + 24) + 'L' + (x + 11) + ' ' + (by + 24) + 'Z" fill="var(--entry)" stroke="' + SC + '" stroke-width="2"/><line x1="' + (x - 16) + '" y1="' + (by + 24) + '" x2="' + (x + 16) + '" y2="' + (by + 24) + '" stroke="' + SC + '" stroke-width="2.5"/>';
    });
    spec.hinges.forEach(function (h) { o += '<circle cx="' + X(h) + '" cy="' + by + '" r="5.5" fill="var(--theme)" stroke="var(--primary)" stroke-width="2"/>'; });
    var maxw = 1e-9; spec.loads.forEach(function (l) { if (l.type === 'udl') maxw = Math.max(maxw, Math.abs(l.w)); if (l.type === 'uvl') maxw = Math.max(maxw, Math.abs(l.w1), Math.abs(l.w2)); });
    var maxP = 1e-9; spec.loads.forEach(function (l) { if (l.type === 'point') maxP = Math.max(maxP, Math.abs(l.P)); });
    spec.loads.forEach(function (l) {
      if (l.type === 'point') { var x = X(l.x), len = 26 + 32 * Math.abs(l.P) / maxP; o += (l.P >= 0 ? arrowDown(x, by - 6 - len, by - 6, LC) : arrowUp(x, by - 6 - len, by - 6, LC)) + '<text x="' + x + '" y="' + (by - len - 12) + '" text-anchor="middle" font-size="12" fill="' + LC + '">' + f(Math.abs(l.P)) + ' kN</text>'; }
      else if (l.type === 'udl' || l.type === 'uvl') {
        var w1 = l.type === 'udl' ? l.w : l.w1, w2 = l.type === 'udl' ? l.w : l.w2, xa = X(l.x1), xb = X(l.x2), n = Math.max(2, Math.round((xb - xa) / 22)), h1 = 8 + 34 * Math.abs(w1) / maxw, h2 = 8 + 34 * Math.abs(w2) / maxw;
        if (w1 === 0) h1 = 0; if (w2 === 0) h2 = 0;
        o += '<path d="M' + xa + ' ' + (by - 6 - h1) + 'L' + xb + ' ' + (by - 6 - h2) + '" stroke="' + LC + '" stroke-width="1.6" fill="none"/>';
        for (var i = 0; i <= n; i++) { var t = i / n, hh = h1 + (h2 - h1) * t, xx = xa + (xb - xa) * t; if (hh > 3) o += ((w1 + (w2 - w1) * t) >= 0 ? arrowDown(xx, by - 6 - hh, by - 6, LC) : arrowUp(xx, by - 6 - hh, by - 6, LC)); }
        o += '<text x="' + xa + '" y="' + (by - 12 - Math.max(h1, h2) - 4) + '" font-size="12" fill="' + LC + '">' + (l.type === 'udl' ? f(l.w) + ' kN/m' : f(w1) + ' → ' + f(w2) + ' kN/m') + '</text>';
      } else if (l.type === 'moment') {
        var xm = X(l.x), cw = l.M >= 0, r = 16, p0 = [xm - r, by - 22], p1 = [xm + r, by - 22];            // a half circle above the beam
        o += '<path d="M' + (cw ? p0[0] : p1[0]) + ' ' + (by - 22) + ' A' + r + ' ' + r + ' 0 1 ' + (cw ? 1 : 0) + ' ' + (cw ? p1[0] : p0[0]) + ' ' + (by - 22) + '" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
          '<path d="M' + (cw ? p1[0] : p0[0]) + ' ' + (by - 22) + 'l' + (cw ? -3 : 3) + ' -7 m' + (cw ? 3 : -3) + ' 7 l' + (cw ? 8 : -8) + ' -2" fill="none" stroke="#7c3aed" stroke-width="2"/>' +
          '<text x="' + xm + '" y="' + (by - 48) + '" text-anchor="middle" font-size="12" fill="#7c3aed">' + f(Math.abs(l.M)) + ' kN·m ' + (cw ? '↻' : '↺') + '</text>';
      }
    });
    // x labels under the beam
    var marks = {}; res.reactions.forEach(function (r) { marks[r.x.toFixed(6)] = r.x; }); marks['0.000000'] = 0; marks[spec.L.toFixed(6)] = spec.L;
    Object.keys(marks).forEach(function (k) { o += '<text x="' + X(marks[k]) + '" y="' + (by + 62) + '" text-anchor="middle" font-size="11" fill="var(--secondary)">' + f(marks[k]) + '</text>'; });
    return o;
  }
  function diagram(title, unit, pts, top, h, X, col, up, ext, fmtv) {
    var mx = 1e-12; pts.forEach(function (p) { mx = Math.max(mx, Math.abs(p.y)); });
    var y0 = top + h / 2, sc = (h / 2 - 14) / mx, Y = function (v) { return y0 - (up ? 1 : -1) * v * sc; }, o = '';
    o += '<rect x="' + ML + '" y="' + top + '" width="' + PW + '" height="' + h + '" fill="none" stroke="var(--border)"/>';
    o += '<line x1="' + ML + '" y1="' + y0 + '" x2="' + (ML + PW) + '" y2="' + y0 + '" stroke="var(--secondary)" stroke-width="1" stroke-dasharray="4 3"/>';
    var d = 'M' + X(pts[0].x) + ' ' + y0; pts.forEach(function (p) { d += 'L' + X(p.x).toFixed(2) + ' ' + Y(p.y).toFixed(2); }); d += 'L' + X(pts[pts.length - 1].x) + ' ' + y0 + 'Z';
    var dl = ''; pts.forEach(function (p, i) { dl += (i ? 'L' : 'M') + X(p.x).toFixed(2) + ' ' + Y(p.y).toFixed(2); });
    o += '<path d="' + d + '" fill="' + col + '" fill-opacity=".18" stroke="none"/><path d="' + dl + '" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round"/>';
    o += '<text x="' + ML + '" y="' + (top - 8) + '" font-size="13.5" font-weight="700" fill="' + col + '">' + title + '<tspan font-weight="400" font-size="11.5" fill="var(--secondary)"> · ' + unit + '</tspan></text>';
    ext.forEach(function (e) { if (Math.abs(e.v) < 1e-9) return; var x = X(e.x), y = Y(e.v), below = (up ? e.v >= 0 : e.v < 0) ? -7 : 15; o += '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="' + col + '"/><text x="' + Math.min(Math.max(x, ML + 24), ML + PW - 24) + '" y="' + (y + below) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--primary)" paint-order="stroke" stroke="var(--theme)" stroke-width="3">' + fmtv(e.v) + '</text>'; });
    return { svg: o, y0: y0, sc: sc, Y: Y };
  }
  function draw(spec, res) {
    var X = function (x) { return ML + x / spec.L * PW; }, vdi = res.diag, o = '', hs = 140, g1 = 204, g2 = g1 + hs + 40, g3 = g2 + hs + 40, H = g3 + hs + 22;
    var Vp = vdi.map(function (p) { return { x: p.x, y: p.V }; }), Mp = vdi.map(function (p) { return { x: p.x, y: p.M }; }), Dp = vdi.map(function (p) { return { x: p.x, y: p.v }; });
    var eV = S.extremes(res, 'V'), eM = S.extremes(res, 'M'), eD = S.extremes(res, 'v');
    o += schematic(spec, res, X);
    var dV = diagram('Shear force V', 'kN', Vp, g1, hs, X, '#1d4ed8', true, [eV.max, eV.min].filter(function (e, i, a) { return i === 0 || Math.abs(e.v - a[0].v) > 1e-9; }), function (v) { return f(v); });
    var dM = diagram('Bending moment M', st.tension ? 'kN·m, drawn on the tension side' : 'kN·m, sagging is up', Mp, g2, hs, X, '#b91c1c', !st.tension, [eM.max, eM.min].filter(function (e, i, a) { return i === 0 || Math.abs(e.v - a[0].v) > 1e-9; }), function (v) { return f(v); });
    var dD = diagram('Deflection v', 'mm, down is down', Dp.map(function (p) { return { x: p.x, y: p.y * 1000 }; }), g3, hs, X, '#15803d', true, [{ v: eD.max.v * 1000, x: eD.max.x }, { v: eD.min.v * 1000, x: eD.min.x }].filter(function (e, i, a) { return i === 0 || Math.abs(e.v - a[0].v) > 1e-9; }), function (v) { return f(v); });
    o += dV.svg + dM.svg + dD.svg;
    o += '<g id="hv" style="display:none;pointer-events:none"><line id="hvl" y1="' + g1 + '" y2="' + (g3 + hs) + '" stroke="var(--primary)" stroke-width="1" stroke-dasharray="3 3"/><circle id="hc1" r="4" fill="#1d4ed8" stroke="var(--theme)"/><circle id="hc2" r="4" fill="#b91c1c" stroke="var(--theme)"/><circle id="hc3" r="4" fill="#15803d" stroke="var(--theme)"/></g>';
    o += '<rect id="hov" x="' + ML + '" y="' + g1 + '" width="' + PW + '" height="' + (g3 + hs - g1) + '" fill="transparent" style="cursor:crosshair"/>';
    return { svg: '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Beam with shear force, bending moment and deflection diagrams" style="max-width:' + W + 'px;touch-action:pan-y">' + o + '</svg>', dV: dV, dM: dM, dD: dD, X: X, geom: { g1: g1, g3: g3, hs: hs } };
  }
  function events(spec, res) {
    var tol = 1e-7 * spec.L, lines = [], xs = res.xs, tolx = function (a, b) { return Math.abs(a - b) < tol; };
    function atNode(i) { var left = null, right = null; res.diag.forEach(function (p) { if (tolx(p.x, xs[i])) { if (p.end === 'R' && p.el === i - 1) left = p; if (p.end === 'L' && p.el === i) right = p; } }); return { left: left, right: right }; }
    xs.forEach(function (x, i) {
      var n = atNode(i), why = [];
      var jV = (n.left && n.right) ? n.right.V - n.left.V : (n.right ? n.right.V : -(n.left.V));
      spec.loads.forEach(function (l) { if ((l.type === 'point' || l.type === 'moment') && tolx(l.x, x)) why.push(l.type === 'point' ? 'a ' + f(Math.abs(l.P)) + ' kN point load acts ' + (l.P >= 0 ? 'down' : 'up') : 'a ' + f(Math.abs(l.M)) + ' kN·m ' + (l.M >= 0 ? 'clockwise' : 'anticlockwise') + ' moment is applied'); });
      res.reactions.forEach(function (r) { if (tolx(r.x, x)) why.push('the support pushes ' + (r.V >= 0 ? 'up' : 'down') + ' with ' + f(Math.abs(r.V)) + ' kN' + (r.type === 'fixed' ? ' and holds a moment of ' + f(Math.abs(r.M)) + ' kN·m' : '')); });
      spec.hinges.forEach(function (h) { if (tolx(h, x)) why.push('there is a hinge, so the moment is zero here'); });
      if (!why.length) return;
      var Vl = n.left ? n.left.V : 0, Vr = n.right ? n.right.V : 0, Ml = n.left ? n.left.M : n.right.M, Mr = n.right ? n.right.M : n.left.M;
      var txt = '<li><b>x = ' + f(x) + ' m</b>: ' + why.join('; ') + '. ';
      if (Math.abs(jV) > 1e-6) txt += 'The shear ' + (jV > 0 ? 'jumps up' : 'drops') + ' by ' + f(Math.abs(jV)) + ' kN (from ' + sg(Vl) + ' to ' + sg(Vr) + ' kN). ';
      if (Math.abs(Mr - Ml) > 1e-6) txt += 'The moment jumps by ' + sg(Mr - Ml) + ' kN·m. ';
      txt += 'M = ' + f(Mr) + ' kN·m.</li>'; lines.push(txt);
    });
    return lines;
  }
  function matrices(spec, res) {
    if (res.dofCount > 16) return '<p class="thint">The matrices are too big to show (more than 8 nodes). Use fewer loads and supports to see them.</p>';
    var names = [], i; for (i = 0; i < res.nodes; i++) { names.push('v' + (i + 1)); names.push('θ' + (i + 1)); } res.hinges.forEach(function (h, k) { names.push('θ' + (h + 1) + '′'); });
    var m = function (A) { return '<table class="hl-table bs-mat"><tbody>' + A.map(function (r) { return '<tr>' + r.map(function (v) { return '<td>' + (Math.abs(v) < 1e-9 ? '0' : f(v, Math.abs(v) >= 1000 ? 0 : 2)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; };
    var e0 = res.els[0], c = res.EI / Math.pow(e0.l, 3);
    var free = res.free, Kff = free.map(function (r) { return free.map(function (cc) { return res.K[r][cc]; }); });
    return '<p class="thint">Unknowns at each node: the deflection v (up positive) and the rotation θ (anticlockwise positive). Nodes sit at the beam ends, supports, loads and hinges: ' + res.xs.map(function (x, k) { return (k + 1) + ' at ' + f(x) + ' m'; }).join(', ') + '.</p>' +
      '<h3>1. One element (nodes 1 and 2, length ' + f(e0.l) + ' m): stiffness matrix k = EI/l³ × […]</h3><p class="thint">rows and columns: ' + names.slice(0, 4).join(', ') + '</p>' + m(e0.k4.map(function (r) { return r.map(function (v) { return v; }); })) +
      '<h3>2. Equivalent nodal loads F (loads moved to the nodes; downward loads are negative)</h3><p class="thint">order: ' + names.join(', ') + '</p>' + m([res.F]) +
      '<h3>3. Unknown displacements after the supports are applied</h3><p class="thint">The rows and columns of held (supported) displacements are removed, leaving K<sub>ff</sub> d = F<sub>f</sub>. Unknowns: ' + free.map(function (q) { return names[q]; }).join(', ') + '</p>' + m(Kff) + '<p>' + free.map(function (q) { return names[q] + ' = ' + (Math.abs(res.d[q]) < 1e-12 ? '0' : res.d[q].toExponential(4)); }).join(' · ') + (free.length ? '' : 'none (everything is held)') + '</p>' +
      '<h3>4. Reactions</h3><p>R = K d − F at each held displacement: ' + res.reactions.map(function (r) { return 'x = ' + f(r.x) + ': ' + f(r.V) + ' kN' + (r.type === 'fixed' ? ' and ' + f(r.M) + ' kN·m (anticlockwise +)' : ''); }).join(' · ') + '</p>';
  }
  function render() {
    var msg = $('#msg'); msg.textContent = ''; var spec, res;
    try { spec = build(); res = S.beam(spec); } catch (e) { msg.innerHTML = '⚠ ' + esc(e.message); $('#out').innerHTML = ''; cur = null; return; }
    cur = { spec: spec, res: res };
    var eV = S.extremes(res, 'V'), eM = S.extremes(res, 'M'), eD = S.extremes(res, 'v'), tl = 0, tm = 0;
    spec.loads.forEach(function (l) { if (l.type === 'point') tl += l.P; else if (l.type === 'udl') tl += l.w * (l.x2 - l.x1); else if (l.type === 'uvl') tl += (l.w1 + l.w2) / 2 * (l.x2 - l.x1); });
    var sumR = res.reactions.reduce(function (s, r) { return s + r.V; }, 0), deg = res.degree;
    var tiles = [['Type', res.hasSpring ? 'Beam on springs (indeterminate)' : deg < 0 ? 'Unstable: it can move' : deg === 0 ? 'Statically determinate' : 'Indeterminate, degree ' + deg],
      ['Total load', f(tl) + ' kN down'], ['Reactions total', f(sumR) + ' kN up' + (Math.abs(sumR - tl) < 1e-6 * Math.max(1, Math.abs(tl)) ? ' (balances the load ✓)' : '')],
      ['Largest shear', f(eV.absMax.v) + ' kN at x = ' + f(eV.absMax.x) + ' m'], ['Largest sagging moment', eM.max.v > 1e-9 ? f(eM.max.v) + ' kN·m at x = ' + f(eM.max.x) + ' m' : 'none'], ['Largest hogging moment', eM.min.v < -1e-9 ? f(eM.min.v) + ' kN·m at x = ' + f(eM.min.x) + ' m' : 'none'],
      ['Strain energy stored, U = ∫M²/2EI', f(res.U, 5) + ' kN·m'], ['Largest deflection', f(eD.absMax.v * 1000) + ' mm ' + (eD.absMax.v < 0 ? 'downward' : 'upward') + ' at x = ' + f(eD.absMax.x) + ' m']];
    var dr = draw(spec, res);
    var rtab = '<table class="hl-table"><thead><tr><th>Support at x (m)</th><th>Kind</th><th>Vertical reaction (kN, up +)</th><th>Moment reaction (kN·m)</th></tr></thead><tbody>' + res.reactions.map(function (r) { return '<tr><td>' + f(r.x) + '</td><td>' + SUPLAB[r.type] + '</td><td><b>' + f(r.V) + '</b></td><td>' + (r.type === 'fixed' ? '<b>' + f(Math.abs(r.M)) + '</b> ' + (r.M >= 0 ? 'anticlockwise ↺' : 'clockwise ↻') + ' on the beam' : '–') + '</td></tr>'; }).join('') + '</tbody></table>';
    var rows = []; res.xs.forEach(function (x, i) { var a = evalAt(res, x - (i ? 1e-9 * spec.L : 0)), b = evalAt(res, x + (i < res.xs.length - 1 ? 1e-9 * spec.L : 0)); rows.push('<tr><td>' + f(x) + '</td><td>' + f(a.V) + (Math.abs(a.V - b.V) > 1e-7 ? ' → ' + f(b.V) : '') + '</td><td>' + f(b.M) + (Math.abs(a.M - b.M) > 1e-7 ? ' (left ' + f(a.M) + ')' : '') + '</td><td>' + f(b.v * 1000) + '</td><td>' + (Math.abs(b.th) < 1e-12 ? '0' : (b.th * 1000).toFixed(3)) + '</td></tr>'); });
    var zeros = []; res.els.forEach(function (e) { var n = 24, k, g = function (x) { return e.q[0] - e.a * x - e.b * x * x / 2; }; for (k = 0; k < n; k++) { var lo = e.l * k / n, hi = e.l * (k + 1) / n, g0 = g(lo), g1 = g(hi); if (g0 * g1 < 0) { for (var it = 0; it < 60; it++) { var mid = (lo + hi) / 2; if (g(mid) * g0 > 0) lo = mid; else hi = mid; } zeros.push((e.x0 + (lo + hi) / 2)); } } });
    var zeroTxt = zeros.length ? '<li>The shear is zero at ' + zeros.map(function (x) { var m = evalAt(res, x).M; return '<b>x = ' + f(x) + ' m</b> (M = ' + f(m) + ' kN·m)'; }).join(', ') + '. The slope of the moment diagram is the shear, so the moment has a peak (a maximum or a minimum) at each of these points.</li>' : '';
    $('#out').innerHTML = '<div class="tcard"><div class="hl-tiles">' + tiles.map(function (t) { return '<div><span>' + t[0] + '</span><b style="font-size:.95rem">' + esc(t[1]) + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="tcard"><div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;justify-content:space-between"><h2 style="margin:0">Diagrams</h2><label class="bs-tog"><input type="checkbox" id="tens"' + (st.tension ? ' checked' : '') + '> Draw the moment on the tension side (sagging goes down)</label></div><div id="fig">' + dr.svg + '</div><div id="rd" class="bs-read" aria-live="polite">Move the pointer (or touch) over the diagrams to read the values.</div></div>' +
      '<div class="tcard"><h2 style="margin-top:0">Reactions</h2>' + rtab + '</div>' +
      '<div class="tcard"><h2 style="margin-top:0">How to read these diagrams</h2><ul class="bs-ev">' + events(spec, res).join('') + zeroTxt + '</ul><p class="thint">Rules to check any diagram: the slope of the shear diagram equals minus the load w; the slope of the moment diagram equals the shear V; the shear jumps by a point load; the moment jumps by an applied moment; the area under the shear diagram between two points is the change in moment.</p></div>' +
      '<div class="tcard"><h2 style="margin-top:0">Values at the nodes</h2><table class="hl-table"><thead><tr><th>x (m)</th><th>V (kN)</th><th>M (kN·m)</th><th>v (mm)</th><th>θ (milli-rad)</th></tr></thead><tbody>' + rows.join('') + '</tbody></table><p><button type="button" class="tbtn" id="csv">Download all the diagram values (CSV)</button></p></div>' +
      '<div class="tcard"><details class="bs-det"><summary><b>Show how the stiffness (displacement) method solved it</b></summary>' + matrices(spec, res) + '</details></div>' +
      '<p class="thint">Sign rules used here: downward loads positive; reactions positive upward; shear positive when the left part pushes up on the cut; bending moment positive when it sags (tension at the bottom). Axial forces are not included. EI is the same along the whole beam.</p>';
    hookHover(dr, spec, res);
    $('#tens').addEventListener('change', function () { st.tension = this.checked; render(); });
    $('#csv').addEventListener('click', function () { var t = 'x_m,V_kN,M_kNm,deflection_mm\n' + res.diag.map(function (p) { return [p.x, p.V, p.M, p.v * 1000].map(function (v) { return Number(v.toFixed(9)); }).join(','); }).join('\n'); var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'text/csv' })); a.download = 'beam-diagrams.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); });
  }
  function hookHover(dr, spec, res) {
    var svg = $('#fig svg'), hov = $('#hov'), grp = $('#hv'), line = $('#hvl'), rd = $('#rd');
    function move(ev) {
      var pt = svg.createSVGPoint(), t = ev.touches ? ev.touches[0] : ev; pt.x = t.clientX; pt.y = t.clientY; var p = pt.matrixTransform(svg.getScreenCTM().inverse());
      var x = Math.min(spec.L, Math.max(0, (p.x - ML) / PW * spec.L)), v = evalAt(res, x), X = dr.X(x);
      grp.style.display = ''; line.setAttribute('x1', X); line.setAttribute('x2', X);
      $('#hc1').setAttribute('cx', X); $('#hc1').setAttribute('cy', dr.dV.Y(v.V)); $('#hc2').setAttribute('cx', X); $('#hc2').setAttribute('cy', dr.dM.Y(v.M)); $('#hc3').setAttribute('cx', X); $('#hc3').setAttribute('cy', dr.dD.Y(v.v * 1000));
      rd.innerHTML = '<b>x = ' + f(x, 3) + ' m</b> &nbsp; V = <b style="color:#1d4ed8">' + f(v.V) + ' kN</b> &nbsp; M = <b style="color:#b91c1c">' + f(v.M) + ' kN·m</b> &nbsp; v = <b style="color:#15803d">' + f(v.v * 1000) + ' mm</b> &nbsp; θ = ' + (v.th * 1000).toFixed(3) + ' milli-rad';
    }
    hov.addEventListener('mousemove', move); hov.addEventListener('touchmove', function (e) { move(e); }, { passive: true }); hov.addEventListener('touchstart', function (e) { move(e); }, { passive: true }); hov.addEventListener('mouseleave', function () { grp.style.display = 'none'; });
  }
  /* ---------- events ---------- */
  function later() { clearTimeout(timer); timer = setTimeout(render, 140); }
  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'L') { st.L = +t.value; later(); } else if (t.id === 'EI') { st.EI = +t.value; later(); } else if (t.id === 'hing') { st.hinges = t.value; later(); }
    else if (t.id === 'E' || t.id === 'b' || t.id === 'h') eiHelper();
    else if (t.dataset.s !== undefined) { var s = st.supports[+t.dataset.s]; s[t.dataset.k] = t.tagName === 'SELECT' ? t.value : +t.value; if (t.dataset.k === 'type') { supTable(); } later(); }
    else if (t.dataset.l !== undefined) { st.loads[+t.dataset.l][t.dataset.k] = +t.value; later(); }
  });
  root.addEventListener('change', function (e) { var t = e.target; if (t.dataset.s !== undefined && t.dataset.k === 'type') { supTable(); later(); } });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'useEI') { st.EI = Math.round(eiHelper() * 100) / 100; $('#EI').value = st.EI; render(); }
    else if (b.id === 'addS') { st.supports.push({ x: +(st.L / 2).toFixed(3), type: 'support', k: 1000 }); supTable(); render(); }
    else if (b.dataset.ds !== undefined) { st.supports.splice(+b.dataset.ds, 1); supTable(); render(); }
    else if (b.dataset.dl !== undefined) { st.loads.splice(+b.dataset.dl, 1); lodTable(); render(); }
    else if (b.dataset.add) { var k = b.dataset.add, m = +(st.L / 2).toFixed(3); st.loads.push(k === 'point' ? { type: 'point', x: m, P: 10 } : k === 'udl' ? { type: 'udl', x1: 0, x2: +st.L, w: 5 } : k === 'uvl' ? { type: 'uvl', x1: 0, x2: +st.L, w1: 0, w2: 10 } : { type: 'moment', x: m, M: 20 }); lodTable(); render(); }
  });
  $('#pre').addEventListener('change', function () { loadPreset(this.value); fill(); render(); });
  var want = (window.BEAM_PRESET) || (new URLSearchParams(location.search).get('preset')) || 'simple-point';
  loadPreset(want); if (typeof want === 'string' && PRESETS[want]) $('#pre').value = want;
  if (window.BEAM_OPTIONS && window.BEAM_OPTIONS.tension === false) st.tension = false;
  fill(); render();
})();
