/* Hydrology lessons: theory, calculator, worked steps, graphs and animations. Sets window.HXTRA.only, which hydraulics.js displays.
 * Standard textbook methods; the example numbers are made up for teaching.
 */
(function () {
  var g = 9.81;
  var NL = window.NL, need = NL.need, span = NL.span, lab = NL.lab, nums = NL.nums, sum = NL.sum, mean = NL.mean, sd = NL.sd, chartOf = NL.chartOf, bisect = NL.bisect;
  function n(v, d) { return !isFinite(v) ? '–' : Number(v.toFixed(d === undefined ? (Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 1 ? 2 : 4) : d)).toLocaleString('en-US', { maximumFractionDigits: 6 }); }
  function gamma(x) {
    if (x < 0.5) return Math.PI / (Math.sin(Math.PI * x) * gamma(1 - x));
    var c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7], a = c[0], i, t;
    x -= 1; t = x + 7.5;
    for (i = 1; i < 9; i++) a += c[i] / (x + i);
    return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a;
  }
  /* standard normal value exceeded once in T */
  function normalK(T) {
    if (T === 2) return 0;
    var t = Math.sqrt(-2 * Math.log(1 / T));
    return t - (2.515517 + 0.802853 * t + 0.010328 * t * t) / (1 + 1.432788 * t + 0.189269 * t * t + 0.001308 * t * t * t);
  }
  function skew(a) { var m = mean(a), s = sd(a), k = a.length; return s ? k * a.reduce(function (x, v) { return x + Math.pow((v - m) / s, 3); }, 0) / ((k - 1) * (k - 2)) : 0; }
  function pearsonK(T, g1) { var z = normalK(T); return Math.abs(g1) < 0.01 ? z : 2 / g1 * (Math.pow(1 + g1 * z / 6 - g1 * g1 / 36, 3) - 1); }

  /* Green-Ampt with a steady rainfall: cumulative infiltration F (cm) at time t (h) */
  function greenAmpt(K, psi, dTheta, i, t) {
    var M = psi * dTheta;
    if (i <= K) return { F: i * t, f: i, tp: Infinity };
    var Fp = K * M / (i - K), tp = Fp / i;
    if (t <= tp) return { F: i * t, f: i, tp: tp };
    var F = bisect(function (x) { return x - Fp - M * Math.log((M + x) / (M + Fp)) - K * (t - tp); }, Fp, Fp + i * (t - tp) + 1e-9);
    return { F: F, f: K * (1 + M / F), tp: tp };
  }

  var PARTS = [
    { name: '1. Infiltration: Green-Ampt',
      theory: 'Rain soaks into soil as a <b>wetting front</b> moves down. At first the soil takes all the rain; once the surface saturates (<b>ponding</b>) the intake rate falls towards the saturated conductivity K, and the extra rain runs off.',
      formulas: ['f = K (1 + ψ Δθ / F)', 'Ponding time t_p = K ψ Δθ / (i (i − K))'],
      inputs: [['K', 'Saturated conductivity K (cm/h)', 1.09], ['psi', 'Suction head ψ (cm)', 11], ['dTheta', 'Moisture deficit Δθ', 0.29], ['i', 'Rainfall intensity (cm/h)', 4], ['t', 'Storm duration (h)', 3]],
      solve: function (v) {
        need(v.K > 0 && v.psi > 0 && v.dTheta > 0 && v.dTheta < 1 && v.i > 0 && v.t > 0, 'Check the soil values and the storm.');
        var r = greenAmpt(v.K, v.psi, v.dTheta, v.i, v.t), ts = span(v.t / 60, v.t, 59);
        return { out: [['Time to ponding', r.tp === Infinity ? 'never' : r.tp, 'h'], ['Water infiltrated', r.F, 'cm'], ['Rate at the end', r.f, 'cm/h'], ['Rain fallen', v.i * v.t, 'cm'], ['Runoff', Math.max(0, v.i * v.t - r.F), 'cm']],
          note: r.tp === Infinity ? 'The rain is weaker than the soil can take: no runoff.' : '',
          plots: [chartOf('Infiltration rate', ts, [{ name: 'Soil intake', values: ts.map(function (t) { return greenAmpt(v.K, v.psi, v.dTheta, v.i, t).f; }) }, { name: 'Rainfall', values: ts.map(function () { return v.i; }), color: 2 }], 'rate (cm/h)', 'time (h)'),
            chartOf('Cumulative depth', ts, [{ name: 'Infiltrated', values: ts.map(function (t) { return greenAmpt(v.K, v.psi, v.dTheta, v.i, t).F; }) }, { name: 'Rain', values: ts.map(function (t) { return v.i * t; }), color: 2 }], 'depth (cm)', 'time (h)')] };
      },
      steps: function (v) {
        var r = greenAmpt(v.K, v.psi, v.dTheta, v.i, v.t), M = v.psi * v.dTheta;
        if (r.tp === Infinity) return ['Rain intensity ' + v.i + ' cm/h is below K, so all of it infiltrates.'];
        return ['ψΔθ = ' + v.psi + ' × ' + v.dTheta + ' = ' + n(M) + ' cm.', 'Ponding when f equals the rain rate: F_p = Kψ Δθ/(i − K) = ' + n(v.K * M / (v.i - v.K)) + ' cm, at t_p = F_p / i = ' + n(r.tp) + ' h.',
          'After ponding solve F − F_p − ψΔθ ln((ψΔθ + F)/(ψΔθ + F_p)) = K (t − t_p) by trial: F = ' + n(r.F) + ' cm.', 'Rate at that time f = K(1 + ψΔθ/F) = ' + n(r.f) + ' cm/h. Runoff = rain − F.'];
      },
      tips: 'Try a clay (K = 0.05, ψ = 30). How much sooner does water pond?' },
    { name: '2. Philip and Horton infiltration compared',
      theory: 'Two other common descriptions of the falling intake rate. <b>Philip</b> splits it into a suction part that fades as 1/√t and a steady gravity part; <b>Horton</b> uses an exponential decay fitted to field tests.',
      formulas: ['Philip: f = ½ S t^(−½) + K,  F = S √t + K t', 'Horton: f = f_c + (f₀ − f_c) e^(−kt)'],
      inputs: [['S', 'Sorptivity S (cm/h^½)', 3], ['K', 'Philip K (cm/h)', 0.8], ['f0', 'Horton f₀ (cm/h)', 7], ['fc', 'Horton f_c (cm/h)', 0.8], ['k', 'Horton k (1/h)', 1.5], ['t', 'Time (h)', 3]],
      solve: function (v) {
        need(v.S >= 0 && v.K >= 0 && v.k > 0 && v.t > 0, 'Values must be positive.');
        var ts = span(v.t / 60, v.t, 59);
        function ph(t) { return 0.5 * v.S / Math.sqrt(t) + v.K; }
        function ho(t) { return v.fc + (v.f0 - v.fc) * Math.exp(-v.k * t); }
        return { out: [['Philip rate at t', ph(v.t), 'cm/h'], ['Philip total', v.S * Math.sqrt(v.t) + v.K * v.t, 'cm'], ['Horton rate at t', ho(v.t), 'cm/h'], ['Horton total', v.fc * v.t + (v.f0 - v.fc) * (1 - Math.exp(-v.k * v.t)) / v.k, 'cm']],
          plots: [chartOf('Infiltration rate', ts, [{ name: 'Philip', values: ts.map(ph) }, { name: 'Horton', values: ts.map(ho), color: 2 }], 'rate (cm/h)', 'time (h)')] };
      } },
    { name: '3. Rainfall excess: the φ index',
      theory: 'To turn a storm into a flood we need the part that runs off. The <b>φ index</b> is a constant loss rate chosen so that the rain above it equals the measured direct runoff.',
      formulas: ['Σ max(P_i − φ Δt, 0) = direct runoff depth'],
      inputs: [['rain', 'Rain in each time step (mm)', '6, 14, 28, 20, 9, 3', null, 'text'], ['dt', 'Time step (h)', 1], ['runoff', 'Measured direct runoff (mm)', 38]],
      solve: function (v) {
        var p = nums(v.rain, 2), total = sum(p);
        need(v.dt > 0 && v.runoff > 0 && v.runoff < total, 'Runoff must be positive and less than the total rain (' + n(total) + ' mm).');
        function excess(loss) { return p.map(function (x) { return Math.max(0, x - loss); }); }
        var loss = bisect(function (l) { return v.runoff - sum(excess(l)); }, 0, Math.max.apply(null, p)), e = excess(loss);
        return { out: [['φ index', loss / v.dt, 'mm/h'], ['Total rain', total, 'mm'], ['Losses', total - v.runoff, 'mm'], ['Duration of excess rain', e.filter(function (x) { return x > 1e-9; }).length * v.dt, 'h']],
          plots: [{ title: 'Rain and rainfall excess', x: p.map(function (x, i) { return String((i + 1) * v.dt); }), series: [{ name: 'Rain', values: p, kind: 'bar', color: 2 }, { name: 'Excess', values: e, kind: 'bar' }], unit: 'depth (mm)', xLabel: 'time (h)' }],
          table: { head: ['Step', 'Rain (mm)', 'Excess (mm)'], rows: p.map(function (x, i) { return [i + 1, x, e[i]]; }) } };
      },
      steps: function (v) {
        var p = nums(v.rain, 2), loss = bisect(function (l) { return v.runoff - sum(p.map(function (x) { return Math.max(0, x - l); })); }, 0, Math.max.apply(null, p));
        return ['Total rain = ' + n(sum(p)) + ' mm, direct runoff = ' + v.runoff + ' mm.', 'Guess a loss per step, subtract it from every step (never below zero) and add what is left.', 'The loss that leaves exactly ' + v.runoff + ' mm is ' + n(loss) + ' mm per step, so φ = ' + n(loss / v.dt) + ' mm/h.'];
      } },
    { name: '4. Monthly water balance (Thornthwaite)',
      theory: 'Month by month, rain either evaporates, refills the soil or runs off. <b>Potential</b> evapotranspiration comes from temperature and day length; <b>actual</b> evapotranspiration is limited when the soil dries.',
      formulas: ['PET = 16 (L/12)(N/30)(10 T / I)^a  (mm)', 'I = Σ (T/5)^1.514', 'Surplus appears only when the soil store is full'],
      inputs: [['P', 'Monthly rain, Jan–Dec (mm)', '15, 20, 35, 60, 120, 260, 380, 340, 200, 60, 10, 12', null, 'text'], ['T', 'Monthly mean temperature (°C)', '10, 13, 17, 21, 23, 24, 24, 24, 23, 20, 15, 11', null, 'text'], ['lat', 'Latitude (°)', 27.7], ['cap', 'Soil water capacity (mm)', 150]],
      solve: function (v) {
        var P = nums(v.P, 12).slice(0, 12), T = nums(v.T, 12).slice(0, 12);
        need(v.cap > 0 && Math.abs(v.lat) < 66, 'Check latitude and soil capacity.');
        var I = sum(T.map(function (t) { return t > 0 ? Math.pow(t / 5, 1.514) : 0; })), a = 6.75e-7 * Math.pow(I, 3) - 7.71e-5 * I * I + 1.792e-2 * I + 0.49239;
        var days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        var PET = T.map(function (t, m) {
          var J = Math.round(30.42 * m + 15), d = 0.409 * Math.sin(2 * Math.PI * J / 365 - 1.39), N = 24 / Math.PI * Math.acos(-Math.tan(v.lat * Math.PI / 180) * Math.tan(d));
          return t > 0 && I > 0 ? 16 * (N / 12) * (days[m] / 30) * Math.pow(10 * t / I, a) : 0;
        });
        var soil = v.cap / 2, AET = [], surplus = [], store = [], year, m;
        for (year = 0; year < 3; year++) for (m = 0; m < 12; m++) {
          var water = P[m] - PET[m], before = soil, extra = 0;
          if (water >= 0) { soil += water; if (soil > v.cap) { extra = soil - v.cap; soil = v.cap; } AET[m] = PET[m]; }
          else { soil = before * Math.exp(water / v.cap); AET[m] = P[m] + before - soil; }
          surplus[m] = extra; store[m] = soil;
        }
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return { out: [['Rain a year', sum(P), 'mm'], ['Potential evapotranspiration', sum(PET), 'mm'], ['Actual evapotranspiration', sum(AET), 'mm'], ['Water surplus (runoff)', sum(surplus), 'mm'], ['Soil deficit', sum(PET) - sum(AET), 'mm']],
          plots: [{ title: 'Rain and evapotranspiration', x: months, series: [{ name: 'Rain', values: P, kind: 'bar' }, { name: 'Potential ET', values: PET, kind: 'bar', color: 2 }, { name: 'Actual ET', values: AET, kind: 'bar', color: 3 }], unit: 'depth (mm)' },
            { title: 'Soil store and surplus', x: months, series: [{ name: 'Soil water', values: store }, { name: 'Surplus', values: surplus, color: 2 }], unit: 'depth (mm)' }],
          table: { head: ['Month', 'Rain', 'PET', 'AET', 'Soil', 'Surplus'], rows: months.map(function (mm, i) { return [mm, P[i], PET[i], AET[i], store[i], surplus[i]]; }) } };
      },
      tips: 'Halve the soil capacity. Which months now run short of water?' },
    { name: '5. Tank model',
      theory: 'A catchment pictured as <b>tanks with holes</b>: rain fills the upper tank, side holes release quick and delayed flow, and a bottom hole feeds a lower tank that supplies baseflow. Sugawara’s idea, here with two tanks.',
      formulas: ['Side outlet q = a × (storage − outlet height)', 'Bottom outlet z = b × storage'],
      inputs: [['rain', 'Daily rain (mm)', '0,5,40,60,20,0,0,10,0,0,35,5,0,0,0,0,0,0,0,0', null, 'text'], ['a1', 'Upper side coefficient (1/day)', 0.3], ['h1', 'Height of upper side outlet (mm)', 20], ['b1', 'Infiltration coefficient (1/day)', 0.2], ['a2', 'Baseflow coefficient (1/day)', 0.05], ['A', 'Catchment area (km²)', 50]],
      solve: function (v) {
        var r = tank(v);
        var xs = r.q.map(function (q, i) { return i + 1; }), flow = r.q.map(function (q) { return q * v.A * 1000 / 86400; });
        return { out: [['Total rain', sum(r.rain), 'mm'], ['Total runoff', sum(r.q), 'mm'], ['Still stored', r.upper[r.upper.length - 1] + r.lower[r.lower.length - 1], 'mm'], ['Peak flow', Math.max.apply(null, flow), 'm³/s']],
          plots: [{ title: 'Rain and runoff', x: xs.map(String), series: [{ name: 'Rain', values: r.rain, kind: 'bar', color: 2 }, { name: 'Runoff', values: r.q }], unit: 'depth (mm/day)', xLabel: 'day' },
            { title: 'River flow', x: xs.map(String), series: [{ name: 'Flow', values: flow }], unit: 'flow (m³/s)', xLabel: 'day' },
            { title: 'Water held in the tanks', x: xs.map(String), series: [{ name: 'Upper', values: r.upper }, { name: 'Lower', values: r.lower, color: 2 }], unit: 'storage (mm)', xLabel: 'day' }] };
      },
      anim: function (v) {
        var r = tank(v), top = Math.max(1, Math.max.apply(null, r.upper.concat(r.lower)));
        function box(y, h, level, label) {
          var f = Math.min(1, level / top) * h;
          return '<rect x="230" y="' + (y + h - f) + '" width="140" height="' + f + '" class="hx-water"/><path d="M230 ' + y + ' V' + (y + h) + ' H370 V' + y + '" class="hx-wall"/><text x="380" y="' + (y + h / 2) + '" class="hc-axis">' + label + ' ' + level.toFixed(1) + ' mm</text>';
        }
        return { title: 'Watch the tanks fill and drain', frames: r.q.map(function (q, i) {
          return { label: 'day ' + (i + 1) + ': rain ' + r.rain[i] + ' mm, runoff ' + q.toFixed(1) + ' mm', svg: '<svg viewBox="0 0 600 240" class="hx-draw" role="img" aria-label="Tank model">' + box(20, 90, r.upper[i], 'upper tank') + box(130, 90, r.lower[i], 'lower tank') + '</svg>' };
        }) };
      },
      tips: 'Make the infiltration coefficient large. What happens to the flood peak and to the flow ten days later?' },
    { name: '6. Unit hydrograph from a storm',
      theory: 'The <b>unit hydrograph</b> is the river’s response to 1 cm of excess rain falling evenly in a set time. Subtract baseflow from a measured flood, find the depth of what is left, and divide the ordinates by that depth.',
      formulas: ['Depth (cm) = Σ DRH × Δt / area', 'UH ordinate = DRH ordinate / depth'],
      inputs: [['Q', 'Measured flood, each time step (m³/s)', '20, 20, 55, 130, 185, 160, 115, 80, 52, 34, 24, 20', null, 'text'], ['base', 'Baseflow (m³/s)', 20], ['dt', 'Time step (h)', 3], ['A', 'Catchment area (km²)', 250]],
      solve: function (v) {
        var Q = nums(v.Q, 4);
        need(v.dt > 0 && v.A > 0, 'Time step and area must be above zero.');
        var direct = Q.map(function (q) { return Math.max(0, q - v.base); }), depth = sum(direct) * v.dt * 3600 / (v.A * 1e6) * 100;
        need(depth > 0, 'There is no flow above the baseflow.');
        var uh = direct.map(function (q) { return q / depth; }), x = Q.map(function (q, i) { return i * v.dt; });
        return { out: [['Direct runoff depth', depth, 'cm'], ['Peak of unit hydrograph', Math.max.apply(null, uh), 'm³/s per cm'], ['Time to peak', x[uh.indexOf(Math.max.apply(null, uh))], 'h'], ['Base time', direct.filter(function (q) { return q > 0; }).length * v.dt, 'h']],
          plots: [chartOf('Flood and unit hydrograph', x, [{ name: 'Measured flood', values: Q, color: 2 }, { name: 'Direct runoff', values: direct, color: 3 }, { name: 'Unit hydrograph (1 cm)', values: uh }], 'flow (m³/s)', 'time (h)')],
          table: { head: ['Time (h)', 'Flow', 'Direct', 'UH'], rows: x.map(function (t, i) { return [t, Q[i], direct[i], uh[i]]; }) } };
      },
      steps: function (v) {
        var Q = nums(v.Q, 4), direct = Q.map(function (q) { return Math.max(0, q - v.base); });
        var depth = sum(direct) * v.dt * 3600 / (v.A * 1e6) * 100;
        return ['Take ' + v.base + ' m³/s off every reading to get direct runoff; its ordinates add to ' + n(sum(direct)) + ' m³/s.', 'Volume = ' + n(sum(direct)) + ' × ' + v.dt + ' h × 3600 = ' + n(sum(direct) * v.dt * 3600, 0) + ' m³.', 'Depth over ' + v.A + ' km² = ' + n(depth) + ' cm.', 'Divide each direct ordinate by ' + n(depth) + ' to get the 1 cm unit hydrograph.'];
      } },
    { name: '7. Design flood by convolution',
      theory: 'Because the unit hydrograph is treated as <b>linear</b>, each burst of excess rain makes its own scaled and delayed copy of it. The flood is the sum of those copies plus baseflow.',
      formulas: ['Q_n = Σ P_m · U_(n−m+1) + baseflow'],
      inputs: [['U', 'Unit hydrograph (m³/s per cm)', '0, 12, 40, 56, 47, 32, 20, 11, 5, 0', null, 'text'], ['P', 'Excess rain in each step (cm)', '1.5, 3, 0.8', null, 'text'], ['base', 'Baseflow (m³/s)', 20], ['dt', 'Time step (h)', 3]],
      solve: function (v) {
        var U = nums(v.U, 3), P = nums(v.P, 1);
        need(P.length <= 12, 'Up to 12 rain bursts.');
        var N = U.length + P.length - 1, Q = [], parts = P.map(function () { return []; }), i, m;
        for (i = 0; i < N; i++) {
          var total = v.base;
          for (m = 0; m < P.length; m++) { var o = i - m >= 0 && i - m < U.length ? P[m] * U[i - m] : 0; parts[m][i] = o; total += o; }
          Q.push(total);
        }
        var x = Q.map(function (q, k) { return k * v.dt; });
        return { out: [['Peak flood', Math.max.apply(null, Q), 'm³/s'], ['Time of peak', x[Q.indexOf(Math.max.apply(null, Q))], 'h'], ['Excess rain', sum(P), 'cm'], ['Flood volume above baseflow', (sum(Q) - v.base * N) * v.dt * 3600 / 1e6, 'million m³']],
          plots: [chartOf('Flood hydrograph', x, [{ name: 'Total flood', values: Q }].concat(P.length > 1 ? [{ name: 'From burst 1', values: parts[0], color: 2 }, { name: 'From burst 2', values: parts[1], color: 3 }] : []), 'flow (m³/s)', 'time (h)')],
          table: { head: ['Time (h)'].concat(P.map(function (p, k) { return 'Burst ' + (k + 1); }), ['Total']), rows: x.map(function (t, k) { return [t].concat(parts.map(function (c) { return c[k]; }), [Q[k]]); }) } };
      },
      tips: 'Swap the order of the rain bursts. Does the peak change?' },
    { name: '8. S-curve: changing the duration',
      theory: 'To get a unit hydrograph for a different storm duration, first add it to itself again and again (the <b>S-curve</b>: endless rain at 1 cm per D hours), then subtract an S-curve shifted by the new duration and rescale.',
      formulas: ['S(t) = U(t) + U(t − D) + U(t − 2D) + …', 'U_new(t) = [S(t) − S(t − D′)] × D / D′'],
      inputs: [['U', 'Unit hydrograph ordinates at the time step (m³/s)', '0, 20, 60, 82, 70, 47, 30, 17, 8, 2, 0', null, 'text'], ['dt', 'Time step of the ordinates (h)', 2], ['D', 'Its duration D (h)', 4], ['E', 'New duration D′ (h)', 2]],
      solve: function (v) {
        var U = nums(v.U, 3), step = Math.round(v.D / v.dt), shift = Math.round(v.E / v.dt);
        need(v.dt > 0 && step >= 1 && shift >= 1 && Math.abs(step * v.dt - v.D) < 1e-9 && Math.abs(shift * v.dt - v.E) < 1e-9, 'Both durations must be whole multiples of the time step.');
        var N = U.length + shift + step, S = [], i;
        for (i = 0; i < N; i++) S.push((i < U.length ? U[i] : 0) + (i >= step ? S[i - step] : 0));
        var nu = S.map(function (s, k) { return (s - (k >= shift ? S[k - shift] : 0)) * v.D / v.E; });
        var len = Math.min(N, U.length + Math.max(0, shift - step) + 1), x = span(0, (len - 1) * v.dt, len - 1);
        return { out: [['S-curve levels off near', S[U.length - 1], 'm³/s'], ['New peak', Math.max.apply(null, nu.slice(0, len)), 'm³/s per cm'], ['Old peak', Math.max.apply(null, U), 'm³/s per cm']],
          note: 'A wiggling S-curve means the given duration does not match the ordinates.',
          plots: [chartOf('S-curve', x, [{ name: 'S-curve', values: S.slice(0, len) }], 'flow (m³/s)', 'time (h)'), chartOf('Old and new unit hydrographs', x, [{ name: v.D + '-hour', values: x.map(function (t, k) { return k < U.length ? U[k] : 0; }), color: 2 }, { name: v.E + '-hour', values: nu.slice(0, len) }], 'flow (m³/s)', 'time (h)')] };
      } },
    { name: '9. Snyder’s synthetic unit hydrograph',
      theory: 'For a river with no flood records, <b>Snyder</b> estimates the unit hydrograph from the length of the river and two coefficients borrowed from similar gauged basins.',
      formulas: ['t_p = C_t (L · L_c)^0.3  (h, km)', 'Q_p = 2.78 C_p A / t_p  (m³/s per cm, A km²)', 'Storm duration t_r = t_p / 5.5', 'W50 = 2.14 / q^1.08,  W75 = 1.22 / q^1.08,  q = Q_p/A'],
      inputs: [['A', 'Catchment area (km²)', 300], ['L', 'Main river length L (km)', 40], ['Lc', 'Distance to the centre of the basin L_c (km)', 20], ['Ct', 'Coefficient C_t (about 1.35 to 1.65)', 1.5], ['Cp', 'Coefficient C_p (about 0.56 to 0.69)', 0.62]],
      solve: function (v) {
        need(v.A > 0 && v.L > 0 && v.Lc > 0 && v.Ct > 0 && v.Cp > 0, 'Values must be above zero.');
        var tp = v.Ct * Math.pow(v.L * v.Lc, 0.3), Qp = 2.78 * v.Cp * v.A / tp, tr = tp / 5.5, q = Qp / v.A, w50 = 2.14 / Math.pow(q, 1.08), w75 = 1.22 / Math.pow(q, 1.08), peak = tp + tr / 2;
        var base = Math.max(peak + w50 * 1.5, 2 * v.A * 0.01 * 1e6 / (Qp * 3600));
        var points = [[0, 0], [peak - w50 / 3, Qp / 2], [peak - w75 / 3, 0.75 * Qp], [peak, Qp], [peak + 2 * w75 / 3, 0.75 * Qp], [peak + 2 * w50 / 3, Qp / 2], [base, 0]].sort(function (a, b) { return a[0] - b[0]; });
        var x = span(0, base, 60), y = x.map(function (t) {
          var i = 1;
          while (i < points.length - 1 && points[i][0] < t) i++;
          var a = points[i - 1], b = points[i];
          return Math.max(0, a[1] + (b[1] - a[1]) * (t - a[0]) / ((b[0] - a[0]) || 1));
        });
        return { out: [['Basin lag t_p', tp, 'h'], ['Storm duration t_r', tr, 'h'], ['Peak', Qp, 'm³/s per cm'], ['Width at 50 % of peak', w50, 'h'], ['Width at 75 % of peak', w75, 'h'], ['Base time', base, 'h']],
          note: 'The sketch is drawn through Snyder’s points; adjust it by hand so that the volume equals 1 cm over the basin.',
          plots: [chartOf('Synthetic unit hydrograph', x, [{ name: 'Flow', values: y }], 'flow (m³/s per cm)', 'time (h)')] };
      } },
    { name: '10. Nash’s cascade of reservoirs',
      theory: 'Picture the catchment as <b>n equal linear reservoirs</b> in a row. Rain entering the first appears at the outlet as a smooth curve: the instantaneous unit hydrograph. More reservoirs delay and flatten it.',
      formulas: ['u(t) = (1 / (K Γ(n))) (t/K)^(n−1) e^(−t/K)', 'From data: n K = lag of runoff centroid behind rain centroid'],
      inputs: [['n', 'Number of reservoirs n', 3], ['K', 'Storage constant K (h)', 4], ['A', 'Catchment area (km²)', 200], ['D', 'Storm duration for the unit hydrograph (h)', 3]],
      solve: function (v) {
        need(v.n >= 1 && v.n <= 20 && v.K > 0 && v.A > 0 && v.D > 0, 'n from 1 to 20; other values above zero.');
        var G = gamma(v.n), end = Math.max(4 * v.n * v.K, v.D * 4), N = 600, dt = end / N, S = [0], i;
        function iuh(t) { return t <= 0 ? (v.n === 1 ? 1 / v.K : 0) : Math.pow(t / v.K, v.n - 1) * Math.exp(-t / v.K) / (v.K * G); }
        for (i = 1; i <= N; i++) S.push(S[i - 1] + (iuh((i - 1) * dt) + iuh(i * dt)) * dt / 2);
        function at(t) { if (t <= 0) return 0; var k = Math.min(N - 1, Math.floor(t / dt)); return t >= end ? S[N] : S[k] + (S[k + 1] - S[k]) * (t / dt - k); }
        var x = span(0, end, 80), uh = x.map(function (t) { return (at(t) - at(t - v.D)) * v.A * 1e4 / (v.D * 3600); });
        return { out: [['Time to peak of the instantaneous response', (v.n - 1) * v.K, 'h'], ['Lag n K', v.n * v.K, 'h'], ['Peak of the ' + v.D + '-hour unit hydrograph', Math.max.apply(null, uh), 'm³/s per cm'], ['Share of volume drawn', S[N] * 100, '%']],
          plots: [chartOf('Instantaneous unit hydrograph', x, [{ name: 'u(t)', values: x.map(iuh) }], 'fraction per hour', 'time (h)'), chartOf(v.D + '-hour unit hydrograph', x, [{ name: 'Flow', values: uh }], 'flow (m³/s per cm)', 'time (h)')] };
      },
      tips: 'Compare n = 1 with n = 6 keeping n × K the same.' },
    { name: '11. Time-area and Clark routing',
      theory: 'Water from near the outlet arrives first. The <b>time-area</b> histogram says how much of the catchment contributes in each hour (pure translation). <b>Clark</b> then passes it through one linear reservoir to add storage.',
      formulas: ['O_t = C I_t + (1 − C) O_(t−1)', 'C = Δt / (R + Δt/2),  I_t = average inflow of the step'],
      inputs: [['area', 'Area between isochrones, nearest first (km²)', '15, 40, 55, 30, 10', null, 'text'], ['P', 'Excess rain in each time step (cm)', '1', null, 'text'], ['dt', 'Time step (h)', 2], ['R', 'Storage constant R (h)', 4]],
      solve: function (v) {
        var areas = nums(v.area, 2), P = nums(v.P, 1);
        need(v.dt > 0 && v.R > v.dt / 2, 'R must exceed half the time step.');
        var C = v.dt / (v.R + v.dt / 2), N = areas.length + P.length + Math.ceil(6 * v.R / v.dt), I = [], O = [], prev = 0, i, m;
        for (i = 0; i < N; i++) {
          var q = 0;
          for (m = 0; m < P.length; m++) if (i - m >= 0 && i - m < areas.length) q += P[m] * 0.01 * areas[i - m] * 1e6 / (v.dt * 3600);
          I.push(q);
          prev = C * q + (1 - C) * prev;
          O.push(prev);
        }
        var x = I.map(function (q, k) { return (k + 1) * v.dt; });
        return { out: [['Peak without storage', Math.max.apply(null, I), 'm³/s'], ['Peak after the reservoir', Math.max.apply(null, O), 'm³/s'], ['Routing coefficient C', C, ''], ['Catchment area', sum(areas), 'km²']],
          plots: [chartOf('Translation and Clark hydrographs', x, [{ name: 'Time-area (translation only)', values: I, color: 2 }, { name: 'Clark', values: O }], 'flow (m³/s)', 'time (h)')] };
      } },
    { name: '12. Convex channel routing',
      theory: 'The <b>convex method</b> says the next outflow lies between the present inflow and outflow. It is simple and always stable when the coefficient is between 0 and 1.',
      formulas: ['O₂ = O₁ + C (I₁ − O₁)', 'C = Δt / (K + …), roughly C = V / (V + 1.7) with V in ft/s'],
      inputs: [['I', 'Inflow at each time step (m³/s)', '50, 90, 180, 320, 410, 360, 270, 190, 130, 90, 65, 55, 50, 50, 50, 50', null, 'text'], ['C', 'Convex coefficient C (0 to 1)', 0.4], ['dt', 'Time step (h)', 1]],
      solve: function (v) {
        var I = nums(v.I, 3);
        need(v.C > 0 && v.C <= 1 && v.dt > 0, 'C between 0 and 1.');
        var O = [I[0]], i;
        for (i = 1; i < I.length; i++) O.push(O[i - 1] + v.C * (I[i - 1] - O[i - 1]));
        var x = I.map(function (q, k) { return k * v.dt; });
        return { out: [['Inflow peak', Math.max.apply(null, I), 'm³/s'], ['Outflow peak', Math.max.apply(null, O), 'm³/s'], ['Delay of the peak', x[O.indexOf(Math.max.apply(null, O))] - x[I.indexOf(Math.max.apply(null, I))], 'h']],
          plots: [chartOf('Inflow and outflow', x, [{ name: 'Inflow', values: I, color: 2 }, { name: 'Outflow', values: O }], 'flow (m³/s)', 'time (h)')] };
      } },
    { name: '13. Flood frequency with your own data',
      theory: 'Give the largest flow of each year and compare four <b>probability distributions</b>. They agree for common floods and drift apart for rare ones: the longer the return period, the less the data can say.',
      formulas: ['x_T = mean + K_T × standard deviation', 'Log forms use the logarithms of the flows', 'Plotting position (Weibull) T = (n + 1) / rank'],
      inputs: [['Q', 'Annual maximum flows (m³/s)', '420, 515, 380, 690, 445, 580, 360, 810, 505, 470, 640, 395, 725, 540, 430, 600, 485, 950, 410, 560', null, 'text'], ['T', 'Return period of interest (years)', 100]],
      solve: function (v) {
        var Q = nums(v.Q, 8);
        need(v.T > 1 && Q.every(function (q) { return q > 0; }), 'Flows must be positive and T above 1.');
        var logs = Q.map(function (q) { return Math.log(q) / Math.LN10; });
        function gumbel(T) { return mean(Q) - sd(Q) * Math.sqrt(6) / Math.PI * (0.5772 + Math.log(Math.log(T / (T - 1)))); }
        function normal(T) { return mean(Q) + normalK(T) * sd(Q); }
        function lognormal(T) { return Math.pow(10, mean(logs) + normalK(T) * sd(logs)); }
        var gs = skew(logs);
        function lp3(T) { return Math.pow(10, mean(logs) + pearsonK(T, gs) * sd(logs)); }
        var ts = [2, 5, 10, 20, 50, 100, 200, 500, 1000], sorted = Q.slice().sort(function (a, b) { return b - a; });
        return { out: [['Gumbel', gumbel(v.T), 'm³/s'], ['Log-Pearson III', lp3(v.T), 'm³/s'], ['Log-normal', lognormal(v.T), 'm³/s'], ['Normal', normal(v.T), 'm³/s'], ['Years of data', Q.length, ''], ['Skew of the logarithms', gs, '']],
          plots: [{ title: 'Flood against return period', x: ts.map(String), series: [{ name: 'Gumbel', values: ts.map(gumbel) }, { name: 'Log-Pearson III', values: ts.map(lp3), color: 2 }, { name: 'Log-normal', values: ts.map(lognormal), color: 3 }], unit: 'flood (m³/s)', xLabel: 'return period (years)' }],
          table: { head: ['Rank', 'Observed flood', 'Return period (years)'], rows: sorted.map(function (q, i) { return [i + 1, q, (Q.length + 1) / (i + 1)]; }) } };
      } },
    { name: '14. Low flow (drought flows)',
      theory: 'Water supply and river ecology depend on the smallest flows. Take the lowest 7-day average of each year and fit it, to get values such as <b>7Q10</b>: the 7-day low flow expected once in ten years.',
      formulas: ['x_T from Log-Pearson III with non-exceedance 1/T'],
      inputs: [['Q', 'Lowest 7-day flow of each year (m³/s)', '12.4, 10.8, 15.1, 9.6, 13.3, 11.7, 8.9, 14.2, 12.0, 10.1, 13.8, 9.2, 11.1, 12.9, 10.5', null, 'text']],
      solve: function (v) {
        var Q = nums(v.Q, 8);
        need(Q.every(function (q) { return q > 0; }), 'Flows must be positive.');
        var logs = Q.map(function (q) { return Math.log(q) / Math.LN10; }), gs = skew(logs);
        function low(T) { return Math.pow(10, mean(logs) + pearsonK(T, -gs) * -sd(logs)); }
        var ts = [2, 5, 10, 20, 50, 100], sorted = Q.slice().sort(function (a, b) { return a - b; });
        return { out: [['7Q2', low(2), 'm³/s'], ['7Q10', low(10), 'm³/s'], ['7Q50', low(50), 'm³/s'], ['Smallest observed', sorted[0], 'm³/s']],
          plots: [{ title: 'Low flow against return period', x: ts.map(String), series: [{ name: 'Low flow', values: ts.map(low) }], unit: 'flow (m³/s)', xLabel: 'return period (years)' }],
          table: { head: ['Rank', 'Low flow', 'Return period (years)'], rows: sorted.map(function (q, i) { return [i + 1, q, (Q.length + 1) / (i + 1)]; }) } };
      } },
    { name: '15. Baseflow separation (digital filters)',
      theory: 'After a flood the river does not fall straight back: part of the flow is <b>quickflow</b> that ran off the surface, and part is <b>baseflow</b>, water that seeped out of the ground slowly. Engineers split a daily record into the two with a filter. The <b>Lyne–Hollick</b> filter passes over the record three times (forward, back, forward); the <b>Eckhardt</b> filter uses one extra number, the largest baseflow share the catchment can have.',
      formulas: ['Lyne–Hollick: q_t = α q_(t−1) + (1 + α)/2 (Q_t − Q_(t−1)),  baseflow = Q − q', 'Eckhardt: b_t = [(1 − BFImax) α b_(t−1) + (1 − α) BFImax Q_t] / (1 − α BFImax)', 'Baseflow index BFI = total baseflow / total flow'],
      inputs: [['Q', 'Daily flow (m³/s)', '12, 12, 11, 11, 10, 10, 9, 40, 95, 120, 90, 60, 42, 31, 25, 21, 18, 16, 14, 13, 12, 11, 11, 10, 10, 9, 9, 8, 8, 8', null, 'text'], ['alpha', 'Filter parameter α (0.9 to 0.98)', 0.925], ['maxbfi', 'Eckhardt BFImax (0.25 to 0.8)', 0.8]],
      solve: function (v) {
        var Q = nums(v.Q, 6);
        need(v.alpha > 0.5 && v.alpha < 1 && v.maxbfi > 0.1 && v.maxbfi < 0.95, 'α between 0.5 and 1, BFImax between 0.1 and 0.95.');
        need(Q.every(function (q) { return q >= 0; }), 'Flows cannot be negative.');
        var lh = lyneHollick(Q, v.alpha), ec = eckhardt(Q, v.alpha, v.maxbfi), x = Q.map(function (q, i) { return i + 1; });
        var total = sum(Q), bl = sum(lh), be = sum(ec);
        return { out: [['Baseflow index: Lyne–Hollick', bl / total, ''], ['Baseflow index: Eckhardt', be / total, ''], ['Quickflow volume (Lyne–Hollick)', (total - bl) * 86400 / 1e6, 'million m³'], ['Highest flow', Math.max.apply(null, Q), 'm³/s']],
          note: 'The two methods rarely agree exactly: the filters are tools for comparing catchments, not measurements of groundwater.',
          plots: [chartOf('Flow split into baseflow and quickflow', x, [{ name: 'Total flow', values: Q, color: 2 }, { name: 'Baseflow (Lyne–Hollick)', values: lh }, { name: 'Baseflow (Eckhardt)', values: ec, color: 3 }], 'flow (m³/s)', 'day')],
          table: { head: ['Day', 'Flow', 'Baseflow L–H', 'Baseflow Eckhardt'], rows: x.map(function (d, i) { return [d, Q[i], lh[i], ec[i]]; }) } };
      },
      steps: function (v) {
        var Q = nums(v.Q, 6), a = v.alpha, k = 1, i;
        for (i = 2; i < Q.length; i++) if (Q[i] - Q[i - 1] > Q[k] - Q[k - 1]) k = i;
        var f = Q[k] - Q[k - 1];
        return ['The biggest one-day rise is on day ' + (k + 1) + ': the flow jumps from ' + Q[k - 1] + ' to ' + Q[k] + ' m³/s, a rise of ' + n(f) + '.', 'The quickflow answers that jump: about (1 + α)/2 × ' + n(f) + ' = ' + n((1 + a) / 2 * f) + ' m³/s on that first day, then it fades by the factor α = ' + a + ' each day.', 'Subtract the quickflow from the total flow to get the baseflow, then repeat backwards and forwards to smooth it.', 'Add up all the baseflow and divide by all the flow: that is the baseflow index.'];
      },
      tips: 'Raise α towards 0.98. Does the baseflow get smoother or noisier? Then raise BFImax and see which filter reacts.' }
  ];

  /* Lyne and Hollick (1979) filter, three passes as in Nathan and McMahon (1990); returns the baseflow series */
  function lyneHollick(Q, a) {
    function pass(series, backward) {
      var s = backward ? series.slice().reverse() : series.slice(), q = [0], i, b = [s[0]];
      for (i = 1; i < s.length; i++) {
        q[i] = Math.max(0, a * q[i - 1] + (1 + a) / 2 * (s[i] - s[i - 1]));
        if (q[i] > s[i]) q[i] = s[i];
        b[i] = s[i] - q[i];
      }
      return backward ? b.reverse() : b;
    }
    return pass(pass(pass(Q, false), true), false);
  }
  /* Eckhardt (2005) two-parameter recursive filter */
  function eckhardt(Q, a, maxbfi) {
    var b = [Q[0] * maxbfi], i;
    for (i = 1; i < Q.length; i++) b[i] = Math.min(Q[i], ((1 - maxbfi) * a * b[i - 1] + (1 - a) * maxbfi * Q[i]) / (1 - a * maxbfi));
    return b;
  }

  function tank(v) {
    var rain = nums(v.rain, 3);
    need(rain.length <= 400 && v.a1 >= 0 && v.b1 >= 0 && v.a1 + v.b1 <= 1 && v.a2 > 0 && v.a2 <= 1 && v.h1 >= 0 && v.A > 0, 'Coefficients between 0 and 1, and upper side plus infiltration at most 1.');
    var u = 0, l = 0, q = [], upper = [], lower = [];
    rain.forEach(function (p) {
      u += Math.max(0, p);
      var side = v.a1 * Math.max(0, u - v.h1), down = v.b1 * u;
      u -= side + down;
      l += down;
      var slow = v.a2 * l;
      l -= slow;
      q.push(side + slow); upper.push(u); lower.push(l);
    });
    return { rain: rain, q: q, upper: upper, lower: lower };
  }

  window.HXTRA = { key: 'hydrolearn-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['Chow, V. T., Maidment, D. R. and Mays, L. W. (1988). Applied Hydrology. McGraw-Hill.', 'Ponce, V. M. (1989). Engineering Hydrology: Principles and Practices. Prentice Hall.', 'Subramanya, K. Engineering Hydrology. McGraw-Hill.', 'Maidment, D. R., editor (1993). Handbook of Hydrology. McGraw-Hill.']],
    ['Original papers and manuals', ['Green, W. H. and Ampt, G. A. (1911). Studies on soil physics. Journal of Agricultural Science, 4, 1–24.', 'Philip, J. R. (1957). The theory of infiltration. Soil Science, 83–85.', 'Thornthwaite, C. W. (1948). An approach toward a rational classification of climate. Geographical Review, 38, 55–94.',
      'Sherman, L. K. (1932). Streamflow from rainfall by the unit-graph method. Engineering News-Record, 108, 501–505.', 'Snyder, F. F. (1938). Synthetic unit-graphs. Transactions of the American Geophysical Union, 19, 447–454.', 'Nash, J. E. (1957). The form of the instantaneous unit hydrograph. IASH Publication 45, 114–121.',
      'Clark, C. O. (1945). Storage and the unit hydrograph. Transactions of ASCE, 110, 1419–1446.', 'World Meteorological Organization (2008). Manual on Low-flow Estimation and Prediction, WMO-No. 1029.', 'Lyne, V. and Hollick, M. (1979). Stochastic time-variable rainfall-runoff modelling. Hydrology and Water Resources Symposium, Institution of Engineers Australia, 89–93.', 'Nathan, R. J. and McMahon, T. A. (1990). Evaluation of automated techniques for base flow and recession analyses. Water Resources Research, 26, 1465–1473.', 'Eckhardt, K. (2005). How to construct recursive digital filters for baseflow separation. Hydrological Processes, 19, 507–515.']],
    ['Free software to go further', ['<a href="https://www.hec.usace.army.mil/software/hec-hms/" target="_blank" rel="noopener">HEC-HMS</a>: rainfall-runoff modelling.', '<a href="https://swat.tamu.edu/" target="_blank" rel="noopener">SWAT</a>: catchment water balance and water quality.']]
  ] };
})();
