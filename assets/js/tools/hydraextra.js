/* Learning extras for the Hydraulics tool: drawings, worked steps, animations, "try this" notes, three more topics and references.
 * Loaded before hydraulics.js, which reads window.HXTRA. Needs hydraulib.js.
 */
(function () {
  var HX = window.HX, g = 9.81;
  function n(v, d) { return !isFinite(v) ? '–' : Number(v.toFixed(d === undefined ? (Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 1 ? 3 : 5) : d)).toLocaleString('en-US', { maximumFractionDigits: 6 }); }
  function span(a, b, m) { var out = [], i; for (i = 0; i <= m; i++) out.push(a + (b - a) * i / m); return out; }
  function sec(v) { return { shape: v.shape, b: Math.max(0, v.b), z: Math.max(0, v.z), D: v.D }; }

  /* ---- drawings (plain SVG) ---- */
  function svg(inner, label) { return '<svg viewBox="0 0 600 240" role="img" aria-label="' + label + '" class="hx-draw">' + inner + '</svg>'; }
  function text(x, y, s, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'start') + '" class="hc-axis">' + s + '</text>'; }
  function dash(y, label, cls) { return '<line x1="30" x2="570" y1="' + y + '" y2="' + y + '" class="' + cls + '"/>' + text(572, y - 3, label, 'end'); }

  /* channel cross-section with water at depth y and optional other levels */
  function crossSection(s, y, levels) {
    var top = Math.max.apply(null, [y].concat(levels.map(function (l) { return l[0]; }))) * 1.25;
    if (s.shape === 'circle') top = s.D;
    var width = s.shape === 'circle' ? s.D : (s.shape === 'tri' ? 0 : s.b) + 2 * (s.shape === 'rect' ? 0 : s.z) * top;
    var scale = Math.min(500 / width, 190 / top), cx = 300, base = 215;
    function half(h) { return s.shape === 'circle' ? Math.sqrt(Math.max(0, h * (s.D - h))) : ((s.shape === 'tri' ? 0 : s.b) / 2 + (s.shape === 'rect' ? 0 : s.z) * h); }
    function X(w) { return cx + w * scale; }
    function Y(h) { return base - h * scale; }
    var water = span(0, Math.min(y, top), 40), outline = span(0, top, 60);
    var fill = water.map(function (h) { return X(-half(h)) + ',' + Y(h); }).concat(water.slice().reverse().map(function (h) { return X(half(h)) + ',' + Y(h); })).join(' ');
    var wall = outline.slice().reverse().map(function (h) { return X(-half(h)) + ',' + Y(h); }).concat(outline.map(function (h) { return X(half(h)) + ',' + Y(h); })).join(' ');
    return svg('<polygon points="' + fill + '" class="hx-water"/><polyline points="' + wall + '" class="hx-wall"/>' +
      levels.map(function (l) { return dash(Y(l[0]), l[1], 'hx-level'); }).join('') + text(cx, Y(Math.min(y, top)) + 16, 'water depth ' + n(y, 2) + ' m', 'middle'), 'Channel cross section');
  }

  /* long section: bed slope exaggerated so the surface shape can be seen */
  function longSection(xs, ys, yn, yc) {
    var all = ys.concat([yn || 0, yc || 0]), max = Math.max.apply(null, all) * 1.2, x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    function X(x) { return 30 + (x - x0) / ((x1 - x0) || 1) * 540; }
    function bed(x) { return 190 + (x - x0) / ((x1 - x0) || 1) * 30; }
    function Y(x, d) { return bed(x) - d / max * 160; }
    var order = xs.map(function (x, i) { return [x, ys[i]]; }).sort(function (a, b) { return a[0] - b[0]; });
    var water = order.map(function (p) { return X(p[0]) + ',' + Y(p[0], p[1]); });
    var inner = '<polygon points="' + water.join(' ') + ' ' + X(x1) + ',' + bed(x1) + ' ' + X(x0) + ',' + bed(x0) + '" class="hx-water"/>' +
      '<line x1="' + X(x0) + '" y1="' + bed(x0) + '" x2="' + X(x1) + '" y2="' + bed(x1) + '" class="hx-wall"/>';
    if (yn) inner += '<line x1="30" y1="' + Y(x0, yn) + '" x2="570" y2="' + Y(x1, yn) + '" class="hx-level"/>' + text(34, Y(x0, yn) - 4, 'normal depth');
    if (yc) inner += '<line x1="30" y1="' + Y(x0, yc) + '" x2="570" y2="' + Y(x1, yc) + '" class="hx-critical"/>' + text(566, Y(x1, yc) - 4, 'critical depth', 'end');
    return svg(inner + text(300, 236, 'flow →   (vertical scale exaggerated)', 'middle'), 'Water surface profile');
  }

  function jumpSketch(y1, y2) {
    var k = 150 / Math.max(y1, y2), a = 200 - y1 * k, b = 200 - y2 * k;
    return svg('<path d="M30 ' + a + ' L220 ' + a + ' C 270 ' + (a - 5) + ' 290 ' + (b - 25) + ' 330 ' + b + ' S 360 ' + (b + 10) + ' 400 ' + b + ' L570 ' + b + ' L570 200 L30 200 Z" class="hx-water"/>' +
      '<line x1="30" y1="200" x2="570" y2="200" class="hx-wall"/>' + text(100, a - 8, 'y₁ = ' + n(y1, 2) + ' m  fast, shallow') + text(430, b - 8, 'y₂ = ' + n(y2, 2) + ' m  slow, deep') + text(300, b - 34, 'roller: energy lost here', 'middle'), 'Hydraulic jump');
  }

  /* pipe from a reservoir with the energy line falling along it */
  function energyLine(h, hm) {
    var drop = 130;
    return svg('<rect x="30" y="30" width="70" height="170" class="hx-water"/><rect x="100" y="165" width="440" height="24" class="hx-pipe"/>' +
      '<line x1="100" y1="40" x2="540" y2="' + (40 + drop) + '" class="hx-level"/>' + text(120, 34, 'energy line') +
      '<line x1="540" y1="40" x2="540" y2="' + (40 + drop) + '" class="hx-critical"/>' + text(534, 100, 'head lost ' + n(h, 2) + ' m', 'end') + text(320, 215, 'friction ' + n(h - hm, 2) + ' m + fittings ' + n(hm, 2) + ' m', 'middle'), 'Pipe energy line');
  }

  /* ---- extras for the first topics, by position ---- */
  var X = {};
  X[0] = {
    draw: function (v) { var s = sec(v), yn = HX.normalDepth(s, v.Q, v.n, v.S), yc = HX.criticalDepth(s, v.Q); return yn && yc ? crossSection(s, yn, [[yc, 'critical depth']]) : ''; },
    steps: function (v) {
      var s = sec(v), yn = HX.normalDepth(s, v.Q, v.n, v.S), q = HX.geom(s, yn);
      return ['Guess a depth and repeat until Manning gives Q = ' + n(v.Q) + ' m³/s. It converges at y = ' + n(yn) + ' m.', 'Area A = ' + n(q.A) + ' m², wetted perimeter P = ' + n(q.P) + ' m, so R = A/P = ' + n(q.R) + ' m.',
        'Check: (1/' + v.n + ') × ' + n(q.A) + ' × ' + n(q.R) + '^(2/3) × √' + v.S + ' = ' + n(HX.manningQ(s, yn, v.n, v.S)) + ' m³/s.', 'Velocity V = Q/A = ' + n(v.Q / q.A) + ' m/s; hydraulic depth D = A/T = ' + n(q.A / q.T) + ' m; Fr = V/√(gD) = ' + n(v.Q / q.A / Math.sqrt(g * q.A / q.T)) + '.'];
    },
    tips: 'Double the slope and watch the normal depth fall. Then make the channel rougher (n = 0.03). Which changes the depth more?' };
  X[1] = {
    draw: function (v) { var s = sec(v), yc = HX.criticalDepth(s, v.Q); return crossSection(s, v.y, [[yc, 'critical depth']]); },
    steps: function (v) {
      var s = sec(v), q = HX.geom(s, v.y), V = v.Q / q.A, E = v.y + V * V / (2 * g);
      return ['A = ' + n(q.A) + ' m², V = Q/A = ' + n(V) + ' m/s.', 'Velocity head V²/2g = ' + n(V * V / (2 * g)) + ' m.', 'E = y + V²/2g = ' + n(v.y) + ' + ' + n(V * V / (2 * g)) + ' = ' + n(E) + ' m.', 'Over the step the available energy is E − Δz = ' + n(E - v.dz) + ' m; the minimum possible is ' + n(HX.energy(s, v.Q, HX.criticalDepth(s, v.Q))) + ' m.'];
    },
    tips: 'Raise the step until the flow chokes. Then try a shallow, fast approach depth: does the water over the step get deeper or shallower?' };
  X[2] = {
    draw: function (v) {
      var s = sec(v), yc = HX.criticalDepth(s, v.Q), yn = HX.normalDepth(s, v.Q, v.n, v.S), pts = HX.profile(s, v.Q, v.n, v.S, Math.abs(v.y0 - yc) / yc < 0.001 ? yc * 1.001 : v.y0, v.L, 60, 'standard');
      return pts.length > 1 ? longSection(pts.map(function (p) { return p.x; }), pts.map(function (p) { return p.y; }), yn, yc) : '';
    },
    steps: function (v) {
      var s = sec(v), dx = -(v.L / Math.max(2, v.N)), y1 = v.y0, E1 = HX.energy(s, v.Q, y1), S1 = HX.frictionSlope(s, v.Q, y1, v.n), pts = HX.profile(s, v.Q, v.n, v.S, y1, v.L / v.N, 1, 'standard');
      if (pts.length < 2) return ['The first step cannot be shown from this depth.'];
      var y2 = pts[1].y, E2 = HX.energy(s, v.Q, y2), S2 = HX.frictionSlope(s, v.Q, y2, v.n);
      return ['Class: compare the control depth with normal and critical depth: ' + HX.classify(s, v.Q, v.n, v.S, v.y0) + '.', 'First standard step, Δx = ' + n(Math.abs(pts[1].x)) + ' m: at the control E₁ = ' + n(E1) + ' m, S_f1 = ' + n(S1) + '.',
        'Try depths y₂ until E₂ = E₁ + (S₀ − (S_f1 + S_f2)/2) Δx.', 'Result: y₂ = ' + n(y2) + ' m, E₂ = ' + n(E2) + ' m, S_f2 = ' + n(S2) + '. Check: ' + n(E1 + (v.S - (S1 + S2) / 2) * (v.y0 >= HX.criticalDepth(s, v.Q) ? dx : -dx)) + ' m.', 'Repeat from the new point to the end of the reach.'];
    },
    tips: 'Switch the method between Euler and standard step with only 5 steps. Then set the slope to 0.01 and a control depth of 2.5 m to see a steep-slope S1 profile.' };
  X[3] = {
    draw: function (v) { var s = sec(v); return HX.froude2(s, v.Q, v.y1) > 1 ? jumpSketch(v.y1, HX.conjugate(s, v.Q, v.y1)) : ''; },
    steps: function (v) {
      var s = sec(v), F = Math.sqrt(HX.froude2(s, v.Q, v.y1)), y2 = HX.conjugate(s, v.Q, v.y1);
      return ['Froude number before: F₁ = ' + n(F) + '.', 'Specific force before: M₁ = Q²/(gA₁) + A₁ȳ₁ = ' + n(HX.momentum(s, v.Q, v.y1)) + ' m³.', 'Find the subcritical depth with the same M: y₂ = ' + n(y2) + ' m (M₂ = ' + n(HX.momentum(s, v.Q, y2)) + ' m³).',
        'Energy: E₁ = ' + n(HX.energy(s, v.Q, v.y1)) + ' m, E₂ = ' + n(HX.energy(s, v.Q, y2)) + ' m. The difference is turned into turbulence and heat.'];
    },
    tips: 'Reduce y₁ step by step and watch the Froude number pass 4.5 and 9. Where does the jump lose more than half its energy?' };
  X[9] = {
    draw: function (v) { var ks = v.ks / 1000, nu = v.nu * 1e-6, Q = v.find === 'h' ? v.Q : HX.pipeFlow(v.h, v.D, v.L, ks, v.K, nu), r = HX.pipe(Q, v.D, v.L, ks, v.K, nu); return energyLine(r.h, r.hm); },
    steps: function (v) {
      var ks = v.ks / 1000, nu = v.nu * 1e-6, Q = v.find === 'h' ? v.Q : HX.pipeFlow(v.h, v.D, v.L, ks, v.K, nu), r = HX.pipe(Q, v.D, v.L, ks, v.K, nu);
      return ['V = 4Q/(πD²) = ' + n(r.V) + ' m/s.', 'Re = VD/ν = ' + n(r.Re, 0) + '; relative roughness k/D = ' + n(ks / v.D) + '.', 'Iterate Colebrook-White: f = ' + n(r.f) + '.', 'h_f = f (L/D) V²/2g = ' + n(r.f) + ' × ' + n(v.L / v.D) + ' × ' + n(r.V * r.V / (2 * g)) + ' = ' + n(r.hf) + ' m.', 'Fittings K V²/2g = ' + n(r.hm) + ' m. Total = ' + n(r.h) + ' m.'];
    },
    tips: 'Halve the diameter. How many times larger is the head loss? Compare that with doubling the length.' };
  X[11] = {
    anim: function (v) {
      var r = HX.hammer(v.H0, v.L, v.D, v.e / 1000, v.E * 1e9, 2.2e9, v.f, v.Q0, v.Tc, v.dur);
      if (!r) return null;
      return { title: 'Pressure wave moving along the pipe', x: r.profiles[0].map(function (h, i) { return Math.round(v.L * i / (r.profiles[0].length - 1)); }), unit: 'head (m)', xLabel: 'distance from reservoir (m)',
        frames: r.profiles.map(function (p, i) { return { label: 't = ' + r.frameTime[i].toFixed(2) + ' s', series: [{ name: 'Head along pipe', values: p }, { name: 'Steady head', values: r.profiles[0], color: 2 }] }; }) };
    },
    steps: function (v) {
      var K = 2.2e9, a = Math.sqrt(K / 1000 / (1 + K * v.D / (v.E * 1e9 * v.e / 1000))), V = v.Q0 / (Math.PI * v.D * v.D / 4);
      return ['Wave speed a = √((K/ρ)/(1 + KD/Ee)) = ' + n(a) + ' m/s (water K = 2.2 GPa).', 'Initial velocity V = ' + n(V) + ' m/s.', 'Joukowsky rise ΔH = aV/g = ' + n(a * V / g) + ' m.', 'Critical time 2L/a = ' + n(2 * v.L / a) + ' s. Your closing time is ' + n(v.Tc) + ' s.', 'The method of characteristics then follows the two waves along the pipe, step by step.'];
    },
    tips: 'Press Play. Then close the valve ten times more slowly and play it again: where did the sharp wave go?' };
  X[7] = {
    anim: function (v) {
      var N = Math.min(200, Math.round(v.N)), half = 2.4 * Math.sqrt(g * v.h0) * v.t, frames = [], i, at;
      for (i = 0; i <= 20; i++) {
        var t = Math.max(0.001, v.t * i / 20);
        if (!at) at = span(-half * 0.98, half * 0.98, 100);
        frames.push({ label: 't = ' + t.toFixed(1) + ' s', series: [{ name: 'Water depth (exact)', values: at.map(function (x) { return HX.damExact(v.h0, v.hd, t, x); }) }] });
      }
      return { title: 'Watch the flood wave travel', x: at.map(function (x) { return Math.round(x); }), unit: 'depth (m)', xLabel: 'distance from dam (m)', frames: frames };
    },
    tips: 'Set the downstream depth to 0 and compare the front speed with a wet bed.' };
  X[12] = {
    anim: function (v) {
      var At = Math.PI * v.Dt * v.Dt / 4, As = Math.PI * v.Ds * v.Ds / 4, r = HX.surgeTank(v.L, At, As, v.hf, v.Q0, v.Q1, v.dur), lo = Math.min(r.min, -v.hf) - 2, hi = r.max + 2, frames = [], i;
      for (i = 0; i <= 40; i++) {
        var k = Math.round((r.time.length - 1) * i / 40), level = r.level[k];
        var Y = function (z) { return 215 - (z - lo) / (hi - lo) * 190; };
        frames.push({ label: 't = ' + Math.round(r.time[k]) + ' s, level ' + level.toFixed(2) + ' m', svg: svg('<rect x="40" y="' + Y(0) + '" width="110" height="' + (225 - Y(0)) + '" class="hx-water"/><rect x="150" y="205" width="230" height="14" class="hx-pipe"/>' +
          '<rect x="380" y="' + Y(level) + '" width="70" height="' + (225 - Y(level)) + '" class="hx-water"/><path d="M380 20 V225 H450 V20" class="hx-wall"/>' + dash(Y(0), 'reservoir level', 'hx-level') + text(415, Y(level) - 6, 'surge tank', 'middle'), 'Surge tank level') });
      }
      return { title: 'Surge tank in motion', frames: frames };
    },
    tips: 'Make the tank diameter half as big, then play again. What happens to the swing and the period?' };
  X[15] = { draw: function (v) {
    var top = Math.max(v.y, v.d) * 1.3, W = v.bl + v.b + v.br, k = 540 / W, h = 180 / top;
    var x0 = 30, x1 = x0 + v.bl * k, x2 = x1 + v.b * k, x3 = x2 + v.br * k, Y = function (z) { return 210 - z * h; };
    var wet = v.y > v.d ? '<rect x="' + x0 + '" y="' + Y(v.y) + '" width="' + (x3 - x0) + '" height="' + (Y(v.d) - Y(v.y)) + '" class="hx-water"/>' : '';
    return svg(wet + '<rect x="' + x1 + '" y="' + Y(Math.min(v.y, v.d)) + '" width="' + (x2 - x1) + '" height="' + (210 - Y(Math.min(v.y, v.d))) + '" class="hx-water"/>' +
      '<polyline points="' + [x0, Y(top), x0, Y(v.d), x1, Y(v.d), x1, 210, x2, 210, x2, Y(v.d), x3, Y(v.d), x3, Y(top)].reduce(function (s, p, i) { return s + (i % 2 ? ',' + p + ' ' : p); }, '') + '" class="hx-wall"/>' +
      text((x1 + x2) / 2, 228, 'main channel', 'middle'), 'Compound channel');
  } };

  /* ---- three more topics ---- */
  function need(ok, m) { if (!ok) throw new Error(m); }
  function lab(v) { return Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 100) / 100); }
  function chartOf(title, xs, series, unit, xName) { return { title: title, x: xs.map(lab), series: series, unit: unit, xLabel: xName }; }
  var more = [
    { name: '23. Pipe network (Hardy Cross)',
      theory: 'In a looped network the flows must satisfy two rules: what enters a junction leaves it, and the head losses round every loop add to zero. <b>Hardy Cross</b> starts from flows that satisfy the first rule and corrects each loop until the second is met. This is a two-loop network: water enters at A and is drawn at B, C and D.',
      formulas: ['h = r Q|Q|,  r = 8 f L / (g π² D⁵)', 'Loop correction ΔQ = −Σ h / Σ (2 r |Q|)'],
      inputs: [['Qin', 'Inflow at A (L/s)', 100], ['qB', 'Demand at B (L/s)', 30], ['qC', 'Demand at C (L/s)', 40], ['L', 'Length of each outer pipe (m)', 500], ['D', 'Outer pipe diameter (mm)', 250], ['Dm', 'Diagonal pipe A–C diameter (mm); its length is 1.41 × outer', 200], ['f', 'Friction factor', 0.02]],
      solve: function (v) {
        var qD = v.Qin - v.qB - v.qC;
        need(v.Qin > 0 && v.qB >= 0 && v.qC >= 0 && qD >= 0 && v.D > 0 && v.Dm > 0 && v.L > 0, 'Demands at B and C cannot exceed the inflow.');
        function r(L, D) { return 8 * v.f * L / (g * Math.PI * Math.PI * Math.pow(D / 1000, 5)); }
        var ro = r(v.L, v.D), rm = r(v.L * 1.414, v.Dm);
        /* pipes: AB, BC, AC (middle), AD, DC */
        var Q = [v.Qin / 3, v.Qin / 3 - v.qB, v.Qin / 3, v.Qin / 3, v.Qin / 3 - qD].map(function (q) { return q / 1000; }), R = [ro, ro, rm, ro, ro], history = [], it;
        var loops = [[[0, 1], [1, 1], [2, -1]], [[2, 1], [4, -1], [3, -1]]];
        for (it = 0; it < 40; it++) {
          var worst = 0;
          loops.forEach(function (loop) {
            var sum = 0, den = 0;
            loop.forEach(function (m) { sum += m[1] * R[m[0]] * Q[m[0]] * Math.abs(Q[m[0]]); den += 2 * R[m[0]] * Math.abs(Q[m[0]]); });
            var dq = den ? -sum / den : 0;
            loop.forEach(function (m) { Q[m[0]] += m[1] * dq; });
            worst = Math.max(worst, Math.abs(dq));
          });
          history.push(worst * 1000);
          if (worst < 1e-7) break;
        }
        var names = ['A to B', 'B to C', 'A to C', 'A to D', 'D to C'];
        return { out: names.map(function (nm, i) { return [nm, Q[i] * 1000, 'L/s']; }).concat([['Head loss A to C', R[2] * Q[2] * Math.abs(Q[2]), 'm'], ['Iterations', it + 1, '']]),
          note: 'A negative flow means the water runs the other way. Demand at D is ' + n(qD) + ' L/s.',
          plots: [{ title: 'How fast the correction shrinks', x: history.map(function (h, i) { return String(i + 1); }), series: [{ name: 'Largest correction', values: history }], unit: 'correction (L/s)', xLabel: 'iteration' }],
          table: { head: ['Pipe', 'Flow (L/s)', 'Velocity (m/s)', 'Head loss (m)'], rows: names.map(function (nm, i) { var D = (i === 2 ? v.Dm : v.D) / 1000; return [nm, Q[i] * 1000, Math.abs(Q[i]) / (Math.PI * D * D / 4), Math.abs(R[i] * Q[i] * Q[i])]; }) } };
      },
      tips: 'Make the middle pipe very small. Which route takes over its flow?' },
    { name: '24. Pump and system curve',
      theory: 'A pump works where its own curve (head falls as flow rises) meets the <b>system curve</b> (static lift plus losses that rise with flow squared). Two pumps in parallel add flow; in series they add head. Suction must keep enough <b>NPSH</b> to avoid cavitation.',
      formulas: ['H_system = H_static + K Q²', 'H_pump = H₀ − a Q²', 'Power = ρ g Q H / η', 'NPSH available = p_atm/γ − h_suction − losses − p_vapour/γ'],
      inputs: [['Hs', 'Static lift (m)', 30], ['K', 'System loss coefficient K (s²/m⁵)', 400], ['H0', 'Pump shut-off head (m)', 50], ['a', 'Pump curve coefficient a', 600], ['eta', 'Pump efficiency', 0.75], ['hsuc', 'Pump above suction water (m)', 3], ['hl', 'Suction pipe losses (m)', 0.8]],
      solve: function (v) {
        need(v.H0 > v.Hs && v.K >= 0 && v.a > 0 && v.eta > 0 && v.eta <= 1, 'The shut-off head must exceed the static lift.');
        function op(h0, a) { return h0 > v.Hs ? Math.sqrt((h0 - v.Hs) / (v.K + a)) : 0; }
        var one = op(v.H0, v.a), par = op(v.H0, v.a / 4), ser = op(2 * v.H0, 2 * v.a), H = v.Hs + v.K * one * one;
        var qs = span(0, Math.max(par, ser, one) * 1.4, 30);
        return { out: [['Operating discharge', one, 'm³/s'], ['Operating head', H, 'm'], ['Shaft power', 1000 * g * one * H / v.eta / 1000, 'kW'], ['Two pumps in parallel', par, 'm³/s'], ['Two pumps in series', ser, 'm³/s'], ['NPSH available (sea level, 20 °C)', 10.33 - v.hsuc - v.hl - 0.24, 'm']],
          plots: [chartOf('Pump and system curves', qs, [{ name: 'System', values: qs.map(function (q) { return v.Hs + v.K * q * q; }), color: 2 }, { name: 'One pump', values: qs.map(function (q) { return Math.max(0, v.H0 - v.a * q * q); }) }, { name: 'Two in parallel', values: qs.map(function (q) { return Math.max(0, v.H0 - v.a * q * q / 4); }), color: 3 }], 'head (m)', 'discharge (m³/s)')] };
      },
      tips: 'Make the system very steep (large K). Does a second pump in parallel still help much? What about in series?' },
    { name: '25. Boundary layer on a flat plate',
      theory: 'Water touching a surface does not move; the thin region where the velocity recovers is the <b>boundary layer</b>. It grows along the surface and turns turbulent at a Reynolds number of about 5 × 10⁵, after which it is thicker and drags more.',
      formulas: ['Re_x = U x / ν', 'Laminar (Blasius): δ = 5 x / √Re_x,  C_f = 0.664 / √Re_x', 'Turbulent: δ = 0.37 x / Re_x^(1/5),  C_f = 0.059 / Re_x^(1/5)'],
      inputs: [['U', 'Free-stream velocity (m/s)', 1], ['x', 'Distance from the leading edge (m)', 2], ['nu', 'Viscosity (×10⁻⁶ m²/s)', 1]],
      solve: function (v) {
        need(v.U > 0 && v.x > 0 && v.nu > 0, 'Values must be above zero.');
        var nu = v.nu * 1e-6, Re = v.U * v.x / nu, lam = Re < 5e5, delta = lam ? 5 * v.x / Math.sqrt(Re) : 0.37 * v.x / Math.pow(Re, 0.2), cf = lam ? 0.664 / Math.sqrt(Re) : 0.059 / Math.pow(Re, 0.2);
        var xs = span(v.x / 40, v.x * 1.5, 40), zs = span(0, 1, 25);
        return { out: [['Reynolds number', Re, ''], ['Layer thickness δ', delta * 1000, 'mm'], ['Local drag coefficient', cf, ''], ['Wall shear stress', cf * 0.5 * 1000 * v.U * v.U, 'N/m²'], ['Transition distance', 5e5 * nu / v.U, 'm']],
          note: lam ? 'Laminar at this point.' : 'Turbulent at this point.',
          plots: [chartOf('Boundary layer growth', xs, [{ name: 'Thickness', values: xs.map(function (x) { var r = v.U * x / nu; return (r < 5e5 ? 5 * x / Math.sqrt(r) : 0.37 * x / Math.pow(r, 0.2)) * 1000; }) }], 'thickness (mm)', 'distance (m)'),
            chartOf('Velocity across the layer', zs, [{ name: 'Laminar', values: zs.map(function (z) { return v.U * (1.5 * z - 0.5 * z * z * z); }) }, { name: 'Turbulent (1/7 power)', values: zs.map(function (z) { return v.U * Math.pow(z, 1 / 7); }), color: 2 }], 'velocity (m/s)', 'height ÷ thickness')] };
      },
      tips: 'Find the distance where the flow turns turbulent, then double the velocity.' },
    { name: '26. Method of characteristics (open channel)',
      theory: 'The two Saint-Venant equations can be turned into ordinary equations along two moving paths, the <b>characteristics</b>, travelling at V + c and V − c. Along them V ± 2c changes only through slope and friction (the Riemann invariants). Here a gate at the downstream end changes the flow and the waves travel upstream. This solution uses fixed grid points (specified intervals).',
      formulas: ['Along dx/dt = V + c:  d(V + 2c)/dt = g (S₀ − S_f)', 'Along dx/dt = V − c:  d(V − 2c)/dt = g (S₀ − S_f)', 'c = √(g y); stable when Δt ≤ Δx / (|V| + c)'],
      inputs: [['y0', 'Starting depth (m)', 2], ['V0', 'Starting velocity (m/s)', 1], ['L', 'Channel length (m)', 1000], ['n', 'Manning n (0 for frictionless)', 0], ['S', 'Bed slope', 0], ['share', 'Gate: final velocity as a share of the start', 0.2], ['Tc', 'Gate moving time (s)', 30], ['dur', 'Time to simulate (s)', 350]],
      solve: function (v) {
        var c = Math.sqrt(g * v.y0);
        need(v.y0 > 0 && v.V0 >= 0 && v.V0 < c && v.L > 0 && v.n >= 0 && v.share >= 0 && v.share <= 2 && v.Tc > 0 && v.dur > 0 && v.dur <= 3000, 'The starting flow must be subcritical; check the other values.');
        var r = HX.characteristics(v.y0, v.V0, v.L, v.n, v.S, v.share, v.Tc, v.dur, 60);
        need(r, 'The flow became supercritical or dry: use a gentler gate movement.');
        var surge = Math.abs(v.share - 1) > 1e-6 ? HX.surge(v.y0, v.V0, v.V0 * v.share) : { height: 0, speed: c - v.V0 };
        var step = Math.max(1, Math.floor(r.time.length / 120)), ts = r.time.filter(function (t, i) { return i % step === 0; });
        function pick(a) { return a.filter(function (x, i) { return i % step === 0; }); }
        return { out: [['Wave speed upstream, c − V', c - v.V0, 'm/s'], ['Time for the wave to reach the upstream end', v.L / (c - v.V0), 's'], ['Highest depth at the gate', Math.max.apply(null, r.gate), 'm'], ['Lowest depth at the gate', Math.min.apply(null, r.gate), 'm'], ['Surge height by momentum (instant)', surge.height, 'm']],
          note: v.share < 1 ? 'Closing the gate raises the water. A steep front becomes a surge, which this method smooths out; compare with the momentum value.' : 'Opening the gate lowers the water with a spreading wave.',
          plots: [chartOf('Depth over time', ts, [{ name: 'At the gate', values: pick(r.gate) }, { name: 'Upstream end', values: pick(r.upstream), color: 2 }], 'depth (m)', 'time (s)')] };
      },
      anim: function (v) {
        var r = HX.characteristics(v.y0, v.V0, v.L, v.n, v.S, v.share, v.Tc, v.dur, 60);
        if (!r) return null;
        return { title: 'The wave travelling up the channel', x: r.x.map(function (x) { return Math.round(x); }), unit: 'depth (m)', xLabel: 'distance from upstream end (m)',
          frames: r.profiles.map(function (p, i) { return { label: 't = ' + r.frameTime[i].toFixed(0) + ' s', series: [{ name: 'Water depth', values: p }] }; }) };
      },
      steps: function (v) {
        var c = Math.sqrt(g * v.y0), v2 = v.V0 * v.share;
        return ['Celerity c = √(g y) = ' + n(c) + ' m/s, so the characteristics move at V + c = ' + n(v.V0 + c) + ' m/s and V − c = ' + n(v.V0 - c) + ' m/s.', 'At the gate the C+ path brings V + 2c = ' + n(v.V0 + 2 * c) + ' (flat, frictionless case).',
          'When the gate sets V = ' + n(v2) + ' m/s there: 2c = ' + n(v.V0 + 2 * c) + ' − ' + n(v2) + ', so c = ' + n((v.V0 + 2 * c - v2) / 2) + ' m/s.', 'Depth at the gate y = c²/g = ' + n(Math.pow((v.V0 + 2 * c - v2) / 2, 2) / g) + ' m.', 'Inside the channel each point is found where a C+ and a C− path meet.'];
      },
      tips: 'Open the gate instead (share = 1.5) and play the animation: the wave front spreads rather than staying sharp.' }
  ];

  var references = [
    ['Books', ['Chow, V. T. (1959). Open-Channel Hydraulics. McGraw-Hill.', 'Chaudhry, M. H. (2008). Open-Channel Flow, 2nd edition. Springer.', 'Henderson, F. M. (1966). Open Channel Flow. Macmillan.',
      'Chaudhry, M. H. (2014). Applied Hydraulic Transients, 3rd edition. Springer.', 'Wylie, E. B. and Streeter, V. L. (1993). Fluid Transients in Systems. Prentice Hall.', 'Cunge, J. A., Holly, F. M. and Verwey, A. (1980). Practical Aspects of Computational River Hydraulics. Pitman.',
      'Stoker, J. J. (1957). Water Waves. Interscience.', 'Schlichting, H. and Gersten, K. (2017). Boundary-Layer Theory, 9th edition. Springer.']],
    ['Papers and manuals', ['Colebrook, C. F. (1939). Turbulent flow in pipes. Journal of the Institution of Civil Engineers, 11, 133–156.', 'Cross, H. (1936). Analysis of flow in networks of conduits or conductors. University of Illinois Bulletin 286.',
      'Meyer-Peter, E. and Müller, R. (1948). Formulas for bed-load transport. IAHR, Stockholm.', 'Ferguson, R. I. and Church, M. (2004). A simple universal equation for grain settling velocity. Journal of Sedimentary Research, 74(6), 933–937.',
      'US Army Corps of Engineers. HEC-RAS Hydraulic Reference Manual.', 'US Federal Highway Administration. Hydraulic Design of Highway Culverts (HDS-5).']],
    ['Free software to go further', ['<a href="https://www.hec.usace.army.mil/software/hec-ras/" target="_blank" rel="noopener">HEC-RAS</a>: river and flood modelling.',
      '<a href="https://www.epa.gov/water-research/epanet" target="_blank" rel="noopener">EPANET</a>: water distribution networks (also <a href="https://github.com/epanet-js/epanet-js-toolkit" target="_blank" rel="noopener">epanet-js</a> for the browser).']]
  ];

  window.HXTRA = { extra: X, more: more, references: references };
})();
