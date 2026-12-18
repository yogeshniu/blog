/* Function grapher: type up to five functions of x, drag to pan, scroll to zoom, and find roots, turning points, area and slope. */
(function () {
  var root = T.root, esc = T.esc;
  /* ---- a small safe expression parser: no eval ---- */
  var FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, exp: Math.exp, ln: Math.log, log: Math.log10, log10: Math.log10, log2: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round, sign: Math.sign, sec: function (x) { return 1 / Math.cos(x); }, csc: function (x) { return 1 / Math.sin(x); }, cot: function (x) { return 1 / Math.tan(x); }, gamma: gamma };
  var FN2 = { min: Math.min, max: Math.max, pow: Math.pow, mod: function (a, b) { return ((a % b) + b) % b; }, atan2: Math.atan2 };
  function gamma(x) { if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x)); x -= 1; var g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], a = c[0], t = x + g + 0.5, i; for (i = 1; i < g + 2; i++) a += c[i] / (x + i); return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a; }
  function compile(src) {
    var s = String(src).replace(/\s+/g, '').replace(/π/g, 'pi').replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\*\*/g, '^').toLowerCase(), i = 0;
    if (!s) throw new Error('empty');
    function peek() { return s.charAt(i); }
    function num() { var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i)); if (!m) return null; i += m[0].length; return parseFloat(m[0]); }
    function ident() { var m = /^[a-z][a-z0-9]*/.exec(s.slice(i)); if (!m) return null; i += m[0].length; return m[0]; }
    function expr() { var a = term(); while (peek() === '+' || peek() === '-') { var op = s.charAt(i++), b = term(); a = bin(a, b, op); } return a; }
    function bin(a, b, op) { return op === '+' ? function (x) { return a(x) + b(x); } : op === '-' ? function (x) { return a(x) - b(x); } : op === '*' ? function (x) { return a(x) * b(x); } : function (x) { return a(x) / b(x); }; }
    function startsFactor() { var c = peek(); return c === '(' || /[a-z0-9.]/.test(c); }
    function term() { var a = unary(); for (;;) { var c = peek(); if (c === '*' || c === '/') { i++; a = bin(a, unary(), c); } else if (startsFactor() && c !== '') { a = bin(a, unary(), '*'); } else break; } return a; }
    function unary() { if (peek() === '-') { i++; var a = unary(); return function (x) { return -a(x); }; } if (peek() === '+') { i++; return unary(); } return power(); }
    function power() { var b = atom(); if (peek() === '^') { i++; var e = unary(); return function (x) { return Math.pow(b(x), e(x)); }; } return b; }
    function args() { var out = [expr()]; while (peek() === ',') { i++; out.push(expr()); } if (peek() !== ')') throw new Error('missing )'); i++; return out; }
    function atom() {
      var c = peek(), v;
      if (c === '(') { i++; var e = expr(); if (peek() !== ')') throw new Error('missing )'); i++; return e; }
      if (c === '|') throw new Error('use abs(x)');
      v = num(); if (v !== null) return function () { return v; };
      var id = ident(); if (!id) throw new Error('unexpected ' + (c || 'end'));
      if (id === 'x') return function (x) { return x; };
      if (id === 'pi') return function () { return Math.PI; };
      if (id === 'e' && peek() !== '(') return function () { return Math.E; };
      if (FN[id] || FN2[id]) {
        if (peek() !== '(') throw new Error(id + ' needs brackets, like ' + id + '(x)');
        i++; var a = args();
        if (FN[id]) { if (a.length !== 1) throw new Error(id + ' takes one value'); var f = FN[id], g = a[0]; return function (x) { return f(g(x)); }; }
        var f2 = FN2[id]; return function (x) { return f2.apply(null, a.map(function (h) { return h(x); })); };
      }
      var near = Object.keys(FN).concat(Object.keys(FN2)).filter(function (k) { return id.indexOf(k) === 0 && id.length > k.length; })[0]; throw new Error(near ? 'write ' + near + '(...) with brackets' : 'unknown name "' + id + '"');
    }
    var f = expr(); if (i < s.length) throw new Error('unexpected ' + s.charAt(i));
    return f;
  }
  var COL = ['#1d4e89', '#c0392b', '#2e9e5b', '#d98c00', '#8e44ad'];
  var saved = T.store.get('grapher', null) || {};
  var st = { f: saved.f || ['x^2 - 4', 'sin(x)*3', '', '', ''], x0: -6, x1: 6, y0: -6, y1: 6, a: saved.a === undefined ? '-2' : saved.a, b: saved.b === undefined ? '2' : saved.b, p: saved.p === undefined ? '1' : saved.p };
  root.innerHTML = '<div class="tcard"><div id="gr-inputs"></div><p class="thint" style="margin-bottom:0">Use x, + − * / ^, brackets, and sin cos tan asin acos atan sinh cosh tanh exp ln log sqrt cbrt abs floor ceil round sign min max, pi and e. Writing 2x or 3(x+1) works. Drag the graph to move it; scroll or pinch to zoom.</p></div>' +
    '<div class="tcard"><canvas id="gr-cv" style="width:100%;height:auto;aspect-ratio:3/2;touch-action:none;cursor:grab;border:1px solid var(--border);border-radius:10px;background:var(--entry)" aria-label="Graph of the functions"></canvas>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="tbtn tbtn--small" data-z="in">Zoom in</button><button type="button" class="tbtn tbtn--small" data-z="out">Zoom out</button><button type="button" class="tbtn tbtn--small" data-z="fit">Fit to the curves</button><button type="button" class="tbtn tbtn--small" data-z="reset">Reset view</button><button type="button" class="tbtn tbtn--small" data-z="png">Save as picture</button></div><p class="thint" id="gr-read" style="margin:8px 0 0" aria-live="polite">Move the pointer over the graph to read values.</p></div>' +
    '<div class="tcard"><h2>Look closely at the first function</h2><div class="tgrid"><label class="tfield">From x<input class="tinput" data-s="a" inputmode="decimal"></label><label class="tfield">To x<input class="tinput" data-s="b" inputmode="decimal"></label><label class="tfield">Slope at x<input class="tinput" data-s="p" inputmode="decimal"></label></div><div id="gr-an" aria-live="polite" style="margin-top:12px"></div></div>';
  var box = root.querySelector('#gr-inputs'), cv = root.querySelector('#gr-cv'), cx = cv.getContext('2d'), fns = [];
  box.innerHTML = st.f.map(function (v, i) { return '<div style="display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 8px;margin-bottom:8px"><span style="width:14px;height:14px;border-radius:3px;background:' + COL[i] + ';flex:none" aria-hidden="true"></span><span style="flex:none;min-width:2.2em" aria-hidden="true">y<sub>' + (i + 1) + '</sub> =</span><input class="tinput" style="flex:1 1 150px;min-width:0" aria-label="Function y' + (i + 1) + '" data-f="' + i + '" value="' + esc(v) + '" placeholder="' + (i ? 'another function (optional)' : 'for example x^2 - 4') + '" spellcheck="false" autocomplete="off"><small data-e="' + i + '" style="flex:1 0 100%;color:var(--secondary);margin-left:22px"></small></div>'; }).join('');
  ['a', 'b', 'p'].forEach(function (k) { root.querySelector('[data-s="' + k + '"]').value = st[k]; });

  function size() { var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); return { w: r.width, h: r.height, d: d }; }
  function nice(lo, hi) { var span = hi - lo, step = Math.pow(10, Math.floor(Math.log10(span / 6))), out = [], k; [1, 2, 5, 10].some(function (m) { if (span / (step * m) <= 9) { step *= m; return true; } return false; }); for (k = Math.ceil(lo / step - 1e-9); k * step <= hi + step * 1e-9; k++) out.push(Math.round(k * step / step) * step); return { step: step, ticks: out }; }
  function fmt(v) { if (!isFinite(v)) return '–'; var a = Math.abs(v); return a !== 0 && (a < 1e-3 || a >= 1e6) ? v.toExponential(1) : String(Number(v.toPrecision(6))); }
  function css(n) { return getComputedStyle(document.body).getPropertyValue(n).trim() || getComputedStyle(document.documentElement).getPropertyValue(n).trim() || '#888'; }
  function draw(hover) {
    var z = size(), W = z.w, H = z.h; cx.setTransform(z.d, 0, 0, z.d, 0, 0); cx.clearRect(0, 0, W, H);
    function X(x) { return (x - st.x0) / (st.x1 - st.x0) * W; } function Y(y) { return H - (y - st.y0) / (st.y1 - st.y0) * H; }
    var gx = nice(st.x0, st.x1), gy = nice(st.y0, st.y1), border = css('--border'), sec = css('--secondary'), pri = css('--primary');
    cx.font = '11px system-ui, sans-serif'; cx.lineWidth = 1;
    gx.ticks.forEach(function (v) { cx.strokeStyle = border; cx.beginPath(); cx.moveTo(X(v), 0); cx.lineTo(X(v), H); cx.stroke(); });
    gy.ticks.forEach(function (v) { cx.strokeStyle = border; cx.beginPath(); cx.moveTo(0, Y(v)); cx.lineTo(W, Y(v)); cx.stroke(); });
    var ax = Math.min(H - 14, Math.max(2, Y(0))), ay = Math.min(W - 30, Math.max(2, X(0)));
    cx.strokeStyle = pri; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(0, Y(0)); cx.lineTo(W, Y(0)); cx.moveTo(X(0), 0); cx.lineTo(X(0), H); cx.stroke();
    cx.fillStyle = sec; cx.textAlign = 'center'; gx.ticks.forEach(function (v) { if (Math.abs(v) > gx.step / 2) cx.fillText(fmt(v), X(v), ax + 12); });
    cx.textAlign = 'left'; gy.ticks.forEach(function (v) { if (Math.abs(v) > gy.step / 2) cx.fillText(fmt(v), ay + 4, Y(v) - 3); });
    fns.forEach(function (f, i) {
      if (!f) return; cx.strokeStyle = COL[i]; cx.lineWidth = 2; cx.beginPath();
      var n = Math.ceil(W * 1.5), prevY = null, k, started = false;
      for (k = 0; k <= n; k++) {
        var x = st.x0 + (st.x1 - st.x0) * k / n, y = f(x);
        if (!isFinite(y)) { started = false; prevY = null; continue; }
        var py = Y(y);
        if (prevY !== null && Math.abs(py - prevY) > H * 1.5) started = false;
        if (!started) { cx.moveTo(X(x), py); started = true; } else cx.lineTo(X(x), py);
        prevY = py;
      }
      cx.stroke();
    });
    if (hover) {
      cx.setLineDash([4, 4]); cx.strokeStyle = sec; cx.beginPath(); cx.moveTo(X(hover.x), 0); cx.lineTo(X(hover.x), H); cx.stroke(); cx.setLineDash([]);
      fns.forEach(function (f, i) { if (!f) return; var y = f(hover.x); if (isFinite(y)) { cx.fillStyle = COL[i]; cx.beginPath(); cx.arc(X(hover.x), Y(y), 4, 0, 7); cx.fill(); } });
    }
  }
  function parse() {
    fns = st.f.map(function (src, i) {
      var tag = root.querySelector('[data-e="' + i + '"]'); tag.textContent = '';
      if (!src.trim()) return null;
      try { var f = compile(src); f(1); return f; } catch (e) { tag.textContent = '⚠ ' + e.message; return null; }
    });
  }
  function root1(f, a, b) { var fa = f(a), fb = f(b), i, m; if (!isFinite(fa) || !isFinite(fb) || fa * fb > 0) return null; for (i = 0; i < 80; i++) { m = (a + b) / 2; var fm = f(m); if (fa * fm <= 0) { b = m; fb = fm; } else { a = m; fa = fm; } } var r = (a + b) / 2; return Math.abs(f(r)) < 1e-6 * Math.max(1, Math.abs(fa), Math.abs(fb)) + 1e-9 ? r : null; }
  function analyse() {
    var out = root.querySelector('#gr-an'), f = fns[0];
    if (!f) { out.innerHTML = '<p class="thint">Type a function in the first box.</p>'; return; }
    var a = Number(st.a), b = Number(st.b), p = Number(st.p), lo = Math.min(st.x0, st.x1), hi = Math.max(st.x0, st.x1), k, N = 4000, roots = [], turns = [], g = function (x) { return (f(x + 1e-5) - f(x - 1e-5)) / 2e-5; };
    for (k = 0; k < N; k++) { var x1 = lo + (hi - lo) * k / N, x2 = lo + (hi - lo) * (k + 1) / N, r = root1(f, x1, x2); if (r !== null && (!roots.length || Math.abs(r - roots[roots.length - 1]) > (hi - lo) / N * 2)) roots.push(r);
      var t = root1(g, x1, x2); if (t !== null && isFinite(f(t)) && (!turns.length || Math.abs(t - turns[turns.length - 1].x) > (hi - lo) / N * 2)) { if (Math.abs(t) < 1e-7) t = 0; turns.push({ x: t, y: f(t), min: g(t + 1e-3) > 0 }); } }
    var area = null; if (isFinite(a) && isFinite(b) && a !== b) { var n2 = 2000, h = (b - a) / n2, s = f(a) + f(b), i; for (i = 1; i < n2; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); area = s * h / 3; }
    var slope = isFinite(p) ? g(p) : NaN;
    var chips = '<div class="hl-tiles">' + '<div><span>y-intercept (x = 0)</span><b>' + esc(isFinite(f(0)) ? fmt(f(0)) : 'not defined') + '</b></div>' +
      '<div><span>Roots in view (y = 0)</span><b>' + esc(roots.length ? roots.slice(0, 8).map(fmt).join(', ') + (roots.length > 8 ? ' …' : '') : 'none in view') + '</b></div>' +
      '<div><span>Turning points in view</span><b>' + esc(turns.length ? turns.slice(0, 5).map(function (q) { return (q.min ? 'min' : 'max') + ' at (' + fmt(q.x) + ', ' + fmt(q.y) + ')'; }).join('; ') : 'none in view') + '</b></div>' +
      '<div><span>Area under the curve from ' + esc(fmt(a)) + ' to ' + esc(fmt(b)) + '</span><b>' + esc(area !== null && isFinite(area) ? fmt(area) : '–') + '</b></div>' +
      '<div><span>Slope at x = ' + esc(fmt(p)) + '</span><b>' + esc(isFinite(slope) ? fmt(slope) : '–') + '</b></div>' +
      (fns[1] ? (function () { var xs = [], k2; for (k2 = 0; k2 < N; k2++) { var u = lo + (hi - lo) * k2 / N, v2 = lo + (hi - lo) * (k2 + 1) / N, d = function (x) { return f(x) - fns[1](x); }, r2 = root1(d, u, v2); if (r2 !== null && (!xs.length || Math.abs(r2 - xs[xs.length - 1]) > (hi - lo) / N * 2)) xs.push(r2); } return '<div><span>Where y₁ meets y₂</span><b>' + esc(xs.length ? xs.slice(0, 6).map(function (x) { return '(' + fmt(x) + ', ' + fmt(f(x)) + ')'; }).join('; ') : 'nowhere in view') + '</b></div>'; })() : '') + '</div>';
    out.innerHTML = chips + '<p class="thint">Roots, turning points and meeting points are searched in the part of the graph you can see. Area counts regions below the axis as negative.</p>';
  }
  function update() { parse(); draw(); analyse(); T.store.set('grapher', { f: st.f, a: st.a, b: st.b, p: st.p }); }
  function fit() {
    var lo = st.x0, hi = st.x1, ys = [], k, N = 400;
    fns.forEach(function (f) { if (!f) return; for (k = 0; k <= N; k++) { var y = f(lo + (hi - lo) * k / N); if (isFinite(y) && Math.abs(y) < 1e9) ys.push(y); } });
    if (!ys.length) return; ys.sort(function (p, q) { return p - q; });
    var a = ys[Math.floor(ys.length * 0.02)], b = ys[Math.ceil(ys.length * 0.98) - 1]; if (b - a < 1e-9) { a -= 1; b += 1; }
    var m = (b - a) * 0.12; st.y0 = a - m; st.y1 = b + m;
  }
  box.addEventListener('input', function (e) { var i = e.target.getAttribute('data-f'); if (i === null) return; st.f[+i] = e.target.value; update(); });
  root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-s'); if (!k) return; st[k] = e.target.value; analyse(); T.store.set('grapher', { f: st.f, a: st.a, b: st.b, p: st.p }); });
  function zoom(k, cxp, cyp) { var mx = st.x0 + (st.x1 - st.x0) * cxp, my = st.y0 + (st.y1 - st.y0) * cyp; st.x0 = mx - (mx - st.x0) * k; st.x1 = mx + (st.x1 - mx) * k; st.y0 = my - (my - st.y0) * k; st.y1 = my + (st.y1 - my) * k; }
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-z]'); if (!b) return; var a = b.getAttribute('data-z');
    if (a === 'in') zoom(0.6, 0.5, 0.5); else if (a === 'out') zoom(1.6, 0.5, 0.5); else if (a === 'fit') fit(); else if (a === 'reset') { st.x0 = -6; st.x1 = 6; st.y0 = -6; st.y1 = 6; }
    else { var l = document.createElement('a'); l.href = cv.toDataURL('image/png'); l.download = 'graph.png'; document.body.appendChild(l); l.click(); l.remove(); return; }
    update();
  });
  var drag = null, pts = {};
  cv.addEventListener('pointerdown', function (e) { cv.setPointerCapture(e.pointerId); pts[e.pointerId] = [e.clientX, e.clientY]; drag = { x: e.clientX, y: e.clientY, s: { x0: st.x0, x1: st.x1, y0: st.y0, y1: st.y1 }, pinch: null }; cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', function (e) {
    var r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = 1 - (e.clientY - r.top) / r.height;
    pts[e.pointerId] = [e.clientX, e.clientY]; var ids = Object.keys(pts);
    if (ids.length === 2) {
      var A = pts[ids[0]], B = pts[ids[1]], d = Math.hypot(A[0] - B[0], A[1] - B[1]);
      if (drag) { if (drag.pinch) { var k = drag.pinch / d; if (isFinite(k) && k > 0.2 && k < 5) { zoom(k, ((A[0] + B[0]) / 2 - r.left) / r.width, 1 - ((A[1] + B[1]) / 2 - r.top) / r.height); drag.pinch = d; draw(); } } else drag.pinch = d; }
      return;
    }
    if (drag && ids.length === 1) {
      var dx = (e.clientX - drag.x) / r.width * (drag.s.x1 - drag.s.x0), dy = (e.clientY - drag.y) / r.height * (drag.s.y1 - drag.s.y0);
      st.x0 = drag.s.x0 - dx; st.x1 = drag.s.x1 - dx; st.y0 = drag.s.y0 + dy; st.y1 = drag.s.y1 + dy; draw(); return;
    }
    var hx = st.x0 + (st.x1 - st.x0) * px; draw({ x: hx });
    root.querySelector('#gr-read').textContent = 'x = ' + fmt(hx) + fns.map(function (f, i) { if (!f) return ''; var y = f(hx); return '   y' + (i + 1) + ' = ' + (isFinite(y) ? fmt(y) : 'not defined'); }).join('');
  });
  function up(e) { delete pts[e.pointerId]; if (!Object.keys(pts).length) { drag = null; cv.style.cursor = 'grab'; analyse(); } else drag = null; }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', function (e) { e.preventDefault(); var r = cv.getBoundingClientRect(); zoom(e.deltaY > 0 ? 1.15 : 1 / 1.15, (e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); draw(); }, { passive: false });
  window.addEventListener('resize', function () { draw(); });
  new MutationObserver(function () { draw(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  parse(); fit(); update();
})();
