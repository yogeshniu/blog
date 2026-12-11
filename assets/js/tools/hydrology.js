/* Hydrology formulas with small calculators and plots.
 * Standard textbook methods: rational (ASCE), Kirpich (1940), SCS curve number (USDA NRCS), Gumbel EV1 (Chow 1951), Manning,
 * weir and orifice flow, Muskingum routing, Horton infiltration, Hargreaves-Samani ET0, Mononobe intensity,
 * degree-day snowmelt and the Theis well solution.
 */
(function () {
  var Hy = HydrologyLib, G = 9.81;
  function span(from, to, n) { var a = [], i; for (i = 0; i <= n; i++) a.push(from + (to - from) * i / n); return a; }
  function label(v) { return Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 100) / 100); }
  function line(title, xs, series, unit, xName) {
    return { title: title, x: xs.map(label), series: series, unit: unit, xLabel: xName };
  }
  function need(ok, message) { if (!ok) throw new Error(message); }

  /* trapezoidal channel at depth y */
  function manning(b, z, n, S, y) {
    var A = (b + z * y) * y, P = b + 2 * y * Math.sqrt(1 + z * z), top = b + 2 * z * y, V = Math.pow(A / P, 2 / 3) * Math.sqrt(S) / n;
    return { A: A, R: A / P, V: V, Q: V * A, Fr: V / Math.sqrt(G * A / top) };
  }
  /* triangular inflow hydrograph routed by Muskingum */
  function muskingum(peak, tp, base, K, x, dt) {
    var den = 2 * K * (1 - x) + dt, c0 = (dt - 2 * K * x) / den, c1 = (dt + 2 * K * x) / den, c2 = (2 * K * (1 - x) - dt) / den;
    var time = [], inflow = [], outflow = [], t, i = 0;
    for (t = 0; t <= base * 2 + 2 * K; t += dt, i++) {
      var q = t <= tp ? peak * t / tp : Math.max(0, peak * (base - t) / (base - tp));
      time.push(t); inflow.push(q);
      outflow.push(i === 0 ? q : c0 * q + c1 * inflow[i - 1] + c2 * outflow[i - 1]);
    }
    return { time: time, inflow: inflow, outflow: outflow, c0: c0, c1: c1, c2: c2 };
  }
  /* extraterrestrial radiation as evaporation depth, mm per day (FAO 56) */
  function radiation(lat, month) {
    var J = Math.round(30.42 * month - 15), p = lat * Math.PI / 180, dr = 1 + 0.033 * Math.cos(2 * Math.PI * J / 365);
    var d = 0.409 * Math.sin(2 * Math.PI * J / 365 - 1.39), ws = Math.acos(-Math.tan(p) * Math.tan(d));
    return 0.408 * 24 * 60 / Math.PI * 0.082 * dr * (ws * Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.sin(ws));
  }
  /* Theis well function W(u) */
  function wellFunction(u) {
    if (u <= 1) {
      var sum = -0.5772156649 - Math.log(u), term = 1, k;
      for (k = 1; k <= 30; k++) { term *= -u / k; sum -= term / k; }
      return sum;
    }
    return Math.exp(-u) / u * (u * u + 2.334733 * u + 0.250621) / (u * u + 3.330657 * u + 1.681534);
  }

  HydroUI.mount({ sections: [
    { title: 'Rational method: peak flow from rainfall', formula: 'Q = C · i · A / 360   (Q m³/s, i mm/h, A ha)',
      fields: [['C', 'Runoff coefficient C', 0.5], ['i', 'Rainfall intensity i (mm/h)', 50], ['A', 'Catchment area A (ha)', 100]],
      run: function (v) { need(v.C >= 0 && v.C <= 1, 'C must be between 0 and 1.'); return { results: { Q: Hy.rational(v.C, v.i, v.A) }, checks: [] }; },
      rows: [['Peak flow Q', 'Q', 'm³/s', 3]],
      plot: function (v) { var x = span(0, v.i * 2, 20); return line('Peak flow against intensity', x, [{ name: 'Q', values: x.map(function (i) { return Hy.rational(v.C, i, v.A); }) }], 'm³/s', 'intensity (mm/h)'); } },
    { title: 'Design rainfall intensity (Mononobe)', formula: 'i = (P24 / 24) · (24 / t)^(2/3)   (i mm/h, P24 mm, t hours)',
      fields: [['P24', '24-hour rainfall P24 (mm)', 200], ['t', 'Storm duration t (hours)', 2]],
      run: function (v) { need(v.t > 0 && v.t <= 24, 'Duration must be above 0 and at most 24 h.'); var i = v.P24 / 24 * Math.pow(24 / v.t, 2 / 3); return { results: { i: i, d: i * v.t }, checks: [] }; },
      rows: [['Intensity', 'i', 'mm/h', 1], ['Rain depth in that time', 'd', 'mm', 1]],
      plot: function (v) { var x = span(0.5, 24, 47); return line('Intensity-duration curve', x, [{ name: 'Intensity', values: x.map(function (t) { return v.P24 / 24 * Math.pow(24 / t, 2 / 3); }) }], 'mm/h', 'duration (h)'); } },
    { title: 'Time of concentration (Kirpich)', formula: 'tc = 0.0195 · L^0.77 · S^−0.385   (tc minutes, L m, S m/m)',
      fields: [['L', 'Main flow path length L (m)', 1200], ['Sp', 'Average slope (%)', 2.5]],
      run: function (v) { need(v.L > 0 && v.Sp > 0, 'Length and slope must be above zero.'); return { results: { tc: Hy.kirpich(v.L, v.Sp / 100) }, checks: [] }; },
      rows: [['Time of concentration', 'tc', 'min', 1], ['Time of concentration', function (r) { return r.tc / 60; }, 'h', 2]],
      plot: function (v) { var x = span(v.L * 0.1, v.L * 3, 29); return line('Time of concentration against length', x, [{ name: 'tc', values: x.map(function (l) { return Hy.kirpich(l, v.Sp / 100); }) }], 'min', 'length (m)'); } },
    { title: 'SCS curve number: runoff depth', formula: 'S = 25400/CN − 254;  Ia = λS;  Q = (P − Ia)² / (P − Ia + S)   (mm)',
      fields: [['P', 'Storm rainfall P (mm)', 100], ['CN', 'Curve number CN', 75], ['lambda', 'Initial abstraction ratio λ', 0.2], ['A', 'Catchment area (km²)', 10]],
      run: function (v) {
        need(v.CN > 0 && v.CN <= 100, 'CN must be above 0 and at most 100.');
        var r = Hy.scs(v.P, v.CN, v.lambda); r.vol = r.Q * v.A * 1000; r.coef = v.P > 0 ? r.Q / v.P : 0;
        return { results: r, checks: [{ name: 'Curve number in the usual range 30 to 98', ok: v.CN >= 30 && v.CN <= 98, value: v.CN, limit: '30-98' }] };
      },
      rows: [['Potential retention S', 'S', 'mm', 2], ['Initial abstraction Ia', 'Ia', 'mm', 2], ['Runoff depth Q', 'Q', 'mm', 2], ['Runoff ratio Q / P', 'coef', '', 3], ['Runoff volume', 'vol', 'm³', 0]],
      plot: function (v) { var x = span(0, v.P * 2, 20); return line('Rainfall and runoff', x, [{ name: 'Rain', values: x, color: 2 }, { name: 'Runoff', values: x.map(function (p) { return Hy.scs(p, v.CN, v.lambda).Q; }) }], 'mm', 'storm rainfall (mm)'); } },
    { title: 'SCS triangular unit hydrograph', formula: 'tp = D/2 + 0.6 tc;  qp = 0.208 · A · Q / tp;  base = 2.67 tp   (A km², Q mm, t h)',
      fields: [['A', 'Catchment area (km²)', 25], ['Q', 'Runoff depth (mm)', 40], ['tc', 'Time of concentration (h)', 3], ['D', 'Storm duration (h)', 2]],
      run: function (v) { need(v.A > 0 && v.tc > 0 && v.D > 0, 'Area, tc and duration must be above zero.'); var tp = v.D / 2 + 0.6 * v.tc; return { results: { tp: tp, qp: 0.208 * v.A * v.Q / tp, base: 2.67 * tp }, checks: [] }; },
      rows: [['Time to peak', 'tp', 'h', 2], ['Peak flow', 'qp', 'm³/s', 2], ['Base time', 'base', 'h', 2]],
      plot: function (v) { var tp = v.D / 2 + 0.6 * v.tc, qp = 0.208 * v.A * v.Q / tp, base = 2.67 * tp, x = span(0, base, 40); return line('Hydrograph', x, [{ name: 'Flow', values: x.map(function (t) { return t <= tp ? qp * t / tp : qp * (base - t) / (base - tp); }) }], 'm³/s', 'time (h)'); } },
    { title: 'Muskingum flood routing', formula: 'O₂ = C₀I₂ + C₁I₁ + C₂O₁;  S = K [xI + (1 − x) O]',
      fields: [['peak', 'Inflow peak (m³/s)', 500], ['tp', 'Inflow time to peak (h)', 6], ['base', 'Inflow base time (h)', 18], ['K', 'Storage constant K (h)', 3], ['x', 'Weighting x (0 to 0.5)', 0.2], ['dt', 'Time step (h)', 1]],
      run: function (v) {
        need(v.K > 0 && v.x >= 0 && v.x <= 0.5 && v.dt > 0 && v.tp > 0 && v.base > v.tp && (v.base * 2 + 2 * v.K) / v.dt < 2000, 'Check K, x (0 to 0.5), the time step and the hydrograph times.');
        var r = muskingum(v.peak, v.tp, v.base, v.K, v.x, v.dt), out = Math.max.apply(null, r.outflow);
        return { results: { out: out, cut: (1 - out / v.peak) * 100, lag: r.time[r.outflow.indexOf(out)] - v.tp, c0: r.c0, c1: r.c1, c2: r.c2 },
          checks: [{ name: 'Time step within 2Kx to 2K(1 − x), so no coefficient is negative', ok: r.c0 >= 0 && r.c2 >= 0, value: v.dt }] };
      },
      rows: [['Outflow peak', 'out', 'm³/s', 1], ['Peak reduction', 'cut', '%', 1], ['Delay of the peak', 'lag', 'h', 1], ['C₀', 'c0', '', 3], ['C₁', 'c1', '', 3], ['C₂', 'c2', '', 3]],
      plot: function (v) { var r = muskingum(v.peak, v.tp, v.base, v.K, v.x, v.dt); return line('Inflow and outflow', r.time, [{ name: 'Inflow', values: r.inflow, color: 2 }, { name: 'Outflow', values: r.outflow }], 'm³/s', 'time (h)'); } },
    { title: 'Gumbel flood frequency', formula: 'K = −(√6/π)[0.5772 + ln ln(T/(T − 1))];  Q_T = mean + K · σ',
      fields: [['mean', 'Mean of annual maximum flows (m³/s)', 250], ['sd', 'Standard deviation (m³/s)', 80], ['T', 'Return period T (years)', 100]],
      run: function (v) { need(v.T > 1, 'Return period must be above 1 year.'); return { results: Hy.gumbel(v.mean, v.sd, v.T), checks: [] }; },
      rows: [['Frequency factor K', 'K', '', 4], ['Flood of return period T', 'QT', 'm³/s', 1]],
      plot: function (v) { var x = [2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 10000]; return { title: 'Flood against return period', x: x.map(String), series: [{ name: 'Flood', values: x.map(function (t) { return Hy.gumbel(v.mean, v.sd, t).QT; }) }], unit: 'm³/s', xLabel: 'return period (years)' }; } },
    { title: 'Return period and risk', formula: 'R = 1 − (1 − 1/T)ⁿ',
      fields: [['T', 'Return period T (years)', 100], ['n', 'Design life n (years)', 50], ['risk', 'Acceptable risk (%)', 10]],
      run: function (v) { need(v.T > 1 && v.n > 0 && v.risk > 0 && v.risk < 100, 'T above 1, n above 0, risk between 0 and 100.'); return { results: { R: Hy.risk(v.T, v.n) * 100, Tn: Hy.returnPeriodFor(v.risk / 100, v.n) }, checks: [] }; },
      rows: [['Chance of exceedance within n years', 'R', '%', 1], ['Return period needed for the acceptable risk', 'Tn', 'years', 0]],
      plot: function (v) { var x = span(1, Math.max(10, v.n * 2), 30); return line('Risk against design life', x, [{ name: 'Risk', values: x.map(function (n) { return Hy.risk(v.T, n) * 100; }) }], '%', 'design life (years)'); } },
    { title: 'Manning: channel flow and rating curve', formula: 'V = (1/n) R^(2/3) S^(1/2);  Q = V · A',
      fields: [['b', 'Bed width (m)', 10], ['z', 'Side slope (horizontal per 1 vertical)', 1.5], ['n', 'Manning n', 0.035], ['S', 'Bed slope (m/m)', 0.002], ['y', 'Flow depth (m)', 2]],
      run: function (v) { need(v.b >= 0 && v.n > 0 && v.S > 0 && v.y > 0 && v.b + v.z > 0, 'Width, n, slope and depth must be positive.'); return { results: manning(v.b, v.z, v.n, v.S, v.y), checks: [] }; },
      rows: [['Discharge', 'Q', 'm³/s', 2], ['Velocity', 'V', 'm/s', 2], ['Flow area', 'A', 'm²', 2], ['Hydraulic radius', 'R', 'm', 3], ['Froude number', 'Fr', '', 2]],
      plot: function (v) { var x = span(0.05, v.y * 2, 30); return line('Rating curve', x, [{ name: 'Discharge', values: x.map(function (y) { return manning(v.b, v.z, v.n, v.S, y).Q; }) }], 'm³/s', 'depth (m)'); } },
    { title: 'Critical depth and specific energy', formula: 'E = y + q² / (2gy²);  y_c = (q²/g)^(1/3)',
      fields: [['q', 'Discharge per metre width q (m²/s)', 5]],
      run: function (v) { need(v.q > 0, 'q must be above zero.'); var yc = Math.pow(v.q * v.q / G, 1 / 3); return { results: { yc: yc, E: 1.5 * yc, Vc: v.q / yc }, checks: [] }; },
      rows: [['Critical depth', 'yc', 'm', 3], ['Minimum specific energy', 'E', 'm', 3], ['Critical velocity', 'Vc', 'm/s', 2]],
      plot: function (v) { var yc = Math.pow(v.q * v.q / G, 1 / 3), x = span(0.45 * yc, 3 * yc, 40); return line('Specific energy curve', x, [{ name: 'E', values: x.map(function (y) { return y + v.q * v.q / (2 * G * y * y); }) }], 'm', 'depth (m)'); } },
    { title: 'Weir discharge', formula: 'Q = C · L · H^1.5   (SI: broad-crested C ≈ 1.7, ogee ≈ 2.2)',
      fields: [['C', 'Coefficient C', 1.7], ['L', 'Crest length (m)', 20], ['H', 'Head over crest (m)', 1.5]],
      run: function (v) { need(v.C > 0 && v.L > 0 && v.H >= 0, 'Values must be positive.'); return { results: { Q: v.C * v.L * Math.pow(v.H, 1.5) }, checks: [] }; },
      rows: [['Discharge', 'Q', 'm³/s', 2]],
      plot: function (v) { var x = span(0, v.H * 2, 30); return line('Head-discharge curve', x, [{ name: 'Q', values: x.map(function (h) { return v.C * v.L * Math.pow(h, 1.5); }) }], 'm³/s', 'head (m)'); } },
    { title: 'Orifice discharge', formula: 'Q = Cd · A · √(2gH)',
      fields: [['Cd', 'Discharge coefficient Cd', 0.61], ['A', 'Opening area (m²)', 2], ['H', 'Head over centre (m)', 5]],
      run: function (v) { need(v.Cd > 0 && v.A > 0 && v.H >= 0, 'Values must be positive.'); return { results: { Q: v.Cd * v.A * Math.sqrt(2 * G * v.H) }, checks: [] }; },
      rows: [['Discharge', 'Q', 'm³/s', 2]],
      plot: function (v) { var x = span(0, v.H * 2, 30); return line('Head-discharge curve', x, [{ name: 'Q', values: x.map(function (h) { return v.Cd * v.A * Math.sqrt(2 * G * h); }) }], 'm³/s', 'head (m)'); } },
    { title: 'Horton infiltration', formula: 'f = fc + (f₀ − fc) e^(−kt);  F = fc t + (f₀ − fc)(1 − e^(−kt)) / k',
      fields: [['f0', 'Initial rate f₀ (mm/h)', 80], ['fc', 'Final rate fc (mm/h)', 10], ['k', 'Decay constant k (1/h)', 2], ['t', 'Time t (h)', 2]],
      run: function (v) { need(v.k > 0 && v.t >= 0, 'k must be above zero.'); var e = Math.exp(-v.k * v.t); return { results: { f: v.fc + (v.f0 - v.fc) * e, F: v.fc * v.t + (v.f0 - v.fc) * (1 - e) / v.k }, checks: [] }; },
      rows: [['Infiltration rate at t', 'f', 'mm/h', 2], ['Total infiltrated by t', 'F', 'mm', 2]],
      plot: function (v) { var x = span(0, Math.max(1, v.t * 2), 30); return line('Infiltration curve', x, [{ name: 'Rate', values: x.map(function (t) { return v.fc + (v.f0 - v.fc) * Math.exp(-v.k * t); }) }], 'mm/h', 'time (h)'); } },
    { title: 'Reference evapotranspiration (Hargreaves-Samani)', formula: 'ET₀ = 0.0023 · Ra · (Tmean + 17.8) · √(Tmax − Tmin)   (mm/day)',
      fields: [['lat', 'Latitude (°)', 27.7], ['month', 'Month (1-12)', 5], ['tmax', 'Mean daily maximum (°C)', 29], ['tmin', 'Mean daily minimum (°C)', 17]],
      run: function (v) { need(Math.abs(v.lat) < 66 && v.month >= 1 && v.month <= 12 && v.tmax > v.tmin, 'Check latitude, month and temperatures.'); var Ra = radiation(v.lat, v.month), et = 0.0023 * Ra * ((v.tmax + v.tmin) / 2 + 17.8) * Math.sqrt(v.tmax - v.tmin); return { results: { Ra: Ra, et: et, month: et * 30.4 }, checks: [] }; },
      rows: [['Extraterrestrial radiation Ra', 'Ra', 'mm/day', 2], ['ET₀', 'et', 'mm/day', 2], ['ET₀ in the month', 'month', 'mm', 0]],
      plot: function (v) { var x = span(1, 12, 11); return line('ET₀ through the year at these temperatures', x, [{ name: 'ET₀', values: x.map(function (m) { return 0.0023 * radiation(v.lat, m) * ((v.tmax + v.tmin) / 2 + 17.8) * Math.sqrt(v.tmax - v.tmin); }), kind: 'bar' }], 'mm/day', 'month'); } },
    { title: 'Snowmelt (degree-day)', formula: 'M = a · (T − T₀) for T > T₀   (M mm/day)',
      fields: [['a', 'Degree-day factor a (mm/°C/day)', 5], ['T', 'Mean air temperature (°C)', 4], ['T0', 'Melt threshold T₀ (°C)', 0], ['A', 'Snow-covered area (km²)', 50]],
      run: function (v) { need(v.a > 0, 'a must be above zero.'); var M = Math.max(0, v.a * (v.T - v.T0)); return { results: { M: M, Q: M / 1000 * v.A * 1e6 / 86400 }, checks: [] }; },
      rows: [['Melt', 'M', 'mm/day', 1], ['Mean melt flow', 'Q', 'm³/s', 2]],
      plot: function (v) { var x = span(-4, 16, 20); return line('Melt against temperature', x, [{ name: 'Melt', values: x.map(function (t) { return Math.max(0, v.a * (t - v.T0)); }) }], 'mm/day', 'temperature (°C)'); } },
    { title: 'Well drawdown (Theis)', formula: 's = Q / (4πT) · W(u);  u = r²S / (4Tt)',
      fields: [['Q', 'Pumping rate (m³/day)', 1000], ['T', 'Transmissivity (m²/day)', 200], ['S', 'Storativity', 0.001], ['r', 'Distance from well (m)', 50], ['t', 'Pumping time (days)', 1]],
      run: function (v) { need(v.Q > 0 && v.T > 0 && v.S > 0 && v.r > 0 && v.t > 0, 'All values must be above zero.'); var u = v.r * v.r * v.S / (4 * v.T * v.t); return { results: { u: u, s: v.Q / (4 * Math.PI * v.T) * wellFunction(u) }, checks: [] }; },
      rows: [['u', 'u', '', 5], ['Drawdown s', 's', 'm', 3]],
      plot: function (v) { var x = span(v.t / 40, v.t * 2, 40); return line('Drawdown over time', x, [{ name: 'Drawdown', values: x.map(function (t) { return v.Q / (4 * Math.PI * v.T) * wellFunction(v.r * v.r * v.S / (4 * v.T * t)); }) }], 'm', 'time (days)'); } },
    { title: 'Transfer flow by catchment area', formula: 'Q_site = Q_gauged · (A_site / A_gauged)^b',
      fields: [['Qg', 'Flow at gauged site (m³/s)', 150], ['Ag', 'Gauged catchment area (km²)', 500], ['As', 'Site catchment area (km²)', 320], ['b', 'Exponent b', 1]],
      run: function (v) { need(v.Ag > 0 && v.As > 0, 'Areas must be above zero.'); return { results: { Q: Hy.areaRatio(v.Qg, v.Ag, v.As, v.b) }, checks: [] }; },
      rows: [['Flow at site', 'Q', 'm³/s', 2], ['Specific flow at site', function (r, v) { return r.Q / v.As * 1000; }, 'L/s/km²', 1]],
      plot: function (v) { var x = span(v.As * 0.1, Math.max(v.Ag, v.As) * 1.5, 30); return line('Flow against catchment area', x, [{ name: 'Flow', values: x.map(function (a) { return Hy.areaRatio(v.Qg, v.Ag, a, v.b); }) }], 'm³/s', 'area (km²)'); } }
  ] });
})();
