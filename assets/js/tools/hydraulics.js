/* Hydraulics: short theory, calculator, plots and a result table for each topic. Needs common.js, hydraulib.js, hchart.js. */
(function () {
  var T = window.T, root = T.root, HX = window.HX, chart = window.HChart, fmt = chart.fmt, g = 9.81;
  var NL = window.NL, need = NL.need, span = NL.span, lab = NL.lab, chartOf = NL.chartOf;

  /* straight-line interpolation of (xs, ys) at the points `at` */
  function resample(xs, ys, at) {
    return at.map(function (x) {
      if (x < xs[0] || x > xs[xs.length - 1]) return null;
      var i = 1;
      while (i < xs.length - 1 && xs[i] < x) i++;
      var t = (x - xs[i - 1]) / ((xs[i] - xs[i - 1]) || 1);
      return ys[i - 1] + t * (ys[i] - ys[i - 1]);
    });
  }
  function thin(rows, n) {
    if (rows.length <= n) return rows;
    var out = [], i;
    for (i = 0; i < n; i++) out.push(rows[Math.round(i * (rows.length - 1) / (n - 1))]);
    return out;
  }

  var SHAPE = ['shape', 'Channel shape', 'trap', [['rect', 'Rectangle'], ['trap', 'Trapezium'], ['tri', 'Triangle'], ['circle', 'Circular pipe, part full']]];
  var SECTION = [SHAPE, ['b', 'Bed width b (m)', 5], ['z', 'Side slope z (H per 1 V)', 1.5], ['D', 'Pipe diameter (circular only, m)', 2]];
  function section(v) {
    need(v.shape !== 'circle' || v.D > 0, 'Diameter must be above zero.');
    need(v.shape !== 'rect' || v.b > 0, 'Bed width must be above zero.');
    need(v.shape !== 'tri' || v.z > 0, 'Side slope must be above zero.');
    return { shape: v.shape, b: Math.max(0, v.b), z: Math.max(0, v.z), D: v.D };
  }

  var PARTS = [
    { name: '1. Uniform and critical flow',
      theory: 'In <b>uniform flow</b> depth and velocity stay the same along the channel: gravity balances friction, so the energy slope equals the bed slope. <b>Critical flow</b> has the least specific energy for a discharge (Froude number 1). Below it flow is slow and controlled from downstream; above it flow is fast and controlled from upstream.',
      formulas: ['Q = (1/n) A R^(2/3) S₀^(1/2)', 'Critical: Q² T / (g A³) = 1', 'Fr = V / √(g A/T)'],
      inputs: SECTION.concat([['Q', 'Discharge Q (m³/s)', 20], ['n', 'Manning n', 0.015], ['S', 'Bed slope S₀', 0.001]]),
      solve: function (v) {
        var s = section(v);
        need(v.Q > 0 && v.n > 0 && v.S > 0, 'Q, n and slope must be above zero.');
        var yn = HX.normalDepth(s, v.Q, v.n, v.S), yc = HX.criticalDepth(s, v.Q);
        need(yn && yc, 'This section cannot carry that discharge. Make it larger or steeper.');
        var q = HX.geom(s, yn), Sc = HX.frictionSlope(s, v.Q, yc, v.n), ys = span(yn * 0.1, s.shape === 'circle' ? s.D * 0.99 : yn * 2, 30);
        return { out: [['Normal depth', yn, 'm'], ['Critical depth', yc, 'm'], ['Velocity at normal depth', v.Q / q.A, 'm/s'], ['Froude number', Math.sqrt(HX.froude2(s, v.Q, yn)), ''], ['Critical slope', Sc, ''], ['Bed shear stress', 1000 * g * q.R * v.S, 'N/m²']],
          note: v.S < Sc ? 'Mild slope: uniform flow is subcritical.' : 'Steep slope: uniform flow is supercritical.',
          plots: [chartOf('Rating curve', ys, [{ name: 'Discharge', values: ys.map(function (y) { return HX.manningQ(s, y, v.n, v.S); }) }], 'm³/s', 'depth (m)')] };
      } },
    { name: '2. Specific energy and specific force',
      theory: '<b>Specific energy</b> E (depth plus velocity head) shows the two possible depths for one energy: alternate depths. A step or a narrowing that needs more energy than is available <b>chokes</b> the flow. <b>Specific force</b> M stays equal across a hydraulic jump: the two depths with the same M are conjugate depths.',
      formulas: ['E = y + Q² / (2 g A²)', 'M = Q² / (g A) + A ȳ'],
      inputs: SECTION.concat([['Q', 'Discharge Q (m³/s)', 20], ['y', 'Depth upstream (m)', 2], ['dz', 'Height of a smooth bed step (m)', 0.2]]),
      solve: function (v) {
        var s = section(v);
        need(v.Q > 0 && v.y > 0, 'Q and depth must be above zero.');
        var yc = HX.criticalDepth(s, v.Q), E = HX.energy(s, v.Q, v.y), Ec = HX.energy(s, v.Q, yc), left = E - v.dz, sub = v.y > yc, after = null;
        if (left >= Ec) after = sub ? HX.bisect(function (d) { return HX.energy(s, v.Q, d) - left; }, yc, s.shape === 'circle' ? s.D * 0.999 : 200)
          : HX.bisect(function (d) { return left - HX.energy(s, v.Q, d); }, 1e-4, yc);
        var alt = v.y > yc ? HX.bisect(function (d) { return E - HX.energy(s, v.Q, d); }, 1e-4, yc) : HX.bisect(function (d) { return HX.energy(s, v.Q, d) - E; }, yc, 200);
        var conj = HX.conjugate(s, v.Q, v.y), ys = span(yc * 0.45, s.shape === 'circle' ? s.D * 0.98 : Math.max(v.y, yc) * 2, 40);
        return { out: [['Specific energy', E, 'm'], ['Alternate depth', alt, 'm'], ['Critical depth', yc, 'm'], ['Minimum energy', Ec, 'm'], ['Conjugate (jump) depth', conj, 'm'], ['Depth over the step', after === null ? NaN : after, 'm']],
          note: after === null ? '⚠️ Choked: the step is higher than the flow can pass. Upstream depth must rise.' : 'The flow passes the step without choking. Largest step before choking: ' + fmt(E - Ec) + ' m.',
          plots: [chartOf('Specific energy', ys, [{ name: 'E', values: ys.map(function (y) { return HX.energy(s, v.Q, y); }) }], 'm', 'depth (m)'),
            chartOf('Specific force', ys, [{ name: 'M', values: ys.map(function (y) { return HX.momentum(s, v.Q, y); }) }], 'm³', 'depth (m)')] };
      } },
    { name: '3. Gradually varied flow (backwater)',
      theory: 'Where depth changes slowly, as behind a weir or before a free fall, the surface follows one differential equation. The bed slope and the zone of the starting depth give the profile type (M1, M2, S1 …). Subcritical profiles are computed <b>upstream</b> from the control; supercritical ones <b>downstream</b>.',
      formulas: ['dy/dx = (S₀ − S_f) / (1 − Fr²)', 'Direct step: Δx = ΔE / (S₀ − S̄_f)', 'Standard step: E₂ = E₁ + (S₀ − S̄_f) Δx, solved for y₂'],
      inputs: SECTION.concat([['Q', 'Discharge Q (m³/s)', 20], ['n', 'Manning n', 0.015], ['S', 'Bed slope S₀', 0.001], ['y0', 'Depth at the control section (m)', 3], ['L', 'Distance to compute (m)', 2000], ['N', 'Number of steps', 100],
        ['method', 'Method', 'standard', [['standard', 'Standard step'], ['direct', 'Direct step'], ['rk4', 'Runge-Kutta 4th order'], ['heun', 'Improved Euler'], ['euler', 'Euler']]]]),
      solve: function (v) {
        var s = section(v), N = Math.round(v.N);
        need(v.Q > 0 && v.n > 0 && v.y0 > 0 && v.L > 0 && N >= 2 && N <= 2000, 'Check Q, n, depth, distance and steps (2 to 2000).');
        var yc = HX.criticalDepth(s, v.Q), yn = HX.normalDepth(s, v.Q, v.n, v.S), y0 = Math.abs(v.y0 - yc) / yc < 0.001 ? yc * 1.001 : v.y0;
        var sub = y0 >= yc, kind = HX.classify(s, v.Q, v.n, v.S, y0), pts;
        if (v.method === 'direct') {
          var zone = kind.charAt(1), target = zone === '2' && yn ? (sub ? yn * 0.999 : yn * 1.001) : zone === '1' && yn ? (sub ? yn * 1.001 : yc * 0.999) : sub ? yc * 1.001 : yn && yn < yc ? yn * 0.999 : yc * 0.999;
          if (!yn) target = yc * (sub ? 1.001 : 0.999);
          pts = HX.directStep(s, v.Q, v.n, v.S, y0, target, N);
        } else pts = HX.profile(s, v.Q, v.n, v.S, y0, v.L, N, v.method);
        need(pts.length > 1, 'No profile could be computed from this depth.');
        var far = pts[pts.length - 1], xs = pts.map(function (p) { return p.x; }), ys = pts.map(function (p) { return p.y; });
        if (xs[xs.length - 1] < xs[0]) { xs = xs.slice().reverse(); ys = ys.slice().reverse(); }
        var at = span(xs[0], xs[xs.length - 1], 60), water = resample(xs, ys, at);
        return { out: [['Profile type', kind, ''], ['Normal depth', yn || NaN, 'm'], ['Critical depth', yc, 'm'], ['Distance covered', Math.abs(far.x), 'm'], ['Depth at the far end', far.y, 'm']],
          note: 'x is measured from the control; negative means upstream. ' + (v.method === 'direct' ? 'The direct step method finds the distance needed to approach the natural depth.' : ''),
          plots: [chartOf('Water surface depth', at, [{ name: 'Depth', values: water }].concat(yn ? [{ name: 'Normal', values: at.map(function () { return yn; }), color: 2 }] : [], [{ name: 'Critical', values: at.map(function () { return yc; }), color: 3 }]), 'm', 'distance x (m)'),
            chartOf('Water surface above the control bed level', at, [{ name: 'Water level', values: at.map(function (x, i) { return water[i] === null ? null : water[i] - v.S * x; }) }, { name: 'Bed', values: at.map(function (x) { return -v.S * x; }), color: 2 }], 'm', 'distance x (m)')],
          table: { head: ['x (m)', 'Depth (m)', 'Velocity (m/s)', 'Froude', 'Energy (m)'], rows: thin(pts, 25).map(function (p) { return [p.x, p.y, v.Q / HX.geom(s, p.y).A, Math.sqrt(HX.froude2(s, v.Q, p.y)), HX.energy(s, v.Q, p.y)]; }) } };
      } },
    { name: '4. Hydraulic jump (rapidly varied flow)',
      theory: 'A <b>hydraulic jump</b> turns supercritical flow into subcritical flow over a short length, losing energy. Momentum is conserved, energy is not. The jump type follows the incoming Froude number: undular (1–1.7), weak (1.7–2.5), oscillating (2.5–4.5), steady (4.5–9), strong (above 9).',
      formulas: ['Rectangle: y₂/y₁ = (√(1 + 8F₁²) − 1) / 2', 'ΔE = (y₂ − y₁)³ / (4 y₁ y₂)', 'Any section: M(y₁) = M(y₂)'],
      inputs: SECTION.concat([['Q', 'Discharge Q (m³/s)', 20], ['y1', 'Depth before the jump (m)', 0.4]]),
      solve: function (v) {
        var s = section(v);
        need(v.Q > 0 && v.y1 > 0, 'Q and depth must be above zero.');
        var F = Math.sqrt(HX.froude2(s, v.Q, v.y1));
        need(F > 1, 'The incoming flow must be supercritical (Froude above 1). Reduce the depth.');
        var y2 = HX.conjugate(s, v.Q, v.y1), loss = HX.energy(s, v.Q, v.y1) - HX.energy(s, v.Q, y2), d = span(v.y1 * 0.4, HX.criticalDepth(s, v.Q) * 0.99, 25);
        return { out: [['Froude number F₁', F, ''], ['Depth after the jump', y2, 'm'], ['Energy head lost', loss, 'm'], ['Share of energy lost', loss / HX.energy(s, v.Q, v.y1) * 100, '%'], ['Power dissipated', 1000 * g * v.Q * loss / 1000, 'kW'], ['Jump length (about 6 × y₂)', 6 * y2, 'm']],
          note: 'Type: ' + (F < 1.7 ? 'undular' : F < 2.5 ? 'weak' : F < 4.5 ? 'oscillating (avoid in design)' : F < 9 ? 'steady' : 'strong'),
          plots: [chartOf('Depth after the jump against depth before', d, [{ name: 'y₂', values: d.map(function (y) { return HX.conjugate(s, v.Q, y); }) }], 'm', 'depth before (m)')] };
      } },
    { name: '5. Oblique jump',
      theory: 'When a wall turns inward in <b>supercritical</b> flow, a standing wave forms at an angle β to the incoming flow. Only the velocity normal to the wave changes. For one wall deflection there is a weak and a strong solution; channels normally show the weak one.',
      formulas: ['y₂/y₁ = (√(1 + 8 F₁² sin²β) − 1) / 2', 'tan θ = tan β (R − 3) / (2 tan²β + R − 1), R = √(1 + 8 F₁² sin²β)'],
      inputs: [['y1', 'Approach depth (m)', 0.5], ['V1', 'Approach velocity (m/s)', 9], ['theta', 'Wall deflection θ (degrees)', 10]],
      solve: function (v) {
        var F = v.V1 / Math.sqrt(g * v.y1), rad = Math.PI / 180;
        need(F > 1, 'The approach flow must be supercritical.');
        function theta(b) { var R = Math.sqrt(1 + 8 * F * F * Math.pow(Math.sin(b), 2)), t = Math.tan(b); return Math.atan(t * (R - 3) / (2 * t * t + R - 1)); }
        var min = Math.asin(1 / F), best = min, i, b;
        for (i = 0; i <= 2000; i++) { b = min + (Math.PI / 2 - min) * i / 2000; if (theta(b) > theta(best)) best = b; }
        need(v.theta > 0 && v.theta * rad <= theta(best), 'No attached wave for this deflection. The largest is ' + fmt(theta(best) / rad) + '°.');
        var beta = HX.bisect(function (x) { return theta(x) - v.theta * rad; }, min * 1.00001, best), R = Math.sqrt(1 + 8 * F * F * Math.pow(Math.sin(beta), 2));
        var y2 = v.y1 * (R - 1) / 2, V2 = v.V1 * Math.cos(beta) / Math.cos(beta - v.theta * rad), xs = span(min * 1.001, Math.PI / 2 * 0.999, 40);
        return { out: [['Froude number F₁', F, ''], ['Wave angle β', beta / rad, '°'], ['Depth behind the wave', y2, 'm'], ['Velocity behind the wave', V2, 'm/s'], ['Froude number F₂', V2 / Math.sqrt(g * y2), ''], ['Largest possible deflection', theta(best) / rad, '°']],
          plots: [chartOf('Deflection against wave angle', xs.map(function (x) { return x / rad; }), [{ name: 'θ', values: xs.map(function (x) { return theta(x) / rad; }) }], 'degrees', 'wave angle β (°)')] };
      } },
    { name: '6. Spatially varied flow',
      theory: 'Discharge changes along the channel. <b>Increasing</b> flow (side-channel spillway, roof gutter): the entering water has no downstream momentum, which doubles the momentum term. <b>Decreasing</b> flow (side weir): water leaves as it goes. Both are integrated here from the downstream end.',
      formulas: ['Inflow: dy/dx = (S₀ − S_f − 2 Q q / (g A²)) / (1 − Fr²)', 'Side weir: dQ/dx = −(2/3) C_d √(2g) (y − p)^1.5'],
      inputs: [['type', 'Case', 'in', [['in', 'Side-channel spillway (inflow)'], ['out', 'Side weir (outflow)']]], ['b', 'Channel width (m)', 5], ['n', 'Manning n', 0.015], ['S', 'Bed slope', 0.002], ['L', 'Length (m)', 40],
        ['q', 'Inflow per metre (m²/s, spillway case)', 1], ['Qend', 'Discharge at downstream end (m³/s)', 40], ['yend', 'Depth at downstream end (m)', 3], ['p', 'Side weir crest height (m)', 2.5], ['Cd', 'Side weir coefficient', 0.6]],
      solve: function (v) {
        var s = { shape: 'rect', b: v.b, z: 0 }, inflow = v.type === 'in', Qend = inflow ? v.q * v.L : v.Qend;
        need(v.b > 0 && v.n > 0 && v.L > 0 && v.yend > 0 && Qend > 0, 'Width, length, depth and discharge must be above zero.');
        var yc = HX.criticalDepth(s, Qend);
        need(v.yend > yc * 1.01, 'The downstream depth must be above the critical depth (' + fmt(yc) + ' m).');
        var pts = HX.spatially(s, v.n, v.S, v.L, Qend, v.yend, inflow ? function () { return v.q; } : function (y) { return y > v.p ? -2 / 3 * v.Cd * Math.sqrt(2 * g) * Math.pow(y - v.p, 1.5) : 0; }, 200);
        var xs = pts.map(function (p) { return p.x; }), at = span(xs[0], v.L, 50);
        return { out: [['Depth at upstream end', pts[0].y, 'm'], ['Discharge at upstream end', pts[0].Q, 'm³/s'], [inflow ? 'Total inflow' : 'Spilled over the side weir', inflow ? Qend - pts[0].Q : pts[0].Q - Qend, 'm³/s'], ['Depth at downstream end', v.yend, 'm']],
          plots: [chartOf('Depth along the channel', at, [{ name: 'Depth', values: resample(xs, pts.map(function (p) { return p.y; }), at) }], 'm', 'distance (m)'),
            chartOf('Discharge along the channel', at, [{ name: 'Discharge', values: resample(xs, pts.map(function (p) { return p.Q; }), at) }], 'm³/s', 'distance (m)')],
          table: { head: ['x (m)', 'Depth (m)', 'Discharge (m³/s)'], rows: thin(pts, 15).map(function (p) { return [p.x, p.y, p.Q]; }) } };
      } },
    { name: '7. Waves and surges',
      theory: 'A small disturbance travels at the <b>celerity</b> c = √(g D) relative to the water. A sudden gate closure sends a <b>positive surge</b> (a moving jump) upstream; a sudden opening sends a negative wave. This solves the surge in a rectangular channel.',
      formulas: ['c = √(g A / T)', '(V₁ + w) y₁ = (V₂ + w) y₂', '(V₁ + w)² = g y₂ (y₁ + y₂) / (2 y₁)'],
      inputs: [['y1', 'Initial depth (m)', 2], ['V1', 'Initial velocity (m/s)', 1.5], ['V2', 'Velocity at the gate after the change (m/s)', 0]],
      solve: function (v) {
        need(v.y1 > 0 && v.V1 >= 0 && v.V2 >= 0 && v.V1 !== v.V2, 'Depth must be positive and the two velocities different.');
        var r = HX.surge(v.y1, v.V1, v.V2), c = Math.sqrt(g * v.y1), xs = span(0, Math.max(v.V1 * 0.999, v.V1), 25);
        return { out: [['Wave celerity √(g y)', c, 'm/s'], ['Depth after the change', r.y2, 'm'], ['Surge height', r.height, 'm'], ['Wave speed upstream', r.speed, 'm/s'], ['Froude number of the flow', v.V1 / c, '']],
          note: r.height > 0 ? 'Positive surge: allow freeboard for this height.' : 'Negative wave: the front spreads out as it moves; the speed shown is its approximate mean.',
          plots: [chartOf('Surge height against final velocity', xs, [{ name: 'Height', values: xs.map(function (x) { return x === v.V1 ? 0 : HX.surge(v.y1, v.V1, x).height; }) }], 'm', 'velocity after closing (m/s)')] };
      } },
    { name: '8. Dam break (Saint-Venant equations)',
      theory: 'Unsteady open-channel flow obeys the <b>Saint-Venant equations</b>. For a dam that vanishes on a flat, frictionless bed there are exact answers: Ritter for a dry bed, Stoker for a wet bed. Comparing two explicit finite-difference schemes with them shows numerical smearing (Lax) and sharper but wiggle-prone fronts (MacCormack).',
      formulas: ['∂h/∂t + ∂(hu)/∂x = 0', '∂(hu)/∂t + ∂(hu² + g h²/2)/∂x = g h (S₀ − S_f)', 'Stability: Courant number (|u| + √(gh)) Δt/Δx ≤ 1'],
      inputs: [['h0', 'Water depth behind the dam (m)', 10], ['hd', 'Depth downstream (0 = dry, m)', 2], ['t', 'Time after failure (s)', 20], ['N', 'Grid cells', 200]],
      solve: function (v) {
        var N = Math.round(v.N);
        need(v.h0 > v.hd && v.hd >= 0 && v.t > 0 && v.t <= 600 && N >= 40 && N <= 600, 'Depth behind must exceed downstream; time up to 600 s; cells 40 to 600.');
        var half = 2.4 * Math.sqrt(g * v.h0) * v.t, lax = HX.damNumeric(v.h0, v.hd, v.t, half, N, 'lax'), mac = HX.damNumeric(v.h0, v.hd, v.t, half, N, 'maccormack');
        var at = span(lax.x[0], lax.x[N - 1], 100), exact = at.map(function (x) { return HX.damExact(v.h0, v.hd, v.t, x); });
        function error(r) { return r.x.reduce(function (s, x, i) { return s + Math.abs(r.h[i] - HX.damExact(v.h0, v.hd, v.t, x)); }, 0) / r.x.length; }
        return { out: [['Depth at the dam site (exact)', HX.damExact(v.h0, v.hd, v.t, 0), 'm'], ['Mean error, Lax', error(lax), 'm'], ['Mean error, MacCormack', error(mac), 'm'], ['Wave speed in still water', Math.sqrt(g * v.h0), 'm/s']],
          plots: [chartOf('Water depth after the break', at, [{ name: 'Exact', values: exact, color: 2 }, { name: 'Lax', values: resample(lax.x, lax.h, at) }, { name: 'MacCormack', values: resample(mac.x, mac.h, at), color: 3 }], 'm', 'distance from dam (m)')] };
      } },
    { name: '9. Flood routing (kinematic wave)',
      theory: 'On steep channels friction and gravity dominate, and the momentum equation reduces to uniform flow: the <b>kinematic wave</b>. In the non-linear form deeper water travels faster, so the flood front steepens; the linear form moves the wave at one speed. Here it is solved by an explicit upwind scheme.',
      formulas: ['∂A/∂t + ∂Q/∂x = 0, Q = α A^(5/3)', 'Wave celerity c = dQ/dA = (5/3) V'],
      inputs: [['b', 'Channel width (m)', 50], ['n', 'Manning n', 0.035], ['S', 'Bed slope', 0.005], ['L', 'Reach length (km)', 20], ['base', 'Base flow (m³/s)', 50], ['peak', 'Peak flow (m³/s)', 500], ['tp', 'Time to peak (h)', 3], ['tb', 'Flood duration (h)', 9]],
      solve: function (v) {
        need(v.b > 0 && v.n > 0 && v.S > 0 && v.L > 0 && v.base > 0 && v.peak > v.base && v.tp > 0 && v.tb > v.tp, 'Check that peak exceeds base flow and the times are in order.');
        var non = HX.kinematic(v.b, v.n, v.S, v.L * 1000, v.base, v.peak, v.tp * 3600, v.tb * 3600, false), lin = HX.kinematic(v.b, v.n, v.S, v.L * 1000, v.base, v.peak, v.tp * 3600, v.tb * 3600, true);
        var at = span(0, non.time[non.time.length - 1] / 3600, 80), hours = non.time.map(function (t) { return t / 3600; });
        var out = Math.max.apply(null, non.outflow), when = hours[non.outflow.indexOf(out)];
        return { out: [['Peak at the downstream end', out, 'm³/s'], ['Time of that peak', when, 'h'], ['Travel time of the peak', when - v.tp, 'h'], ['Wave celerity', non.celerity, 'm/s']],
          plots: [chartOf('Flood hydrographs', at, [{ name: 'Inflow', values: resample(hours, non.inflow, at), color: 2 }, { name: 'Outflow, non-linear', values: resample(hours, non.outflow, at) }, { name: 'Outflow, linear', values: resample(lin.time.map(function (t) { return t / 3600; }), lin.outflow, at), color: 3 }], 'm³/s', 'time (h)')] };
      } },
    { name: '10. Pipe flow and losses',
      theory: 'Head is lost along a pipe by wall friction and at fittings. The friction factor depends on the <b>Reynolds number</b> and relative roughness: 64/Re in laminar flow, the Colebrook-White equation in turbulent flow.',
      formulas: ['h_f = f (L/D) V²/2g', '1/√f = −2 log(k/3.7D + 2.51/(Re √f))', 'Minor loss h_m = K V²/2g'],
      inputs: [['find', 'Find', 'h', [['h', 'Head loss from discharge'], ['Q', 'Discharge from available head']]], ['Q', 'Discharge (m³/s)', 0.5], ['h', 'Available head (m)', 10], ['D', 'Diameter (m)', 0.6], ['L', 'Length (m)', 500], ['ks', 'Roughness k (mm)', 0.15], ['K', 'Sum of minor loss coefficients', 3], ['nu', 'Viscosity (×10⁻⁶ m²/s)', 1.1]],
      solve: function (v) {
        need(v.D > 0 && v.L > 0 && v.ks >= 0 && v.nu > 0, 'Diameter, length and viscosity must be above zero.');
        need(v.find === 'h' ? v.Q > 0 : v.h > 0, 'Enter the discharge or head.');
        var ks = v.ks / 1000, nu = v.nu * 1e-6, Q = v.find === 'h' ? v.Q : HX.pipeFlow(v.h, v.D, v.L, ks, v.K, nu), r = HX.pipe(Q, v.D, v.L, ks, v.K, nu);
        var qs = span(Q * 0.1, Q * 2, 25), re = [4000, 1e4, 3e4, 1e5, 3e5, 1e6, 3e6, 1e7, 3e7];
        return { out: [['Discharge', Q, 'm³/s'], ['Total head loss', r.h, 'm'], ['Friction loss', r.hf, 'm'], ['Minor losses', r.hm, 'm'], ['Velocity', r.V, 'm/s'], ['Reynolds number', r.Re, ''], ['Friction factor', r.f, '']],
          note: r.Re < 2300 ? 'Laminar flow.' : r.Re < 4000 ? 'Transition range: results are uncertain.' : 'Turbulent flow.',
          plots: [chartOf('System curve', qs, [{ name: 'Head loss', values: qs.map(function (q) { return HX.pipe(q, v.D, v.L, ks, v.K, nu).h; }) }], 'm', 'discharge (m³/s)'),
            { title: 'Friction factor against Reynolds number', x: re.map(function (x) { return x.toExponential(0); }), series: [{ name: 'f', values: re.map(function (x) { return HX.friction(x, ks / v.D); }) }], unit: '', xLabel: 'Reynolds number' }] };
      } },
    { name: '11. Pipes in series and parallel',
      theory: 'In <b>series</b> the same discharge passes both pipes and the losses add. In <b>parallel</b> both branches lose the same head and the discharge divides between them.',
      formulas: ['Series: h = h₁ + h₂', 'Parallel: h₁ = h₂, Q = Q₁ + Q₂'],
      inputs: [['Q', 'Total discharge (m³/s)', 0.8], ['D1', 'Pipe 1 diameter (m)', 0.6], ['L1', 'Pipe 1 length (m)', 600], ['D2', 'Pipe 2 diameter (m)', 0.4], ['L2', 'Pipe 2 length (m)', 600], ['ks', 'Roughness k (mm)', 0.15]],
      solve: function (v) {
        need(v.Q > 0 && v.D1 > 0 && v.D2 > 0 && v.L1 > 0 && v.L2 > 0, 'All values must be above zero.');
        var ks = v.ks / 1000, nu = 1.1e-6;
        function h(q, D, L) { return HX.pipe(q, D, L, ks, 0, nu).h; }
        var q1 = HX.bisect(function (q) { return h(q, v.D1, v.L1) - h(v.Q - q, v.D2, v.L2); }, 1e-8, v.Q - 1e-8), qs = span(v.Q * 0.1, v.Q * 1.6, 20);
        return { out: [['Series: total head loss', h(v.Q, v.D1, v.L1) + h(v.Q, v.D2, v.L2), 'm'], ['Parallel: head loss', h(q1, v.D1, v.L1), 'm'], ['Parallel: flow in pipe 1', q1, 'm³/s'], ['Parallel: flow in pipe 2', v.Q - q1, 'm³/s']],
          plots: [chartOf('Head loss against discharge', qs, [{ name: 'Series', values: qs.map(function (q) { return h(q, v.D1, v.L1) + h(q, v.D2, v.L2); }) }, { name: 'Parallel', values: qs.map(function (q) { var a = HX.bisect(function (x) { return h(x, v.D1, v.L1) - h(q - x, v.D2, v.L2); }, 1e-8, q - 1e-8); return h(a, v.D1, v.L1); }), color: 2 }], 'm', 'discharge (m³/s)')] };
      } },
    { name: '12. Water hammer',
      theory: 'Closing a valve quickly stops a moving water column and sends a pressure wave up the pipe at speed <b>a</b>. If closure is faster than 2L/a the full Joukowsky rise occurs. The pipe here runs from a reservoir to a valve and is solved by the <b>method of characteristics</b>.',
      formulas: ['a = √((K/ρ) / (1 + K D / (E e)))', 'Joukowsky ΔH = a ΔV / g', 'Critical closure time T_c = 2L/a'],
      inputs: [['H0', 'Reservoir head above valve (m)', 150], ['L', 'Pipe length (m)', 600], ['D', 'Diameter (m)', 2], ['e', 'Wall thickness (mm)', 20], ['E', 'Pipe modulus E (GPa)', 200], ['f', 'Friction factor', 0.015], ['Q0', 'Initial discharge (m³/s)', 8], ['Tc', 'Valve closing time (s)', 5], ['dur', 'Time to simulate (s)', 20]],
      solve: function (v) {
        need(v.H0 > 0 && v.L > 0 && v.D > 0 && v.e > 0 && v.E > 0 && v.Q0 > 0 && v.Tc >= 0 && v.dur > 0 && v.dur <= 200, 'Check the pipe values; simulate up to 200 s.');
        var r = HX.hammer(v.H0, v.L, v.D, v.e / 1000, v.E * 1e9, 2.2e9, v.f, v.Q0, v.Tc, v.dur);
        need(r, 'Friction uses up all the head. Reduce the discharge or length.');
        var at = span(0, r.time[r.time.length - 1], 160), tcr = 2 * v.L / r.a;
        return { out: [['Wave speed', r.a, 'm/s'], ['Critical time 2L/a', tcr, 's'], ['Highest head at valve', r.max, 'm'], ['Lowest head at valve', r.min, 'm'], ['Joukowsky rise (instant closure)', r.a * r.V0 / g, 'm'], ['Rise in this run', r.max - r.steady, 'm']],
          note: (v.Tc <= tcr ? 'Rapid closure: the full pressure rise can develop.' : 'Slow closure: reflections reduce the rise.') + (r.min < -10 ? ' ⚠️ Head falls below vapour pressure: water column separation would occur.' : ''),
          plots: [chartOf('Pressure head against time', at, [{ name: 'At the valve', values: resample(r.time, r.valve, at) }, { name: 'Mid-pipe', values: resample(r.time, r.middle, at), color: 2 }], 'm', 'time (s)')] };
      } },
    { name: '13. Surge tank oscillation',
      theory: 'After a load change the water in the headrace tunnel cannot stop at once, so the level in the <b>surge tank</b> swings. Friction damps the swing. The two equations are solved with a fourth-order Runge-Kutta method.',
      formulas: ['(L / g A_t) dQ/dt = −z − c Q|Q|', 'A_s dz/dt = Q − Q_turbine', 'Thoma area A_th = L A_t / (2 g β H)'],
      inputs: [['L', 'Tunnel length (m)', 3500], ['Dt', 'Tunnel diameter (m)', 5], ['Ds', 'Tank diameter (m)', 10], ['hf', 'Tunnel friction loss at full flow (m)', 8], ['Q0', 'Turbine flow before (m³/s)', 40], ['Q1', 'Turbine flow after (m³/s)', 0], ['H', 'Net head on turbine (m)', 190], ['dur', 'Time to simulate (s)', 900]],
      solve: function (v) {
        need(v.L > 0 && v.Dt > 0 && v.Ds > 0 && v.hf >= 0 && v.Q0 > 0 && v.Q1 >= 0 && v.H > 0 && v.dur > 0 && v.dur <= 20000, 'Check the values.');
        var At = Math.PI * v.Dt * v.Dt / 4, As = Math.PI * v.Ds * v.Ds / 4, r = HX.surgeTank(v.L, At, As, v.hf, v.Q0, v.Q1, v.dur), vel = v.Q0 / At;
        var thoma = v.hf > 0 ? v.L * At / (2 * g * (v.hf / (vel * vel)) * v.H) : NaN, at = span(0, r.time[r.time.length - 1], 150);
        return { out: [['Highest level (above reservoir)', r.max, 'm'], ['Lowest level', r.min, 'm'], ['Period', 2 * Math.PI * Math.sqrt(v.L * As / (g * At)), 's'], ['Frictionless amplitude', Math.abs(v.Q0 - v.Q1) / At * Math.sqrt(v.L * At / (g * As)), 'm'], ['Thoma area', thoma, 'm²'], ['Tank area ÷ Thoma', As / thoma, '']],
          plots: [chartOf('Water level in the tank', at, [{ name: 'Level', values: resample(r.time, r.level, at) }], 'm', 'time (s)')] };
      } },
    { name: '14. Culvert hydraulics',
      theory: 'A culvert is limited either at its entrance (<b>inlet control</b>, acting like a weir or an orifice) or by the whole barrel and tailwater (<b>outlet control</b>). The design headwater is the larger of the two. This is a simplified box-culvert check.',
      formulas: ['Inlet, submerged: Q = C_d B H √(2g (HW − H/2))', 'Outlet: HW = TW + (1 + K_e + 2 g n² L / R^(4/3)) V²/2g − S₀ L'],
      inputs: [['Q', 'Discharge (m³/s)', 12], ['B', 'Barrel width (m)', 2.5], ['H', 'Barrel height (m)', 2], ['L', 'Length (m)', 30], ['S', 'Barrel slope', 0.01], ['n', 'Manning n', 0.015], ['Ke', 'Entrance loss coefficient', 0.5], ['TW', 'Tailwater depth (m)', 1]],
      solve: function (v) {
        need(v.Q > 0 && v.B > 0 && v.H > 0 && v.L > 0 && v.n > 0, 'Values must be above zero.');
        var r = HX.culvert(v.Q, v.B, v.H, v.L, v.S, v.n, v.Ke, v.TW), qs = span(v.Q * 0.1, v.Q * 2, 30);
        return { out: [['Headwater depth', r.HW, 'm'], ['Inlet control gives', r.inlet, 'm'], ['Outlet control gives', r.outlet, 'm'], ['Barrel velocity (full)', r.V, 'm/s'], ['Headwater ÷ height', r.HW / v.H, '']],
          note: r.inlet >= r.outlet ? 'Inlet control governs: improve the entrance to pass more.' : 'Outlet control governs: a larger or smoother barrel helps.',
          plots: [chartOf('Headwater rating', qs, [{ name: 'Inlet control', values: qs.map(function (q) { return HX.culvert(q, v.B, v.H, v.L, v.S, v.n, v.Ke, v.TW).inlet; }) }, { name: 'Outlet control', values: qs.map(function (q) { return HX.culvert(q, v.B, v.H, v.L, v.S, v.n, v.Ke, v.TW).outlet; }), color: 2 }], 'm', 'discharge (m³/s)')] };
      } },
    { name: '15. Dispersion and false diffusion',
      theory: 'A pollutant or sediment cloud is carried by the flow and spreads by diffusion. A <b>first-order upwind</b> scheme adds artificial spreading (false diffusion); a <b>second-order</b> scheme smears much less but can overshoot. Both are compared with the exact Gaussian solution.',
      formulas: ['∂C/∂t + U ∂C/∂x = D ∂²C/∂x²', 'False diffusion D_f ≈ U Δx (1 − Cr) / 2, Cr = U Δt/Δx'],
      inputs: [['U', 'Velocity U (m/s)', 1], ['D', 'Diffusion coefficient D (m²/s)', 0.5], ['L', 'Reach length (m)', 400], ['dx', 'Grid spacing Δx (m)', 4], ['dt', 'Time step Δt (s)', 2], ['t', 'Time (s)', 200], ['s', 'Initial cloud width σ (m)', 10]],
      solve: function (v) {
        need(v.U > 0 && v.D >= 0 && v.L > 0 && v.dx > 0 && v.dt > 0 && v.t > 0 && v.L / v.dx <= 2000 && v.t / v.dt <= 20000, 'Check grid and time step.');
        var cr = v.U * v.dt / v.dx, d = v.D * v.dt / (v.dx * v.dx);
        need(cr <= 1 && cr + 2 * d <= 1.0001, 'Unstable: need U Δt/Δx + 2 D Δt/Δx² ≤ 1 (now ' + fmt(cr + 2 * d) + '). Reduce the time step.');
        var r = HX.transport(v.U, v.D, v.L, v.dx, v.dt, v.t, v.L * 0.15, v.s), at = span(0, v.L, 120);
        return { out: [['Courant number', r.courant, ''], ['Diffusion number', r.diffusion, ''], ['False diffusion (first order)', r.falseD, 'm²/s'], ['Exact peak', Math.max.apply(null, r.exact), ''], ['First-order peak', Math.max.apply(null, r.first), ''], ['Second-order peak', Math.max.apply(null, r.second), '']],
          plots: [chartOf('Concentration along the reach', at, [{ name: 'Exact', values: resample(r.x, r.exact, at), color: 2 }, { name: 'First-order upwind', values: resample(r.x, r.first, at) }, { name: 'Second-order', values: resample(r.x, r.second, at), color: 3 }], 'concentration', 'distance (m)')] };
      } },
    { name: '16. Compound channel (river with flood plains)',
      theory: 'Above bank level a river spreads onto its flood plains, which are shallower and rougher. Treating the whole section as one gives wrong answers, so it is divided into parts whose <b>conveyances</b> are added. The velocity-head coefficient α then rises above 1.',
      formulas: ['K = Σ (1/n_i) A_i R_i^(2/3),  Q = K √S', 'Equivalent n = [Σ P_i n_i^1.5 / ΣP_i]^(2/3)', 'α = Σ(K_i³/A_i²) / (K³/A²)'],
      inputs: [['b', 'Main channel width (m)', 30], ['d', 'Bank height (m)', 3], ['bl', 'Left flood plain width (m)', 60], ['br', 'Right flood plain width (m)', 60], ['nm', 'n of main channel', 0.03], ['nf', 'n of flood plains', 0.06], ['S', 'Bed slope', 0.001], ['y', 'Water depth in main channel (m)', 4.5]],
      solve: function (v) {
        need(v.b > 0 && v.d > 0 && v.y > 0 && v.nm > 0 && v.nf > 0 && v.S > 0, 'Values must be above zero.');
        var r = HX.compound(v.b, v.d, v.bl, v.br, v.nm, v.nf, v.S, v.y), ys = span(0.2, Math.max(v.y, v.d) * 1.6, 40);
        return { out: [['Discharge', r.Q, 'm³/s'], ['Mean velocity', r.V, 'm/s'], ['Share carried by main channel', r.mainShare, '%'], ['Velocity-head coefficient α', r.alpha, ''], ['Equivalent Manning n', r.ne, '']],
          note: v.y > v.d ? 'The river is over its banks.' : 'The flow stays within the main channel.',
          plots: [chartOf('Rating curve with flood plains', ys, [{ name: 'Discharge', values: ys.map(function (y) { return HX.compound(v.b, v.d, v.bl, v.br, v.nm, v.nf, v.S, y).Q; }) }], 'discharge (m³/s)', 'depth (m)')] };
      } },
    { name: '17. Channel design: efficient and stable section',
      theory: 'The <b>most efficient section</b> carries a discharge with the least area and lining. An unlined channel must also be <b>stable</b>: the shear on the bed must stay below the value that moves its grains (Shields).',
      formulas: ['Best rectangle b = 2y; best trapezium: half a hexagon (z = 1/√3)', 'τ₀ = γ R S ≤ τ_c = θ_c (γ_s − γ) d'],
      inputs: [['Q', 'Design discharge (m³/s)', 15], ['n', 'Manning n', 0.022], ['S', 'Bed slope', 0.0005], ['d', 'Bed material size d50 (mm)', 10], ['fb', 'Freeboard (m)', 0.5]],
      solve: function (v) {
        need(v.Q > 0 && v.n > 0 && v.S > 0 && v.d > 0, 'Values must be above zero.');
        var z = 1 / Math.sqrt(3);
        var y = HX.bisect(function (d) { return HX.manningQ({ shape: 'trap', b: 2 * d * (Math.sqrt(1 + z * z) - z), z: z }, d, v.n, v.S) - v.Q; }, 1e-3, 100);
        var b = 2 * y * (Math.sqrt(1 + z * z) - z), yr = HX.bisect(function (d) { return HX.manningQ({ shape: 'rect', b: 2 * d, z: 0 }, d, v.n, v.S) - v.Q; }, 1e-3, 100);
        var q = HX.geom({ shape: 'trap', b: b, z: z }, y), tau = 1000 * g * q.R * v.S, crit = HX.shields(v.d / 1000, 2.65) * 1000 * g * 1.65 * v.d / 1000;
        var slopes = span(v.S * 0.25, v.S * 4, 30);
        return { out: [['Best trapezium: depth', y, 'm'], ['Best trapezium: bed width', b, 'm'], ['Best rectangle: depth', yr, 'm'], ['Best rectangle: width', 2 * yr, 'm'], ['Lined depth with freeboard', y + v.fb, 'm'], ['Bed shear stress', tau, 'N/m²'], ['Critical shear of the bed material', crit, 'N/m²']],
          note: tau <= crit ? '✅ The bed material should stay put in an unlined channel.' : '⚠️ The bed would erode: line the channel, flatten the slope or use coarser material.',
          plots: [chartOf('Bed shear against slope (best trapezium depth)', slopes, [{ name: 'Bed shear', values: slopes.map(function (s) { return 1000 * g * q.R * s; }) }, { name: 'Critical', values: slopes.map(function () { return crit; }), color: 2 }], 'shear stress (N/m²)', 'bed slope (m/m)')] };
      } },
    { name: '18. Sluice gate and weirs',
      theory: 'Gates and weirs control and measure flow. Under a <b>sluice gate</b> the jet contracts and leaves supercritical, usually followed by a jump. A weir’s discharge depends on the head above its crest.',
      formulas: ['Sluice: Q = C_d b a √(2g y₁), contracted depth y₂ = C_c a', 'Sharp-crested: Q = (2/3) C_d √(2g) L H^1.5', 'V-notch: Q = (8/15) C_d √(2g) tan(θ/2) H^2.5'],
      inputs: [['y1', 'Depth upstream of gate (m)', 3], ['a', 'Gate opening (m)', 0.5], ['b', 'Gate width (m)', 4], ['H', 'Head over weir (m)', 0.4], ['L', 'Weir length (m)', 4], ['angle', 'V-notch angle (degrees)', 90]],
      solve: function (v) {
        need(v.y1 > v.a && v.a > 0 && v.b > 0 && v.H > 0 && v.L > 0, 'Upstream depth must exceed the gate opening.');
        var Cc = 0.61, Cd = Cc / Math.sqrt(1 + Cc * v.a / v.y1), Q = Cd * v.b * v.a * Math.sqrt(2 * g * v.y1), y2 = Cc * v.a, F = Q / v.b / y2 / Math.sqrt(g * y2);
        var jump = y2 / 2 * (Math.sqrt(1 + 8 * F * F) - 1), heads = span(0, v.H * 2.5, 30);
        function sharp(h) { return 2 / 3 * 0.62 * Math.sqrt(2 * g) * v.L * Math.pow(h, 1.5); }
        function notch(h) { return 8 / 15 * 0.58 * Math.sqrt(2 * g) * Math.tan(v.angle * Math.PI / 360) * Math.pow(h, 2.5); }
        return { out: [['Gate discharge', Q, 'm³/s'], ['Gate discharge coefficient', Cd, ''], ['Jet depth after contraction', y2, 'm'], ['Froude number of the jet', F, ''], ['Tailwater for a jump at the gate', jump, 'm'], ['Sharp-crested weir', sharp(v.H), 'm³/s'], ['Broad-crested weir (C = 1.7)', 1.7 * v.L * Math.pow(v.H, 1.5), 'm³/s'], ['V-notch', notch(v.H), 'm³/s']],
          plots: [chartOf('Weir ratings', heads, [{ name: 'Sharp-crested', values: heads.map(sharp) }, { name: 'V-notch', values: heads.map(notch), color: 2 }], 'discharge (m³/s)', 'head (m)')] };
      } },
    { name: '19. Channel leaving a reservoir',
      theory: 'The discharge into a channel from a lake is set by both the energy at the entrance and the channel’s slope. On a <b>mild</b> slope the entrance runs at normal depth, so normal-flow and energy equations are solved together. On a <b>steep</b> slope the entrance is critical and the slope no longer matters.',
      formulas: ['Entrance: H = y + Q² / (2 g A²) (1 + K_e)', 'Mild: also Q = (1/n) A R^(2/3) √S', 'Steep: also Fr = 1'],
      inputs: SECTION.concat([['H', 'Lake level above channel entrance bed (m)', 3], ['n', 'Manning n', 0.015], ['S', 'Bed slope', 0.001], ['Ke', 'Entrance loss coefficient', 0.2]]),
      solve: function (v) {
        var s = section(v);
        need(v.H > 0 && v.n > 0 && v.S > 0, 'Values must be above zero.');
        function solveFor(S) {
          function head(y, Q) { var A = HX.geom(s, y).A; return y + (1 + v.Ke) * Q * Q / (2 * g * A * A); }
          var cap = s.shape === 'circle' ? Math.min(v.H, 0.93 * s.D) : v.H;
          var yc = HX.bisect(function (y) { var q = HX.geom(s, y), Q = q.A * Math.sqrt(g * q.A / q.T); return head(y, Q) - v.H; }, 1e-4, cap);
          var qc = HX.geom(s, yc), Qc = qc.A * Math.sqrt(g * qc.A / qc.T), Sc = HX.frictionSlope(s, Qc, yc, v.n);
          if (S >= Sc) return { Q: Qc, y: yc, Sc: Sc, steep: true };
          var y = HX.bisect(function (d) { return head(d, HX.manningQ(s, d, v.n, S)) - v.H; }, 1e-4, cap);
          return { Q: HX.manningQ(s, y, v.n, S), y: y, Sc: Sc, steep: false };
        }
        var r = solveFor(v.S), slopes = span(v.S * 0.1, Math.max(r.Sc * 2, v.S * 2), 30);
        return { out: [['Discharge from the lake', r.Q, 'm³/s'], ['Depth at the entrance', r.y, 'm'], ['Critical slope for this lake level', r.Sc, '']],
          note: r.steep ? 'Steep slope: critical flow at the entrance limits the discharge.' : 'Mild slope: uniform flow forms just after the entrance.',
          plots: [chartOf('Discharge against bed slope', slopes, [{ name: 'Discharge', values: slopes.map(function (x) { return solveFor(x).Q; }) }], 'discharge (m³/s)', 'bed slope (m/m)')] };
      } },
    { name: '20. Reservoir routing (level pool)',
      theory: 'A reservoir stores part of a flood and releases it later. With a flat water surface, storage depends only on level, so <b>inflow minus outflow equals the rate of storage</b>. The outflow here is over an ungated spillway.',
      formulas: ['A_s dh/dt = I(t) − C L h^1.5'],
      inputs: [['area', 'Reservoir surface area (ha)', 150], ['L', 'Spillway length (m)', 40], ['C', 'Spillway coefficient', 2], ['base', 'Base inflow (m³/s)', 50], ['peak', 'Flood peak (m³/s)', 800], ['tp', 'Time to peak (h)', 6], ['tb', 'Flood duration (h)', 18]],
      solve: function (v) {
        need(v.area > 0 && v.L > 0 && v.C > 0 && v.peak > v.base && v.base >= 0 && v.tp > 0 && v.tb > v.tp, 'Check areas, spillway and flood values.');
        var h0 = Math.pow(v.base / (v.C * v.L), 2 / 3), r = HX.reservoir(v.area * 1e4, v.L, v.C, v.peak, v.tp * 3600, v.tb * 3600, v.base, h0);
        var out = Math.max.apply(null, r.outflow), hours = r.time.map(function (t) { return t / 3600; }), at = span(0, hours[hours.length - 1], 80);
        return { out: [['Outflow peak', out, 'm³/s'], ['Flood peak reduced by', (1 - out / v.peak) * 100, '%'], ['Delay of the peak', hours[r.outflow.indexOf(out)] - v.tp, 'h'], ['Highest water above crest', Math.max.apply(null, r.level), 'm']],
          plots: [chartOf('Inflow and outflow', at, [{ name: 'Inflow', values: resample(hours, r.inflow, at), color: 2 }, { name: 'Outflow', values: resample(hours, r.outflow, at) }], 'discharge (m³/s)', 'time (h)'),
            chartOf('Water above the crest', at, [{ name: 'Level', values: resample(hours, r.level, at) }], 'height (m)', 'time (h)')] };
      } },
    { name: '21. River routing: Muskingum-Cunge and implicit scheme',
      theory: '<b>Muskingum-Cunge</b> takes the routing constants from the channel itself and behaves like a diffusion wave. The <b>Preissmann scheme</b> solves the full Saint-Venant equations implicitly, with Newton iteration, so large time steps stay stable. The downstream boundary is uniform flow.',
      formulas: ['K = Δx/c,  X = ½ (1 − q / (S₀ c Δx))', 'Preissmann: values weighted by θ between time levels (0.55 to 1)'],
      inputs: [['b', 'Channel width (m)', 50], ['n', 'Manning n', 0.035], ['S', 'Bed slope', 0.0008], ['L', 'Reach length (km)', 30], ['base', 'Base flow (m³/s)', 100], ['peak', 'Peak flow (m³/s)', 600], ['tp', 'Time to peak (h)', 6], ['tb', 'Flood duration (h)', 18], ['theta', 'Preissmann θ', 0.65]],
      solve: function (v) {
        need(v.b > 0 && v.n > 0 && v.S > 0 && v.L > 0 && v.base > 0 && v.peak > v.base && v.tp > 0 && v.tb > v.tp && v.theta >= 0.5 && v.theta <= 1, 'Check the values; θ between 0.5 and 1.');
        var mc = HX.cunge(v.b, v.n, v.S, v.L * 1000, v.base, v.peak, v.tp * 3600, v.tb * 3600, 10), pr = HX.preissmann(v.b, v.n, v.S, v.L * 1000, v.base, v.peak, v.tp * 3600, v.tb * 3600, 15, v.theta);
        need(pr, 'The implicit solution did not converge for these values.');
        function peakOf(r) { var q = Math.max.apply(null, r.outflow); return { q: q, t: r.time[r.outflow.indexOf(q)] / 3600 }; }
        var a = peakOf(mc), b = peakOf(pr), th = pr.time.map(function (t) { return t / 3600; }), at = span(0, th[th.length - 1], 80);
        return { out: [['Outflow peak, full equations', b.q, 'm³/s'], ['Time of that peak', b.t, 'h'], ['Outflow peak, Muskingum-Cunge', a.q, 'm³/s'], ['Time of that peak', a.t, 'h'], ['Largest upstream depth', Math.max.apply(null, pr.upstreamDepth), 'm'], ['Wave celerity', mc.celerity, 'm/s']],
          plots: [chartOf('Hydrographs at the downstream end', at, [{ name: 'Inflow', values: resample(th, pr.inflow, at), color: 2 }, { name: 'Preissmann', values: resample(th, pr.outflow, at) }, { name: 'Muskingum-Cunge', values: resample(mc.time.map(function (t) { return t / 3600; }), mc.outflow, at), color: 3 }], 'discharge (m³/s)', 'time (h)'),
            chartOf('Water depth', at, [{ name: 'Upstream end', values: resample(th, pr.upstreamDepth, at) }, { name: 'Middle', values: resample(th, pr.midDepth, at), color: 2 }], 'depth (m)', 'time (h)')] };
      } },
    { name: '22. Sediment: settling, threshold and bed load',
      theory: 'A grain starts to move when the flow’s shear exceeds the <b>Shields</b> threshold. Above it, grains roll along the bed (<b>bed load</b>) or, when the shear velocity is large compared with the fall velocity, travel in suspension.',
      formulas: ['θ = τ₀ / ((ρ_s − ρ) g d)', 'Meyer-Peter and Müller: q_b / √((s − 1) g d³) = 8 (θ − 0.047)^1.5', 'Rouse number w / (κ u*)'],
      inputs: [['d', 'Grain size d (mm)', 2], ['h', 'Flow depth (m)', 2], ['S', 'Bed slope', 0.002], ['b', 'River width (m)', 40], ['s', 'Specific gravity of grains', 2.65]],
      solve: function (v) {
        need(v.d > 0 && v.h > 0 && v.S > 0 && v.b > 0 && v.s > 1, 'Values must be above zero.');
        var d = v.d / 1000, R = v.b * v.h / (v.b + 2 * v.h), tau = 1000 * g * R * v.S, theta = tau / (1000 * (v.s - 1) * g * d), crit = HX.shields(d, v.s), w = HX.fallVelocity(d, v.s), u = Math.sqrt(tau / 1000);
        function load(slope) { var t = 1000 * g * R * slope / (1000 * (v.s - 1) * g * d); return t > 0.047 ? 8 * Math.pow(t - 0.047, 1.5) * Math.sqrt((v.s - 1) * g * d * d * d) : 0; }
        var qb = load(v.S), slopes = span(0, v.S * 3, 30), rouse = w / (0.41 * u);
        return { out: [['Fall velocity', w, 'm/s'], ['Shields number', theta, ''], ['Critical Shields number', crit, ''], ['Bed load', qb * v.b * v.s * 1000 * 86400 / 1000, 't/day'], ['Shear velocity', u, 'm/s'], ['Rouse number', rouse, '']],
          note: theta <= crit ? 'The grains do not move.' : rouse < 1.2 ? 'Moving, mostly as suspended load.' : rouse < 2.5 ? 'Moving, partly suspended.' : 'Moving mainly along the bed.',
          plots: [chartOf('Bed load against slope', slopes, [{ name: 'Bed load', values: slopes.map(function (x) { return load(x) * v.b * v.s * 86400; }) }], 'bed load (t/day)', 'bed slope (m/m)')] };
      } }
  ];

  var XT = window.HXTRA;
  PARTS = XT.only || PARTS.concat(XT.more);
  /* on a lesson's own page the topic comes from the page, and choosing another opens its page */
  var urlList = document.getElementById('lesson-urls'), urls = urlList ? JSON.parse(urlList.textContent) : null;
  var asked = root.getAttribute('data-part');
  var part = Math.max(0, Math.min(PARTS.length - 1, asked === null ? T.store.get(XT.key || 'hydraulics-part', 0) : +asked)), kept = {}, timer = null;
  function open(next) {
    if (urls && urls[next]) { location.href = urls[next]; return false; }
    part = next;
    return true;
  }

  function $(id) { return document.getElementById(id); }
  function values() {
    if (!kept[part]) { kept[part] = {}; PARTS[part].inputs.forEach(function (i) { kept[part][i[0]] = i[2]; }); }
    return kept[part];
  }
  /* the lesson's own video card, taken from the page before the calculator redraws it */
  var clip = root.querySelector('.lesson .yt-lite'), watch = clip && clip.closest('.tcard');
  function frame() {
    T.store.set(XT.key || 'hydraulics-part', part);
    var p = PARTS[part], v = values();
    root.innerHTML = '<div class="hd-parts"><label>Topic<select class="tinput" id="hx-part">' + PARTS.map(function (x, i) { return '<option value="' + i + '"' + (i === part ? ' selected' : '') + '>' + x.name + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="tcard hd-lesson"><p>' + p.theory + '</p>' + p.formulas.map(function (f) { return '<p class="hd-eq">' + f + '</p>'; }).join('') + '</div>' +
      '<div class="tcard"><h2>Calculate</h2><div class="tgrid">' + p.inputs.map(function (i) {
        if (i[3]) return '<label>' + i[1] + '<select class="tinput" data-in="' + i[0] + '">' + i[3].map(function (o) { return '<option value="' + o[0] + '"' + (v[i[0]] === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
        if (i[4] === 'text') return '<label class="hx-wide">' + i[1] + '<input class="tinput" type="text" data-in="' + i[0] + '" value="' + String(v[i[0]]).replace(/[&<>"]/g, '') + '"></label>';
        return '<label>' + i[1] + '<input class="tinput" type="number" step="any" data-in="' + i[0] + '" value="' + v[i[0]] + '"></label>';
      }).join('') + '</div><button class="tbtn" type="button" id="hx-reset">Reset to the example</button></div>' + (ASK[topic(part)] ? '<div class="tcard" id="hx-practice"></div>' : '') + '<div id="hx-out" aria-live="polite"></div>' +
      (tip(part) ? '<div class="tcard hx-try"><h2>💡 Try this</h2><p>' + tip(part) + '</p></div>' : '') +
      '<div class="hd-move"><button class="tbtn" type="button" id="hx-prev"' + (part === 0 ? ' disabled' : '') + '>← Previous topic</button><button class="tbtn" type="button" id="hx-next"' + (part === PARTS.length - 1 ? ' disabled' : '') + '>Next topic →</button></div>' +
      '<details class="tcard hx-refs"><summary>📚 References and further study</summary>' + XT.references.map(function (g) { return '<h3>' + g[0] + '</h3><ul><li>' + g[1].join('</li><li>') + '</li></ul>'; }).join('') + '</details>';
    if (watch) root.querySelector('.hd-lesson').after(watch);
    solve();
    practice();
  }
  function tip(i) { return (XT.extra[i] && XT.extra[i].tips) || PARTS[i].tips || ''; }
  /* drawing, worked steps and animation for the topics that have them */
  function extras(out) {
    var x = XT.extra[part] || PARTS[part];
    if (!x.draw && !x.anim && !x.steps) return;
    var v = values(), html = '', anim = null;
    try {
      if (x.draw) { var d = x.draw(v); if (d) html += '<div class="tcard"><h2>Picture</h2>' + d + '</div>'; }
      if (x.anim) {
        anim = x.anim(v);
        if (anim) html += '<div class="tcard"><h2>' + anim.title + '</h2><div class="hd-parts"><button class="tbtn tbtn--primary" type="button" id="hx-play">▶ Play</button><input type="range" id="hx-time" min="0" max="' + (anim.frames.length - 1) + '" value="0" aria-label="Time"><span id="hx-label"></span></div><div id="hx-frame"></div></div>';
      }
      if (x.steps) html += '<details class="tcard" open><summary><b>🧮 Worked calculation, step by step</b></summary><ol class="hx-steps"><li>' + x.steps(v).join('</li><li>') + '</li></ol></details>';
    } catch (e) { return; }
    out.insertAdjacentHTML('afterbegin', html);
    if (!anim) return;
    /* one fixed scale for the whole animation */
    var all = [];
    anim.frames.forEach(function (f) { (f.series || []).forEach(function (s) { all = all.concat(s.values); }); });
    var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
    function show(i) {
      var f = anim.frames[i];
      $('hx-time').value = i; $('hx-label').textContent = f.label;
      if (f.svg) $('hx-frame').innerHTML = f.svg;
      else chart($('hx-frame'), { title: anim.title, x: anim.x.map(String), series: f.series, unit: anim.unit, xLabel: anim.xLabel, marks: [{ value: hi, label: '' }, { value: Math.min(0, lo), label: '' }] });
    }
    $('hx-time').oninput = function () { stop(); show(+this.value); };
    $('hx-play').onclick = function () {
      if (timer) { stop(); return; }
      var i = +$('hx-time').value >= anim.frames.length - 1 ? 0 : +$('hx-time').value;
      this.textContent = '⏸ Pause';
      timer = setInterval(function () {
        if (!$('hx-time') || i >= anim.frames.length) { stop(); return; }
        show(i++);
      }, 220);
    };
    show(0);
  }
  /* ---- practice questions, and links that carry the values ---- */
  /* only results a student can work out by hand, by the start of their label */
  var ASK = {
    'Uniform and critical flow': ['Normal depth', 'Critical depth', 'Velocity', 'Froude', 'Bed shear'],
    'Specific energy and specific force': ['Specific energy', 'Alternate', 'Critical depth', 'Minimum energy', 'Conjugate', 'Depth over'],
    'Hydraulic jump (rapidly varied flow)': ['Froude', 'Depth after', 'Energy head lost', 'Power'],
    'Oblique jump': ['Froude number F₁', 'Wave angle', 'Depth behind'],
    'Waves and surges': ['Wave celerity', 'Depth after', 'Surge height', 'Wave speed'],
    'Pipe flow and losses': ['Total head loss', 'Friction loss', 'Velocity', 'Reynolds'],
    'Pipes in series and parallel': ['Series', 'Parallel: head', 'Parallel: flow in pipe 1'],
    'Water hammer': ['Wave speed', 'Critical time', 'Joukowsky'],
    'Surge tank oscillation': ['Period', 'Frictionless amplitude', 'Thoma area'],
    'Compound channel (river with flood plains)': ['Discharge', 'Mean velocity', 'Share carried'],
    'Channel design: efficient and stable section': ['Best trapezium', 'Best rectangle'],
    'Sluice gate and weirs': ['Gate discharge', 'Sharp-crested', 'Broad-crested', 'V-notch', 'Tailwater'],
    'Sediment: settling, threshold and bed load': ['Shields number', 'Shear velocity', 'Rouse'],
    'Pipe network (Hardy Cross)': ['A to B', 'A to C', 'B to C'],
    'Pump and system curve': ['Operating discharge', 'Operating head', 'Shaft power', 'NPSH'],
    'Boundary layer on a flat plate': ['Reynolds', 'Layer thickness', 'Wall shear'],
    'Infiltration: Green-Ampt': ['Time to ponding', 'Water infiltrated', 'Rate at the end', 'Runoff'],
    'Philip and Horton infiltration compared': ['Philip rate', 'Philip total', 'Horton rate', 'Horton total'],
    'Rainfall excess: the φ index': ['φ index'],
    'Unit hydrograph from a storm': ['Direct runoff depth', 'Peak of unit'],
    'Design flood by convolution': ['Peak flood', 'Flood volume'],
    'Snyder’s synthetic unit hydrograph': ['Basin lag', 'Storm duration', 'Peak'],
    'Nash’s cascade of reservoirs': ['Time to peak', 'Lag'],
    'Time-area and Clark routing': ['Peak without', 'Routing coefficient', 'Peak after'],
    'Convex channel routing': ['Outflow peak'],
    'Baseflow separation (digital filters)': ['Baseflow index'],
    'Economic tunnel diameter': ['Best tunnel diameter', 'Head lost', 'Water speed'],
    'Penstock wall thickness': ['Pipe diameter', 'Thickness for pressure', 'Wall thickness', 'Design pressure'],
    'Rock cover for a pressure tunnel': ['Rock cover needed'],
    'Gravity dam stability': ['Sliding safety', 'Overturning safety'],
    'Rockfill dam section and volume': ['Base width', 'Cross-section area', 'Rockfill volume'],
    'Heat in mass concrete': ['Temperature rise', 'Peak temperature'],
    'Generator speed and size': ['Number of poles', 'Speed the generator', 'Rated power'],
    'Transmission line loss and voltage': ['Current', 'Power lost', 'Share of the power', 'Voltage drop'],
    'Turbine setting and cavitation': ['Air pressure head', 'Highest safe setting'],
    'Flood risk over a project’s life': ['Chance of at least one', 'Return period needed'],
    'Seasonal energy and firm power': ['Energy in a year'],
    'Tunnel construction time': ['Time to excavate', 'Total time', 'Progress of each face'],
    'Rock excavated: volume, trucks and spoil': ['Volume dug', 'Loose volume', 'Truck loads'],
    'Rock mass quality (Q system)': ['Q value', 'Block size'],
    'Side intake orifice': ['Orifice width', 'Flood flow entering'],
    'Trash rack and its head loss': ['Head lost through', 'Gross rack area'],
    'Settling basin (Vetter)': ['Plan area', 'Length'],
    'Forebay tank and submergence': ['Pipe velocity', 'Submergence needed', 'Storage volume'],
    'Weir flood level and ogee shape': ['Head over the crest'],
    'Stilling basin below a spillway': ['Jet depth', 'Conjugate depth', 'Basin length'],
    'Seepage under a weir (Lane)': ['Weighted creep length', 'Creep ratio'],
    'Anchor block at a penstock bend': ['Thrust', 'Block volume'],
    'Freeboard of a dam: wind waves': ['Wave height', 'Freeboard needed'],
    'Choosing Manning’s n (Cowan)': ['Manning’s n', 'Discharge'],
    'Sizing a micro-hydro scheme for a village': ['Power', 'Households'],
    'Gravel trap': ['Trap width', 'Time a grain'],
    'Canal spillway': ['Flow to spill', 'Spillway length'],
    'Penstock diameter for small hydro': ['Diameter needed', 'Water speed', 'Net head'],
    'Penstock support pier spacing': ['Weight of pipe', 'Longest span'],
    'Turbine choice by specific speed': ['Specific speed', 'Typical Francis'],
    'Retaining wall stability': ['Earth push', 'Sliding safety', 'Overturning safety'],
    'Slope stability: the infinite slope': ['Safety factor now', 'Safety factor if dry'],
    'Seepage through an earth dam': ['Seepage for the whole', 'Average hydraulic'],
    'Floods in a Nepal river with no gauge (WECS/DHM)': ['Flood for the chosen', '2 year flood', '100 year flood'],
    'Flow duration curve with no gauge (WECS/DHM)': ['Q40', 'Q95'],
    'Monthly flows with no gauge (WECS/DHM)': ['March', 'July', 'Mean of the year'],
    'Monthly flows from one measurement (MIP)': ['April flow', 'August', 'Mean of the year'],
    'Headrace canal and its seepage': ['Water depth', 'Water speed', 'Seepage loss'],
    'Power and energy from head and flow': ['Net head', 'Power', 'Energy in a year'],
    'Installed capacity from a flow duration curve': ['Installed capacity'],
    'Load curve, load factor and plant factor': ['Load factor', 'Plant factor', 'Average load'],
    'Reservoir size by the sequent peak method': ['Storage needed', 'Monthly demand'],
    'Reservoir operation month by month': ['Water spilled', 'Total shortage'],
    'Reservoir sedimentation and useful life': ['Trap efficiency', 'Storage lost'],
    'Daily pondage for peaking': ['Peak flow', 'Pond volume', 'Peak power'],
    'Trench (bottom) intake': ['Rack length for clean', 'Rack length to build'],
    'Water force on a gate and the hoist': ['Water force', 'Force needed'],
    'Riprap: stone size to resist flowing water': ['Median stone'],
    'Head loss budget and net head': ['Friction loss', 'Net head'],
    'Stress in a concrete tunnel lining': ['Hoop tension', 'Head at which'],
    'Surge tank size (Thoma)': ['Thoma area', 'Tank diameter'],
    'Sizing a Pelton wheel': ['Jet speed', 'Jet diameter', 'Wheel pitch'],
    'Francis and Kaplan runner size and the draft tube': ['Specific speed', 'Runner diameter', 'Head recovered'],
    'Turbine model tests and affinity laws': ['Prototype speed', 'Prototype flow', 'Prototype power'],
    'Is the project worth it? NPV, IRR and benefit-cost': ['Net benefit', 'Net present value'],
    'Loan repayment and debt cover': ['Yearly payment', 'Coverage ratio'],
    'Pumped storage: a water battery': ['Energy given back', 'Energy used to pump'],
    'Steel liner and rock sharing the pressure': ['Pressure carried by the steel', 'Hoop stress'],
    'Buckling of a steel liner under outside water': ['Buckling pressure', 'Thickness needed'],
    'Temperature movement and expansion joints': ['Free movement', 'Stress if', 'Force on'],
    'Combined stresses in a penstock shell': ['Hoop stress', 'Equivalent stress'],
    'Forces on a radial (Tainter) gate': ['Horizontal force', 'Resultant'],
    'Tunnel shape and size': ['Flow area', 'Circular diameter'],
    'Friction when the floor and walls differ': ['Head loss'],
    'Rock load and steel rib supports (Terzaghi)': ['Rock load height', 'Pressure on', 'Thrust'],
    'Rock bolt length and spacing': ['Bolt length', 'Bolt spacing'],
    'First estimate of concrete lining': ['Lining thickness', 'Neat concrete'],
    'Lining squeezed by outside water': ['Compression at'],
    'Concrete plug in a tunnel': ['Water force', 'Length needed'],
    "Uplift pressure under a gravity dam": ["Pressure head at the drains", "Uplift force per metre of dam"],
    "Stresses at the base of a dam (middle third)": ["Position of the resultant from the toe", "Eccentricity"],
    "Silt pressure against a dam": ["Extra push from the silt", "Water push"],
    "Earthquake push of the reservoir (Westergaard)": ["Extra pressure at the base", "Extra force per metre"],
    "Floor length by Bligh’s creep theory": ["Creep length required", "Given by the cutoffs"],
    "Thickness of an apron against uplift": ["Thickness for balance", "Thickness to build"],
    "Scour depth at a structure (Lacey)": ["Regime scour depth R", "Design scour depth below flood level"],
    "How wide should a weir be? (Lacey waterway)": ["Lacey waterway", "Flow per metre of the proposed weir"],
    "A drowned weir (Villemonte)": ["Flow if the weir were free", "Flow when drowned"],
    "Cavitation index on a spillway chute": ["Atmospheric pressure head", "Velocity head"],
    "Siphon spillway": ["Discharge", "Speed in the throat"],
    "Morning glory (shaft) spillway": ["Crest length", "Discharge"],
    "Flip bucket: jet throw and scour": ["Jet throw (no air resistance)", "Highest point above the lip"],
    "Number of spillway gates (the N − 1 rule)": ["Flow through one gate", "Total flow with all open"],
    "Under-sluice flushing flow": ["Discharge", "Speed through the sluice"],
    "Pool-and-weir fish pass": ["Speed at each drop", "Turbulence in each pool"],
    "Time to empty a reservoir through the bottom outlet": ["Flow at the start", "Flow at the end"],
    "Filter material for an earth dam (Terzaghi)": ["Smallest D15 allowed", "Largest D15 allowed"],
    "Flood from a dam break (Froehlich)": ["Estimated peak outflow", "Time to empty at half that rate"],
    "Rock mass strength (Hoek–Brown)": ["Rock mass compressive strength", "Share of the core strength"],
    "Deformation modulus of a rock mass": ["Rock mass modulus", "With careful blasting (D = 0)"],
    "Stress already in the mountain": ["Vertical stress", "Horizontal stress"],
    "Stress around a round tunnel (Kirsch)": ["Greatest hoop stress", "Least hoop stress"],
    "Squeezing ground (Hoek and Marinos)": ["Overburden stress", "Expected strain"],
    "Rock burst risk": ["Wall stress"],
    "Plastic zone around a tunnel": ["Rock mass strength", "Support pressure that keeps it elastic"],
    "What can a shotcrete ring carry?": ["Ultimate support pressure", "Working support pressure"],
    "Anchorage length of a grouted bolt": ["Anchorage length needed", "Yield load of the bar"],
    "A falling wedge in the roof": ["Weight of the wedge", "Bolt length at the highest point"],
    "Grout quantity for pre-injection": ["Ring volume per metre", "Grout needed"],
    "Water flowing into a tunnel (Goodman)": ["Inflow per 100 m", "Total inflow"],
    "Can an unlined tunnel hold the pressure?": ["Water pressure", "Highest safe head"],
    "Rock trap in an unlined tunnel": ["Flow area", "Water depth"],
    "Air vent behind a tunnel gate": ["Water flow", "Air demand"],
    "Capacity of a free-flow tailrace tunnel": ["Flow area", "Hydraulic radius"],
    "Loose rock moved along a tunnel floor": ["Shear stress on the floor", "Largest stone that moves"],
    "Filling a pressure tunnel safely": ["Water volume", "Time needed by the flow"],
    "Drill and blast cycle and advance rate": ["Cycle time", "Advance per round"],
    "Explosive for one blast round": ["Rock per round (solid)", "Explosive per round"],
    "Blast vibration near houses": ["Peak particle velocity", "Largest safe charge per delay"],
    "Fresh air at the tunnel face": ["For people", "For diesel engines"],
    "Pumping water out of a tunnel": ["Pump power", "Energy used"],
    "Adits and the number of faces": ["Time with these adits", "Time from the two portals only"],
    "Tunnel boring machine or drill and blast?": ["Drill and blast time", "TBM time"],
    "Trucks needed to clear one round": ["Loose volume", "Truck cycle"],
    "Tunnel cost and time with uncertain rock": ["Poor rock share", "Expected cost"],
    "Reading tunnel convergence measurements": ["Expected final convergence", "Time constant"],
    "Contact and consolidation grouting": ["Total drilling", "Cement"],
    "Choosing the allowable steel stress": ["From yield", "From tensile"],
    "Thrust block bearing on soil": ["Thrust at the bend", "Thrust at a dead end"],
    "Thrust at a reducer": ["Pressure thrust", "Momentum part"],
    "Length of restrained joints at a bend": ["Restrained length each side", "Pressure force along the pipe"],
    "Head loss at a Y branch (bifurcation)": ["Speed in main pipe", "Speed in each branch"],
    "Reinforcing an opening in a penstock": ["Area removed", "Spare in the shell"],
    "Bolts for a penstock flange or manhole cover": ["Pressure force on the cover", "Capacity of one bolt"],
    "Friction forces on piers and the anchor": ["Vertical-plane load on each pier", "Friction at each pier"],
    "Stiffener rings against outside pressure": ["Buckling pressure with rings", "Buckling pressure without rings"],
    "Air valve size for draining a penstock": ["Air speed through the valve", "Opening area"],
    "Filling a penstock through the bypass": ["Water volume", "Filling flow"],
    "Safe valve closing time": ["Wave return time 2L/a", "Pressure rise (Michaud)"],
    "Pressure wave speed and Joukowsky rise": ["Wave speed", "Head rise if stopped suddenly"],
    "Corrosion and remaining life of a penstock": ["Rate of loss", "Thickness required"],
    "Pressure rating of HDPE pipe": ["Wall thickness", "Pressure rating"],
    "Stoplog beam for maintenance closure": ["Load on the log", "Bending moment"],
    "Spacing the girders of a vertical gate": ["Depth of girder 1", "Depth of girder 2"],
    "Skin plate thickness of a gate": ["Water pressure", "Thickness for stress"],
    "Wheel loads on a fixed wheel gate": ["Water force on the gate", "Design load per wheel"],
    "Hoist motor power for a gate": ["Lifting force", "Motor power"],
    "Powerhouse crane: capacity and hoist motor": ["Rating with margin", "Hoist motor power", "Time for one lift"],
    "Powerhouse floor level above the flood": ["Flood depth", "Flood water level", "Water speed", "Powerhouse floor level"],
    "Water starting time and governor stability": ["Speed in the tunnel", "Water starting time", "Ratio"],
    "Flywheel effect and speed rise on load rejection": ["Inertia constant", "Speed rise", "Highest speed"],
    "Powerhouse ventilation and cooling air": ["Air flow needed", "Air changes per hour", "Fan power"],
    "Drainage sump and pumps for an underground powerhouse": ["Time to fill", "Pump starts per hour", "Pump power"],
    "Transformer size and losses": ["MVA needed", "Losses at full output", "Energy lost in a year"],
    "Lined canal: best section, speed and freeboard": ["Water depth", "Bottom width", "Water speed"],
    "Inverted siphon: head lost under a stream": ["Pipe diameter", "Total head loss"],
    "Sluice gate discharge: free and submerged": ["Free-flow discharge", "Contracted depth", "Depth needed to drown"],
    "Flushing a settling basin": ["Flushing time", "Water used", "Speed in the flushing channel"],
    "River diversion tunnel and cofferdam": ["Speed in the tunnel", "Head needed above", "Cofferdam crest level"],
    "Earth dam: crest width, slopes and volume": ["Crest width", "Base width", "Volume of fill"],
    "Evaporation loss from a reservoir": ["Evaporation from the lake", "Volume evaporated", "Energy lost"],
    "Environmental flow: the Tennant method": ["Release in the dry months", "Release in the wet months", "Energy lost in a year"],
    "Peak flood from a small catchment (rational method)": ["Time of concentration", "Rain rate", "Peak flood"],
    "Bed load in a river (Meyer-Peter and Müller)": ["Bed shear stress", "Shields number", "Bed load, whole width"],
    "Penstock over a ridge: is the pressure still positive?": ["Water speed", "Pressure head at the crest"],
    "Reservoir level–volume curve from two points": ["Shape exponent", "Volume at full supply", "Live storage"],
    "Net head when the tailwater rises in a flood": ["Net head in the dry season", "Net head in the flood", "Power lost in the flood"],
    'Flood frequency with your own data': ['Gumbel', 'Normal', 'Log-normal'],
    'Finite differences and order of accuracy': ['Forward', 'Central', 'Second derivative'],
    'Grid convergence: how far can you trust the answer?': ['Observed order', 'Extrapolated', 'GCI, fine']
  };
  var quiz = null;
  function topic(i) { return PARTS[i].name.replace(/^\d+\.\s*/, ''); }
  function askable(r) {
    var wanted = ASK[topic(part)] || [];
    return r.out.filter(function (o) {
      var number = typeof o[1] === 'string' ? Number(o[1]) : o[1];
      return isFinite(number) && Math.abs(number) > 1e-6 && wanted.some(function (w) { return o[0].indexOf(w) === 0; });
    });
  }
  /* the example with its measured values moved by up to a fifth */
  function vary() {
    var p = PARTS[part], attempt, i;
    for (attempt = 0; attempt < 40; attempt++) {
      var v = {};
      for (i = 0; i < p.inputs.length; i++) {
        var spec = p.inputs[i], value = spec[2];
        if (!spec[3] && spec[4] !== 'text' && value !== 0 && !/number|cells|grid|points|θ|ratio|time to simulate/i.test(spec[1])) {
          value = Number((value * (0.8 + 0.4 * Math.random())).toPrecision(value >= 100 ? 3 : 2));
        }
        v[spec[0]] = value;
      }
      try {
        var options = askable(p.solve(v));
        if (options.length) return { values: v, label: options[Math.floor(Math.random() * options.length)][0] };
      } catch (e) { /* those values are outside the method: try others */ }
    }
    return null;
  }
  function link(ask) {
    var v = values(), q = new URLSearchParams();
    if (!urls) q.set('t', part);
    PARTS[part].inputs.forEach(function (i) { if (v[i[0]] !== i[2]) q.set('v.' + i[0], v[i[0]]); });
    if (ask) q.set('ask', ask);
    return location.origin + location.pathname + (q.toString() ? '?' + q : '');
  }
  /* values arriving in the address are accepted only as plain numbers, listed choices or lists of numbers */
  function fromLink() {
    var q = new URLSearchParams(location.search), t = Number(q.get('t'));
    if (asked === null && q.has('t') && PARTS[t]) part = t;
    var v = values(), changed = false;
    PARTS[part].inputs.forEach(function (i) {
      var given = q.get('v.' + i[0]);
      if (given === null || given.length > 2000) return;
      if (i[3]) { if (i[3].some(function (o) { return o[0] === given; })) { v[i[0]] = given; changed = true; } }
      else if (i[4] === 'text') { if (/^[\d\s.,;eE+\-]+$/.test(given)) { v[i[0]] = given; changed = true; } }
      else if (given.trim() !== '' && isFinite(Number(given))) { v[i[0]] = Number(given); changed = true; }
    });
    if (q.has('practice') && ASK[topic(part)]) { var first = vary(); if (first) { kept[part] = first.values; v = values(); quiz = { label: first.label }; changed = true; } }
    var ask = q.get('ask');
    if (ask) try { if (askable(PARTS[part].solve(v)).some(function (o) { return o[0] === ask; })) quiz = { label: ask }; } catch (e) { /* ignore a bad link */ }
    return changed;
  }
  function copy(text, done) {
    navigator.clipboard.writeText(text).then(function () { done.textContent = 'Link copied'; }, function () { done.textContent = text; });
  }
  function practice() {
    var box = $('hx-practice');
    if (!box) return;
    var out = $('hx-out');
    if (!quiz) {
      out.hidden = false;
      box.innerHTML = '<h2>✏️ Practice</h2><p>Get new values, work it out yourself, then check your answer.</p><div class="lesson-tools"><button class="tbtn tbtn--primary" type="button" id="hx-quiz">Give me a question</button><button class="tbtn" type="button" id="hx-link">Copy a link to these values</button><span class="thint" id="hx-said" aria-live="polite"></span></div>';
      return;
    }
    out.hidden = true;
    var unit = '';
    try { PARTS[part].solve(values()).out.forEach(function (o) { if (o[0] === quiz.label) unit = o[2] || ''; }); } catch (e) { /* shown by solve() */ }
    box.innerHTML = '<h2>✏️ Question</h2><p>Using the values above, find: <b></b></p><div class="lesson-tools"><input class="tinput" type="number" step="any" id="hx-answer" aria-label="Your answer"><span></span><button class="tbtn tbtn--primary" type="button" id="hx-check">Check</button><button class="tbtn" type="button" id="hx-show">Show the solution</button></div><p id="hx-verdict" aria-live="polite"></p><div class="lesson-tools"><button class="tbtn" type="button" id="hx-quiz">Another question</button><button class="tbtn" type="button" id="hx-link">Copy this question for students</button><span class="thint" id="hx-said" aria-live="polite"></span></div>';
    box.querySelector('b').textContent = quiz.label;
    box.querySelector('.lesson-tools span').textContent = unit;
  }
  function reveal() {
    $('hx-out').hidden = false;
    solve();
  }
  /* what the visitor has practised, kept on this device so the lesson list can suggest what to revise */
  function remember(ok) {
    if (!urls) return;
    try {
      var all = JSON.parse(localStorage.getItem('ysn:prac') || '{}'), k = location.pathname, r = all[k] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++; r.t = Date.now(); all[k] = r;
      localStorage.setItem('ysn:prac', JSON.stringify(all));
    } catch (e) { /* private mode: nothing is kept */ }
  }
  function check() {
    var given = Number($('hx-answer').value), say = $('hx-verdict'), right = NaN;
    if ($('hx-answer').value.trim() === '' || !isFinite(given)) { say.textContent = 'Type a number first.'; return; }
    PARTS[part].solve(values()).out.forEach(function (o) { if (o[0] === quiz.label) right = Number(o[1]); });
    var off = Math.abs(given - right), ok = off <= Math.max(0.03 * Math.abs(right), Math.abs(right) < 1 ? 0.005 : 0);
    remember(ok);
    say.textContent = ok ? '✅ Correct. The calculator gets ' + Number(right.toPrecision(4)) + '.' : '❌ Not yet. ' + (off <= 0.1 * Math.abs(right) ? 'You are close: check rounding and units.' : 'Check the formula and the units, then try again.');
    if (ok) reveal();
  }
  root.addEventListener('click', function (e) {
    if (e.target.id === 'hx-quiz') {
      var next = vary();
      if (!next) return;
      kept[part] = next.values; quiz = { label: next.label }; stop(); frame(); $('hx-practice').scrollIntoView({ block: 'center' });
    } else if (e.target.id === 'hx-check') check();
    else if (e.target.id === 'hx-show') { var v = $('hx-verdict'); PARTS[part].solve(values()).out.forEach(function (o) { if (o[0] === quiz.label) v.textContent = 'Answer: ' + Number(Number(o[1]).toPrecision(4)) + '. The full solution is below.'; }); reveal(); }
    else if (e.target.id === 'hx-link') copy(link(quiz && quiz.label), $('hx-said'));
  });
  root.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'hx-answer') check(); });
  function stop() { if (timer) clearInterval(timer); timer = null; if ($('hx-play')) $('hx-play').textContent = '▶ Play'; }
  function solve() {
    var out = $('hx-out'), r;
    stop();
    try { r = PARTS[part].solve(values()); }
    catch (e) { out.innerHTML = '<div class="tcard"><p></p></div>'; out.querySelector('p').textContent = e.message || 'Check the inputs.'; return; }
    out.innerHTML = '<div class="hl-tiles">' + r.out.map(function (o) {
      return '<div><span>' + o[0] + '</span><b>' + (typeof o[1] === 'string' ? o[1] : isFinite(o[1]) ? (o[1] !== 0 && Math.abs(o[1]) < 0.01 ? o[1].toPrecision(3) : fmt(o[1])) + ' ' + o[2] : '–') + '</b></div>';
    }).join('') + '</div>' + (r.note ? '<div class="tcard"><p>' + r.note + '</p></div>' : '') +
      (r.plots || []).map(function (p, i) { return '<div class="tcard"><h2>' + p.title + '</h2><div id="hx-plot' + i + '"></div></div>'; }).join('') +
      (r.table ? '<div class="tcard"><h2>Table</h2><div class="hl-scroll"><table><thead><tr>' + r.table.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        r.table.rows.map(function (row) { return '<tr>' + row.map(function (c) { return '<td>' + (typeof c === 'string' ? c : Math.round(c * 1000) / 1000) + '</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div><button class="tbtn" type="button" id="hx-csv">Download CSV</button></div>' : '');
    (r.plots || []).forEach(function (p, i) { chart($('hx-plot' + i), p); });
    extras(out);
    if (r.table) $('hx-csv').onclick = function () {
      var url = URL.createObjectURL(new Blob([[r.table.head.join(',')].concat(r.table.rows.map(function (x) { return x.join(','); })).join('\r\n')], { type: 'text/csv' })), a = document.createElement('a');
      a.href = url; a.download = 'hydraulics.csv'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    };
  }
  root.addEventListener('change', function (e) {
    if (e.target.id === 'hx-part') { quiz = null; if (open(+e.target.value)) frame(); return; }
    if (e.target.id === 'hx-answer') return;
    var key = e.target.getAttribute('data-in');
    if (!key) return;
    if (e.target.tagName === 'SELECT' || e.target.type === 'text') values()[key] = e.target.value;
    else { var n = T.num(e.target.value); if (!isFinite(n)) return; values()[key] = n; }
    solve();
    if (quiz) { quiz = null; practice(); }
  });
  root.addEventListener('click', function (e) {
    if (e.target.id === 'hx-reset') { delete kept[part]; quiz = null; frame(); }
    else if (e.target.id === 'hx-prev' || e.target.id === 'hx-next') { quiz = null; stop(); if (open(part + (e.target.id === 'hx-next' ? 1 : -1))) { frame(); root.scrollIntoView(); } }
  });
  fromLink();
  frame();
})();
