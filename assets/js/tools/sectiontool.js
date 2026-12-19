/* Section properties and stresses: area, centroid, second moment of area, section moduli, plastic modulus, and bending and shear stress for a bending moment and a shear force. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  function f(v, d) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 1e-12) return '0'; var a = Math.abs(v); d = d === undefined ? (a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 3 : 4) : d; return String(Number(v.toFixed(d))); }
  function sci(v) { if (!isFinite(v) || v === 0) return '0'; var a = Math.abs(v); return a >= 1e4 || a < 1e-2 ? v.toExponential(4).replace('e+', ' × 10^').replace('e-', ' × 10^-') : f(v); }
  var SHAPES = {
    rect: { name: 'Rectangle', fields: [['b', 'Width b (mm)', 200], ['h', 'Depth h (mm)', 400]] },
    circle: { name: 'Circle', fields: [['d', 'Diameter d (mm)', 300]] },
    box: { name: 'Hollow rectangle (box)', fields: [['b', 'Outer width b (mm)', 200], ['h', 'Outer depth h (mm)', 300], ['t', 'Wall thickness t (mm)', 12]] },
    pipe: { name: 'Hollow circle (pipe)', fields: [['d', 'Outer diameter D (mm)', 300], ['t', 'Wall thickness t (mm)', 10]] },
    isec: { name: 'I-section', fields: [['b', 'Flange width b (mm)', 150], ['h', 'Overall depth h (mm)', 300], ['tf', 'Flange thickness tf (mm)', 12], ['tw', 'Web thickness tw (mm)', 8]] },
    tsec: { name: 'T-section', fields: [['b', 'Flange width b (mm)', 300], ['h', 'Overall depth h (mm)', 250], ['tf', 'Flange thickness tf (mm)', 60], ['tw', 'Stem thickness tw (mm)', 40]] },
    angle: { name: 'Angle (L)', fields: [['b', 'Horizontal leg b (mm)', 100], ['h', 'Vertical leg h (mm)', 150], ['t', 'Thickness t (mm)', 12]] },
    comp: { name: 'Composite of rectangles', fields: [] }
  };
  var st = { shape: 'isec', v: {}, comp: [{ b: 200, h: 40, y: 260, s: 1 }, { b: 40, h: 260, y: 0, s: 1 }], M: 80, V: 60 };
  Object.keys(SHAPES).forEach(function (k) { st.v[k] = {}; SHAPES[k].fields.forEach(function (p) { st.v[k][p[0]] = p[2]; }); });
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Shape<select class="tinput" id="sh">' + Object.keys(SHAPES).map(function (k) { return '<option value="' + k + '">' + SHAPES[k].name + '</option>'; }).join('') + '</select></label></div><div id="inp"></div>' +
    '<div class="tgrid tgrid--wide"><label class="tfield">Bending moment M (kN·m, sagging +)<input class="tinput" id="M" type="number" step="any"></label><label class="tfield">Shear force V (kN)<input class="tinput" id="V" type="number" step="any"></label></div></div><p id="msg" class="thint" aria-live="polite"></p><div id="out"></div>';
  function inputs() {
    var s = st.shape, o = '';
    if (s === 'comp') o = '<p class="thint">Describe the section as rectangles. y is the height of the bottom edge of each rectangle above the bottom of the whole section. Choose “hole” to subtract a rectangle.</p><table class="hl-table bs-tab" id="ct"><thead><tr><th>#</th><th>Width b (mm)</th><th>Height h (mm)</th><th>Bottom edge y (mm)</th><th>Solid or hole</th><th></th></tr></thead><tbody>' + st.comp.map(function (r, i) { return '<tr><td>' + (i + 1) + '</td>' + ['b', 'h', 'y'].map(function (k) { return '<td><input class="tinput" data-c="' + i + '" data-k="' + k + '" type="number" step="any" value="' + r[k] + '"></td>'; }).join('') + '<td><select class="tinput" data-c="' + i + '" data-k="s"><option value="1"' + (r.s === 1 ? ' selected' : '') + '>solid</option><option value="-1"' + (r.s === -1 ? ' selected' : '') + '>hole</option></select></td><td><button type="button" class="tbtn" data-dc="' + i + '" aria-label="Remove rectangle">✕</button></td></tr>'; }).join('') + '</tbody></table><p><button type="button" class="tbtn" id="addc">+ Add a rectangle</button></p>';
    else o = '<div class="tgrid tgrid--wide">' + SHAPES[s].fields.map(function (p) { return '<label class="tfield">' + p[1] + '<input class="tinput" data-f="' + p[0] + '" type="number" step="any" min="0" value="' + st.v[s][p[0]] + '"></label>'; }).join('') + '</div>';
    $('#inp').innerHTML = o; $('#sh').value = s; $('#M').value = st.M; $('#V').value = st.V;
  }
  /* a section = list of rectangles {b, h, y (bottom), s (+1 solid, −1 hole)} or a round shape */
  function build() {
    var s = st.shape, v = st.v[s], rects, round = null, i;
    function chk(c, m) { if (!c) throw new Error(m); }
    if (s === 'rect') { chk(v.b > 0 && v.h > 0, 'Width and depth must be above zero.'); rects = [{ b: v.b, h: v.h, y: 0, s: 1 }]; }
    else if (s === 'box') { chk(v.b > 0 && v.h > 0 && v.t > 0, 'Fill in every size.'); chk(2 * v.t < Math.min(v.b, v.h), 'The wall is too thick: 2t must be less than the width and the depth.'); rects = [{ b: v.b, h: v.h, y: 0, s: 1 }, { b: v.b - 2 * v.t, h: v.h - 2 * v.t, y: v.t, s: -1 }]; }
    else if (s === 'isec') { chk(v.b > 0 && v.h > 0 && v.tf > 0 && v.tw > 0, 'Fill in every size.'); chk(2 * v.tf < v.h, 'The two flanges are deeper than the section.'); chk(v.tw <= v.b, 'The web cannot be wider than the flange.'); rects = [{ b: v.b, h: v.tf, y: 0, s: 1 }, { b: v.tw, h: v.h - 2 * v.tf, y: v.tf, s: 1 }, { b: v.b, h: v.tf, y: v.h - v.tf, s: 1 }]; }
    else if (s === 'tsec') { chk(v.b > 0 && v.h > 0 && v.tf > 0 && v.tw > 0, 'Fill in every size.'); chk(v.tf < v.h, 'The flange is deeper than the section.'); chk(v.tw <= v.b, 'The stem cannot be wider than the flange.'); rects = [{ b: v.tw, h: v.h - v.tf, y: 0, s: 1 }, { b: v.b, h: v.tf, y: v.h - v.tf, s: 1 }]; }
    else if (s === 'angle') { chk(v.b > 0 && v.h > 0 && v.t > 0, 'Fill in every size.'); chk(v.t < Math.min(v.b, v.h), 'The thickness must be less than both legs.'); rects = [{ b: v.t, h: v.h, y: 0, s: 1, x: 0 }, { b: v.b - v.t, h: v.t, y: 0, s: 1, x: v.t }]; }
    else if (s === 'comp') { chk(st.comp.length > 0, 'Add a rectangle.'); st.comp.forEach(function (r, k) { chk(r.b > 0 && r.h > 0 && isFinite(r.y), 'Rectangle ' + (k + 1) + ' needs a width, a height and a position.'); }); rects = st.comp.map(function (r) { return { b: r.b, h: r.h, y: r.y, s: r.s }; }); var ymin = Math.min.apply(null, rects.map(function (r) { return r.y; })); chk(Math.abs(ymin) < 1e-9, 'The lowest rectangle must start at y = 0.'); }
    else if (s === 'circle') { chk(v.d > 0, 'The diameter must be above zero.'); round = { D: v.d, d: 0 }; }
    else if (s === 'pipe') { chk(v.d > 0 && v.t > 0, 'Fill in every size.'); chk(2 * v.t < v.d, 'The wall is too thick: 2t must be less than D.'); round = { D: v.d, d: v.d - 2 * v.t }; }
    var P = {};
    if (round) {
      var D = round.D, d = round.d; P.H = D; P.A = Math.PI * (D * D - d * d) / 4; P.yc = D / 2; P.I = Math.PI * (Math.pow(D, 4) - Math.pow(d, 4)) / 64; P.Zp = (Math.pow(D, 3) - Math.pow(d, 3)) / 6;
      P.width = function (y) { var u = Math.abs(y - D / 2); var o = u < D / 2 ? 2 * Math.sqrt(D * D / 4 - u * u) : 0, h = u < d / 2 ? 2 * Math.sqrt(d * d / 4 - u * u) : 0; return o - h; };
      P.round = round;
    } else {
      P.H = Math.max.apply(null, rects.map(function (r) { return r.y + r.h; })); P.A = rects.reduce(function (a, r) { return a + r.s * r.b * r.h; }, 0); chk(P.A > 0, 'The section has no material.');
      P.yc = rects.reduce(function (a, r) { return a + r.s * r.b * r.h * (r.y + r.h / 2); }, 0) / P.A;
      P.I = rects.reduce(function (a, r) { return a + r.s * (r.b * Math.pow(r.h, 3) / 12 + r.b * r.h * Math.pow(r.y + r.h / 2 - P.yc, 2)); }, 0);
      P.width = function (y) { return rects.reduce(function (a, r) { return a + (y >= r.y && y < r.y + r.h ? r.s * r.b : 0); }, 0); };
      P.rects = rects;
      // plastic neutral axis: equal area above and below
      var lo = 0, hi = P.H, it, areaBelow = function (y0) { return rects.reduce(function (a, r) { var top = Math.min(r.y + r.h, y0), bot = r.y; return a + (top > bot ? r.s * r.b * (top - bot) : 0); }, 0); };
      for (it = 0; it < 80; it++) { var mid = (lo + hi) / 2; if (areaBelow(mid) < P.A / 2) lo = mid; else hi = mid; } P.yp = (lo + hi) / 2;
      P.Zp = rects.reduce(function (a, r) { var yb = r.y, yt = r.y + r.h, m = 0; if (yt <= P.yp) m = r.b * ((P.yp - yb) * (P.yp - yb) - (P.yp - yt) * (P.yp - yt)) / 2; else if (yb >= P.yp) m = r.b * ((yt - P.yp) * (yt - P.yp) - (yb - P.yp) * (yb - P.yp)) / 2; else m = r.b * ((P.yp - yb) * (P.yp - yb) + (yt - P.yp) * (yt - P.yp)) / 2; return a + r.s * m; }, 0);
    }
    P.ct = P.H - P.yc; P.cb = P.yc; P.St = P.I / P.ct; P.Sb = P.I / P.cb; P.r = Math.sqrt(P.I / P.A);
    return P;
  }
  function Qabove(P, y) {                         // first moment about the centroid of the area ABOVE height y (mm³)
    var n = 400, dy = (P.H - y) / n, q = 0, k; for (k = 0; k < n; k++) { var yy = y + (k + 0.5) * dy; q += P.width(yy) * dy * (yy - P.yc); } return q;
  }
  function draw(P, M, V) {
    var W = 820, H = 380, top = 30, bot = 30, h = H - top - bot, sc = h / P.H;
    var maxW = P.round ? P.round.D : Math.max.apply(null, P.rects.map(function (r) { return (r.x || 0) + r.b; })), sw = Math.min(sc, 200 / maxW), Y = function (y) { return top + h - y * sc; };
    var o = '', x0 = 40, i;
    // the section
    var cx = x0 + maxW * sw / 2;
    if (P.round) { o += '<circle cx="' + cx + '" cy="' + Y(P.H / 2) + '" r="' + (P.round.D / 2 * sc) + '" fill="#cbd5e1" stroke="var(--primary)" stroke-width="2"/>'; if (P.round.d > 0) o += '<circle cx="' + cx + '" cy="' + Y(P.H / 2) + '" r="' + (P.round.d / 2 * sc) + '" fill="var(--theme)" stroke="var(--primary)" stroke-width="2"/>'; }
    else {
      var cxm = function (r) { return r.x !== undefined ? x0 + r.x * sw : x0 + (maxW - r.b) / 2 * sw; };
      P.rects.forEach(function (r) { if (r.s > 0) o += '<rect x="' + cxm(r) + '" y="' + Y(r.y + r.h) + '" width="' + (r.b * sw) + '" height="' + (r.h * sc) + '" fill="#cbd5e1" stroke="var(--primary)" stroke-width="1.6"/>'; });
      P.rects.forEach(function (r) { if (r.s < 0) o += '<rect x="' + cxm(r) + '" y="' + Y(r.y + r.h) + '" width="' + (r.b * sw) + '" height="' + (r.h * sc) + '" fill="var(--theme)" stroke="var(--primary)" stroke-width="1.6"/>'; });
    }
    o += '<line x1="' + (x0 - 14) + '" y1="' + Y(P.yc) + '" x2="' + (x0 + maxW * sw + 14) + '" y2="' + Y(P.yc) + '" stroke="#b91c1c" stroke-width="1.6" stroke-dasharray="6 4"/><text x="' + (x0 + maxW * sw + 18) + '" y="' + (Y(P.yc) + 4) + '" font-size="11.5" fill="#b91c1c">centroid, neutral axis</text>';
    if (P.yp !== undefined && Math.abs(P.yp - P.yc) > 1e-6 * P.H) o += '<line x1="' + (x0 - 14) + '" y1="' + Y(P.yp) + '" x2="' + (x0 + maxW * sw + 14) + '" y2="' + Y(P.yp) + '" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray="2 4"/><text x="' + (x0 + maxW * sw + 18) + '" y="' + (Y(P.yp) + 4) + '" font-size="11" fill="#7c3aed">plastic axis</text>';
    o += '<text x="' + (x0 - 6) + '" y="' + (Y(P.yc) - 6) + '" text-anchor="end" font-size="11.5" fill="var(--secondary)">ȳ = ' + f(P.yc) + '</text>';
    // bending stress diagram
    var bx = 360, bw = 190, smax = M ? Math.max(Math.abs(M * 1e6 * P.ct / P.I), Math.abs(M * 1e6 * P.cb / P.I)) : 1;
    o += '<text x="' + bx + '" y="16" font-size="13" font-weight="700" fill="#b91c1c">Bending stress σ (N/mm²)</text><line x1="' + (bx + bw / 2) + '" y1="' + top + '" x2="' + (bx + bw / 2) + '" y2="' + (top + h) + '" stroke="var(--secondary)" stroke-dasharray="3 3"/>';
    var st1 = -M * 1e6 * P.ct / P.I, st2 = M * 1e6 * P.cb / P.I, xs = function (s) { return bx + bw / 2 + s / smax * (bw / 2 - 20); };
    o += '<path d="M' + (bx + bw / 2) + ' ' + Y(P.yc) + 'L' + xs(st1) + ' ' + Y(P.H) + 'L' + (bx + bw / 2) + ' ' + Y(P.H) + 'Z" fill="#2563eb" fill-opacity=".25" stroke="#2563eb"/><path d="M' + (bx + bw / 2) + ' ' + Y(P.yc) + 'L' + xs(st2) + ' ' + Y(0) + 'L' + (bx + bw / 2) + ' ' + Y(0) + 'Z" fill="#dc2626" fill-opacity=".22" stroke="#dc2626"/>';
    o += '<text x="' + xs(st1) + '" y="' + (Y(P.H) - 6) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)">' + f(st1) + '</text><text x="' + xs(st2) + '" y="' + (Y(0) + 16) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)">' + f(st2) + '</text>';
    // shear stress diagram
    var tx = 590, tw = 200, N = 60, pts = [], tmax = 1e-12, k;
    for (k = 0; k <= N; k++) { var y = P.H * k / N, yy = Math.min(Math.max(y, 1e-9 * P.H), P.H * (1 - 1e-9)), b = P.width(yy), q = Qabove(P, y), tau = b > 1e-9 ? V * 1e3 * Math.abs(q) / (P.I * b) : 0; pts.push([y, tau]); tmax = Math.max(tmax, tau); }
    var d = 'M' + tx + ' ' + Y(0); pts.forEach(function (p) { d += 'L' + (tx + p[1] / tmax * (tw - 30)).toFixed(1) + ' ' + Y(p[0]).toFixed(1); }); d += 'L' + tx + ' ' + Y(P.H) + 'Z';
    o += '<text x="' + tx + '" y="16" font-size="13" font-weight="700" fill="#15803d">Shear stress τ (N/mm²)</text><line x1="' + tx + '" y1="' + top + '" x2="' + tx + '" y2="' + (top + h) + '" stroke="var(--secondary)" stroke-dasharray="3 3"/><path d="' + d + '" fill="#16a34a" fill-opacity=".22" stroke="#16a34a" stroke-width="1.8"/><text x="' + (tx + (tw - 30) + 4) + '" y="' + (Y(P.yc) + 4) + '" font-size="11.5" font-weight="700" fill="var(--primary)">' + f(V ? tmax : 0) + '</text>';
    P.tmax = V ? tmax : 0;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Section with bending and shear stress diagrams" style="max-width:' + W + 'px">' + o + '</svg>';
  }
  function render() {
    var msg = $('#msg'); msg.textContent = ''; var P;
    try { P = build(); } catch (e) { msg.innerHTML = '⚠ ' + esc(e.message); $('#out').innerHTML = ''; return; }
    var M = +st.M || 0, V = +st.V || 0, svg = draw(P, M, V);
    var NAw = P.width(P.yc + 1e-7), Qna = Math.abs(Qabove(P, P.yc)), tauNA = V && NAw > 0 ? V * 1e3 * Qna / (P.I * NAw) : 0;
    var tiles = [['Area A', f(P.A, 1) + ' mm² (' + f(P.A / 100, 2) + ' cm²)'], ['Centroid from the bottom', f(P.yc) + ' mm (from the top: ' + f(P.ct) + ' mm)'], ['Second moment of area I', sci(P.I) + ' mm⁴ (' + f(P.I / 1e6, 4) + ' × 10⁶ mm⁴)'], ['Elastic modulus, top / bottom', sci(P.St) + ' / ' + sci(P.Sb) + ' mm³'], ['Radius of gyration r', f(P.r) + ' mm'], ['Plastic modulus Zp', sci(P.Zp) + ' mm³'], ['Shape factor Zp / S', f(P.Zp / Math.min(P.St, P.Sb), 3)]];
    if (M) tiles.push(['Largest bending stress', f(Math.max(Math.abs(M * 1e6 / P.St), Math.abs(M * 1e6 / P.Sb))) + ' N/mm² (' + (M > 0 ? 'top is compressed, bottom is stretched' : 'top is stretched, bottom is compressed') + ')']);
    if (V) tiles.push(['Shear stress at the neutral axis', f(tauNA) + ' N/mm²'], ['Largest shear stress', f(P.tmax) + ' N/mm²'], ['Average V / A', f(V * 1e3 / P.A) + ' N/mm²']);
    tiles.push(['Moment to first yield, for fy = 250 N/mm²', f(250 * Math.min(P.St, P.Sb) / 1e6) + ' kN·m'], ['Full plastic moment, for fy = 250 N/mm²', f(250 * P.Zp / 1e6) + ' kN·m']);
    $('#out').innerHTML = '<div class="tcard"><div class="hl-tiles">' + tiles.map(function (t) { return '<div><span>' + t[0] + '</span><b style="font-size:.93rem">' + esc(t[1]) + '</b></div>'; }).join('') + '</div></div><div class="tcard"><h2 style="margin-top:0">Section and stresses</h2>' + svg + '</div>' +
      '<div class="tcard"><p class="thint">Formulas: σ = M·y / I (compression above the neutral axis for a sagging moment), τ = V·Q / (I·b) where Q is the first moment about the neutral axis of the area beyond the level you look at and b is the width there. The bending stress is zero at the neutral axis and largest at the outer fibres; the shear stress is largest at the neutral axis and zero at the outer fibres. These are elastic stresses for a beam that bends about its horizontal axis.</p></div>';
  }
  var timer; function later() { clearTimeout(timer); timer = setTimeout(render, 140); }
  root.addEventListener('input', function (e) { var t = e.target; if (t.dataset.f) { st.v[st.shape][t.dataset.f] = +t.value; later(); } else if (t.dataset.c !== undefined) { st.comp[+t.dataset.c][t.dataset.k] = +t.value; later(); } else if (t.id === 'M') { st.M = +t.value; later(); } else if (t.id === 'V') { st.V = +t.value; later(); } });
  root.addEventListener('change', function (e) { var t = e.target; if (t.id === 'sh') { st.shape = t.value; inputs(); render(); } else if (t.dataset.c !== undefined && t.dataset.k === 's') { st.comp[+t.dataset.c].s = +t.value; render(); } });
  root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.id === 'addc') { st.comp.push({ b: 100, h: 50, y: 0, s: 1 }); inputs(); render(); } else if (b.dataset.dc !== undefined) { st.comp.splice(+b.dataset.dc, 1); inputs(); render(); } });
  var want = window.SECTION_PRESET || new URLSearchParams(location.search).get('shape'); if (want && SHAPES[want]) st.shape = want; if (window.SECTION_VALUES) Object.assign(st.v[st.shape], window.SECTION_VALUES);
  inputs(); render();
})();
