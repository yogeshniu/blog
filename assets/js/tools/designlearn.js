/* Hydropower design calculators: theory, inputs, results, graphs and worked steps.
 * Sets window.HXTRA.only (shown by hydraulics.js) and window.DESIGN (used by the stories).
 * Standard engineering methods, written from the published formulas; the example numbers are made up for teaching.
 * They are for learning and first estimates, not a substitute for a checked design.
 */
(function () {
  var g = 9.81, NL = window.NL, need = NL.need, span = NL.span, chartOf = NL.chartOf, nums = NL.nums, sum = NL.sum, gamma = NL.gamma;
  function n(v, d) { return !isFinite(v) ? '–' : Number(v.toFixed(d === undefined ? (Math.abs(v) >= 100 ? 1 : Math.abs(v) >= 1 ? 2 : 4) : d)).toLocaleString('en-US', { maximumFractionDigits: 6 }); }
  function ok(c, a, b) { return c ? a : b; }

  /* ---------- 1. tunnel diameter that costs least over its life ---------- */
  function tunnelCost(v, D) {
    var A = Math.PI * D * D / 4, capex = v.uc * A * v.L, crf = v.r * Math.pow(1 + v.r, v.life) / (Math.pow(1 + v.r, v.life) - 1);
    var hf = 10.29 * v.n * v.n * v.Q * v.Q * v.L / Math.pow(D, 16 / 3), kwh = g * v.eta * v.Q * hf * v.hours;
    return { capital: capex * crf, loss: kwh * v.price, hf: hf, v: v.Q / A, total: capex * crf + kwh * v.price };
  }
  /* ---------- 2. penstock ---------- */
  function penstock(v) {
    var D = Math.sqrt(4 * v.Q / (Math.PI * v.v)), Htot = v.Hs * (1 + v.surge / 100);
    return { D: D, Htot: Htot, tp: 1000 * 9810 * Htot * D / (2 * v.sigma * 1e6 * v.eff) + v.corr, tmin: (D * 1000 + 800) / 400 };
  }
  /* ---------- 4. gravity dam: triangular section, vertical upstream face ---------- */
  function gravity(v, B) {
    var W = 0.5 * B * v.H * v.gc, P = 0.5 * g * v.Hw * v.Hw, U = 0.5 * v.u * g * v.Hw * B, V = W - U;
    var Mr = V * 2 * B / 3, Mo = P * v.Hw / 3, x = (Mr - Mo) / V, e = B / 2 - x;
    return { slide: (v.mu * V + v.coh * B) / P, over: Mr / Mo, x: x, e: e, toe: V / B * (1 + 6 * e / B), heel: V / B * (1 - 6 * e / B), W: W, P: P, U: U };
  }
  /* ---------- 9. air pressure and vapour pressure heads ---------- */
  function airHead(z) { return 101.325 * Math.pow(1 - 2.25577e-5 * z, 5.25588) / g; }
  function vapourHead(T) { return 0.6108 * Math.exp(17.27 * T / (T + 237.3)) / g; }
  /* ---------- 11. monthly energy ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  /* ---------- 12. Weibull age replacement ---------- */
  function maintenance(v) {
    var R = function (t) { return Math.exp(-Math.pow(t / v.eta, v.beta)); };
    function rate(T) {
      var steps = 400, h = T / steps, area = 0, i;
      for (i = 0; i < steps; i++) area += (R(i * h) + R((i + 1) * h)) / 2 * h;
      return (v.cp * R(T) + v.cf * (1 - R(T))) / area;
    }
    var best = Infinity, bestT = 0, T;
    for (T = 0.25; T <= 2.5 * v.eta; T += 0.25) { var c = rate(T); if (c < best) { best = c; bestT = T; } }
    return { rate: rate, T: bestT, cost: best, run: v.cf / (v.eta * gamma(1 + 1 / v.beta)) };
  }
  /* ---------- 15. Q system ---------- */
  var QCLASS = [[0.01, 'exceptionally poor'], [0.1, 'extremely poor'], [1, 'very poor'], [4, 'poor'], [10, 'fair'], [40, 'good'], [100, 'very good'], [400, 'extremely good'], [Infinity, 'exceptionally good']];

  var PARTS = [
    { key: 'tunnelsize', name: '1. Economic tunnel diameter',
      theory: 'A bigger tunnel costs more to dig, but it wastes less head as friction. The <b>economic diameter</b> is the one where the yearly cost of building the tunnel plus the yearly value of the energy lost to friction is the smallest.',
      formulas: ['Head loss (full circular tunnel): h_f = 10.29 n² Q² L / D^(16/3)', 'Yearly cost = capital × recovery factor + energy lost × price', 'Recovery factor = r (1 + r)^N / ((1 + r)^N − 1)'],
      inputs: [['Q', 'Design flow Q (m³/s)', 40], ['L', 'Tunnel length (m)', 4000], ['n', 'Manning n (rough blasted rock about 0.035, smooth lining about 0.014)', 0.033], ['H', 'Gross head (m)', 300], ['uc', 'Cost of excavation and support (US$ per m³ of rock)', 800], ['price', 'Value of energy (US$ per kWh)', 0.06], ['hours', 'Hours of full flow each year', 5000], ['r', 'Discount rate', 0.09], ['life', 'Life of the tunnel (years)', 50], ['eta', 'Efficiency of the plant', 0.9]],
      solve: function (v) {
        need(v.Q > 0 && v.L > 0 && v.n > 0 && v.H > 0 && v.uc > 0 && v.price > 0 && v.hours > 0 && v.r > 0 && v.r < 0.5 && v.life > 1 && v.eta > 0 && v.eta <= 1, 'Check the inputs: all values must be above zero.');
        var best = null, D;
        for (D = 1.5; D <= 15; D += 0.02) { var c = tunnelCost(v, D); if (!best || c.total < best.c.total) best = { D: D, c: c }; }
        need(best.D > 1.6 && best.D < 14.9, 'The best diameter falls outside 1.6 to 14.9 m: change the inputs.');
        var Ds = span(Math.max(2, best.D * 0.5), best.D * 1.6, 12), pts = Ds.map(function (d) { return tunnelCost(v, d); });
        return { out: [['Best tunnel diameter', best.D, 'm'], ['Water speed', best.c.v, 'm/s'], ['Head lost to friction', best.c.hf, 'm'], ['Share of the gross head lost', best.c.hf / v.H * 100, '%'], ['Yearly cost of the tunnel', best.c.capital / 1e6, 'million US$'], ['Yearly value of energy lost', best.c.loss / 1e6, 'million US$']],
          note: ok(best.c.v > 5, 'The water speed is high: check erosion of the rock and the rock cover.', ok(best.c.v < 1.5, 'The water speed is low: a smaller tunnel may do.', 'Typical economic tunnels run at roughly 2 to 4 m/s.')),
          plots: [chartOf('Yearly cost against diameter', Ds, [{ name: 'Building the tunnel', values: pts.map(function (p) { return p.capital / 1e6; }) }, { name: 'Energy lost', values: pts.map(function (p) { return p.loss / 1e6; }), color: 2 }, { name: 'Total', values: pts.map(function (p) { return p.total / 1e6; }), color: 3 }], 'million US$ a year', 'diameter (m)')] };
      },
      steps: function (v) {
        var D = 0, best = Infinity, d;
        for (d = 1.5; d <= 15; d += 0.02) { var c = tunnelCost(v, d).total; if (c < best) { best = c; D = d; } }
        var c1 = tunnelCost(v, D);
        return ['Try many diameters. For D = ' + n(D) + ' m the area is ' + n(Math.PI * D * D / 4) + ' m² and the tunnel costs ' + n(v.uc * Math.PI * D * D / 4 * v.L / 1e6) + ' million US$ to build.', 'Spread over ' + v.life + ' years at ' + n(v.r * 100, 1) + ' %, that is ' + n(c1.capital / 1e6) + ' million US$ a year.', 'Friction takes h_f = 10.29 × ' + v.n + '² × ' + v.Q + '² × ' + v.L + ' / ' + n(D) + '^(16/3) = ' + n(c1.hf) + ' m of head.', 'Over ' + v.hours + ' hours that loses energy worth ' + n(c1.loss / 1e6) + ' million US$ a year. The two costs together are smallest here.'];
      },
      tips: 'Double the price of energy. Does the best tunnel get bigger or smaller?' },
    { key: 'penstock', name: '2. Penstock wall thickness',
      theory: 'A steel penstock must resist the water pressure, including the extra pressure from water hammer. The wall must also be stiff enough to be handled and welded, so the thickness is the larger of two requirements.',
      formulas: ['Diameter from speed: D = √(4Q / (π v))', 'Thickness for pressure: t = ρ g H D / (2 σ η) + corrosion allowance', 'Smallest practical thickness: t_min = (D + 800) / 400  (D and t in mm)'],
      inputs: [['Q', 'Flow Q (m³/s)', 12], ['v', 'Water speed (m/s)', 4.5], ['Hs', 'Static head at this point (m)', 400], ['surge', 'Extra pressure from water hammer (%)', 20], ['sigma', 'Allowable steel stress (MPa)', 150], ['eff', 'Weld efficiency', 0.9], ['corr', 'Corrosion allowance (mm)', 1.5]],
      solve: function (v) {
        need(v.Q > 0 && v.v > 0 && v.Hs > 0 && v.surge >= 0 && v.sigma > 20 && v.eff > 0.5 && v.eff <= 1 && v.corr >= 0, 'Check the inputs.');
        var p = penstock(v), t = Math.max(p.tp, p.tmin), w = Math.PI * (p.D + t / 1000) * t / 1000 * 7850, hs = span(0, v.Hs, 8);
        var curve = hs.map(function (h) { return Math.max(penstock({ Q: v.Q, v: v.v, Hs: h, surge: v.surge, sigma: v.sigma, eff: v.eff, corr: v.corr }).tp, p.tmin); });
        return { out: [['Pipe diameter', p.D, 'm'], ['Design pressure head', p.Htot, 'm'], ['Design pressure', p.Htot * 0.0981, 'bar'], ['Thickness for pressure', p.tp, 'mm'], ['Smallest practical thickness', p.tmin, 'mm'], ['Wall thickness to use', t, 'mm'], ['Steel weight', w, 'kg per m']],
          note: ok(p.tp >= p.tmin, 'Pressure decides the thickness here.', 'Stiffness decides here: the pressure alone would allow a thinner wall.'),
          plots: [chartOf('Thickness needed down the penstock', hs, [{ name: 'Wall thickness', values: curve }], 'thickness (mm)', 'static head at that point (m)')] };
      },
      steps: function (v) {
        var p = penstock(v);
        return ['Diameter D = √(4 × ' + v.Q + ' / (π × ' + v.v + ')) = ' + n(p.D) + ' m.', 'Design head = ' + v.Hs + ' × (1 + ' + v.surge + ' / 100) = ' + n(p.Htot) + ' m.', 'Thickness for pressure: 9810 × ' + n(p.Htot) + ' × ' + n(p.D) + ' / (2 × ' + v.sigma + ' MPa × ' + v.eff + ') + ' + v.corr + ' mm = ' + n(p.tp) + ' mm.', 'Smallest practical thickness (' + n(p.D * 1000, 0) + ' + 800) / 400 = ' + n(p.tmin) + ' mm. Use the larger.'];
      },
      tips: 'Reduce the water speed to 3 m/s. How does the diameter and the steel weight change?' },
    { key: 'rockcover', name: '3. Rock cover for a pressure tunnel',
      theory: 'A tunnel left unlined, or lined only with concrete, works only if the rock around it is heavy enough to stop the water pressure from splitting the rock open (<b>hydraulic fracturing</b>). The Norwegian rule of thumb asks for enough rock cover, measured towards the nearest valley side, so that the weight of the rock outweighs the water pressure.',
      formulas: ['Required cover C = h_s γ_w F / (γ_r cos β)', 'h_s = static water head at the tunnel (m), F ≈ 1.3 safety factor', 'β = slope of the valley side (degrees), γ_r = rock density, γ_w = water density'],
      inputs: [['hs', 'Static head at the tunnel (m)', 300], ['beta', 'Slope of the valley side β (degrees)', 35], ['rho', 'Rock density (tonnes per m³)', 2.7], ['F', 'Safety factor F', 1.3], ['actual', 'Rock cover you actually have (m, towards the valley side)', 200]],
      solve: function (v) {
        need(v.hs > 0 && v.beta >= 0 && v.beta < 80 && v.rho > 1.5 && v.F >= 1 && v.actual > 0, 'Check the inputs: slope below 80 degrees, rock density above 1.5.');
        var req = function (b) { return v.hs * 1 * v.F / (v.rho * Math.cos(b * Math.PI / 180)); }, c = req(v.beta), bs = span(0, 60, 12);
        return { out: [['Rock cover needed', c, 'm'], ['Rock cover you have', v.actual, 'm'], ['Margin', v.actual - c, 'm'], ['Cover as a share of the head', c / v.hs * 100, '%']],
          note: ok(v.actual >= c, '✅ The cover is enough by this rule. A real design also checks the rock stresses and does a test.', '⚠ Not enough cover: the water pressure could split the rock. Use a steel lining, move the tunnel deeper into the mountain, or lower the pressure.'),
          plots: [chartOf('Cover needed on steeper valley sides', bs, [{ name: 'Needed', values: bs.map(req) }, { name: 'You have', values: bs.map(function () { return v.actual; }), color: 2 }], 'rock cover (m)', 'valley side slope (degrees)')] };
      },
      steps: function (v) {
        var c = v.hs * v.F / (v.rho * Math.cos(v.beta * Math.PI / 180));
        return ['cos ' + v.beta + '° = ' + n(Math.cos(v.beta * Math.PI / 180)) + '.', 'C = ' + v.hs + ' × 1.0 × ' + v.F + ' / (' + v.rho + ' × ' + n(Math.cos(v.beta * Math.PI / 180)) + ') = ' + n(c) + ' m.', 'Compare with the cover you have: ' + v.actual + ' m.'];
      },
      tips: 'Make the valley side steeper. Why does the cover needed grow?' },
    { key: 'gravitydam', name: '4. Gravity dam stability',
      theory: 'A gravity dam stands by its own weight. Two things could go wrong: it could <b>slide</b> along its base, or it could <b>tip over</b> about its toe. The water pushing sideways and the water pushing up under the base (uplift) both work against the weight.',
      formulas: ['Weight W = ½ B H γ_c;  water push P = ½ γ_w H_w²;  uplift U = ½ k γ_w H_w B', 'Sliding safety = (μ (W − U) + c B) / P', 'Overturning safety = restoring moment / overturning moment, about the toe'],
      inputs: [['H', 'Height of the dam (m)', 60], ['B', 'Width of the base (m)', 48], ['Hw', 'Water depth against the dam (m)', 56], ['gc', 'Unit weight of concrete (kN/m³)', 24], ['mu', 'Friction coefficient μ at the base', 0.75], ['coh', 'Cohesion at the base (kPa)', 100], ['u', 'Uplift factor k (1 with no drains, about 0.67 with drains)', 0.67]],
      solve: function (v) {
        need(v.H > 5 && v.B > 3 && v.Hw > 0 && v.Hw <= v.H && v.gc > 15 && v.mu > 0 && v.coh >= 0 && v.u >= 0 && v.u <= 1, 'Check the inputs: water depth cannot exceed the dam height.');
        var r = gravity(v, v.B), Bs = span(Math.max(10, v.B * 0.6), v.B * 1.4, 10), rs = Bs.map(function (b) { return gravity(v, b); });
        var third = r.x >= v.B / 3 && r.x <= 2 * v.B / 3;
        return { out: [['Sliding safety factor', r.slide, ''], ['Overturning safety factor', r.over, ''], ['Stress at the toe', r.toe, 'kPa'], ['Stress at the heel', r.heel, 'kPa'], ['Weight of the dam', r.W, 'kN per m'], ['Water push', r.P, 'kN per m'], ['Uplift', r.U, 'kN per m']],
          note: (r.slide >= 1.5 && r.over >= 1.5 && third && r.heel >= 0 ? '✅ ' : '⚠ ') + 'Safety factors of about 1.5 or more are normal for usual loads' + (third ? '' : '; the resultant is outside the middle third of the base') + (r.heel < 0 ? '; the heel would be in tension' : '') + '.',
          plots: [chartOf('Safety against base width', Bs, [{ name: 'Sliding', values: rs.map(function (x) { return x.slide; }) }, { name: 'Overturning', values: rs.map(function (x) { return x.over; }), color: 2 }], 'safety factor', 'base width (m)')] };
      },
      steps: function (v) {
        var r = gravity(v, v.B);
        return ['Weight W = 0.5 × ' + v.B + ' × ' + v.H + ' × ' + v.gc + ' = ' + n(r.W, 0) + ' kN per metre.', 'Water push P = 0.5 × 9.81 × ' + v.Hw + '² = ' + n(r.P, 0) + ' kN; uplift U = 0.5 × ' + v.u + ' × 9.81 × ' + v.Hw + ' × ' + v.B + ' = ' + n(r.U, 0) + ' kN.', 'Sliding safety = (' + v.mu + ' × ' + n(r.W - r.U, 0) + ' + ' + v.coh + ' × ' + v.B + ') / ' + n(r.P, 0) + ' = ' + n(r.slide) + '.', 'Moments about the toe: restoring (W − U) × 2B/3 = ' + n((r.W - r.U) * 2 * v.B / 3, 0) + ', overturning P × H_w/3 = ' + n(r.P * v.Hw / 3, 0) + ', ratio ' + n(r.over) + '.'];
      },
      tips: 'Set the uplift factor to 1 (no drains). Which safety factor suffers most?' },
    { key: 'rockfill', name: '5. Rockfill dam section and volume',
      theory: 'A rockfill dam is a heap of carefully placed rock. Its slopes are gentle, so it is wide at the base. A thin watertight face (concrete slab, asphalt or a clay core) keeps the water out. How much rock it needs grows quickly with height.',
      formulas: ['Base width B = crest width + H (m_u + m_d)', 'Cross-section area A = H (crest width + B) / 2', 'Volume ≈ A × crest length × valley shape factor'],
      inputs: [['H', 'Height of the dam (m)', 100], ['w', 'Crest width (m)', 10], ['mu', 'Upstream slope (horizontal per 1 vertical)', 1.4], ['md', 'Downstream slope (horizontal per 1 vertical)', 1.6], ['Lc', 'Crest length (m)', 400], ['shape', 'Average length as a share of crest length (%) (V valley 35, U valley 65)', 40]],
      solve: function (v) {
        need(v.H > 5 && v.w > 2 && v.mu >= 1 && v.md >= 1 && v.Lc > 20 && v.shape > 10 && v.shape <= 100, 'Check the inputs: slopes of 1 or flatter.');
        var vol = function (h) { var b = v.w + h * (v.mu + v.md); return h * (v.w + b) / 2 * v.Lc * v.shape / 100; }, B = v.w + v.H * (v.mu + v.md), hs = span(v.H * 0.5, v.H * 1.5, 10);
        return { out: [['Base width', B, 'm'], ['Cross-section area', v.H * (v.w + B) / 2, 'm²'], ['Rockfill volume', vol(v.H) / 1e6, 'million m³'], ['Length of the upstream face', v.H * Math.sqrt(1 + v.mu * v.mu), 'm'], ['Volume if 10 % higher', vol(v.H * 1.1) / 1e6, 'million m³']],
          plots: [chartOf('Volume against height', hs, [{ name: 'Rockfill volume', values: hs.map(function (h) { return vol(h) / 1e6; }) }], 'million m³', 'dam height (m)')] };
      },
      steps: function (v) {
        var B = v.w + v.H * (v.mu + v.md);
        return ['Base width = ' + v.w + ' + ' + v.H + ' × (' + v.mu + ' + ' + v.md + ') = ' + n(B) + ' m.', 'Area = ' + v.H + ' × (' + v.w + ' + ' + n(B) + ') / 2 = ' + n(v.H * (v.w + B) / 2, 0) + ' m².', 'Volume = ' + n(v.H * (v.w + B) / 2, 0) + ' × ' + v.Lc + ' × ' + v.shape + ' % = ' + n(v.H * (v.w + B) / 2 * v.Lc * v.shape / 100 / 1e6) + ' million m³.'];
      },
      tips: 'Raise the dam by 10 %. By how much does the volume grow?' },
    { key: 'concreteheat', name: '6. Heat in mass concrete',
      theory: 'When cement hardens it gives off heat. In a thick dam block the heat cannot escape, so the middle warms by tens of degrees. When it later cools it shrinks, and if the temperature drop is too large it <b>cracks</b>. Designers limit the cement, choose low-heat cement, or cool the mix.',
      formulas: ['Adiabatic rise ΔT = C H_c / (ρ c)', 'Peak temperature = placing temperature + ΔT × (1 − heat lost)', 'Drop to stable temperature = peak − stable temperature'],
      inputs: [['C', 'Cement in the mix (kg per m³)', 250], ['Hc', 'Heat given by the cement (kJ per kg; low-heat about 250, ordinary about 400)', 300], ['Tp', 'Temperature of the concrete when placed (°C)', 22], ['Ts', 'Final stable temperature of the dam (°C)', 15], ['loss', 'Share of heat lost during setting (0 to 0.5)', 0.2], ['lim', 'Allowed drop to the stable temperature (°C)', 20]],
      solve: function (v) {
        need(v.C > 50 && v.Hc > 100 && v.loss >= 0 && v.loss < 0.9 && v.lim > 0, 'Check the inputs.');
        var rc = 2400 * 0.95, dT = v.C * v.Hc / rc, eff = dT * (1 - v.loss), peak = v.Tp + eff, drop = peak - v.Ts, cmax = Math.max(0, (v.lim - (v.Tp - v.Ts)) * rc / (v.Hc * (1 - v.loss))), days = span(0, 28, 14);
        return { out: [['Temperature rise if no heat escapes', dT, '°C'], ['Peak temperature of the concrete', peak, '°C'], ['Drop to the stable temperature', drop, '°C'], ['Most cement allowed for the limit', cmax, 'kg per m³'], ['Pre-cooling needed', Math.max(0, drop - v.lim), '°C']],
          note: ok(drop <= v.lim, '✅ The drop is within the limit.', '⚠ The drop is too big. Lower the cement, use low-heat cement, or cool the aggregate and water before mixing.'),
          plots: [chartOf('Temperature of the block over time', days, [{ name: 'Concrete temperature', values: days.map(function (d) { return v.Tp + eff * (1 - Math.exp(-0.3 * d)); }) }, { name: 'Stable temperature', values: days.map(function () { return v.Ts; }), color: 2 }], 'temperature (°C)', 'days after placing')] };
      },
      steps: function (v) {
        var rc = 2400 * 0.95, dT = v.C * v.Hc / rc;
        return ['ρ c = 2400 × 0.95 = ' + n(rc, 0) + ' kJ per m³ per °C.', 'ΔT = ' + v.C + ' × ' + v.Hc + ' / ' + n(rc, 0) + ' = ' + n(dT) + ' °C if no heat escapes.', 'After the share lost: ' + n(dT * (1 - v.loss)) + ' °C, so the peak is ' + n(v.Tp + dT * (1 - v.loss)) + ' °C.', 'The block later cools from that peak to the stable ' + v.Ts + ' °C.'];
      },
      tips: 'Switch to low-heat cement (250 kJ/kg). How much cement can you use now?' },
    { key: 'generator', name: '7. Generator speed and size',
      theory: 'A generator must turn at a speed fixed by the number of magnetic poles and the grid frequency. So the turbine speed is chosen to match a whole number of pole pairs. The generator is rated in apparent power (kVA), which is larger than the real power because of the power factor.',
      formulas: ['Synchronous speed n = 120 f / p  (rpm, p = number of poles)', 'Apparent power S = P_turbine × η_generator / power factor', 'Runaway speed = ratio × synchronous speed'],
      inputs: [['f', 'Grid frequency (Hz)', 50], ['rpm', 'Speed the turbine would like (rpm)', 430], ['P', 'Turbine power (MW)', 30], ['eta', 'Generator efficiency', 0.97], ['pf', 'Power factor', 0.9], ['run', 'Runaway speed ratio (Francis about 1.8, Kaplan up to 2.6, Pelton about 1.8)', 1.8]],
      solve: function (v) {
        need(v.f > 0 && v.rpm > 20 && v.P > 0 && v.eta > 0.5 && v.eta <= 1 && v.pf > 0.5 && v.pf <= 1 && v.run >= 1, 'Check the inputs.');
        var poles = Math.max(2, 2 * Math.round(120 * v.f / v.rpm / 2)), ns = 120 * v.f / poles, ps = [4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40];
        return { out: [['Number of poles', poles, ''], ['Speed the generator turns', ns, 'rpm'], ['Runaway speed', v.run * ns, 'rpm'], ['Rated power of the generator', v.P * v.eta / v.pf, 'MVA'], ['Electric power out', v.P * v.eta, 'MW']],
          note: ok(Math.abs(ns - v.rpm) / v.rpm > 0.03, 'The speed the generator allows is not the one you asked for: the turbine is then designed for ' + n(ns, 0) + ' rpm.', 'The turbine speed matches the generator closely.'),
          plots: [chartOf('Speed of the generator against poles', ps, [{ name: 'Speed', values: ps.map(function (p) { return 120 * v.f / p; }) }], 'speed (rpm)', 'number of poles')] };
      },
      steps: function (v) {
        var poles = Math.max(2, 2 * Math.round(120 * v.f / v.rpm / 2));
        return ['Poles wanted = 120 × ' + v.f + ' / ' + v.rpm + ' = ' + n(120 * v.f / v.rpm) + ', rounded to an even number: ' + poles + '.', 'Speed = 120 × ' + v.f + ' / ' + poles + ' = ' + n(120 * v.f / poles, 1) + ' rpm.', 'S = ' + v.P + ' × ' + v.eta + ' / ' + v.pf + ' = ' + n(v.P * v.eta / v.pf) + ' MVA.'];
      },
      tips: 'Ask for 150 rpm, as a Pelton turbine might. How many poles does the generator need?' },
    { key: 'transmission', name: '8. Transmission line loss and voltage',
      theory: 'Sending power far costs energy. The loss grows with the <b>square of the current</b>. Raising the voltage cuts the current for the same power, so a higher-voltage line wastes much less. That is why long lines use very high voltages.',
      formulas: ['Current I = P / (√3 V cos φ)', 'Loss = 3 I² R L', 'Voltage drop (%) ≈ 100 P L (R + X tan φ) / V²  (P in MW, V in kV)'],
      inputs: [['P', 'Power sent (MW)', 60], ['V', 'Line voltage (kV)', 132], ['pf', 'Power factor', 0.95], ['L', 'Line length (km)', 60], ['R', 'Resistance of the conductor (ohm per km)', 0.07], ['X', 'Reactance of the line (ohm per km)', 0.4]],
      solve: function (v) {
        need(v.P > 0 && v.V > 5 && v.pf > 0.5 && v.pf <= 1 && v.L > 0 && v.R > 0 && v.X >= 0, 'Check the inputs.');
        var loss = function (V) { var I = v.P * 1e6 / (Math.sqrt(3) * V * 1e3 * v.pf); return 3 * I * I * v.R * v.L / 1e6; }, I = v.P * 1e6 / (Math.sqrt(3) * v.V * 1e3 * v.pf), tan = Math.tan(Math.acos(v.pf)), volts = [33, 66, 132, 220, 400];
        return { out: [['Current in each wire', I, 'A'], ['Power lost', loss(v.V), 'MW'], ['Share of the power lost', loss(v.V) / v.P * 100, '%'], ['Voltage drop', 100 * v.P * v.L * (v.R + v.X * tan) / (v.V * v.V), '%']],
          note: ok(loss(v.V) / v.P > 0.05, 'More than 5 % is lost: a higher voltage or a thicker conductor would pay.', 'The loss is modest.'),
          plots: [chartOf('Loss against voltage for the same power and distance', volts, [{ name: 'Share lost (%)', values: volts.map(function (V) { return loss(V) / v.P * 100; }) }], 'share lost (%)', 'line voltage (kV)')] };
      },
      steps: function (v) {
        var I = v.P * 1e6 / (Math.sqrt(3) * v.V * 1e3 * v.pf);
        return ['I = ' + v.P + ' × 10⁶ / (√3 × ' + v.V + ' × 10³ × ' + v.pf + ') = ' + n(I) + ' A.', 'Loss = 3 × ' + n(I) + '² × ' + v.R + ' × ' + v.L + ' = ' + n(3 * I * I * v.R * v.L / 1e6) + ' MW.', 'That is ' + n(3 * I * I * v.R * v.L / 1e6 / v.P * 100) + ' % of the power sent.'];
      },
      tips: 'Double the voltage. By what factor does the loss fall?' },
    { key: 'cavitation', name: '9. Turbine setting and cavitation',
      theory: 'Water pressure at the turbine outlet can drop so low that the water boils in the cold, forming bubbles that collapse on the metal and pit it: <b>cavitation</b>. The lower the air pressure (high altitude) and the higher the turbine sits above the tailwater, the greater the risk. The design limit is the <b>Thoma number</b> σ.',
      formulas: ['σ plant = (H_a − H_v − H_s) / H', 'Highest safe setting H_s = H_a − H_v − σ_c H', 'H_a = air pressure head (falls with altitude), H_v = vapour pressure head (rises with temperature)'],
      inputs: [['z', 'Altitude of the powerhouse (m above sea level)', 600], ['T', 'Water temperature (°C)', 15], ['H', 'Net head on the turbine (m)', 120], ['sc', 'Critical Thoma number σ_c (from the turbine supplier)', 0.1], ['Hs', 'Height of the turbine above the tailwater (m; negative if below)', -4]],
      solve: function (v) {
        need(v.z >= 0 && v.z < 6000 && v.T >= 0 && v.T < 60 && v.H > 5 && v.sc > 0 && v.sc < 1, 'Check the inputs.');
        var Ha = airHead(v.z), Hv = vapourHead(v.T), max = Ha - Hv - v.sc * v.H, sig = (Ha - Hv - v.Hs) / v.H, zs = span(0, 4000, 8);
        return { out: [['Air pressure head', Ha, 'm'], ['Vapour pressure head', Hv, 'm'], ['Highest safe setting above tailwater', max, 'm'], ['Thoma number of your setting', sig, ''], ['Margin over the critical value', sig - v.sc, '']],
          note: ok(v.Hs <= max, '✅ Your turbine sits low enough.', '⚠ Your turbine is too high: lower it (or dig the powerhouse deeper), or cavitation will pit the runner.'),
          plots: [chartOf('Highest safe setting against altitude', zs, [{ name: 'Safe setting', values: zs.map(function (z) { return airHead(z) - Hv - v.sc * v.H; }) }], 'height above tailwater (m)', 'altitude (m)')] };
      },
      steps: function (v) {
        var Ha = airHead(v.z), Hv = vapourHead(v.T);
        return ['Air pressure head at ' + v.z + ' m: ' + n(Ha) + ' m of water.', 'Vapour pressure head at ' + v.T + ' °C: ' + n(Hv) + ' m.', 'H_s max = ' + n(Ha) + ' − ' + n(Hv) + ' − ' + v.sc + ' × ' + v.H + ' = ' + n(Ha - Hv - v.sc * v.H) + ' m.'];
      },
      tips: 'Move the powerhouse to 3,000 m altitude. How far must the turbine sink?' },
    { key: 'floodrisk', name: '10. Flood risk over a project’s life',
      theory: 'A “100-year flood” does not come once in a hundred years. It has a 1 in 100 chance <b>every year</b>. Over the life of a dam or a cofferdam the chances add up. Designers pick a return period so that the risk over the working life is acceptable.',
      formulas: ['Chance of at least one flood in n years = 1 − (1 − 1/T)^n', 'Return period needed for a risk r over n years: T = 1 / (1 − (1 − r)^(1/n))'],
      inputs: [['T', 'Return period of the design flood T (years)', 100], ['life', 'Length of the working period (years)', 30], ['risk', 'Risk you can accept over that period (%)', 5]],
      solve: function (v) {
        need(v.T > 1 && v.life >= 1 && v.risk > 0 && v.risk < 100, 'T above 1, working period at least 1 year, risk between 0 and 100 %.');
        var P = function (T, nn) { return 1 - Math.pow(1 - 1 / T, nn); }, years = [5, 10, 20, 30, 50, 75, 100];
        return { out: [['Chance of at least one such flood', P(v.T, v.life) * 100, '%'], ['Chance of none', (1 - P(v.T, v.life)) * 100, '%'], ['Expected number of such floods', v.life / v.T, ''], ['Return period needed for your risk', 1 / (1 - Math.pow(1 - v.risk / 100, 1 / v.life)), 'years']],
          plots: [chartOf('Risk grows with time', years, [{ name: 'T = ' + v.T + ' years', values: years.map(function (y) { return P(v.T, y) * 100; }) }, { name: 'T = ' + n(v.T / 10, 0) + ' years', values: years.map(function (y) { return P(v.T / 10, y) * 100; }), color: 2 }, { name: 'T = ' + n(v.T * 10, 0) + ' years', values: years.map(function (y) { return P(v.T * 10, y) * 100; }), color: 3 }], 'chance of at least one (%)', 'years of use')] };
      },
      steps: function (v) {
        return ['Chance of no flood in one year = 1 − 1/' + v.T + ' = ' + n(1 - 1 / v.T, 4) + '.', 'Chance of none in ' + v.life + ' years = ' + n(Math.pow(1 - 1 / v.T, v.life), 4) + '.', 'So the chance of at least one = ' + n((1 - Math.pow(1 - 1 / v.T, v.life)) * 100) + ' %.'];
      },
      tips: 'A cofferdam used for 3 years is built for a 25-year flood. How risky is that?' },
    { key: 'seasonal', name: '11. Seasonal energy and firm power',
      theory: 'A river-based plant makes lots of energy in the monsoon and little in the dry season, while people need power all year. <b>Firm energy</b> is what the plant can promise even in the driest month. The gap between demand and the plant’s output has to be filled by storage, imports or thermal plants.',
      formulas: ['Monthly energy = 9.81 × η × H × flow used × hours in the month', 'Flow used = river flow minus the release left in the river, limited to the design flow', 'Firm energy = energy of the driest month'],
      inputs: [['Q', 'Average river flow in each month, Jan to Dec (m³/s)', '10, 8, 7, 9, 20, 60, 150, 190, 100, 40, 20, 13', null, 'text'], ['H', 'Head (m)', 200], ['eta', 'Efficiency', 0.88], ['Qd', 'Design flow (m³/s)', 90], ['Qe', 'Release left in the river (m³/s)', 3], ['dem', 'Demand each month as a share of the plant’s average month (%)', 100]],
      solve: function (v) {
        var Q = nums(v.Q, 12).slice(0, 12);
        need(v.H > 1 && v.eta > 0.3 && v.eta <= 1 && v.Qd > 0 && v.Qe >= 0 && v.dem > 0, 'Check the inputs.');
        var E = Q.map(function (q, m) { return g * v.eta * v.H * Math.min(Math.max(q - v.Qe, 0), v.Qd) * DAYS[m] * 24 / 1e6; }), tot = sum(E), avg = tot / 12, dem = avg * v.dem / 100;
        var dry = [10, 11, 0, 1, 2, 3].reduce(function (s, m) { return s + E[m]; }, 0), gap = sum(E.map(function (e) { return Math.max(dem - e, 0); }));
        return { out: [['Energy in a year', tot, 'GWh'], ['Firm energy (driest month)', Math.min.apply(null, E), 'GWh per month'], ['Share made in the dry months (Nov to Apr)', dry / tot * 100, '%'], ['Gap to fill with other sources', gap, 'GWh'], ['Plant runs at', tot * 1e6 / (g * v.eta * v.H * v.Qd * 8766) * 100, '% of full power']],
          plots: [chartOf('Energy made each month', MONTHS, [{ name: 'Plant output (GWh)', values: E, kind: 'bar' }, { name: 'Demand (GWh)', values: E.map(function () { return dem; }), color: 2 }], 'energy (GWh)', 'month')],
          table: { head: ['Month', 'River flow', 'Energy (GWh)'], rows: MONTHS.map(function (m, i) { return [m, Q[i], E[i]]; }) } };
      },
      steps: function (v) {
        var Q = nums(v.Q, 12), q = Math.min(Math.max(Q[7] - v.Qe, 0), v.Qd);
        return ['For August the river gives ' + Q[7] + ' m³/s. Take away the ' + v.Qe + ' m³/s left in the river: ' + n(Q[7] - v.Qe) + ' m³/s, limited to the design flow: ' + n(q) + ' m³/s.', 'Energy = 9.81 × ' + v.eta + ' × ' + v.H + ' × ' + n(q) + ' × ' + (DAYS[7] * 24) + ' hours = ' + n(g * v.eta * v.H * q * DAYS[7] * 24 / 1e6) + ' GWh.', 'Add up the twelve months, and find the smallest month for the firm energy.'];
      },
      tips: 'Raise the design flow to 190. How much does the dry-season share change?' },
    { key: 'maintenance', name: '12. Best maintenance interval',
      theory: 'Replacing a part too early wastes its remaining life. Replacing it too late risks a failure that costs far more. For parts that wear out (the failure rate rises with age) there is a <b>best age</b> to replace them, where the cost per year is lowest.',
      formulas: ['Reliability R(t) = e^(−(t/η)^β)  (Weibull)', 'Cost per year = [C_p R(T) + C_f (1 − R(T))] / ∫₀ᵀ R(t) dt', 'Run to failure: C_f / (η Γ(1 + 1/β))'],
      inputs: [['beta', 'Wear-out shape β (above 1 means it wears out; 3 is typical)', 3], ['eta', 'Typical life η (years)', 25], ['cp', 'Cost of planned replacement (million US$)', 0.8], ['cf', 'Cost if it fails first (million US$)', 4]],
      solve: function (v) {
        need(v.beta > 1.05 && v.beta < 8 && v.eta > 1 && v.cp > 0 && v.cf > v.cp, 'Wear-out shape above 1, and a failure must cost more than a planned replacement.');
        var m = maintenance(v), Ts = span(Math.max(2, m.T * 0.3), Math.min(m.T * 2.2, v.eta * 2.4), 12);
        return { out: [['Best age to replace', m.T, 'years'], ['Cost per year at that age', m.cost, 'million US$'], ['Cost per year if run to failure', m.run, 'million US$'], ['Saving', (1 - m.cost / m.run) * 100, '%']],
          note: ok(m.run <= m.cost * 1.02, 'Replacement planned ahead does not pay here: the failure is cheap enough.', 'Planning the replacement saves money.'),
          plots: [chartOf('Cost per year against replacement age', Ts, [{ name: 'Cost per year', values: Ts.map(m.rate) }, { name: 'Run to failure', values: Ts.map(function () { return m.run; }), color: 2 }], 'million US$ a year', 'replace at age (years)')] };
      },
      steps: function (v) {
        var m = maintenance(v);
        return ['Typical failure time: η Γ(1 + 1/β) = ' + n(v.eta * gamma(1 + 1 / v.beta)) + ' years.', 'Run to failure costs ' + v.cf + ' / ' + n(v.eta * gamma(1 + 1 / v.beta)) + ' = ' + n(m.run) + ' million US$ a year.', 'Try ages from 0.25 years upward; the cost per year is lowest at ' + n(m.T) + ' years: ' + n(m.cost) + ' million US$ a year.'];
      },
      tips: 'Make a failure cost 20 million. Should you replace earlier or later?' },
    { key: 'tunnelschedule', name: '13. Tunnel construction time',
      theory: 'The tunnel usually decides when a hydropower plant can start. Its time is the length divided by how fast the crews advance, plus the setting-up before and the lining after. More faces (starting from several adits) shorten the time, but each adit costs money.',
      formulas: ['Excavation time = length / (faces × advance per day × share of working days)', 'Total = set-up + excavation + lining and grouting'],
      inputs: [['L', 'Tunnel length (m)', 6000], ['faces', 'Number of working faces', 2], ['adv', 'Advance per face per working day (m; drill and blast about 4 to 8)', 5.5], ['util', 'Share of days actually working (%)', 80], ['setup', 'Set-up before excavation (months)', 4], ['lining', 'Lining, grouting and finishing after (months)', 6]],
      solve: function (v) {
        need(v.L > 50 && v.faces >= 1 && v.faces <= 12 && v.adv > 0.5 && v.util > 20 && v.util <= 100 && v.setup >= 0 && v.lining >= 0, 'Check the inputs.');
        var rate = v.adv * v.util / 100 * 30.4, months = function (f) { return v.L / (f * rate); }, ex = months(Math.round(v.faces)), fs = [1, 2, 3, 4];
        return { out: [['Time to excavate', ex, 'months'], ['Total time for the tunnel works', ex + v.setup + v.lining, 'months'], ['Progress of each face', rate, 'm per month'], ['Time saved by one more face', ex - months(Math.round(v.faces) + 1), 'months']],
          plots: [chartOf('Excavation time against number of faces', fs, [{ name: 'Months', values: fs.map(months), kind: 'bar' }], 'months to excavate', 'working faces')] };
      },
      steps: function (v) {
        var rate = v.adv * v.util / 100 * 30.4;
        return ['Each face advances ' + v.adv + ' m × ' + v.util + ' % × 30.4 days = ' + n(rate) + ' m per month.', 'Excavation = ' + v.L + ' / (' + Math.round(v.faces) + ' × ' + n(rate) + ') = ' + n(v.L / (Math.round(v.faces) * rate)) + ' months.', 'Add ' + v.setup + ' months of set-up and ' + v.lining + ' months of lining.'];
      },
      tips: 'Compare 2 faces and 4 faces. Is the second pair of faces worth it?' },
    { key: 'muck', name: '14. Rock excavated: volume, trucks and spoil',
      theory: 'Digging a tunnel or a powerhouse cavern brings out a lot of rock. Broken rock takes <b>more space</b> than it did in the mountain (it “swells”). That rock has to be hauled and either reused as aggregate or placed in a spoil tip that is shaped and planted, so the landscape recovers.',
      formulas: ['Volume in the rock = length × cross-section', 'Loose volume = in-rock volume × swell factor', 'Tip footprint ≈ volume to the tip / height'],
      inputs: [['L', 'Tunnel length (m)', 8000], ['A', 'Excavated cross-section (m²)', 60], ['sw', 'Swell factor (broken rock is about 1.4 to 1.7 times larger)', 1.6], ['truck', 'Truck load (m³ of loose rock)', 12], ['reuse', 'Share reused as concrete aggregate or fill (%)', 30], ['h', 'Height of the spoil tip (m)', 15]],
      solve: function (v) {
        need(v.L > 0 && v.A > 3 && v.sw >= 1 && v.truck > 1 && v.reuse >= 0 && v.reuse <= 100 && v.h > 1, 'Check the inputs.');
        var solid = v.L * v.A, loose = solid * v.sw, tip = loose * (1 - v.reuse / 100);
        return { out: [['Volume dug out of the mountain', solid, 'm³'], ['Loose volume to haul', loose, 'm³'], ['Truck loads', loose / v.truck, ''], ['Rock sent to the spoil tip', tip, 'm³'], ['Space the tip covers', tip / v.h / 1e4, 'hectares']],
          plots: [chartOf('Where the rock goes', ['In the rock', 'Loose', 'To the tip', 'Reused'], [{ name: 'Volume (thousand m³)', values: [solid / 1e3, loose / 1e3, tip / 1e3, loose * v.reuse / 100 / 1e3], kind: 'bar' }], 'thousand m³', '')] };
      },
      steps: function (v) {
        var solid = v.L * v.A;
        return ['In the rock: ' + v.L + ' × ' + v.A + ' = ' + n(solid, 0) + ' m³.', 'Loose: ' + n(solid, 0) + ' × ' + v.sw + ' = ' + n(solid * v.sw, 0) + ' m³, which is ' + n(solid * v.sw / v.truck, 0) + ' truck loads of ' + v.truck + ' m³.', 'After reusing ' + v.reuse + ' %, ' + n(solid * v.sw * (1 - v.reuse / 100), 0) + ' m³ goes to a tip ' + v.h + ' m high.'];
      },
      tips: 'Reuse more of the rock. What happens to the tip area?' },
    { key: 'rockq', name: '15. Rock mass quality (Q system)',
      theory: 'Before choosing the support of a tunnel, engineers rate the rock with the <b>Q value</b>. It combines six things the geologist can see or measure: how broken the rock is, how many joint sets there are, how rough and clean the joints are, the water, and the stress. The bigger Q is, the better the rock.',
      formulas: ['Q = (RQD / J_n) × (J_r / J_a) × (J_w / SRF)', 'RQD / J_n: how big the rock blocks are', 'J_r / J_a: how well the joint surfaces grip', 'J_w / SRF: the effect of water and stress'],
      inputs: [['rqd', 'Rock quality designation RQD (%)', 70], ['jn', 'Number of joint sets J_n', 4, [[0.5, 'Massive, few joints (0.5)'], [2, 'One set (2)'], [4, 'Two sets (4)'], [9, 'Three sets (9)'], [15, 'Four or more sets (15)'], [20, 'Crushed rock (20)']]], ['jr', 'Roughness of the joints J_r', 1.5, [[4, 'Discontinuous (4)'], [3, 'Rough, wavy (3)'], [2, 'Smooth, wavy (2)'], [1.5, 'Rough, planar (1.5)'], [1, 'Smooth, planar (1)'], [0.5, 'Slickensided (0.5)']]], ['ja', 'Alteration of the joints J_a', 1, [[0.75, 'Tight, healed (0.75)'], [1, 'Clean, unaltered (1)'], [2, 'Slightly altered (2)'], [4, 'Clay coatings (4)'], [8, 'Thick clay (8)'], [12, 'Swelling clay (12)']]], ['jw', 'Water J_w', 1, [[1, 'Dry or small inflow (1)'], [0.66, 'Medium inflow (0.66)'], [0.33, 'Large inflow (0.33)'], [0.1, 'Very large inflow (0.1)']]], ['srf', 'Stress reduction factor SRF', 1, [[1, 'Medium stress, competent rock (1)'], [2.5, 'Single weak zone (2.5)'], [5, 'Several weak zones (5)'], [10, 'Squeezing or very heavy stress (10)']]]],
      solve: function (v) {
        need(v.rqd >= 0 && v.rqd <= 100, 'RQD is between 0 and 100 %.');
        var rqd = Math.max(v.rqd, 10), jn = +v.jn, jr = +v.jr, ja = +v.ja, jw = +v.jw, srf = +v.srf, q = rqd / jn * jr / ja * jw / srf, cls = QCLASS.filter(function (c) { return q < c[0]; })[0][1];
        return { out: [['Q value', q, ''], ['Rock class', cls, ''], ['Block size RQD / J_n', rqd / jn, ''], ['Joint grip J_r / J_a', jr / ja, ''], ['Water and stress J_w / SRF', jw / srf, '']],
          note: 'Very low Q means heavy support (and slow work); high Q means little or none. The real support design uses charts and judgement.',
          plots: [chartOf('The three parts of Q', ['Block size', 'Joint grip', 'Water and stress'], [{ name: 'Value', values: [rqd / jn, jr / ja, jw / srf], kind: 'bar' }], 'value', '')] };
      },
      steps: function (v) {
        var rqd = Math.max(v.rqd, 10);
        return ['RQD / J_n = ' + rqd + ' / ' + v.jn + ' = ' + n(rqd / v.jn) + '.', 'J_r / J_a = ' + v.jr + ' / ' + v.ja + ' = ' + n(v.jr / v.ja) + '.', 'J_w / SRF = ' + v.jw + ' / ' + v.srf + ' = ' + n(v.jw / v.srf) + '.', 'Multiply the three: Q = ' + n(rqd / v.jn * v.jr / v.ja * v.jw / v.srf) + '.'];
      },
      tips: 'Change the joints from clean (1) to clay-coated (4). How far does the class drop?' }
  ];

  window.DESIGN = {};
  PARTS.forEach(function (p) { window.DESIGN[p.key] = p; });
  window.HXTRA = { key: 'design-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['NTNU “Hydropower Development”, Volumes 1 to 17 (Norwegian University of Science and Technology).', 'Gulliver, J. S. and Arndt, R. E. A., editors (1991). Hydropower Engineering Handbook. McGraw-Hill.', 'Mosonyi, E. Water Power Development. Akadémiai Kiadó.', 'Chow, V. T., Maidment, D. R. and Mays, L. W. (1988). Applied Hydrology. McGraw-Hill.']],
    ['Methods and standards', ['Barton, N., Lien, R. and Lunde, J. (1974). Engineering classification of rock masses for the design of tunnel support. Rock Mechanics, 6, 189–236.', 'Broch, E. (1982). The development of unlined pressure shafts and tunnels in Norway. Rock Mechanics, Supplement 12.', 'Weibull, W. (1951). A statistical distribution function of wide applicability. Journal of Applied Mechanics, 18, 293–297.', 'Indian Standards IS 11639 (penstocks), IS 4880 (tunnels), IS 12837 (hydraulic turbines).']],
    ['Note', ['These calculators teach the method and give first estimates. A real project needs checked design, local standards and site data.']]
  ] };
})();
