/* Influence lines and moving loads: draw the influence line of a reaction, shear, moment or deflection, then find the worst effect of a uniform live load
   or a train of wheel loads, and the moving-load envelopes. A unit load is placed at many points and the beam is solved each time (so it works for continuous beams too). */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  function f(v, d) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 5e-9) return '0'; var a = Math.abs(v); d = d === undefined ? (a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 3 : 4) : d; return String(Number(v.toFixed(d))); }
  var TYPES = {
    simple: 'Simply supported', overhang: 'Overhang on the right', over2: 'Overhangs on both sides', cant: 'Cantilever (fixed at the left)', propped: 'Propped cantilever (fixed left, support right)', fixed: 'Fixed at both ends', cont2: 'Two equal spans', cont3: 'Three equal spans'
  };
  var st = { type: 'simple', L: 12, a: 9, EI: 20000, q: 'M', x: 3, side: 'right', sup: 0, w: 10, train: [{ P: 30, gap: 0 }, { P: 80, gap: 4 }, { P: 80, gap: 5 }], both: true, env: true };
  function supports() {
    var L = +st.L, a = +st.a;
    switch (st.type) {
      case 'simple': return [[0, 'support'], [L, 'support']];
      case 'overhang': return [[0, 'support'], [a, 'support']];
      case 'over2': return [[a, 'support'], [L - a, 'support']];
      case 'cant': return [[0, 'fixed']];
      case 'propped': return [[0, 'fixed'], [L, 'support']];
      case 'fixed': return [[0, 'fixed'], [L, 'fixed']];
      case 'cont2': return [[0, 'support'], [L / 2, 'support'], [L, 'support']];
      default: return [[0, 'support'], [L / 3, 'support'], [2 * L / 3, 'support'], [L, 'support']];
    }
  }
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Beam<select class="tinput" id="ty">' + Object.keys(TYPES).map(function (k) { return '<option value="' + k + '">' + TYPES[k] + '</option>'; }).join('') + '</select></label><label class="tfield">Length L (m)<input class="tinput" id="L" type="number" step="any" min="1"></label><label class="tfield" id="aw">Support position a (m)<input class="tinput" id="a" type="number" step="any"></label><label class="tfield">EI for deflections (kN·m²)<input class="tinput" id="EI" type="number" step="any" min="1"></label></div>' +
    '<div class="tgrid tgrid--wide"><label class="tfield">Influence line of<select class="tinput" id="q"></select></label><label class="tfield" id="xw">Section at x (m)<input class="tinput" id="x" type="number" step="any"></label><label class="tfield" id="sw">At a shear jump, use<select class="tinput" id="sd"><option value="right">just right of the section</option><option value="left">just left of the section</option></select></label></div></div>' +
    '<div class="tcard"><h2 style="margin-top:0">Live loads to apply</h2><div class="tgrid tgrid--wide"><label class="tfield">Uniform live load w (kN/m), any length, any position<input class="tinput" id="w" type="number" step="any" min="0"></label></div>' +
    '<h3>Train of wheel or axle loads</h3><table class="hl-table bs-tab" id="tr"></table><p><button type="button" class="tbtn" id="addw">+ Add a wheel</button></p><label class="bs-tog"><input type="checkbox" id="both"> The train may travel in either direction</label></div>' +
    '<p id="msg" class="thint" aria-live="polite"></p><div id="out"></div>';
  var timer;
  function fill() {
    $('#ty').value = st.type; $('#L').value = st.L; $('#a').value = st.a; $('#EI').value = st.EI; $('#x').value = st.x; $('#w').value = st.w; $('#both').checked = st.both; $('#sd').value = st.side;
    $('#aw').style.display = /overhang|over2/.test(st.type) ? '' : 'none';
    var sup = supports(), opts = '';
    sup.forEach(function (s, i) { opts += '<option value="R' + i + '">Reaction at the support at x = ' + f(s[0]) + ' m</option>'; if (s[1] === 'fixed') opts += '<option value="MR' + i + '">Fixed-end moment at x = ' + f(s[0]) + ' m</option>'; });
    opts += '<option value="V">Shear force at a section</option><option value="M">Bending moment at a section</option><option value="D">Deflection at a point</option>';
    $('#q').innerHTML = opts; if (!$('#q').querySelector('[value="' + st.q + '"]')) st.q = 'M'; $('#q').value = st.q;
    var sec = /^(V|M|D)$/.test(st.q); $('#xw').style.display = sec ? '' : 'none'; $('#sw').style.display = st.q === 'V' ? '' : 'none';
    $('#tr').innerHTML = '<thead><tr><th>Wheel</th><th>Load P (kN)</th><th>Distance behind the previous wheel (m)</th><th></th></tr></thead><tbody>' + st.train.map(function (w, i) { return '<tr><td><b>' + (i + 1) + '</b></td><td><input class="tinput" data-w="' + i + '" data-k="P" type="number" step="any" value="' + w.P + '"></td><td>' + (i ? '<input class="tinput" data-w="' + i + '" data-k="gap" type="number" step="any" min="0" value="' + w.gap + '">' : '–') + '</td><td><button type="button" class="tbtn" data-dw="' + i + '" aria-label="Remove wheel">✕</button></td></tr>'; }).join('') + '</tbody>';
  }
  /* ---------- the unit-load runs ---------- */
  var N = 397;
  function compute() {
    var L = +st.L, sup = supports(), EI = +st.EI;
    if (!(L > 0) || !(EI > 0)) throw new Error('Length and EI must be above zero.');
    if (/overhang|over2/.test(st.type)) { var a = +st.a; if (!(a > 0 && a < L) || (st.type === 'over2' && !(2 * a < L))) throw new Error('The support position a must be inside the beam' + (st.type === 'over2' ? ' (and less than half of L).' : '.')); }
    var xs = [], i; for (i = 0; i <= N; i++) xs.push(L * i / N);
    var sec = /^(V|M|D)$/.test(st.q), xq = +st.x;
    if (sec) { if (!(xq >= 0 && xq <= L)) throw new Error('The section must be between 0 and ' + L + ' m.'); xs.push(Math.max(0, xq - L / 4000), xq, Math.min(L, xq + L / 4000)); }
    xs = xs.sort(function (p, q) { return p - q; }).filter(function (v, k, arr) { return !k || v - arr[k - 1] > 1e-12; });
    var runs = xs.map(function (xp) { return S.beam({ L: L, EI: EI, supports: sup.map(function (s) { return { x: s[0], type: s[1] }; }), loads: [{ type: 'point', x: xp, P: 1 }] }); });
    return { L: L, sup: sup, EI: EI, xs: xs, runs: runs };
  }
  function quantity(run, q, xq, side, sec, L) {
    if (q.charAt(0) === 'R' && q !== 'RN') { var i = +q.slice(1), rr = run.reactions.filter(function (r) { return Math.abs(r.x - sec.sup[i][0]) < 1e-9 * L; })[0]; return rr ? rr.V : 0; }
    if (q.slice(0, 2) === 'MR') { var j = +q.slice(2), r2 = run.reactions.filter(function (r) { return Math.abs(r.x - sec.sup[j][0]) < 1e-9 * L; })[0]; return r2 ? -r2.M : 0; }   // hogging negative, like a bending moment
    var e = S.evalAt(run, xq, side); return q === 'V' ? e.V : q === 'M' ? e.M : -e.v * 1000;
  }
  function interp(xs, ys) { return function (x) { if (x <= xs[0]) return ys[0]; var n = xs.length; if (x >= xs[n - 1]) return ys[n - 1]; var lo = 0, hi = n - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; } var t = (x - xs[lo]) / (xs[hi] - xs[lo]); return ys[lo] + t * (ys[hi] - ys[lo]); }; }
  function slide(IL, L, train, both, crit) {
    var best = { max: -Infinity, min: Infinity, sMax: 0, sMin: 0, dMax: 0, dMin: 0 }, tl = train.reduce(function (a, w) { return Math.max(a, w.d); }, 0), dirs = both ? [0, 1] : [0], k, d, step = L / 1500;
    dirs.forEach(function (dir) {
      var offs = train.map(function (w) { return dir === 0 ? w.d : tl - w.d; }), Ps = train.map(function (w) { return w.P; });
      function tryAt(s) { var v = 0, kk; for (kk = 0; kk < Ps.length; kk++) { var x = s + offs[kk]; if (x >= 0 && x <= L) v += Ps[kk] * IL(x); } if (v > best.max) { best.max = v; best.sMax = s; best.dMax = dir; } if (v < best.min) { best.min = v; best.sMin = s; best.dMin = dir; } }
      for (var s = -tl; s <= L + 1e-9; s += step) tryAt(s);
      (crit || []).forEach(function (xc) { for (var kk = 0; kk < Ps.length; kk++) [-1, 1].forEach(function (sg) { tryAt(xc - offs[kk] + sg * 1e-7 * L); tryAt(xc - offs[kk]); }); });   // a wheel just beside a section or support
    });
    return best;
  }
  /* ---------- drawing ---------- */
  var W = 820, ML = 34, MR = 34, PW = W - ML - MR;
  function beamSvg(L, sup, X, y) {
    var o = '<line x1="' + X(0) + '" y1="' + y + '" x2="' + X(L) + '" y2="' + y + '" stroke="var(--primary)" stroke-width="6" stroke-linecap="round"/>';
    sup.forEach(function (s) { var x = X(s[0]); if (s[1] === 'fixed') { var side = s[0] <= L / 2 ? -1 : 1; o += '<line x1="' + x + '" y1="' + (y - 22) + '" x2="' + x + '" y2="' + (y + 22) + '" stroke="#475569" stroke-width="3"/>'; for (var k = -2; k <= 2; k++) o += '<line x1="' + x + '" y1="' + (y + k * 8) + '" x2="' + (x + side * 9) + '" y2="' + (y + k * 8 + 8) + '" stroke="#475569" stroke-width="1.4"/>'; } else o += '<path d="M' + x + ' ' + (y + 3) + 'L' + (x - 10) + ' ' + (y + 22) + 'L' + (x + 10) + ' ' + (y + 22) + 'Z" fill="var(--entry)" stroke="#475569" stroke-width="2"/><line x1="' + (x - 15) + '" y1="' + (y + 22) + '" x2="' + (x + 15) + '" y2="' + (y + 22) + '" stroke="#475569" stroke-width="2.4"/>'; });
    return o;
  }
  function plot(title, unit, pts, top, h, X, col, marks) {
    var mx = 1e-12; pts.forEach(function (p) { mx = Math.max(mx, Math.abs(p.y)); });
    var y0 = top + h / 2, sc = (h / 2 - 16) / mx, Y = function (v) { return y0 - v * sc; }, o = '';
    o += '<text x="' + ML + '" y="' + (top - 8) + '" font-size="13.5" font-weight="700" fill="' + col + '">' + title + '<tspan font-weight="400" font-size="11.5" fill="var(--secondary)"> · ' + unit + '</tspan></text><rect x="' + ML + '" y="' + top + '" width="' + PW + '" height="' + h + '" fill="none" stroke="var(--border)"/><line x1="' + ML + '" y1="' + y0 + '" x2="' + (ML + PW) + '" y2="' + y0 + '" stroke="var(--secondary)" stroke-dasharray="4 3"/>';
    var d = 'M' + X(pts[0].x) + ' ' + y0, dl = ''; pts.forEach(function (p, i) { d += 'L' + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); dl += (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + Y(p.y).toFixed(1); }); d += 'L' + X(pts[pts.length - 1].x) + ' ' + y0 + 'Z';
    o += '<path d="' + d + '" fill="' + col + '" fill-opacity=".17"/><path d="' + dl + '" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round"/>';
    (marks || []).forEach(function (m) { var x = X(m.x), y = Y(m.v); o += '<circle cx="' + x + '" cy="' + y + '" r="3.3" fill="' + col + '"/><text x="' + Math.min(Math.max(x, ML + 24), ML + PW - 24) + '" y="' + (y + (m.v >= 0 ? -7 : 15)) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)" paint-order="stroke" stroke="var(--theme)" stroke-width="3">' + f(m.v) + '</text>'; });
    return { svg: o, Y: Y, y0: y0 };
  }
  var LAB = { R: 'Reaction', MR: 'Fixed-end moment', V: 'Shear force', M: 'Bending moment', D: 'Deflection' }, UNIT = { R: 'kN per kN of load', MR: 'kN·m per kN', V: 'kN per kN', M: 'kN·m per kN', D: 'mm per kN' }, LOADU = { R: 'kN', MR: 'kN·m', V: 'kN', M: 'kN·m', D: 'mm' };
  function render() {
    var msg = $('#msg'); msg.textContent = ''; var c;
    try { c = compute(); } catch (e) { msg.innerHTML = '⚠ ' + esc(e.message); $('#out').innerHTML = ''; return; }
    var L = c.L, q = st.q, kind = q.charAt(0) === 'R' ? 'R' : q.slice(0, 2) === 'MR' ? 'MR' : q, xq = +st.x, side = st.side, ys = c.runs.map(function (r) { return quantity(r, q, xq, side, c, L); });
    var xsL = c.xs.slice(), ysL = ys.slice();
    if (kind === 'V') {                       // turn the narrow ramp at the section into a true jump
      var dl = L / 4000, k1 = -1, k2 = -1, kk;
      for (kk = 0; kk < xsL.length; kk++) { if (Math.abs(xsL[kk] - Math.max(0, xq - dl)) < 1e-12) k1 = kk; if (Math.abs(xsL[kk] - Math.min(L, xq + dl)) < 1e-12) k2 = kk; }
      if (k1 > 1 && k2 > 0 && k2 < xsL.length - 2 && xq > dl && xq < L - dl) {
        var sl = (ysL[k1] - ysL[k1 - 2]) / (xsL[k1] - xsL[k1 - 2]), sr = (ysL[k2 + 2] - ysL[k2]) / (xsL[k2 + 2] - xsL[k2]);   // k1 - 1 is the section itself when it is a grid point
        var yl = ysL[k1] + sl * dl, yr = ysL[k2] - sr * dl;
        xsL.splice(k1, k2 - k1 + 1, xq - 1e-9, xq + 1e-9); ysL.splice(k1, k2 - k1 + 1, yl, yr);
      }
    }
    var IL = interp(xsL, ysL), pts = xsL.map(function (x, i) { return { x: x, y: ysL[i] }; });
    var train = []; var d = 0; st.train.forEach(function (w, i) { if (i) d += +w.gap; train.push({ P: +w.P, d: d }); });
    if (train.some(function (w) { return !isFinite(w.P) || !isFinite(w.d); })) { msg.textContent = '⚠ Fill in every wheel load and spacing.'; return; }
    // areas
    var Ap = 0, An = 0, k; for (k = 1; k < c.xs.length; k++) { var x0 = c.xs[k - 1], x1 = c.xs[k], y0 = ys[k - 1], y1 = ys[k], dx = x1 - x0; if (y0 * y1 >= 0) { if (y0 + y1 > 0) Ap += (y0 + y1) / 2 * dx; else An += (y0 + y1) / 2 * dx; } else { var xc = dx * Math.abs(y0) / (Math.abs(y0) + Math.abs(y1)); if (y0 > 0) { Ap += y0 * xc / 2; An -= Math.abs(y1) * (dx - xc) / 2; } else { An -= Math.abs(y0) * xc / 2; Ap += y1 * (dx - xc) / 2; } } }
    var critX = c.sup.map(function (s) { return s[0]; }).concat([0, L]).concat(/^(V|M|D)$/.test(kind) ? [xq] : []), w = +st.w || 0, bestT = slide(IL, L, train, st.both, critX), ext = [], mxP = pts.reduce(function (a, p) { return p.y > a.y ? p : a; }), mnP = pts.reduce(function (a, p) { return p.y < a.y ? p : a; });
    [mxP, mnP].forEach(function (p, i) { if (Math.abs(p.y) > 1e-9 && (i === 0 || Math.abs(p.y - mxP.y) > 1e-9)) ext.push({ x: p.x, v: p.y }); });
    var X = function (x) { return ML + x / L * PW; }, o = '', unit = UNIT[kind], by = 50, top1 = 120, h1 = 170;
    o += beamSvg(L, c.sup, X, by);
    var pl = plot((kind === 'R' ? 'Influence line: reaction' : kind === 'MR' ? 'Influence line: fixed-end moment' : 'Influence line: ' + LAB[kind].toLowerCase() + ' at x = ' + f(xq) + ' m'), unit, pts, top1, h1, X, '#1d4ed8', ext); o += pl.svg;
    if (/^(V|M|D)$/.test(kind)) o += '<line x1="' + X(xq) + '" y1="' + (by - 22) + '" x2="' + X(xq) + '" y2="' + (top1 + h1) + '" stroke="#c2410c" stroke-width="1.4" stroke-dasharray="5 3"/><text x="' + X(xq) + '" y="' + (by - 26) + '" text-anchor="middle" font-size="11.5" fill="#c2410c">section</text>';
    // wheels at the worst position
    var which = Math.abs(bestT.max) >= Math.abs(bestT.min) ? 'max' : 'min', s0 = which === 'max' ? bestT.sMax : bestT.sMin, dir = which === 'max' ? bestT.dMax : bestT.dMin, tl = train.reduce(function (a, wv) { return Math.max(a, wv.d); }, 0);
    train.forEach(function (wv, i) { var x = s0 + (dir === 0 ? wv.d : tl - wv.d); if (x < 0 || x > L) return; var px = X(x); o += '<path d="M' + px + ' ' + (by - 12 - 18) + 'L' + px + ' ' + (by - 8) + 'M' + (px - 4) + ' ' + (by - 15) + 'L' + px + ' ' + (by - 8) + 'L' + (px + 4) + ' ' + (by - 15) + '" fill="none" stroke="#c2410c" stroke-width="2.2" stroke-linecap="round"/><text x="' + px + '" y="' + (by - 34) + '" text-anchor="middle" font-size="10.5" fill="#c2410c">' + f(wv.P) + '</text>'; });
    var H = top1 + h1 + 30, svg1 = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Influence line" style="max-width:' + W + 'px">' + o + '</svg>';
    // ---- results
    var tiles = [];
    tiles.push(['Largest value of the influence line', ext.map(function (e) { return f(e.v) + ' at x = ' + f(e.x) + ' m'; }).join('; ')]);
    tiles.push(['Area above / below the zero line', f(Ap, 4) + ' / ' + f(-An, 4)]);
    if (w) { tiles.push(['Uniform live load w = ' + f(w) + ' kN/m: largest positive effect', f(w * Ap) + ' ' + LOADU[kind] + ' (load only where the influence line is positive)']); tiles.push(['… largest negative effect', f(-w * An) + ' ' + LOADU[kind] + ' (load only where it is negative)']); }
    tiles.push(['Wheel train: largest positive effect', f(bestT.max) + ' ' + LOADU[kind] + ' with the first wheel at x = ' + f(bestT.sMax) + ' m' + (st.both ? (bestT.dMax ? ' (travelling the other way)' : '') : '')]);
    tiles.push(['Wheel train: largest negative effect', f(bestT.min) + ' ' + LOADU[kind] + ' with the first wheel at x = ' + f(bestT.sMin) + ' m' + (st.both ? (bestT.dMin ? ' (travelling the other way)' : '') : '')]);
    var envHtml = '', envSvg = '';
    if (st.env) {
      var NS = 60, secs = [], j, Ptrain = train;
      for (j = 0; j < NS; j++) secs.push(L * (j + 0.5) / NS); secs.unshift(0); secs.push(L);
      var env = { M: { max: [], min: [] }, V: { max: [], min: [] } }, absM = { v: -Infinity, x: 0, s: 0 }, absMn = { v: Infinity, x: 0 }, maxV = { v: -Infinity, x: 0 }, minV = { v: Infinity, x: 0 };
      secs.forEach(function (sx, si) {
        var sd = si === 0 ? 'right' : si === secs.length - 1 ? 'left' : 'right', yM = [], yV = [], jj;
        for (jj = 0; jj < c.runs.length; jj++) { var e2 = S.evalAt(c.runs[jj], sx, sd); yM.push(e2.M); yV.push(e2.V); }
        var nx = c.xs.length;                    // a load exactly on an end support does not shear the beam; use the limit from just inside instead
        if (si === 0) yV[0] = yV[1] + (yV[1] - yV[2]) * (c.xs[0] - c.xs[1]) / (c.xs[1] - c.xs[2]);
        if (si === secs.length - 1) yV[nx - 1] = yV[nx - 2] + (yV[nx - 2] - yV[nx - 3]) * (c.xs[nx - 1] - c.xs[nx - 2]) / (c.xs[nx - 2] - c.xs[nx - 3]);
        var bM = slide(interp(c.xs, yM), L, Ptrain, st.both, [sx]), bV = slide(interp(c.xs, yV), L, Ptrain, st.both, [sx]);
        env.M.max.push({ x: sx, y: Math.max(bM.max, 0) }); env.M.min.push({ x: sx, y: Math.min(bM.min, 0) }); env.V.max.push({ x: sx, y: Math.max(bV.max, 0) }); env.V.min.push({ x: sx, y: Math.min(bV.min, 0) });
        if (bM.max > absM.v) absM = { v: bM.max, x: sx }; if (bM.min < absMn.v) absMn = { v: bM.min, x: sx }; if (bV.max > maxV.v) maxV = { v: bV.max, x: sx }; if (bV.min < minV.v) minV = { v: bV.min, x: sx };
      });
      (function () {                              // look more closely around the best sections for the absolute maximum
        var half = L / NS, cands = [absM.x, absMn.x], ci;
        cands.forEach(function (cx, ci2) { for (var u = -20; u <= 20; u++) { var sx2 = cx + half * u / 20; if (sx2 <= 0 || sx2 >= L) continue; var yM2 = [], jj2, xs2 = c.xs.slice(); for (jj2 = 0; jj2 < c.runs.length; jj2++) yM2.push(S.evalAt(c.runs[jj2], sx2, 'right').M);
          var runX = S.beam({ L: L, EI: c.EI, supports: c.sup.map(function (s) { return { x: s[0], type: s[1] }; }), loads: [{ type: 'point', x: sx2, P: 1 }] }), ins = 0;   // the exact peak of the influence line, under the load
          while (ins < xs2.length && xs2[ins] < sx2) ins++; xs2.splice(ins, 0, sx2); yM2.splice(ins, 0, S.evalAt(runX, sx2, 'right').M);
          var b2 = slide(interp(xs2, yM2), L, Ptrain, st.both, [sx2]); if (b2.max > absM.v) absM = { v: b2.max, x: sx2 }; if (b2.min < absMn.v) absMn = { v: b2.min, x: sx2 }; } });
      })();
      tiles.push(['Moving-load envelope: largest sagging moment', f(absM.v) + ' kN·m at x = ' + f(absM.x) + ' m'], ['Largest hogging moment', f(absMn.v) + ' kN·m' + (absMn.v < -1e-6 ? ' at x = ' + f(absMn.x) + ' m' : '')], ['Largest shear (up / down)', f(maxV.v) + ' kN at x = ' + f(maxV.x) + ' m / ' + f(minV.v) + ' kN at x = ' + f(minV.x) + ' m']);
      var pm = env.M.max.concat(env.M.min.slice().reverse()), top2 = 20, h2 = 150, top3 = top2 + h2 + 46, o2 = '';
      var eP = plot('Bending moment envelope for the wheel train', 'kN·m (sagging up)', env.M.max.map(function (p) { return { x: p.x, y: p.y }; }), top2, h2, X, '#b91c1c', []); o2 += eP.svg;
      // draw the minimum curve over the same axes
      var mxm = 1e-12; env.M.max.concat(env.M.min).forEach(function (p) { mxm = Math.max(mxm, Math.abs(p.y)); }); var y0m = top2 + h2 / 2, scm = (h2 / 2 - 16) / mxm, dmin = ''; env.M.min.forEach(function (p, i) { dmin += (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + (y0m - p.y * scm).toFixed(1); });
      o2 += '<path d="' + dmin + '" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-dasharray="6 3"/>';
      o2 += '<text x="' + (X(absM.x)) + '" y="' + (y0m - absM.v * scm - 8) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)" paint-order="stroke" stroke="var(--theme)" stroke-width="3">' + f(absM.v) + '</text>';
      var vP = plot('Shear force envelope for the wheel train', 'kN', env.V.max, top3, h2, X, '#15803d', []); o2 += vP.svg;
      var mxv = 1e-12; env.V.max.concat(env.V.min).forEach(function (p) { mxv = Math.max(mxv, Math.abs(p.y)); }); var y0v = top3 + h2 / 2, scv = (h2 / 2 - 16) / mxv, dv = ''; env.V.min.forEach(function (p, i) { dv += (i ? 'L' : 'M') + X(p.x).toFixed(1) + ' ' + (y0v - p.y * scv).toFixed(1); }); o2 += '<path d="' + dv + '" fill="none" stroke="#15803d" stroke-width="2.2" stroke-dasharray="6 3"/>';
      envSvg = '<svg viewBox="0 0 ' + W + ' ' + (top3 + h2 + 22) + '" width="100%" role="img" aria-label="Moving load envelopes" style="max-width:' + W + 'px">' + o2 + '</svg>';
      envHtml = '<div class="tcard"><h2 style="margin-top:0">Envelopes of the moving train</h2><p class="thint">At every section the full line is the largest value the train can produce and the dashed line is the smallest. Design the beam for the envelope, not for one position of the load.</p>' + envSvg + '</div>';
    }
    $('#out').innerHTML = '<div class="tcard"><h2 style="margin-top:0">Influence line</h2>' + svg1 + '<p class="thint">The influence line shows the value of the chosen quantity when a <b>1 kN load</b> stands at each point of the beam. To get the effect of a real load, multiply it by the ordinate under it. Wheels are shown at the position that gives the larger of the two train effects.</p></div>' +
      '<div class="tcard"><div class="hl-tiles">' + tiles.map(function (t) { return '<div><span>' + t[0] + '</span><b style="font-size:.93rem">' + esc(t[1]) + '</b></div>'; }).join('') + '</div></div>' + envHtml +
      '<div class="tcard"><h2 style="margin-top:0">Why the shape is what it is (Müller-Breslau)</h2><p class="thint">The influence line of a reaction, shear or moment has the shape of the beam when the support or section is “released” and moved by one unit: remove the restraint, push the beam by one unit in the direction of the force, and read the deflected shape. For a determinate beam that shape is made of straight lines; for an indeterminate beam it is curved. Deflection influence lines are the deflected shape under a unit load (Maxwell\'s reciprocal theorem).</p></div>';
  }
  function later() { clearTimeout(timer); timer = setTimeout(render, 220); }
  root.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'L') { st.L = +t.value; later(); } else if (t.id === 'a') { st.a = +t.value; later(); } else if (t.id === 'EI') { st.EI = +t.value; later(); } else if (t.id === 'x') { st.x = +t.value; later(); } else if (t.id === 'w') { st.w = +t.value; later(); }
    else if (t.dataset.w !== undefined) { st.train[+t.dataset.w][t.dataset.k] = +t.value; later(); }
  });
  root.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'ty') { st.type = t.value; if (st.type === 'over2' && st.a >= st.L / 2) st.a = +(st.L * 0.2).toFixed(2); if (st.type === 'overhang' && st.a >= st.L) st.a = +(st.L * 0.75).toFixed(2); fill(); render(); } else if (t.id === 'q') { st.q = t.value; fill(); render(); } else if (t.id === 'sd') { st.side = t.value; render(); } else if (t.id === 'both') { st.both = t.checked; render(); }
  });
  root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.id === 'addw') { st.train.push({ P: 50, gap: 3 }); fill(); render(); } else if (b.dataset.dw !== undefined) { if (st.train.length > 1) { st.train.splice(+b.dataset.dw, 1); fill(); render(); } } });
  var want = window.IL_PRESET || {}; Object.keys(want).forEach(function (k) { st[k] = want[k]; });
  fill(); render();
})();
