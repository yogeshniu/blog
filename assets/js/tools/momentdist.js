/* Moment distribution (Hardy Cross) for continuous beams: fixed-end moments, distribution factors, and every cycle of balancing and carry-over. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  function f(v, d) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 5e-7) return '0'; var a = Math.abs(v); d = d === undefined ? (a >= 100 ? 2 : 3) : d; return String(Number(v.toFixed(d))); }
  var PRESETS = {
    'two': { name: 'Two spans, uniform load', left: 'simple', right: 'simple', spans: [{ L: 5, EI: 1, w: 12, P: 0, a: 0 }, { L: 5, EI: 1, w: 12, P: 0, a: 0 }] },
    'three': { name: 'Three spans, uniform load', left: 'simple', right: 'simple', spans: [{ L: 5, EI: 1, w: 10, P: 0, a: 0 }, { L: 5, EI: 1, w: 10, P: 0, a: 0 }, { L: 5, EI: 1, w: 10, P: 0, a: 0 }] },
    'unequal': { name: 'Unequal spans and stiffness', left: 'simple', right: 'fixed', spans: [{ L: 6, EI: 2, w: 15, P: 0, a: 0 }, { L: 4, EI: 1, w: 0, P: 40, a: 2 }, { L: 5, EI: 1.5, w: 10, P: 0, a: 0 }] },
    'fixed-end': { name: 'Fixed at both ends, one point load per span', left: 'fixed', right: 'fixed', spans: [{ L: 4, EI: 1, w: 0, P: 30, a: 1.5 }, { L: 6, EI: 1, w: 8, P: 0, a: 0 }] },
    'propped': { name: 'Propped cantilever (one span)', left: 'fixed', right: 'simple', spans: [{ L: 6, EI: 1, w: 10, P: 0, a: 0 }] }
  };
  var st = { left: 'simple', right: 'simple', spans: [] };
  function loadPreset(k) { var p = PRESETS[k] || PRESETS.two; st.left = p.left; st.right = p.right; st.spans = p.spans.map(function (s) { return { L: s.L, EI: s.EI, w: s.w, P: s.P, a: s.a }; }); }
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Start from an example<select class="tinput" id="pre">' + Object.keys(PRESETS).map(function (k) { return '<option value="' + k + '">' + esc(PRESETS[k].name) + '</option>'; }).join('') + '</select></label>' +
    '<label class="tfield">Left end of the beam<select class="tinput" id="le"><option value="simple">Simply supported (free to rotate)</option><option value="fixed">Fixed (cannot rotate)</option></select></label><label class="tfield">Right end of the beam<select class="tinput" id="re"><option value="simple">Simply supported (free to rotate)</option><option value="fixed">Fixed (cannot rotate)</option></select></label></div></div>' +
    '<div class="tcard"><h2 style="margin-top:0">Spans</h2><table class="hl-table bs-tab" id="sp"></table><p><button type="button" class="tbtn" id="add">+ Add a span</button></p><p class="thint">Spans are numbered from the left. EI is only needed relative to the other spans (use 1 for all if they are equal). Each span can have a uniform load w over the whole span and/or one point load P at distance a from its left end. Loads are downward. Joints do not settle.</p></div>' +
    '<p id="msg" class="thint" aria-live="polite"></p><div id="out"></div>';
  function tab() {
    $('#sp').innerHTML = '<thead><tr><th>Span</th><th>Length L (m)</th><th>Relative EI</th><th>Uniform w (kN/m)</th><th>Point P (kN)</th><th>P at a (m)</th><th></th></tr></thead><tbody>' + st.spans.map(function (s, i) {
      return '<tr><td><b>' + (i + 1) + '</b></td>' + ['L', 'EI', 'w', 'P', 'a'].map(function (k) { return '<td><input class="tinput" data-i="' + i + '" data-k="' + k + '" type="number" step="any" value="' + s[k] + '"></td>'; }).join('') + '<td><button type="button" class="tbtn" data-d="' + i + '" aria-label="Remove span">✕</button></td></tr>';
    }).join('') + '</tbody>';
    $('#le').value = st.left; $('#re').value = st.right;
  }
  function run() {
    var n = st.spans.length, i, j; if (!n) throw new Error('Add at least one span.');
    st.spans.forEach(function (s, k) { if (!(s.L > 0)) throw new Error('Span ' + (k + 1) + ': the length must be above zero.'); if (!(s.EI > 0)) throw new Error('Span ' + (k + 1) + ': EI must be above zero.'); if (s.P && !(s.a >= 0 && s.a <= s.L)) throw new Error('Span ' + (k + 1) + ': the point load must sit between 0 and ' + s.L + ' m.'); if (!isFinite(s.w) || !isFinite(s.P)) throw new Error('Span ' + (k + 1) + ' has an empty load.'); });
    // fixed-end moments, clockwise positive on the member end
    var fem = st.spans.map(function (s) { var l = s.L, w = s.w, P = s.P, a = s.a, b = s.L - s.a; return [-(w * l * l / 12) - P * a * b * b / (l * l), (w * l * l / 12) + P * a * a * b / (l * l)]; });
    var k = st.spans.map(function (s) { return 4 * s.EI / s.L; });
    // distribution factors at joints 0..n; joint j has members: span j-1 (its right end) and span j (its left end)
    var DF = []; for (j = 0; j <= n; j++) {
      var leftK = j > 0 ? k[j - 1] : 0, rightK = j < n ? k[j] : 0, tot = leftK + rightK, endFixed = (j === 0 && st.left === 'fixed') || (j === n && st.right === 'fixed');
      DF.push(endFixed ? { l: 0, r: 0, fixed: true } : { l: tot ? leftK / tot : 0, r: tot ? rightK / tot : 0, fixed: false });
    }
    var M = fem.map(function (a) { return a.slice(); }), rows = [], cycle = 0, maxU = Infinity;
    rows.push({ label: 'Fixed-end moments', v: M.map(function (a) { return a.slice(); }) });
    while (cycle < 60) {
      var U = []; for (j = 0; j <= n; j++) { var u = 0; if (j > 0) u += M[j - 1][1]; if (j < n) u += M[j][0]; U.push(u); }
      maxU = 0; for (j = 0; j <= n; j++) if (!DF[j].fixed) maxU = Math.max(maxU, Math.abs(U[j]));
      if (maxU < 1e-7 * Math.max(1, ...fem.map(function (a) { return Math.max(Math.abs(a[0]), Math.abs(a[1])); }))) break;
      cycle++;
      var bal = M.map(function () { return [0, 0]; }), carry = M.map(function () { return [0, 0]; });
      for (j = 0; j <= n; j++) { if (DF[j].fixed) continue; if (j > 0) { bal[j - 1][1] = -DF[j].l * U[j]; } if (j < n) { bal[j][0] = -DF[j].r * U[j]; } }
      for (i = 0; i < n; i++) { carry[i][1] = 0.5 * bal[i][0]; carry[i][0] = 0.5 * bal[i][1]; }
      for (i = 0; i < n; i++) { M[i][0] += bal[i][0] + carry[i][0]; M[i][1] += bal[i][1] + carry[i][1]; }
      rows.push({ label: 'Cycle ' + cycle + ': balance', v: bal }); rows.push({ label: 'Cycle ' + cycle + ': carry over', v: carry });
      if (rows.length > 40) break;
    }
    return { fem: fem, M: M, DF: DF, rows: rows, cycles: cycle, k: k };
  }
  function engineCheck(r) {
    var n = st.spans.length, x = 0, xs = [0], supports = [], loads = [], hasEI = st.spans[0].EI, EIs = st.spans.map(function (s) { return s.EI; });
    st.spans.forEach(function (s, i) { x += s.L; xs.push(x); });
    // the beam engine takes one EI: use the real relative values only if equal, otherwise skip the check
    var allSame = EIs.every(function (v) { return Math.abs(v - EIs[0]) < 1e-12; });
    if (!allSame) return null;
    xs.forEach(function (px, i) { supports.push({ x: px, type: ((i === 0 && st.left === 'fixed') || (i === n && st.right === 'fixed')) ? 'fixed' : 'support' }); });
    st.spans.forEach(function (s, i) { if (s.w) loads.push({ type: 'udl', x1: xs[i], x2: xs[i + 1], w: s.w }); if (s.P) loads.push({ type: 'point', x: xs[i] + s.a, P: s.P }); });
    var res = S.beam({ L: x, EI: 1000 * EIs[0], supports: supports, loads: loads }), out = [];
    xs.forEach(function (px, i) { var pts = res.diag.filter(function (p) { return Math.abs(p.x - px) < 1e-9; }); out.push(i === 0 ? pts[0].M : pts[0].M); });
    return { moments: out, res: res, xs: xs };
  }
  function render() {
    var msg = $('#msg'); msg.textContent = ''; var r;
    try { r = run(); } catch (e) { msg.innerHTML = '⚠ ' + esc(e.message); $('#out').innerHTML = ''; return; }
    var n = st.spans.length, head = '<tr><th rowspan="2">Step</th>' + st.spans.map(function (s, i) { return '<th colspan="2">Span ' + (i + 1) + ' (' + (i + 1) + '–' + (i + 2) + ')</th>'; }).join('') + '</tr><tr>' + st.spans.map(function (s, i) { return '<th>at joint ' + (i + 1) + '</th><th>at joint ' + (i + 2) + '</th>'; }).join('') + '</tr>';
    var dfRow = '<tr><td><b>Distribution factor</b></td>' + st.spans.map(function (s, i) { return '<td>' + (r.DF[i].fixed ? '0 (fixed)' : f(r.DF[i].r, 4)) + '</td><td>' + (r.DF[i + 1].fixed ? '0 (fixed)' : f(r.DF[i + 1].l, 4)) + '</td>'; }).join('') + '</tr>';
    var stiff = '<tr><td><b>Stiffness 4EI/L</b></td>' + st.spans.map(function (s, i) { return '<td colspan="2">' + f(r.k[i], 4) + '</td>'; }).join('') + '</tr>';
    var body = r.rows.map(function (row) { return '<tr><td>' + row.label + '</td>' + row.v.map(function (p) { return '<td>' + f(p[0]) + '</td><td>' + f(p[1]) + '</td>'; }).join('') + '</tr>'; }).join('');
    var fin = '<tr class="md-final"><td><b>Final end moments</b></td>' + r.M.map(function (p) { return '<td><b>' + f(p[0]) + '</b></td><td><b>' + f(p[1]) + '</b></td>'; }).join('') + '</tr>';
    // joint moments in sagging-positive terms
    var jm = []; for (var j = 0; j <= n; j++) jm.push(j === 0 ? r.M[0][0] : -r.M[j - 1][1]);
    var chk = null; try { chk = engineCheck(r); } catch (e) { chk = null; }
    var maxdiff = chk ? Math.max.apply(null, chk.moments.map(function (m, i) { return Math.abs(m - jm[i]); })) : null;
    // shear and reactions of each span: end shears from moment equilibrium
    var react = new Array(n + 1).fill(0);
    st.spans.forEach(function (s, i) { var l = s.L, wl = s.w * l, b = l - s.a; var VL = (wl * l / 2 + s.P * b + (r.M[i][0] + r.M[i][1])) / l, VR = wl + s.P - VL; react[i] += VL; react[i + 1] += VR; });
    $('#out').innerHTML = '<div class="tcard"><div class="hl-tiles"><div><span>Cycles needed</span><b>' + r.cycles + '</b></div><div><span>Moments at the joints (sagging +)</span><b style="font-size:.95rem">' + jm.map(function (m, i) { return 'M' + (i + 1) + ' = ' + f(m); }).join(' · ') + '</b></div><div><span>Support reactions (kN)</span><b style="font-size:.95rem">' + react.map(function (v, i) { return 'R' + (i + 1) + ' = ' + f(v); }).join(' · ') + '</b></div>' + (chk ? '<div><span>Check with the stiffness method</span><b style="font-size:.95rem">' + (maxdiff < 1e-4 * Math.max(1, ...jm.map(Math.abs)) ? 'agrees (largest difference ' + (maxdiff < 5e-7 ? '0' : maxdiff.toExponential(1)) + ' kN·m)' : 'differs by ' + f(maxdiff) + ' kN·m') + '</b></div>' : '') + '</div></div>' +
      '<div class="tcard"><h2 style="margin-top:0">The moment distribution table</h2><p class="thint">All end moments are clockwise-positive on the member ends. At each joint the unbalanced moment is the sum of the end moments there; it is cancelled by adding the opposite amount, shared out by the distribution factors, and half of each added moment is carried to the far end. Repeat until nothing is left to balance.</p><div style="overflow-x:auto"><table class="hl-table md-tab"><thead>' + head + '</thead><tbody>' + stiff + dfRow + body + fin + '</tbody></table></div></div>' +
      '<div class="tcard"><h2 style="margin-top:0">Fixed-end moment formulas used</h2><p>Uniform load w over a span L: at the left end −wL²/12, at the right end +wL²/12.<br>Point load P at distance a from the left end (b = L − a): left end −P·a·b²/L², right end +P·a²·b/L².<br>Stiffness of a member with the far end held: 4EI/L; carry-over factor ½. A simply supported end joint takes its full unbalanced moment (distribution factor 1).</p>' +
      '<p class="thint">A negative moment at a support (sagging-positive) means the beam bends the top in tension there (hogging), as expected over interior supports.</p></div>';
  }
  var timer; function later() { clearTimeout(timer); timer = setTimeout(render, 150); }
  root.addEventListener('input', function (e) { var t = e.target; if (t.dataset.i !== undefined) { st.spans[+t.dataset.i][t.dataset.k] = +t.value; later(); } });
  root.addEventListener('change', function (e) { var t = e.target; if (t.id === 'le') { st.left = t.value; render(); } else if (t.id === 're') { st.right = t.value; render(); } });
  root.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.id === 'add') { var l = st.spans[st.spans.length - 1] || { L: 5, EI: 1, w: 10 }; st.spans.push({ L: l.L, EI: l.EI, w: l.w, P: 0, a: 0 }); tab(); render(); } else if (b.dataset.d !== undefined) { st.spans.splice(+b.dataset.d, 1); tab(); render(); } });
  $('#pre').addEventListener('change', function () { loadPreset(this.value); tab(); render(); });
  var want = window.MD_PRESET || new URLSearchParams(location.search).get('preset') || 'two'; loadPreset(want); if (PRESETS[want]) $('#pre').value = want; tab(); render();
})();
