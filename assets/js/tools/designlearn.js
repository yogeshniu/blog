/* Hydropower design calculators: theory, inputs, results, graphs and worked steps.
 * Sets window.HXTRA.only (shown by hydraulics.js) and window.DESIGN (used by the stories).
 * Standard engineering methods, written from the published formulas; the example numbers are made up for teaching.
 * They are for learning and first estimates, not a substitute for a checked design.
 */
(function () {
  var g = 9.81, HX = window.HX, NL = window.NL, need = NL.need, span = NL.span, chartOf = NL.chartOf, nums = NL.nums, sum = NL.sum, gamma = NL.gamma;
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
      tips: 'Change the joints from clean (1) to clay-coated (4). How far does the class drop?' },
    { key: 'intake', name: '16. Side intake orifice',
      theory: 'A <b>side intake</b> takes water from the bank of a river through a rectangular opening (an orifice) without a high dam. It is the cheapest headworks for small and micro hydro. The opening is sized so that the design flow passes with only a small drop in water level.</p><p><b>The catch:</b> in a flood the river stands much higher than usual, and the same opening lets in far more water than you want. That extra water must be spilled back to the river, or it will overtop the canal and wash the hillside away.',
      formulas: ['Q = C A √(2g (h_r − h_h))', 'A = width × height of the opening', 'C ≈ 0.6 for rough sharp edges, about 0.8 for a smooth finish'],
      inputs: [['Q', 'Flow to divert, including flushing water (m³/s)', 0.42], ['a', 'Height of the opening (m)', 0.25], ['C', 'Discharge coefficient C', 0.7], ['dh', 'Water level difference river to canal in normal flow (m)', 0.05], ['dhf', 'Water level difference in a flood (m)', 1]],
      solve: function (v) {
        need(v.Q > 0 && v.a > 0 && v.C > 0.3 && v.C <= 1 && v.dh > 0 && v.dhf >= v.dh, 'The flood difference cannot be smaller than the normal one.');
        var V = v.C * Math.sqrt(2 * g * v.dh), B = v.Q / (V * v.a), Qf = v.C * B * v.a * Math.sqrt(2 * g * v.dhf), hs = span(v.dh, Math.max(v.dhf, v.dh * 2), 10);
        return { out: [['Orifice width', B, 'm'], ['Water speed through the opening', V, 'm/s'], ['Flood flow entering', Qf, 'm³/s'], ['Water to spill back', Qf - v.Q, 'm³/s'], ['Flood flow is this many times the design', Qf / v.Q, '']],
          note: ok(V > 1.2, '⚠ Fast entry drags sand and stones in: use a wider or taller opening.', 'Keep the entry speed modest to draw in less sediment.'),
          plots: [chartOf('More water comes in as the river rises', hs, [{ name: 'Flow entering', values: hs.map(function (h) { return v.C * B * v.a * Math.sqrt(2 * g * h); }) }, { name: 'Design flow', values: hs.map(function () { return v.Q; }), color: 2 }], 'flow (m³/s)', 'level difference (m)')] };
      },
      steps: function (v) {
        var V = v.C * Math.sqrt(2 * g * v.dh), B = v.Q / (V * v.a);
        return ['Speed V = ' + v.C + ' × √(2 × 9.81 × ' + v.dh + ') = ' + n(V) + ' m/s.', 'Width = ' + v.Q + ' / (' + n(V) + ' × ' + v.a + ') = ' + n(B) + ' m.', 'In a flood: Q = ' + v.C + ' × ' + n(B) + ' × ' + v.a + ' × √(2 × 9.81 × ' + v.dhf + ') = ' + n(v.C * B * v.a * Math.sqrt(2 * g * v.dhf)) + ' m³/s.'];
      },
      tips: 'Put a lower, wider opening in place of a tall one. What happens to the flood inflow?' },
    { key: 'trashrack', name: '17. Trash rack and its head loss',
      theory: 'A <b>trash rack</b> is a grid of steel bars that stops logs, leaves and stones from entering the canal or the penstock. The water speed through it is kept low, so that rubbish does not stick hard and the loss of head stays small.</p><p>A clean rack loses very little head. A <b>blocked</b> rack can lose a great deal, so it needs to be raked regularly, especially in the monsoon.',
      formulas: ['Kirschmer: h = β (t / b)^(4/3) sin θ · V² / 2g', 'Gross rack area = (Q / V) × (b + t) / b', 'β = 2.42 rectangular bars, 1.79 rounded, 1.67 round'],
      inputs: [['Q', 'Flow through the rack (m³/s)', 0.45], ['V', 'Approach speed (m/s; about 0.6 for a coarse rack)', 0.6], ['t', 'Bar thickness (mm)', 8], ['b', 'Clear gap between bars (mm)', 75], ['th', 'Angle of the rack to the horizontal θ (degrees)', 70], ['beta', 'Bar shape', 2.42, [[2.42, 'Rectangular (2.42)'], [1.79, 'Rounded front (1.79)'], [1.67, 'Round (1.67)']]], ['D', 'Water depth at the rack (m)', 0.8]],
      solve: function (v) {
        need(v.Q > 0 && v.V > 0 && v.t > 0 && v.b > v.t && v.th > 20 && v.th <= 90 && v.D > 0, 'The gap must be larger than the bar; angle between 20 and 90 degrees.');
        var beta = +v.beta, s = Math.sin(v.th * Math.PI / 180), h = beta * Math.pow(v.t / v.b, 4 / 3) * s * v.V * v.V / (2 * g), gross = v.Q / v.V * (v.b + v.t) / v.b, width = gross / (v.D / s), vs = span(0.3, 1.5, 12);
        return { out: [['Head lost through a clean rack', h * 1000, 'mm'], ['Gross rack area', gross, 'm²'], ['Rack width needed', width, 'm'], ['Head lost if half blocked', h * 1000 * 4, 'mm']],
          note: 'A half blocked rack has twice the speed through the gaps, so about four times the loss.',
          plots: [chartOf('Loss rises with the square of the speed', vs, [{ name: 'Head loss', values: vs.map(function (x) { return beta * Math.pow(v.t / v.b, 4 / 3) * s * x * x / (2 * g) * 1000; }) }], 'head loss (mm)', 'approach speed (m/s)')] };
      },
      steps: function (v) {
        var s = Math.sin(v.th * Math.PI / 180), h = v.beta * Math.pow(v.t / v.b, 4 / 3) * s * v.V * v.V / (2 * g), gross = v.Q / v.V * (v.b + +v.t) / v.b;
        return ['h = ' + v.beta + ' × (' + v.t + '/' + v.b + ')^(4/3) × sin ' + v.th + '° × ' + v.V + '² / (2 × 9.81) = ' + n(h * 1000) + ' mm.', 'Gross area = (' + v.Q + ' / ' + v.V + ') × (' + v.b + ' + ' + v.t + ') / ' + v.b + ' = ' + n(gross) + ' m².', 'Width = area / sloping length ' + n(v.D / s) + ' m = ' + n(gross / (v.D / s)) + ' m.'];
      },
      tips: 'Use a fine rack with 20 mm gaps before the penstock. How does the loss change?' },
    { key: 'settling', name: '18. Settling basin (Vetter)',
      theory: 'Sand in the water wears out turbine runners quickly, especially in the Himalaya. A <b>settling basin</b> is a wide, slow pool: the water moves so slowly that the sand has time to sink before it leaves.</p><p>In a perfect still basin the area would be simply flow ÷ fall velocity. Real water is turbulent and keeps grains up, so <b>Vetter’s formula</b> asks for more area the higher the trapping you want.',
      formulas: ['Ideal plan area A₀ = Q / w', 'Vetter: trapped share η = 1 − e^(−w A / Q), so A = −ln(1 − η) Q / w', 'Length / width usually 4 to 10'],
      inputs: [['Q', 'Flow (m³/s)', 0.45], ['d', 'Smallest grain to trap (mm; 0.2 to 0.3 is usual)', 0.3], ['eta', 'Share of those grains to trap (%)', 90], ['ratio', 'Length divided by width', 6], ['h', 'Water depth in the settling zone (m)', 1], ['C', 'Sediment in the river in the monsoon (kg per m³)', 2], ['T', 'Hours between flushing', 12]],
      solve: function (v) {
        need(v.Q > 0 && v.d > 0.05 && v.d < 5 && v.eta > 10 && v.eta < 99.9 && v.ratio >= 2 && v.h > 0.2 && v.C >= 0 && v.T > 0, 'Check the inputs.');
        var w = HX.fallVelocity(v.d / 1000, 2.65), A = -Math.log(1 - v.eta / 100) * v.Q / w, B = Math.sqrt(A / v.ratio), L = v.ratio * B, U = v.Q / (B * v.h), store = v.C * v.Q * v.eta / 100 * v.T * 3600 / 1500, ds = span(0.1, 1, 9);
        return { out: [['Fall velocity of the grain', w.toFixed(3) + ' m/s', ''], ['Plan area needed', A, 'm²'], ['Length', L, 'm'], ['Width', B, 'm'], ['Flow speed in the basin', U, 'm/s'], ['Sediment to store between flushes', store, 'm³']],
          note: ok(U > 0.3, '⚠ The water is fast enough to lift sand again: make the basin wider or deeper.', 'The flow speed is low enough for sand to stay down.'),
          plots: [chartOf('Finer grains need much larger basins', ds, [{ name: 'Plan area', values: ds.map(function (d) { return -Math.log(1 - v.eta / 100) * v.Q / HX.fallVelocity(d / 1000, 2.65); }) }], 'area (m²)', 'grain size (mm)')] };
      },
      steps: function (v) {
        var w = HX.fallVelocity(v.d / 1000, 2.65), A = -Math.log(1 - v.eta / 100) * v.Q / w;
        return ['A grain of ' + v.d + ' mm falls at w = ' + n(w) + ' m/s.', 'A = −ln(1 − ' + v.eta / 100 + ') × ' + v.Q + ' / ' + n(w) + ' = ' + n(A) + ' m².', 'With length = ' + v.ratio + ' × width: width = √(A / ' + v.ratio + ') = ' + n(Math.sqrt(A / v.ratio)) + ' m.'];
      },
      tips: 'Ask for 99 % instead of 90 %. How much bigger must the basin be?' },
    { key: 'forebay', name: '19. Forebay tank and submergence',
      theory: 'The <b>forebay</b> is the last tank before the penstock. It settles the water, catches floating rubbish, holds a little storage for load changes, and keeps the pipe entrance well <b>under water</b>.</p><p>If the entrance is too shallow, a whirlpool drags air into the pipe. Air in a penstock shakes the pipe, cuts power and can damage the turbine.',
      formulas: ['Simple rule: submergence ≥ 1.5 V² / 2g above the top of the pipe', 'Gordon: S = C V √D (C = 0.545 straight entry, 0.724 side entry)', 'Storage = flow × seconds of reserve'],
      inputs: [['Q', 'Flow (m³/s)', 0.45], ['D', 'Pipe diameter (m)', 0.5], ['entry', 'Entry shape', 0.545, [[0.545, 'Straight approach (0.545)'], [0.724, 'Side approach (0.724)']]], ['sec', 'Storage held, seconds of full flow', 120]],
      solve: function (v) {
        need(v.Q > 0 && v.D > 0.05 && v.sec >= 0, 'Check the inputs.');
        var V = v.Q / (Math.PI * v.D * v.D / 4), s1 = 1.5 * V * V / (2 * g), s2 = +v.entry * V * Math.sqrt(v.D), Ds = span(v.D * 0.7, v.D * 1.8, 11);
        return { out: [['Pipe velocity', V, 'm/s'], ['Submergence by the simple rule', s1, 'm'], ['Submergence by Gordon', s2, 'm'], ['Submergence needed (the larger)', Math.max(s1, s2), 'm'], ['Storage volume', v.Q * v.sec, 'm³']],
          plots: [chartOf('A wider pipe needs less water above it', Ds, [{ name: 'Submergence needed', values: Ds.map(function (D) { var U = v.Q / (Math.PI * D * D / 4); return Math.max(1.5 * U * U / (2 * g), +v.entry * U * Math.sqrt(D)); }) }], 'submergence (m)', 'pipe diameter (m)')] };
      },
      steps: function (v) {
        var V = v.Q / (Math.PI * v.D * v.D / 4);
        return ['V = ' + v.Q + ' / (π × ' + v.D + '² / 4) = ' + n(V) + ' m/s.', 'Simple rule: 1.5 × ' + n(V) + '² / 19.62 = ' + n(1.5 * V * V / (2 * g)) + ' m.', 'Gordon: ' + v.entry + ' × ' + n(V) + ' × √' + v.D + ' = ' + n(v.entry * V * Math.sqrt(v.D)) + ' m. Use the larger.'];
      },
      tips: 'Halve the pipe diameter. What happens to the submergence needed?' },
    { key: 'weir', name: '20. Weir flood level and ogee shape',
      theory: 'A <b>weir</b> raises the river a little so that water reaches the intake even in the dry season. In a flood, all the water passes over its crest, and the level rises by a head H above it. That level decides how high the walls, the intake and the village banks must be.</p><p>The <b>ogee</b> shape follows the path a free jet of water would take, so the water stays in contact with the concrete and does not suck it (cavitation) or bounce off.',
      formulas: ['Q = C L H^(3/2), so H = (Q / (C L))^(2/3)', 'C ≈ 1.7 broad crested, ≈ 2.18 ogee at its design head', 'Ogee downstream face: y = x^1.85 / (2 H^0.85)'],
      inputs: [['Q', 'Design flood (m³/s)', 120], ['L', 'Length of the crest (m)', 30], ['C', 'Crest type', 2.18, [[2.18, 'Ogee (2.18)'], [1.84, 'Sharp crested (1.84)'], [1.7, 'Broad crested (1.7)']]], ['P', 'Crest height above the river bed (m)', 1.5]],
      solve: function (v) {
        need(v.Q > 0 && v.L > 0 && v.P >= 0, 'Check the inputs.');
        var C = +v.C, H = Math.pow(v.Q / (C * v.L), 2 / 3), xs = span(0, 2.5 * H, 12), Qs = span(v.Q * 0.2, v.Q * 1.6, 7);
        return { out: [['Head over the crest', H, 'm'], ['Water depth above the river bed', v.P + H, 'm'], ['Flow per metre of crest', v.Q / v.L, 'm²/s'], ['Speed near the foot (no losses)', Math.sqrt(2 * g * (v.P + H)), 'm/s']],
          plots: [chartOf('Shape of the ogee face (drop below the crest)', xs, [{ name: 'Drop y', values: xs.map(function (x) { return -Math.pow(x, 1.85) / (2 * Math.pow(H, 0.85)); }) }], 'height relative to crest (m)', 'distance downstream (m)'),
            chartOf('Flood level rises with the flood', Qs, [{ name: 'Head over crest', values: Qs.map(function (q) { return Math.pow(q / (C * v.L), 2 / 3); }) }], 'head (m)', 'flood (m³/s)')] };
      },
      steps: function (v) {
        var H = Math.pow(v.Q / (v.C * v.L), 2 / 3);
        return ['H = (' + v.Q + ' / (' + v.C + ' × ' + v.L + '))^(2/3) = ' + n(H) + ' m.', 'Water depth above the bed = ' + v.P + ' + ' + n(H) + ' = ' + n(v.P + H) + ' m.', 'At x = 1 m downstream the ogee face is ' + n(Math.pow(1, 1.85) / (2 * Math.pow(H, 0.85))) + ' m below the crest.'];
      },
      tips: 'Make the crest twice as long. By how much does the head fall?' },
    { key: 'stilling', name: '21. Stilling basin below a spillway',
      theory: 'Water dropping over a spillway arrives at the foot fast and shallow. Left alone it digs a <b>scour hole</b> that can undermine the structure. A <b>stilling basin</b> is a concrete floor where a hydraulic jump is made to happen and burn off the energy.</p><p>The jump stays in the basin only if the river below is deep enough. If the tailwater is too shallow, the jump is swept away downstream.',
      formulas: ['Speed at the foot V₁ = φ √(2g Z), depth y₁ = q / V₁', 'y₂ = (y₁ / 2)(√(1 + 8 F₁²) − 1)', 'Basin length for a free jump ≈ 6 y₂ (shorter with blocks and sills)'],
      inputs: [['q', 'Flow per metre of width (m²/s)', 4], ['Z', 'Drop from upstream water level to the basin floor (m)', 3], ['phi', 'Velocity coefficient φ (losses on the face)', 0.95], ['tw', 'Depth of the river just downstream (m)', 2]],
      solve: function (v) {
        need(v.q > 0 && v.Z > 0 && v.phi > 0.5 && v.phi <= 1 && v.tw >= 0, 'Check the inputs.');
        var V1 = v.phi * Math.sqrt(2 * g * v.Z), y1 = v.q / V1, F = V1 / Math.sqrt(g * y1);
        need(F > 1.2, 'The water is not fast enough to make a useful jump.');
        var y2 = y1 / 2 * (Math.sqrt(1 + 8 * F * F) - 1), qs = span(v.q * 0.3, v.q * 1.6, 10);
        return { out: [['Jet depth at the foot', y1, 'm'], ['Froude number', F, ''], ['Conjugate depth needed', y2, 'm'], ['Basin length', 6 * y2, 'm'], ['Energy burnt', Math.pow(y2 - y1, 3) / (4 * y1 * y2), 'm']],
          note: ok(v.tw >= y2 * 0.98, '✅ The river is deep enough to hold the jump in the basin.', '⚠ The jump will sweep downstream: lower the basin floor by about ' + n(y2 - v.tw, 2) + ' m, or add an end sill and blocks.'),
          plots: [chartOf('Depth needed against the flow', qs, [{ name: 'Needed y₂', values: qs.map(function (q) { var a = q / V1, f = V1 / Math.sqrt(g * a); return a / 2 * (Math.sqrt(1 + 8 * f * f) - 1); }) }, { name: 'River depth', values: qs.map(function () { return v.tw; }), color: 2 }], 'depth (m)', 'flow per metre (m²/s)')] };
      },
      steps: function (v) {
        var V1 = v.phi * Math.sqrt(2 * g * v.Z), y1 = v.q / V1, F = V1 / Math.sqrt(g * y1);
        return ['V₁ = ' + v.phi + ' × √(2 × 9.81 × ' + v.Z + ') = ' + n(V1) + ' m/s, so y₁ = ' + v.q + ' / ' + n(V1) + ' = ' + n(y1) + ' m.', 'F₁ = ' + n(F) + '.', 'y₂ = ' + n(y1 / 2 * (Math.sqrt(1 + 8 * F * F) - 1)) + ' m. Compare with the river depth ' + v.tw + ' m.'];
      },
      tips: 'Double the drop Z. Does the basin need to be longer or deeper?' },
    { key: 'creep', name: '22. Seepage under a weir (Lane)',
      theory: 'A weir on sand or gravel does not stop water underneath it. If the path under the structure is too short, seeping water carries soil away from the downstream end. A hollow grows backwards under the floor (<b>piping</b>) until the weir drops into it.</p><p>The cure is a longer path: an upstream apron, a longer floor, and vertical <b>cutoff walls</b>. Lane found that a vertical step protects about three times as well as the same length laid flat.',
      formulas: ['Weighted creep length L_w = L_horizontal / 3 + L_vertical', 'Safe if L_w / H ≥ C (Lane’s ratio for the soil)', 'C: fine sand 7, coarse sand 5, gravel 3 to 4, boulders 2.5'],
      inputs: [['H', 'Water level difference across the weir (m)', 3], ['Lh', 'Flat length of floor and apron (m)', 15], ['Lv', 'Total vertical length down and up the cutoffs (m)', 8], ['C', 'Foundation soil', 5, [[8.5, 'Very fine sand or silt (8.5)'], [7, 'Fine sand (7)'], [6, 'Medium sand (6)'], [5, 'Coarse sand (5)'], [4, 'Fine gravel (4)'], [3.5, 'Medium gravel (3.5)'], [3, 'Coarse gravel (3)'], [2.5, 'Boulders and gravel (2.5)']]]],
      solve: function (v) {
        need(v.H > 0 && v.Lh >= 0 && v.Lv >= 0, 'Lengths and head cannot be negative.');
        var Lw = v.Lh / 3 + v.Lv, C = +v.C, Hs = span(v.H * 0.5, v.H * 1.6, 11);
        return { out: [['Weighted creep length', Lw, 'm'], ['Creep ratio', Lw / v.H, ''], ['Ratio required', C, ''], ['Extra cutoff depth needed', Math.max(0, (C * v.H - Lw) / 2), 'm each face pair']],
          note: ok(Lw / v.H >= C, '✅ The path is long enough by Lane’s rule.', '⚠ Too short: add a cutoff (each metre deeper adds 2 m of path), lengthen the apron, or lower the head.'),
          plots: [chartOf('Path needed against the head', Hs, [{ name: 'Needed', values: Hs.map(function (h) { return C * h; }) }, { name: 'Provided', values: Hs.map(function () { return Lw; }), color: 2 }], 'weighted length (m)', 'head (m)')] };
      },
      steps: function (v) {
        var Lw = v.Lh / 3 + +v.Lv;
        return ['L_w = ' + v.Lh + ' / 3 + ' + v.Lv + ' = ' + n(Lw) + ' m.', 'Ratio L_w / H = ' + n(Lw / v.H) + '.', 'Lane asks for at least ' + v.C + ' for this soil.'];
      },
      tips: 'Move 6 m of flat floor into a 3 m deep cutoff. Why does that help so much?' },
    { key: 'anchor', name: '23. Anchor block at a penstock bend',
      theory: 'Where a penstock changes direction, the water pressure pushes outward on the bend. The force can be many tonnes. An <b>anchor block</b> of concrete holds the pipe so that it cannot creep or burst.</p><p>This first estimate uses the pressure force alone. A full design also adds pipe weight, friction at supports, expansion joint forces and water momentum, and checks overturning and the ground pressure.',
      formulas: ['Pressure thrust F = 2 ρ g H A sin(θ / 2)', 'Block weight needed W ≥ SF × F / μ (sliding)', 'Concrete volume = W / γ_c'],
      inputs: [['H', 'Pressure head at the bend, with water hammer (m)', 120], ['D', 'Pipe diameter (m)', 0.6], ['th', 'Change of direction θ (degrees)', 20], ['mu', 'Friction between block and ground μ', 0.5], ['SF', 'Safety factor on sliding', 1.5], ['gc', 'Unit weight of the block (kN/m³)', 22]],
      solve: function (v) {
        need(v.H > 0 && v.D > 0 && v.th > 0 && v.th <= 120 && v.mu > 0 && v.SF >= 1 && v.gc > 15, 'Check the inputs.');
        var A = Math.PI * v.D * v.D / 4, F = 2 * 9.81 * v.H * A * Math.sin(v.th * Math.PI / 360), W = v.SF * F / v.mu, vol = W / v.gc, ts = span(5, 60, 11);
        return { out: [['Thrust at the bend', F, 'kN'], ['Block weight needed', W, 'kN'], ['Block volume', vol, 'm³'], ['Side of a cube of that volume', Math.pow(vol, 1 / 3), 'm']],
          plots: [chartOf('Sharper bends need bigger blocks', ts, [{ name: 'Block volume', values: ts.map(function (t) { return v.SF * 2 * 9.81 * v.H * A * Math.sin(t * Math.PI / 360) / v.mu / v.gc; }) }], 'volume (m³)', 'bend angle (degrees)')] };
      },
      steps: function (v) {
        var A = Math.PI * v.D * v.D / 4, F = 2 * 9.81 * v.H * A * Math.sin(v.th * Math.PI / 360);
        return ['Pipe area A = ' + n(A) + ' m².', 'F = 2 × 9.81 × ' + v.H + ' × ' + n(A) + ' × sin(' + v.th + '°/2) = ' + n(F) + ' kN.', 'W = ' + v.SF + ' × ' + n(F) + ' / ' + v.mu + ' = ' + n(v.SF * F / v.mu) + ' kN, that is ' + n(v.SF * F / v.mu / v.gc) + ' m³ of concrete.'];
      },
      tips: 'Two bends of 10 degrees instead of one of 20: what happens to each block?' },
    { key: 'freeboard', name: '24. Freeboard of a dam: wind waves',
      theory: 'A dam crest must stand above the highest water level by a margin called <b>freeboard</b>, so that wind waves do not wash over it. Waves grow with the wind speed and with the <b>fetch</b>, the open length of lake the wind blows along.</p><p>The wind also pushes the water and tilts the lake slightly (wind setup). Settlement of an earth dam adds more margin.',
      formulas: ['Molitor–Stevenson wave height H_w = 0.032 √(U F) + 0.763 − 0.271 F^(1/4)  (F ≤ 32 km)', 'Wind setup S = U² F / (62000 d)', 'Freeboard ≈ run-up factor × H_w + S + margin'],
      inputs: [['U', 'Wind speed (km/h)', 120], ['F', 'Fetch (km)', 5], ['d', 'Average depth along the fetch (m)', 20], ['k', 'Run-up factor (about 1.33 to 1.5)', 1.5], ['m', 'Extra margin for settlement and flood surprises (m)', 0.5]],
      solve: function (v) {
        need(v.U > 0 && v.F > 0 && v.F <= 32 && v.d > 1 && v.k >= 1 && v.m >= 0, 'Fetch up to 32 km; other values positive.');
        var Hw = 0.032 * Math.sqrt(v.U * v.F) + 0.763 - 0.271 * Math.pow(v.F, 0.25), S = v.U * v.U * v.F / (62000 * v.d), Fs = span(0.5, 30, 11);
        return { out: [['Wave height', Hw, 'm'], ['Wind setup', S, 'm'], ['Freeboard needed', v.k * Hw + S + v.m, 'm']],
          plots: [chartOf('Waves grow with the fetch', Fs, [{ name: 'Wave height', values: Fs.map(function (F) { return 0.032 * Math.sqrt(v.U * F) + 0.763 - 0.271 * Math.pow(F, 0.25); }) }], 'wave height (m)', 'fetch (km)')] };
      },
      steps: function (v) {
        var Hw = 0.032 * Math.sqrt(v.U * v.F) + 0.763 - 0.271 * Math.pow(v.F, 0.25), S = v.U * v.U * v.F / (62000 * v.d);
        return ['H_w = 0.032 × √(' + v.U + ' × ' + v.F + ') + 0.763 − 0.271 × ' + v.F + '^0.25 = ' + n(Hw) + ' m.', 'S = ' + v.U + '² × ' + v.F + ' / (62000 × ' + v.d + ') = ' + n(S) + ' m.', 'Freeboard = ' + v.k + ' × ' + n(Hw) + ' + ' + n(S) + ' + ' + v.m + ' = ' + n(v.k * Hw + S + +v.m) + ' m.'];
      },
      tips: 'A long narrow reservoir aligned with the wind: what happens to the freeboard?' },
    { key: 'cowan', name: '25. Choosing Manning’s n (Cowan)',
      theory: 'Manning’s formula is only as good as the roughness n you feed it, and n cannot be measured with a ruler. <b>Cowan’s method</b>, used in the US Geological Survey guide, builds n from parts you can see: the bed material, then corrections for irregular banks, changing shape, obstructions, plants and bends.</p><p>A common mistake is to copy a textbook value for a clean canal and use it for a boulder river: the computed flow can then be twice the real one.',
      formulas: ['n = (n_b + n_1 + n_2 + n_3 + n_4) × m', 'n_b base value for the material; m for meandering', 'Flow check: Q = A R^(2/3) √S / n'],
      inputs: [['nb', 'Bed material n_b', 0.03, [[0.013, 'Concrete (0.013)'], [0.025, 'Firm soil or rock cut (0.025)'], [0.024, 'Fine gravel (0.024)'], [0.03, 'Coarse gravel (0.030)'], [0.04, 'Cobbles (0.040)'], [0.05, 'Boulders (0.050)']]], ['n1', 'Irregular banks and bed n_1', 0.008, [[0, 'Smooth (0)'], [0.003, 'Minor (0.003)'], [0.008, 'Moderate (0.008)'], [0.015, 'Severe (0.015)']]], ['n2', 'Changing cross-section n_2', 0.003, [[0, 'Gradual (0)'], [0.003, 'Alternating sometimes (0.003)'], [0.012, 'Alternating often (0.012)']]], ['n3', 'Obstructions n_3', 0.01, [[0.002, 'Negligible (0.002)'], [0.01, 'Minor (0.010)'], [0.025, 'Appreciable (0.025)'], [0.045, 'Severe (0.045)']]], ['n4', 'Vegetation n_4', 0.005, [[0, 'None (0)'], [0.005, 'Small (0.005)'], [0.018, 'Medium (0.018)'], [0.035, 'Large (0.035)']]], ['m', 'Meandering m', 1, [[1, 'Nearly straight (1.00)'], [1.15, 'Winding (1.15)'], [1.3, 'Very winding (1.30)']]], ['b', 'Channel width (m)', 10], ['y', 'Water depth (m)', 1.5], ['S', 'Slope', 0.002]],
      solve: function (v) {
        need(v.b > 0 && v.y > 0 && v.S > 0, 'Width, depth and slope must be above zero.');
        var nn = (+v.nb + +v.n1 + +v.n2 + +v.n3 + +v.n4) * +v.m, A = v.b * v.y, R = A / (v.b + 2 * v.y), Q = A * Math.pow(R, 2 / 3) * Math.sqrt(v.S) / nn, ns = span(nn * 0.5, nn * 1.6, 11);
        return { out: [['Manning’s n', nn.toFixed(3), ''], ['Discharge', Q, 'm³/s'], ['Mean speed', Q / A, 'm/s'], ['Flow if only the bed material were counted', A * Math.pow(R, 2 / 3) * Math.sqrt(v.S) / +v.nb, 'm³/s']],
          plots: [chartOf('The flow you compute depends strongly on n', ns, [{ name: 'Discharge', values: ns.map(function (x) { return A * Math.pow(R, 2 / 3) * Math.sqrt(v.S) / x; }) }], 'discharge (m³/s)', 'Manning n')] };
      },
      steps: function (v) {
        var nn = (+v.nb + +v.n1 + +v.n2 + +v.n3 + +v.n4) * +v.m, A = v.b * v.y, R = A / (+v.b + 2 * v.y);
        return ['n = (' + v.nb + ' + ' + v.n1 + ' + ' + v.n2 + ' + ' + v.n3 + ' + ' + v.n4 + ') × ' + v.m + ' = ' + n(nn) + '.', 'A = ' + n(A) + ' m², R = ' + n(R) + ' m.', 'Q = A R^(2/3) √S / n = ' + n(A * Math.pow(R, 2 / 3) * Math.sqrt(v.S) / nn) + ' m³/s.'];
      },
      tips: 'Clear the vegetation in your channel. How much more water can it carry?' },
    { key: 'micro', name: '26. Sizing a micro-hydro scheme for a village',
      theory: 'A <b>micro-hydro</b> plant (up to about 100 kW) can light a village far from the grid. It is sized on the water that is there <b>most of the year</b>, not on the monsoon flood, so that the lights stay on in the dry months. Some water must stay in the stream and for irrigation.</p><p>Small machines lose more than large ones: an overall efficiency of about 50 to 60 % is a sensible planning figure.',
      formulas: ['Design flow = dependable flow − water left for others', 'P (kW) = 9.81 × η × Q × H_net', 'Households = P / power per household'],
      inputs: [['Qd', 'Flow available most of the year (m³/s)', 0.25], ['Qo', 'Water left for irrigation and the stream (m³/s)', 0.05], ['H', 'Gross head (m)', 45], ['loss', 'Head lost in the pipe and canal (%)', 10], ['eta', 'Overall efficiency', 0.55], ['w', 'Power per household (W)', 100]],
      solve: function (v) {
        need(v.Qd > 0 && v.Qo >= 0 && v.Qd > v.Qo && v.H > 1 && v.loss >= 0 && v.loss < 50 && v.eta > 0.2 && v.eta <= 0.9 && v.w > 0, 'The available flow must exceed the water left for others.');
        var Q = v.Qd - v.Qo, Hn = v.H * (1 - v.loss / 100), P = 9.81 * v.eta * Q * Hn, Hs = span(v.H * 0.5, v.H * 2, 10);
        return { out: [['Design flow', Q, 'm³/s'], ['Net head', Hn, 'm'], ['Power', P, 'kW'], ['Households that can be served', Math.floor(P * 1000 / v.w), ''], ['Energy a year at half load', P * 8760 * 0.5 / 1000, 'MWh']],
          plots: [chartOf('A higher drop serves more homes', Hs, [{ name: 'Households', values: Hs.map(function (H) { return 9.81 * v.eta * Q * H * (1 - v.loss / 100) * 1000 / v.w; }) }], 'households', 'gross head (m)')] };
      },
      steps: function (v) {
        var Q = v.Qd - v.Qo, Hn = v.H * (1 - v.loss / 100), P = 9.81 * v.eta * Q * Hn;
        return ['Design flow = ' + v.Qd + ' − ' + v.Qo + ' = ' + n(Q) + ' m³/s.', 'Net head = ' + v.H + ' × (1 − ' + v.loss + ' %) = ' + n(Hn) + ' m.', 'P = 9.81 × ' + v.eta + ' × ' + n(Q) + ' × ' + n(Hn) + ' = ' + n(P) + ' kW, enough for ' + Math.floor(P * 1000 / v.w) + ' households at ' + v.w + ' W.'];
      },
      tips: 'What happens if households want 300 W each instead of 100 W?' },
    { key: 'graveltrap', name: '27. Gravel trap',
      theory: 'A river in the monsoon rolls gravel and coarse sand along its bed. If it enters the canal it fills it up and grinds everything downstream. A <b>gravel trap</b> is a short deeper chamber just after the intake where the water slows enough for stones to drop, and from where they can be flushed back to the river.</p><p>The Nepal micro-hydro guideline asks for a length of at least three canal widths or 2 m, and a speed of about 0.6 m/s.',
      formulas: ['Width B = Q / (v h)', 'Length L ≥ larger of 3 × canal width and 2 m', 'A grain is caught if its fall time h / w is shorter than the travel time L / v'],
      inputs: [['Q', 'Flow (m³/s)', 0.45], ['h', 'Water depth in the trap (m)', 0.6], ['v', 'Flow speed (m/s)', 0.6], ['bc', 'Width of the headrace canal (m)', 0.8], ['d', 'Smallest stone to catch (mm)', 3]],
      solve: function (v) {
        need(v.Q > 0 && v.h > 0.1 && v.v > 0.1 && v.bc > 0.1 && v.d >= 1, 'Check the inputs; this method is for grains of 1 mm and larger.');
        var B = v.Q / (v.v * v.h), L = Math.max(3 * v.bc, 2), w = HX.fallVelocity(v.d / 1000, 2.65), tf = v.h / w, tt = L / v.v, ds = span(1, 10, 9);
        return { out: [['Trap width', B, 'm'], ['Trap length', L, 'm'], ['Time a grain takes to fall', tf, 's'], ['Time the water stays', tt, 's']],
          note: ok(tf <= tt, '✅ Stones of this size have time to settle.', '⚠ The water leaves before the grain reaches the floor: lengthen the trap or slow the flow.'),
          plots: [chartOf('Fall time against grain size', ds, [{ name: 'Time to fall', values: ds.map(function (d) { return v.h / HX.fallVelocity(d / 1000, 2.65); }) }, { name: 'Time available', values: ds.map(function () { return tt; }), color: 2 }], 'seconds', 'grain size (mm)')] };
      },
      steps: function (v) {
        var B = v.Q / (v.v * v.h), L = Math.max(3 * v.bc, 2), w = HX.fallVelocity(v.d / 1000, 2.65);
        return ['B = ' + v.Q + ' / (' + v.v + ' × ' + v.h + ') = ' + n(B) + ' m.', 'L = larger of 3 × ' + v.bc + ' and 2 = ' + n(L) + ' m.', 'A ' + v.d + ' mm grain falls at ' + n(w) + ' m/s, so it needs ' + n(v.h / w) + ' s; the water stays ' + n(L / v.v) + ' s.'];
      },
      tips: 'What is the smallest grain this trap can still catch? Try 1 mm.' },
    { key: 'spill', name: '28. Canal spillway',
      theory: 'In a flood the intake lets in more water than the canal can carry. A <b>spillway</b> is a lowered length of the canal wall that lets the extra flow back to the river safely. Without it the canal overtops, and the water cuts the hillside below, often the start of a landslide.</p><p>Spillways are placed just after the intake, and again at the forebay, where the whole design flow must be able to escape if the turbine stops.',
      formulas: ['Q = C_w L h^(3/2)', 'so L = Q / (C_w h^(3/2))', 'h = height of water over the spillway lip'],
      inputs: [['Qf', 'Flow entering in a flood (m³/s)', 1.9], ['Qd', 'Design flow that continues down the canal (m³/s)', 0.45], ['Cw', 'Spillway coefficient C_w', 1.6], ['h', 'Head over the spillway lip (m)', 0.2]],
      solve: function (v) {
        need(v.Qf > v.Qd && v.Qd >= 0 && v.Cw > 1 && v.h > 0.01, 'The flood flow must exceed the flow that continues.');
        var Qs = v.Qf - v.Qd, L = Qs / (v.Cw * Math.pow(v.h, 1.5)), hs = span(0.1, 0.4, 6);
        return { out: [['Flow to spill', Qs, 'm³/s'], ['Spillway length', L, 'm'], ['Length if the turbine stops too', v.Qf / (v.Cw * Math.pow(v.h, 1.5)), 'm']],
          plots: [chartOf('A higher head needs a shorter lip, but higher walls', hs, [{ name: 'Spillway length', values: hs.map(function (h) { return Qs / (v.Cw * Math.pow(h, 1.5)); }) }], 'length (m)', 'head over the lip (m)')] };
      },
      steps: function (v) {
        var Qs = v.Qf - v.Qd;
        return ['Extra flow = ' + v.Qf + ' − ' + v.Qd + ' = ' + n(Qs) + ' m³/s.', 'L = ' + n(Qs) + ' / (' + v.Cw + ' × ' + v.h + '^1.5) = ' + n(Qs / (v.Cw * Math.pow(v.h, 1.5))) + ' m.'];
      },
      tips: 'Halve the head over the lip. How much longer must the spillway be?' },
    { key: 'pipedia', name: '29. Penstock diameter for small hydro',
      theory: 'A thin penstock is cheap but steals head through friction; a fat one costs more. For small and micro hydro, designers usually aim for a friction loss of <b>5 to 10 per cent of the gross head</b>. If the loss is above 10 %, choose a larger pipe; below 5 %, a smaller one may save money.</p><p>Head lost is power lost for the whole life of the plant.',
      formulas: ['h_f = 10.29 n² Q² L / D^(16/3)', 'D = (10.29 n² Q² L / h_f)^(3/16)', 'n ≈ 0.012 for welded steel, 0.009 for HDPE'],
      inputs: [['Q', 'Flow (m³/s)', 0.45], ['L', 'Penstock length (m)', 250], ['H', 'Gross head (m)', 60], ['p', 'Loss you accept (% of gross head)', 7], ['n', 'Manning n', 0.012]],
      solve: function (v) {
        need(v.Q > 0 && v.L > 0 && v.H > 0 && v.p > 0.5 && v.p < 40 && v.n > 0.005, 'Check the inputs.');
        var K = 10.29 * v.n * v.n * v.Q * v.Q * v.L, D = Math.pow(K / (v.p / 100 * v.H), 3 / 16), V = v.Q / (Math.PI * D * D / 4), Ds = span(D * 0.75, D * 1.4, 10);
        return { out: [['Diameter needed', D, 'm'], ['Water speed', V, 'm/s'], ['Head lost', v.p / 100 * v.H, 'm'], ['Net head', v.H * (1 - v.p / 100), 'm'], ['Power lost in the pipe', 9.81 * v.Q * v.p / 100 * v.H * 0.7, 'kW']],
          plots: [chartOf('Loss falls steeply as the pipe grows', Ds, [{ name: 'Head lost (% of gross)', values: Ds.map(function (d) { return K / Math.pow(d, 16 / 3) / v.H * 100; }) }], 'loss (%)', 'pipe diameter (m)')] };
      },
      steps: function (v) {
        var K = 10.29 * v.n * v.n * v.Q * v.Q * v.L, hf = v.p / 100 * v.H;
        return ['Loss allowed h_f = ' + v.p + ' % of ' + v.H + ' = ' + n(hf) + ' m.', '10.29 n² Q² L = ' + n(K) + '.', 'D = (' + n(K) + ' / ' + n(hf) + ')^(3/16) = ' + n(Math.pow(K / hf, 3 / 16)) + ' m.'];
      },
      tips: 'Choose HDPE (n = 0.009). How much smaller can the pipe be?' },
    { key: 'pier', name: '30. Penstock support pier spacing',
      theory: 'Between anchor blocks, an exposed penstock rests on <b>support piers</b>. The pipe full of water is heavy and spans from pier to pier like a beam. Piers too far apart make it bend too much or overstress the wall; piers too close waste money.</p><p>Two limits are checked: the bending stress, and the sag in the middle of the span.',
      formulas: ['Weight per metre w = steel + water', 'Stress limit: L = √(8 σ Z / w),  Z = π D² t / 4', 'Sag limit L/360: L = (384 E I / (5 × 360 w))^(1/3),  I = π D³ t / 8'],
      inputs: [['D', 'Pipe diameter (m)', 0.5], ['t', 'Wall thickness (mm)', 4], ['sig', 'Bending stress allowed for the span (MPa)', 40], ['E', 'Steel modulus (GPa)', 200]],
      solve: function (v) {
        need(v.D > 0.05 && v.t >= 1.5 && v.sig > 5 && v.E > 1, 'Check the inputs.');
        var t = v.t / 1000, w = Math.PI * (v.D + t) * t * 77 + Math.PI * v.D * v.D / 4 * 9.81, Z = Math.PI * v.D * v.D * t / 4, I = Math.PI * Math.pow(v.D, 3) * t / 8;
        var Ls = Math.sqrt(8 * v.sig * 1000 * Z / w), Ld = Math.pow(384 * v.E * 1e6 * I / (5 * 360 * w), 1 / 3), ts = span(2, 10, 8);
        return { out: [['Weight of pipe and water', w, 'kN per m'], ['Longest span by stress', Ls, 'm'], ['Longest span by sag', Ld, 'm'], ['Pier spacing to use (the smaller)', Math.min(Ls, Ld), 'm']],
          note: 'Guidelines give tables that also allow for wear, corrosion and manufacturing; they usually ask for shorter spans than this simple beam result.',
          plots: [chartOf('Thicker walls allow longer spans', ts, [{ name: 'Span', values: ts.map(function (tt) { var a = tt / 1000, q = Math.PI * (v.D + a) * a * 77 + Math.PI * v.D * v.D / 4 * 9.81; return Math.min(Math.sqrt(8 * v.sig * 1000 * Math.PI * v.D * v.D * a / 4 / q), Math.pow(384 * v.E * 1e6 * Math.PI * Math.pow(v.D, 3) * a / 8 / (5 * 360 * q), 1 / 3)); }) }], 'spacing (m)', 'wall thickness (mm)')] };
      },
      steps: function (v) {
        var t = v.t / 1000, w = Math.PI * (+v.D + t) * t * 77 + Math.PI * v.D * v.D / 4 * 9.81;
        return ['w = steel ' + n(Math.PI * (+v.D + t) * t * 77) + ' + water ' + n(Math.PI * v.D * v.D / 4 * 9.81) + ' = ' + n(w) + ' kN/m.', 'Stress span = √(8 × ' + v.sig + ' MPa × Z / w) = ' + n(Math.sqrt(8 * v.sig * 1000 * Math.PI * v.D * v.D * t / 4 / w)) + ' m.', 'Sag span = ' + n(Math.pow(384 * v.E * 1e6 * Math.PI * Math.pow(v.D, 3) * t / 8 / (5 * 360 * w), 1 / 3)) + ' m. Use the smaller.'];
      },
      tips: 'Make the pipe twice as wide with the same wall. Does the span grow or shrink?' },
    { key: 'specific', name: '31. Turbine choice by specific speed',
      theory: 'The <b>specific speed</b> is a single number that describes the shape of turbine a site needs, from its power, head and rotating speed. Low values mean a Pelton wheel, middle values a Francis, high values a Kaplan. Each type also has a typical value that falls as the head rises; the European small hydro guidebook lists these from statistics of built plants.</p><p>If one jet is not enough for a Pelton, more jets raise the specific speed by the square root of their number.',
      formulas: ['n_s = n √P / H^(5/4)   (n rpm, P kW, H m)', 'Typical: Pelton (1 jet) 85.49 / H^0.243', 'Francis 3763 / H^0.854,  Kaplan 2283 / H^0.486'],
      inputs: [['P', 'Turbine power (kW)', 500], ['H', 'Net head (m)', 120], ['n', 'Rotating speed (rpm; 750, 1000 and 1500 suit common generators)', 1000]],
      solve: function (v) {
        need(v.P > 0 && v.H > 1 && v.n > 50, 'Check the inputs.');
        var ns = v.n * Math.sqrt(v.P) / Math.pow(v.H, 1.25), pe = 85.49 / Math.pow(v.H, 0.243), fr = 3763 / Math.pow(v.H, 0.854), ka = 2283 / Math.pow(v.H, 0.486);
        var jets = Math.max(1, Math.ceil(Math.pow(ns / pe, 2) - 0.05)), best = jets <= 6 && ns < Math.sqrt(pe * fr) * 2 && v.H > 50 ? 'Pelton' : ns > Math.sqrt(fr * ka) ? 'Kaplan or propeller' : 'Francis';
        if (best === 'Pelton' && ns > 0.75 * fr) best = 'Francis or multi-jet Pelton';
        var hs = [20, 40, 60, 100, 150, 250, 400];
        return { out: [['Specific speed of your site', ns, ''], ['Typical Pelton (one jet)', pe, ''], ['Typical Francis', fr, ''], ['Typical Kaplan', ka, ''], ['Pelton jets that would fit', String(jets), ''], ['Suggested type', best, '']],
          note: 'This narrows the choice. The maker’s hill chart, the flow variation and the sediment decide finally; a cross-flow turbine is a cheap robust option below about 1 MW.',
          plots: [chartOf('Typical specific speed against head', hs, [{ name: 'Francis', values: hs.map(function (h) { return 3763 / Math.pow(h, 0.854); }) }, { name: 'Kaplan', values: hs.map(function (h) { return 2283 / Math.pow(h, 0.486); }), color: 2 }, { name: 'Pelton one jet', values: hs.map(function (h) { return 85.49 / Math.pow(h, 0.243); }), color: 3 }], 'specific speed', 'head (m)')] };
      },
      steps: function (v) {
        return ['n_s = ' + v.n + ' × √' + v.P + ' / ' + v.H + '^1.25 = ' + n(v.n * Math.sqrt(v.P) / Math.pow(v.H, 1.25)) + '.', 'Typical values at ' + v.H + ' m: Pelton ' + n(85.49 / Math.pow(v.H, 0.243)) + ', Francis ' + n(3763 / Math.pow(v.H, 0.854)) + ', Kaplan ' + n(2283 / Math.pow(v.H, 0.486)) + '.', 'Pick the type whose typical value is nearest, using more Pelton jets if needed.'];
      },
      tips: 'Lower the speed to 500 rpm. Which turbine suits now?' },
    { key: 'retaining', name: '32. Retaining wall stability',
      theory: 'Cut a bench in a hillside for a canal or a powerhouse and the soil behind wants to slide into it. A <b>gravity retaining wall</b> holds it back by its own weight. The soil pushes sideways; the wall must not slide, must not tip over its toe, and must not press too hard on the ground.</p><p>Water behind a wall adds a large extra push. Weep holes and a drainage layer are cheap and essential.',
      formulas: ['Active earth pressure coefficient K_a = tan²(45° − φ/2)', 'Push P = ½ K_a γ H², acting at H/3', 'Sliding safety μW/P ≥ 1.5; overturning safety ≥ 2'],
      inputs: [['H', 'Wall height (m)', 3], ['t', 'Top width (m)', 0.5], ['B', 'Base width (m)', 1.8], ['gs', 'Soil unit weight (kN/m³)', 18], ['phi', 'Soil friction angle φ (degrees)', 32], ['gw', 'Wall unit weight (kN/m³, stone masonry about 22)', 22], ['mu', 'Friction under the base μ', 0.55]],
      solve: function (v) {
        need(v.H > 0.3 && v.t > 0.1 && v.B >= v.t && v.phi > 10 && v.phi < 45 && v.mu > 0.1, 'The base cannot be narrower than the top.');
        var Ka = Math.pow(Math.tan((45 - v.phi / 2) * Math.PI / 180), 2), P = 0.5 * Ka * v.gs * v.H * v.H, area = v.H * (v.t + v.B) / 2, W = v.gw * area, a = v.B - v.t;
        var xbar = (a * v.H / 2 * (2 * a / 3) + v.t * v.H * (v.B - v.t / 2)) / area, Mr = W * xbar, Mo = P * v.H / 3, x = (Mr - Mo) / W, e = v.B / 2 - x, Bs = span(v.H * 0.3, v.H * 0.9, 8);
        return { out: [['Earth push', P, 'kN per m'], ['Weight of the wall', W, 'kN per m'], ['Sliding safety factor', v.mu * W / P, ''], ['Overturning safety factor', Mr / Mo, ''], ['Highest ground pressure', W / v.B * (1 + 6 * Math.abs(e) / v.B), 'kPa']],
          note: ok(v.mu * W / P >= 1.5 && Mr / Mo >= 2 && Math.abs(e) <= v.B / 6, '✅ Safe by these checks, for drained soil.', '⚠ Widen the base: a safety factor is low or the load falls outside the middle third.'),
          plots: [chartOf('Safety against base width', Bs, [{ name: 'Sliding', values: Bs.map(function (b) { return v.mu * v.gw * v.H * (v.t + b) / 2 / P; }) }, { name: 'Overturning', values: Bs.map(function (b) { var ar = v.H * (v.t + b) / 2, aa = b - v.t; return v.gw * (aa * v.H / 2 * (2 * aa / 3) + v.t * v.H * (b - v.t / 2)) / Mo; }), color: 2 }], 'safety factor', 'base width (m)')] };
      },
      steps: function (v) {
        var Ka = Math.pow(Math.tan((45 - v.phi / 2) * Math.PI / 180), 2), P = 0.5 * Ka * v.gs * v.H * v.H, W = v.gw * v.H * (+v.t + +v.B) / 2;
        return ['K_a = tan²(45 − ' + v.phi + '/2) = ' + n(Ka) + '.', 'P = ½ × ' + n(Ka) + ' × ' + v.gs + ' × ' + v.H + '² = ' + n(P) + ' kN per metre.', 'W = ' + v.gw + ' × ' + v.H + ' × (' + v.t + ' + ' + v.B + ')/2 = ' + n(W) + ' kN, sliding safety μW/P = ' + n(v.mu * W / P) + '.'];
      },
      tips: 'Use a weaker soil, φ = 25°. What base width makes the wall safe again?' },
    { key: 'slope', name: '33. Slope stability: the infinite slope',
      theory: 'Many Himalayan landslides are a thin layer of soil sliding over rock, parallel to the surface. For that shape a simple formula compares the <b>strength</b> holding the layer with the <b>weight</b> pulling it down.</p><p>Monsoon rain fills the soil with water, the water pressure carries part of the weight, the friction drops, and a slope that stood all winter fails in July. Drainage is often the best cure.',
      formulas: ['FS = [c + (γ z cos²β − u) tan φ] / (γ z sin β cos β)', 'Water pressure u = m γ_w z cos²β  (m = share of the soil depth that is saturated)', 'FS below 1 means failure; designers want about 1.3 to 1.5'],
      inputs: [['beta', 'Slope angle β (degrees)', 32], ['z', 'Depth of the soil layer (m)', 2], ['c', 'Cohesion c (kPa)', 5], ['phi', 'Friction angle φ (degrees)', 32], ['gam', 'Soil unit weight γ (kN/m³)', 19], ['m', 'Saturated share of the layer (0 dry, 1 full)', 0.5]],
      solve: function (v) {
        need(v.beta > 1 && v.beta < 70 && v.z > 0.1 && v.c >= 0 && v.phi > 0 && v.phi < 50 && v.gam > 10 && v.m >= 0 && v.m <= 1, 'Check the inputs.');
        function fs(beta, m) { var b = beta * Math.PI / 180, u = m * 9.81 * v.z * Math.cos(b) * Math.cos(b); return (v.c + (v.gam * v.z * Math.cos(b) * Math.cos(b) - u) * Math.tan(v.phi * Math.PI / 180)) / (v.gam * v.z * Math.sin(b) * Math.cos(b)); }
        var f = fs(v.beta, v.m), bs = span(20, 45, 10);
        return { out: [['Safety factor now', f, ''], ['Safety factor if dry', fs(v.beta, 0), ''], ['Safety factor if fully saturated', fs(v.beta, 1), ''], ['Water pressure on the slip surface', v.m * 9.81 * v.z * Math.pow(Math.cos(v.beta * Math.PI / 180), 2), 'kPa']],
          note: ok(f >= 1.3, '✅ Reasonable margin.', ok(f >= 1, '⚠ Little margin: a wet monsoon or a cut at the toe could start it moving.', '⚠ Below 1: this slope would fail.')),
          plots: [chartOf('Wet slopes are much weaker', bs, [{ name: 'Dry', values: bs.map(function (b) { return fs(b, 0); }) }, { name: 'Saturated', values: bs.map(function (b) { return fs(b, 1); }), color: 2 }], 'safety factor', 'slope angle (degrees)')] };
      },
      steps: function (v) {
        var b = v.beta * Math.PI / 180, u = v.m * 9.81 * v.z * Math.cos(b) * Math.cos(b), res = +v.c + (v.gam * v.z * Math.cos(b) * Math.cos(b) - u) * Math.tan(v.phi * Math.PI / 180), dr = v.gam * v.z * Math.sin(b) * Math.cos(b);
        return ['Water pressure u = ' + n(u) + ' kPa.', 'Strength = c + (γ z cos²β − u) tan φ = ' + n(res) + ' kPa.', 'Pull = γ z sin β cos β = ' + n(dr) + ' kPa.', 'FS = ' + n(res) + ' / ' + n(dr) + ' = ' + n(res / dr) + '.'];
      },
      tips: 'Drain the slope (m = 0). How much safety do you gain?' },
    { key: 'earthseep', name: '34. Seepage through an earth dam',
      theory: 'No earth dam is completely watertight. Water moves slowly through it, and the surface of the saturated part, the <b>phreatic line</b>, slopes down from the reservoir towards the downstream side.</p><p>The seepage itself is usually small. The danger is where it comes out: if the phreatic line breaks out on the downstream face, soil washes away. A toe drain or filter pulls the line down inside the dam.',
      formulas: ['Dupuit: q = k (h₁² − h₂²) / (2 L)', 'Phreatic line h(x) = √(h₁² − (h₁² − h₂²) x / L)', 'k = permeability; q = flow per metre of dam'],
      inputs: [['k', 'Permeability k (m/s; silt 1e-7, silty sand 1e-6)', 0.000001], ['h1', 'Water depth upstream h₁ (m)', 20], ['h2', 'Water depth downstream h₂ (m)', 2], ['L', 'Seepage length through the dam (m)', 80], ['W', 'Length of the dam (m)', 300]],
      solve: function (v) {
        need(v.k > 0 && v.h1 > v.h2 && v.h2 >= 0 && v.L > 1 && v.W > 0, 'The upstream water must be higher than downstream.');
        var q = v.k * (v.h1 * v.h1 - v.h2 * v.h2) / (2 * v.L), xs = span(0, v.L, 10);
        return { out: [['Seepage per metre of dam', (q * 86400).toFixed(3) + ' m³/day', ''], ['Seepage for the whole dam', q * v.W * 1000, 'litres per second'], ['Depth of saturation at mid-length', Math.sqrt(v.h1 * v.h1 - (v.h1 * v.h1 - v.h2 * v.h2) / 2), 'm'], ['Average hydraulic gradient', (v.h1 - v.h2) / v.L, '']],
          note: 'This is Dupuit’s simple estimate for a dam of one soil on a tight base. Real dams have zones and drains and are analysed numerically.',
          plots: [chartOf('The phreatic line inside the dam', xs, [{ name: 'Water surface in the soil', values: xs.map(function (x) { return Math.sqrt(v.h1 * v.h1 - (v.h1 * v.h1 - v.h2 * v.h2) * x / v.L); }) }], 'height (m)', 'distance from the upstream side (m)')] };
      },
      steps: function (v) {
        var q = v.k * (v.h1 * v.h1 - v.h2 * v.h2) / (2 * v.L);
        return ['q = ' + v.k + ' × (' + v.h1 + '² − ' + v.h2 + '²) / (2 × ' + v.L + ') = ' + q.toExponential(2) + ' m³/s per metre.', 'For ' + v.W + ' m of dam: ' + n(q * v.W * 1000) + ' litres per second.'];
      },
      tips: 'Change the soil from silty sand to silt. How does the seepage change?' },
    { key: 'wecsflood', name: '35. Floods in a Nepal river with no gauge (WECS/DHM)',
      theory: 'Most small rivers in Nepal have never been measured. The Water and Energy Commission Secretariat and the Department of Hydrology and Meteorology (<b>WECS/DHM</b>) studied the gauged rivers and found that the flood peak depends mainly on the catchment area <b>below 3000 m</b>, where the heavy monsoon rain falls.</p><p>Two equations give the 2 year and the 100 year floods; a normal-variate factor S gives any other return period. These are regional estimates: check them against flood marks on the banks and what villagers remember. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.',
      formulas: ['Q₂ = 1.8767 (A₃₀₀₀ + 1)^0.8783', 'Q₁₀₀ = 14.630 (A₃₀₀₀ + 1)^0.7342', 'Q_T = e^(ln Q₂ + S σ),  σ = ln(Q₁₀₀ / Q₂) / 2.326'],
      inputs: [['A', 'Catchment area below 3000 m (km²)', 97.7], ['S', 'Return period', 1.645, [[0, '2 years'], [0.842, '5 years'], [1.282, '10 years'], [1.645, '20 years'], [2.054, '50 years'], [2.326, '100 years'], [2.576, '200 years'], [2.878, '500 years'], [3.09, '1000 years']]]],
      solve: function (v) {
        need(v.A > 0, 'The area must be above zero.');
        var q2 = 1.8767 * Math.pow(v.A + 1, 0.8783), q100 = 14.63 * Math.pow(v.A + 1, 0.7342), s = Math.log(q100 / q2) / 2.326, S = [0, 0.842, 1.282, 1.645, 2.054, 2.326, 2.576, 2.878, 3.09], T = [2, 5, 10, 20, 50, 100, 200, 500, 1000], i = S.indexOf(+v.S);
        return { out: [['Flood for the chosen return period', Math.exp(Math.log(q2) + v.S * s), 'm³/s'], ['2 year flood', q2, 'm³/s'], ['100 year flood', q100, 'm³/s'], ['Chance of being exceeded in any year', 100 / T[i < 0 ? 0 : i], '%']],
          note: ok(v.A > 3000, '⚠ This is a large catchment; gauged records and a full study are needed.', 'A 100 year flood can happen next monsoon: it has a 1 % chance every year.'),
          plots: [chartOf('Flood against return period', S, [{ name: 'Flood peak', values: S.map(function (x) { return Math.exp(Math.log(q2) + x * s); }) }], 'flood (m³/s)', 'normal variate S (0 = 2 yr, 2.33 = 100 yr)')] };
      },
      steps: function (v) {
        var q2 = 1.8767 * Math.pow(+v.A + 1, 0.8783), q100 = 14.63 * Math.pow(+v.A + 1, 0.7342), s = Math.log(q100 / q2) / 2.326;
        return ['Q₂ = 1.8767 × (' + v.A + ' + 1)^0.8783 = ' + n(q2) + ' m³/s.', 'Q₁₀₀ = 14.630 × (' + v.A + ' + 1)^0.7342 = ' + n(q100) + ' m³/s.', 'σ = ln(' + n(q100) + ' / ' + n(q2) + ') / 2.326 = ' + n(s) + '.', 'Q_T = e^(ln ' + n(q2) + ' + ' + v.S + ' × ' + n(s) + ') = ' + n(Math.exp(Math.log(q2) + v.S * s)) + ' m³/s.'];
      },
      tips: 'Double the area. Does the flood double?' },
    { key: 'wecsfdc', name: '36. Flow duration curve with no gauge (WECS/DHM)',
      theory: 'A <b>flow duration curve</b> says for what share of the year a river carries at least a given flow. A plant designer reads it to choose the design flow: a high flow is there only in the monsoon, a low flow almost all year.</p><p>Where there is no gauge, the WECS/DHM equations estimate points of the curve from the catchment area and the <b>monsoon wetness index</b>, roughly the June to September rainfall of the basin in millimetres, read from a map in the method report. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.',
      formulas: ['ln Q = a + b ln(area) + c ln(wetness index)', 'Q₄₀ means the flow equalled or exceeded 40 % of the time', 'Small plants often design near Q₄₀ to Q₆₅'],
      inputs: [['A', 'Whole catchment area (km²)', 330], ['A5', 'Area below 5000 m (km²)', 308.5], ['M', 'Monsoon wetness index (mm)', 1500]],
      solve: function (v) {
        need(v.A > 0 && v.A5 > 0 && v.A5 <= v.A && v.M > 50, 'The area below 5000 m cannot exceed the whole area.');
        var a = Math.log(v.A), a5 = Math.log(v.A5 + 1), m = Math.log(v.M), p = [0, 5, 20, 40, 60, 80, 95, 100];
        var q = [Math.exp(-3.5346 + 0.9398 * a5 + 0.3739 * m), Math.exp(-3.4978 + 0.9814 * a5 + 0.267 * m), Math.exp(-5.4357 + 0.9824 * a + 0.4408 * m), Math.exp(-5.9543 + 1.007 * a + 0.3231 * m), Math.exp(-6.4846 + 1.0004 * a + 0.3016 * m), Math.exp(-4.8508 + 1.0375 * a5), Math.exp(-5.4716 + 1.0776 * a5), Math.pow(-0.09892 + 0.08149 * Math.sqrt(v.A5 + 1), 2)];
        return { out: p.map(function (x, i) { return ['Q' + x + ' (exceeded ' + x + ' % of the time)', q[i], 'm³/s']; }),
          plots: [chartOf('Flow duration curve', p, [{ name: 'Flow', values: q }], 'flow (m³/s)', 'share of time exceeded (%)')] };
      },
      steps: function (v) {
        return ['ln(area) = ' + n(Math.log(v.A)) + ', ln(area below 5000 m + 1) = ' + n(Math.log(+v.A5 + 1)) + ', ln(wetness) = ' + n(Math.log(v.M)) + '.', 'Q40: ln Q = −5.9543 + 1.0070 × ' + n(Math.log(v.A)) + ' + 0.3231 × ' + n(Math.log(v.M)) + ', so Q40 = ' + n(Math.exp(-5.9543 + 1.007 * Math.log(v.A) + 0.3231 * Math.log(v.M))) + ' m³/s.', 'Q95: ln Q = −5.4716 + 1.0776 × ' + n(Math.log(+v.A5 + 1)) + ', so Q95 = ' + n(Math.exp(-5.4716 + 1.0776 * Math.log(+v.A5 + 1))) + ' m³/s.'];
      },
      tips: 'Which changes more with a wetter monsoon: the high flows or the low flows?' },
    { key: 'wecsmonth', name: '37. Monthly flows with no gauge (WECS/DHM)',
      theory: 'To plan a year of power or irrigation you need the flow month by month. The WECS/DHM method gives each month its own equation. In the dry months the flow follows the <b>area</b> almost alone; from June the <b>monsoon wetness index</b> matters too.</p><p>Nepal’s rivers are extreme: August can carry fifteen times the water of March. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.',
      formulas: ['Q_month = C × A^a₁ × (A₅₀₀₀ + 1)^a₂ × (wetness index)^a₃', 'C, a₁, a₂, a₃ differ for each month', 'A power of 0 means that term drops out'],
      inputs: [['A', 'Whole catchment area (km²)', 330], ['A5', 'Area below 5000 m (km²)', 308.5], ['M', 'Monsoon wetness index (mm)', 1500]],
      solve: function (v) {
        need(v.A > 0 && v.A5 > 0 && v.A5 <= v.A && v.M > 50, 'The area below 5000 m cannot exceed the whole area.');
        var k = [[0.01423, 0, 0.9777, 0], [0.01219, 0, 0.9766, 0], [0.009988, 0, 0.9948, 0], [0.007974, 0, 1.0435, 0], [0.008434, 0, 1.0898, 0], [0.006943, 0.9968, 0, 0.261], [0.02123, 0, 1.0093, 0.2523], [0.02548, 0, 0.9963, 0.262], [0.01677, 0, 0.9894, 0.2878], [0.009724, 0, 0.988, 0.2508], [0.00176, 0.9605, 0, 0.391], [0.001485, 0.9536, 0, 0.3607]];
        var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        var q = k.map(function (c) { return c[0] * Math.pow(v.A, c[1]) * Math.pow(v.A5 + 1, c[2]) * Math.pow(v.M, c[3]); });
        var mean = q.reduce(function (s, x) { return s + x; }, 0) / 12, low = Math.min.apply(null, q), high = Math.max.apply(null, q);
        return { out: names.map(function (m, i) { return [m, q[i], 'm³/s']; }).concat([['Mean of the year', mean, 'm³/s'], ['Wettest month divided by driest', high / low, '']]),
          plots: [chartOf('A year of flow', span(1, 12, 11), [{ name: 'Monthly flow', values: q }], 'flow (m³/s)', 'month (1 = January)')] };
      },
      steps: function (v) {
        var jul = 0.02123 * Math.pow(+v.A5 + 1, 1.0093) * Math.pow(v.M, 0.2523), mar = 0.009988 * Math.pow(+v.A5 + 1, 0.9948);
        return ['March: Q = 0.009988 × (' + v.A5 + ' + 1)^0.9948 = ' + n(mar) + ' m³/s.', 'July: Q = 0.02123 × (' + v.A5 + ' + 1)^1.0093 × ' + v.M + '^0.2523 = ' + n(jul) + ' m³/s.', 'July carries ' + n(jul / mar) + ' times the March flow.'];
      },
      tips: 'Compare your dry month with the low flows on the duration curve lesson.' },
    { key: 'mip', name: '38. Monthly flows from one measurement (MIP)',
      theory: 'One careful flow measurement in the <b>dry season</b> can be stretched into a whole year. The Medium Irrigation Project (<b>MIP</b>) method gives, for seven regions of Nepal, how large each month usually is compared with April.</p><p>Measure between November and May, after several days without heavy rain, and add back any water that farmers take out upstream. A measurement in an unusual year carries its error into every month. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.',
      formulas: ['April flow = measured flow / ratio of the month measured', 'Month flow = April flow × ratio of that month', 'The region (1 to 7) is read from the method’s map of Nepal'],
      inputs: [['Q', 'Measured flow (m³/s)', 2.8], ['mo', 'Month of measurement', 3, [[10, 'November'], [11, 'December'], [0, 'January'], [1, 'February'], [2, 'March'], [3, 'April'], [4, 'May']]], ['r', 'Hydrological region', 3, [[1, 'Region 1'], [2, 'Region 2'], [3, 'Region 3'], [4, 'Region 4'], [5, 'Region 5'], [6, 'Region 6'], [7, 'Region 7']]]],
      solve: function (v) {
        need(v.Q > 0, 'The measured flow must be above zero.');
        var t = [[2.4, 2.24, 2.71, 2.59, 2.42, 2.03, 3.3], [1.8, 1.7, 1.88, 1.88, 1.82, 1.62, 2.2], [1.3, 1.33, 1.38, 1.38, 1.36, 1.27, 1.4], [1, 1, 1, 1, 1, 1, 1], [2.3, 1.21, 1.88, 2.19, 0.91, 2.57, 3.5], [6, 7.27, 3.13, 3.75, 2.73, 6.08, 6], [14.5, 18.18, 13.54, 6.89, 11.21, 24.32, 14], [25, 27.27, 25, 27.27, 13.94, 33.78, 35], [16.5, 20.91, 20.83, 20.91, 10, 27.03, 24], [8, 9.09, 10.42, 6.89, 6.52, 6.08, 12], [4.1, 3.94, 5, 5, 4.55, 3.38, 7.5], [3.1, 3.03, 3.75, 3.44, 3.33, 2.57, 5]];
        var names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], r = v.r - 1, ap = v.Q / t[+v.mo][r], q = t.map(function (row) { return ap * row[r]; });
        return { out: [['April flow', ap, 'm³/s']].concat(names.map(function (m, i) { return [m, q[i], 'm³/s']; })).concat([['Mean of the year', q.reduce(function (s, x) { return s + x; }, 0) / 12, 'm³/s']]),
          plots: [chartOf('Predicted year of flow', span(1, 12, 11), [{ name: 'Monthly flow', values: q }], 'flow (m³/s)', 'month (1 = January)')] };
      },
      steps: function (v) {
        return ['Find the ratio of the measured month in region ' + v.r + ' and divide: April flow = measured / ratio.', 'Multiply the April flow by each month’s ratio. Region 3, for example, has August = 25 times April.', 'Compare the dry months with the WECS/DHM estimate and, when in doubt, use the lower value for design.'];
      },
      tips: 'Change the region and watch the monsoon peak. Why is picking the right region important?' },
    { key: 'headrace', name: '39. Headrace canal and its seepage',
      theory: 'The <b>headrace</b> carries water from the intake to the forebay along the hillside, on a very gentle slope. It must be fast enough not to fill with silt and slow enough not to scour its own walls.</p><p>An earth canal leaks all along the way. Lost water is lost power, and on a steep hillside leaking water can start a landslide, so doubtful stretches are lined or replaced with pipe.',
      formulas: ['Manning: Q = A R^(2/3) √S / n', 'Trapezoid: A = y (b + z y), wetted perimeter P = b + 2y √(1 + z²)', 'Seepage = rate × wetted area'],
      inputs: [['Q', 'Design flow (m³/s)', 0.1], ['b', 'Bottom width (m)', 0.6], ['z', 'Side slope z (horizontal for 1 up)', 0.5], ['S', 'Canal slope (m per m)', 0.002], ['n', 'Manning n (0.015 concrete, 0.02 stone masonry, 0.03 earth)', 0.03], ['L', 'Canal length (m)', 500], ['sr', 'Soil (seepage, litres per second per 1000 m²)', 3.1, [[0.5, 'Rock (0.5)'], [1, 'Impervious clay loam (1.0)'], [2.2, 'Clay loam or silty soil (2.2)'], [3.1, 'Sandy clay or gravelly loam (3.1)'], [4.35, 'Sandy loam (4.35)'], [5.8, 'Sandy soil (5.8)'], [9.5, 'Pervious gravelly soil (9.5)']]]],
      solve: function (v) {
        need(v.Q > 0 && v.b > 0 && v.z >= 0 && v.S > 0 && v.n > 0.005 && v.L > 0, 'Check the inputs.');
        function flow(y) { var A = y * (v.b + v.z * y), P = v.b + 2 * y * Math.sqrt(1 + v.z * v.z); return A * Math.pow(A / P, 2 / 3) * Math.sqrt(v.S) / v.n; }
        var lo = 0, hi = 20; need(flow(hi) > v.Q, 'This canal cannot carry that flow: widen it or steepen it.');
        for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2; if (flow(m) < v.Q) lo = m; else hi = m; }
        var y = (lo + hi) / 2, A = y * (v.b + v.z * y), P = v.b + 2 * y * Math.sqrt(1 + v.z * v.z), V = v.Q / A, loss = v.sr * P * v.L / 1000, Ss = span(0.0005, 0.01, 10);
        return { out: [['Water depth', y, 'm'], ['Water speed', V, 'm/s'], ['Seepage loss', loss, 'litres per second'], ['Share of the flow lost', loss / (v.Q * 1000) * 100, '%']],
          note: ok(V < 0.3, '⚠ Slow enough for silt to settle in the canal: steepen it a little.', ok((v.n >= 0.028 && V > 0.8), '⚠ Fast enough to scour an earth canal: flatten it or line it.', 'The speed suits this kind of canal.')),
          plots: [chartOf('A steeper canal is faster and shallower', Ss, [{ name: 'Speed', values: Ss.map(function (s) { var a = 0, b = 20; for (var i = 0; i < 50; i++) { var m = (a + b) / 2, Am = m * (v.b + v.z * m), Pm = v.b + 2 * m * Math.sqrt(1 + v.z * v.z); if (Am * Math.pow(Am / Pm, 2 / 3) * Math.sqrt(s) / v.n < v.Q) a = m; else b = m; } return v.Q / (a * (v.b + v.z * a)); }) }], 'speed (m/s)', 'canal slope')] };
      },
      steps: function (v) {
        var lo = 0, hi = 20;
        for (var i = 0; i < 60; i++) { var m = (lo + hi) / 2, A = m * (+v.b + v.z * m), P = +v.b + 2 * m * Math.sqrt(1 + v.z * v.z); if (A * Math.pow(A / P, 2 / 3) * Math.sqrt(v.S) / v.n < v.Q) lo = m; else hi = m; }
        var P2 = +v.b + 2 * lo * Math.sqrt(1 + v.z * v.z);
        return ['Try depths until Manning’s formula gives ' + v.Q + ' m³/s: y = ' + n(lo) + ' m.', 'Wetted perimeter P = ' + n(P2) + ' m, so wetted area over ' + v.L + ' m is ' + n(P2 * v.L) + ' m².', 'Seepage = ' + v.sr + ' × ' + n(P2 * v.L) + ' / 1000 = ' + n(v.sr * P2 * v.L / 1000) + ' litres per second.'];
      },
      tips: 'Line the canal with concrete (n = 0.015). What happens to depth and speed?' },
    { key: 'powerenergy', name: '40. Power and energy from head and flow',
      theory: 'Every hydropower plant turns falling water into electricity. Two things decide how much: the <b>head</b>, the height the water falls, and the <b>flow</b>, how much water falls each second. Power is what the plant can do right now; energy is power added up over time, and energy is what gets sold.</p><p>Not all of the fall is useful. Friction in the tunnel and pipe eats part of the head, and the turbine, generator and transformer each lose a little more. A good large plant turns about 85 to 90 % of the water’s energy into electricity.',
      formulas: ['P = ρ g Q H_net η  (watts)', 'H_net = H_gross − losses', 'η = η_turbine × η_generator × η_transformer', 'Energy a year = P × 8760 × plant factor'],
      inputs: [['Q', 'Flow (m³/s)', 50], ['Hg', 'Gross head (m)', 120], ['hl', 'Head lost in the waterway (m)', 6], ['et', 'Turbine efficiency', 0.92], ['eg', 'Generator efficiency', 0.97], ['ex', 'Transformer efficiency', 0.99], ['pf', 'Plant factor', 0.6]],
      solve: function (v) {
        need(v.Q > 0 && v.Hg > 0 && v.hl >= 0 && v.hl < v.Hg && v.et > 0 && v.et <= 1 && v.eg > 0 && v.eg <= 1 && v.ex > 0 && v.ex <= 1 && v.pf > 0 && v.pf <= 1, 'Losses must be below the gross head, and efficiencies and plant factor between 0 and 1.');
        var H = v.Hg - v.hl, eta = v.et * v.eg * v.ex, P = 9.81 * v.Q * H * eta / 1000, Qs = span(0, v.Q * 1.5, 10);
        return { out: [['Net head', H, 'm'], ['Overall efficiency', eta * 100, '%'], ['Power', P, 'MW'], ['Energy in a year', P * 8760 * v.pf / 1000, 'GWh'], ['Water used per kilowatt-hour', 3600000 / (1000 * 9.81 * H * eta), 'm³']],
          plots: [chartOf('Power against flow at this head', Qs, [{ name: 'Power', values: Qs.map(function (q) { return 9.81 * q * H * eta / 1000; }) }], 'power (MW)', 'flow (m³/s)')] };
      },
      steps: function (v) {
        var H = v.Hg - v.hl, eta = v.et * v.eg * v.ex, P = 9.81 * v.Q * H * eta / 1000;
        return ['H_net = ' + v.Hg + ' − ' + v.hl + ' = ' + n(H) + ' m.', 'η = ' + v.et + ' × ' + v.eg + ' × ' + v.ex + ' = ' + n(eta) + '.', 'P = 1000 × 9.81 × ' + v.Q + ' × ' + n(H) + ' × ' + n(eta) + ' = ' + n(P) + ' MW.', 'Energy = ' + n(P) + ' × 8760 × ' + v.pf + ' / 1000 = ' + n(P * 8760 * v.pf / 1000) + ' GWh.'];
      },
      tips: 'Which gains more power: 10 % more head or 10 % more flow?' },
    { key: 'capacity', name: '41. Installed capacity from a flow duration curve',
      theory: 'How big should the plant be? A river’s flow changes all year. A small plant runs nearly full all year but lets the monsoon water pass; a big plant catches more water but its extra machines sit idle for months.</p><p>The <b>flow duration curve</b> answers this. Cut it off at the design flow, take away the water that must stay in the river, and the area underneath is the energy. Each step up in size adds less energy than the step before.',
      formulas: ['Flow used = min(river flow − environmental flow, design flow)', 'Power = 9.81 η Q H (kW); zero below the turbine’s smallest flow', 'Energy = average power over the curve × 8760 h', 'Plant factor = energy / (capacity × 8760)'],
      inputs: [['q', 'Flows exceeded 0, 10, 20 … 100 % of the time (m³/s)', '180, 105, 72, 48, 33, 25, 20, 16, 13, 11, 8', null, 'text'], ['Qd', 'Design flow (m³/s)', 33], ['env', 'Flow left in the river (m³/s)', 1.5], ['H', 'Net head (m)', 100], ['eta', 'Overall efficiency', 0.86], ['min', 'Smallest turbine flow (% of design)', 20]],
      solve: function (v) {
        var q = NL.nums(v.q, 11);
        need(q.length === 11 && v.Qd > 0 && v.env >= 0 && v.H > 0 && v.eta > 0 && v.eta <= 1 && v.min >= 0 && v.min < 100, 'Give exactly eleven flows, from the largest (0 %) to the smallest (100 %).');
        need(q.every(function (x, i) { return x >= 0 && (i === 0 || x <= q[i - 1]); }), 'The flows must fall from left to right.');
        function year(Qd) { var sum = 0, i, k, m = 40; for (i = 0; i < 10; i++) for (k = 0; k < m; k++) { var f = (k + 0.5) / m, r = q[i] + (q[i + 1] - q[i]) * f, u = Math.min(Math.max(0, r - v.env), Qd); if (u < v.min / 100 * Qd) u = 0; sum += 9.81 * v.eta * u * v.H / 1000; } var E = sum / (10 * m) * 8760 / 1000, P = 9.81 * v.eta * Qd * v.H / 1000; return { E: E, P: P, pf: E * 1000 / (P * 8760) }; }
        var a = year(v.Qd), Ds = span(v.Qd * 0.3, v.Qd * 2.5, 11), more = year(v.Qd * 1.1);
        return { out: [['Installed capacity', a.P, 'MW'], ['Energy in an average year', a.E, 'GWh'], ['Plant factor', a.pf * 100, '%'], ['Extra energy from 10 % more design flow', more.E - a.E, 'GWh'], ['Energy from each extra MW of that', (more.E - a.E) / (more.P - a.P), 'GWh']],
          note: 'Choose a bigger size only while the extra energy pays for the extra civil works and machines.',
          plots: [chartOf('Energy against design flow', Ds, [{ name: 'Energy', values: Ds.map(function (d) { return year(d).E; }) }], 'energy (GWh)', 'design flow (m³/s)'),
            chartOf('Flow duration curve and design flow', span(0, 100, 10), [{ name: 'River', values: q }, { name: 'Design flow', values: q.map(function () { return v.Qd; }), color: 2 }], 'flow (m³/s)', 'share of time exceeded (%)')] };
      },
      steps: function (v) {
        return ['Capacity = 9.81 × ' + v.eta + ' × ' + v.Qd + ' × ' + v.H + ' / 1000 = ' + n(9.81 * v.eta * v.Qd * v.H / 1000) + ' MW.', 'At each point of the curve take away ' + v.env + ' m³/s, cap the flow at ' + v.Qd + ', and drop it if below ' + v.min + ' % of design.', 'Average the power over the whole curve and multiply by 8760 hours.'];
      },
      tips: 'Double the design flow. Does the energy double?' },
    { key: 'loadcurve', name: '42. Load curve, load factor and plant factor',
      theory: 'Demand for electricity is never steady. In Nepal it climbs in the early morning and again, higher, in the evening. The graph of demand through a day is the <b>load curve</b>, and plants must be able to meet its highest point, not its average.</p><p>The <b>load factor</b> tells how flat the demand is. The <b>plant factor</b> tells how busy a plant is compared with what it could do. Plants with storage serve the peaks; run-of-river plants give the base.',
      formulas: ['Load factor = average load / peak load', 'Plant factor = average load / installed capacity', 'Reserve = installed capacity − peak load', 'Daily energy = sum of the hourly loads'],
      inputs: [['L', '24 hourly loads, midnight first (MW)', '40, 36, 34, 34, 38, 55, 82, 90, 78, 66, 62, 60, 58, 56, 57, 62, 75, 105, 130, 128, 110, 85, 62, 48', null, 'text'], ['C', 'Installed capacity (MW)', 150]],
      solve: function (v) {
        var L = NL.nums(v.L, 24);
        need(L.length === 24 && L.every(function (x) { return x >= 0; }) && v.C > 0, 'Give exactly 24 loads, none negative.');
        var E = L.reduce(function (s, x) { return s + x; }, 0), pk = Math.max.apply(null, L), av = E / 24;
        need(pk > 0, 'At least one load must be above zero.');
        var sorted = L.slice().sort(function (a, b) { return b - a; });
        return { out: [['Peak load', pk, 'MW'], ['Average load', av, 'MW'], ['Energy in the day', E, 'MWh'], ['Load factor', av / pk * 100, '%'], ['Plant factor', av / v.C * 100, '%'], ['Reserve capacity', v.C - pk, 'MW']],
          note: ok(v.C >= pk, 'The plant can meet the peak.', '⚠ The peak is higher than the capacity: there will be load shedding.'),
          plots: [chartOf('Daily load curve', span(0, 23, 23), [{ name: 'Load', values: L }, { name: 'Average', values: L.map(function () { return av; }), color: 2 }], 'load (MW)', 'hour of the day'),
            chartOf('Load duration curve', span(1, 24, 23), [{ name: 'Load sorted', values: sorted }], 'load (MW)', 'hours that the load is at least this high')] };
      },
      steps: function (v) {
        var L = NL.nums(v.L, 24), E = L.reduce(function (s, x) { return s + x; }, 0), pk = Math.max.apply(null, L);
        return ['Energy = sum of the 24 loads = ' + n(E) + ' MWh.', 'Average = ' + n(E) + ' / 24 = ' + n(E / 24) + ' MW.', 'Load factor = ' + n(E / 24) + ' / ' + n(pk) + ' = ' + n(E / 24 / pk * 100) + ' %.', 'Plant factor = ' + n(E / 24) + ' / ' + v.C + ' = ' + n(E / 24 / v.C * 100) + ' %.'];
      },
      tips: 'Move 20 MW from the evening peak to midnight. What happens to the load factor?' },
    { key: 'seqpeak', name: '43. Reservoir size by the sequent peak method',
      theory: 'A river gives too much in the monsoon and too little in spring. A <b>reservoir</b> saves the surplus for the dry months. How big must it be to deliver a steady demand every month?</p><p>Keep a running account of the shortage: add the demand, subtract the inflow, and never let the account fall below zero. The largest shortage reached is the storage needed. The year is run twice so that a dry season crossing into the next year is not missed.',
      formulas: ['K_t = max(0, K_(t−1) + demand − inflow)', 'Storage needed = largest K_t', 'Demand cannot exceed the average inflow'],
      inputs: [['I', '12 monthly inflows, January first (million m³)', '40, 32, 28, 30, 45, 160, 420, 500, 380, 170, 85, 55', null, 'text'], ['D', 'Steady demand (% of the mean monthly inflow)', 60]],
      solve: function (v) {
        var I = NL.nums(v.I, 12);
        need(I.length === 12 && I.every(function (x) { return x >= 0; }) && v.D > 0 && v.D <= 100, 'Give twelve inflows; demand cannot exceed 100 % of the mean.');
        var mean = I.reduce(function (s, x) { return s + x; }, 0) / 12, D = mean * v.D / 100;
        function need_(pc) { var d = mean * pc / 100, k = 0, max = 0, t; for (t = 0; t < 24; t++) { k = Math.max(0, k + d - I[t % 12]); max = Math.max(max, k); } return max; }
        var k = 0, series = [], ds = span(10, 100, 9);
        for (var t = 0; t < 24; t++) { k = Math.max(0, k + D - I[t % 12]); series.push(k); }
        return { out: [['Mean monthly inflow', mean, 'million m³'], ['Monthly demand', D, 'million m³'], ['Storage needed', need_(v.D), 'million m³'], ['Storage as a share of the yearly inflow', need_(v.D) / (mean * 12) * 100, '%']],
          plots: [chartOf('Storage needed against demand', ds, [{ name: 'Storage', values: ds.map(need_) }], 'million m³', 'demand (% of mean inflow)'),
            chartOf('Running shortage over two years', span(1, 24, 23), [{ name: 'Shortage', values: series }], 'million m³', 'month')] };
      },
      steps: function (v) {
        var I = NL.nums(v.I, 12), mean = I.reduce(function (s, x) { return s + x; }, 0) / 12, D = mean * v.D / 100;
        return ['Mean inflow = ' + n(mean) + ', so demand = ' + v.D + ' % of it = ' + n(D) + ' million m³ a month.', 'Month by month: K = larger of 0 and (last K + ' + n(D) + ' − inflow).', 'Run January to December twice and take the largest K.'];
      },
      tips: 'Ask for 90 % of the mean instead of 60 %. Why does the reservoir grow so fast?' },
    { key: 'resop', name: '44. Reservoir operation month by month',
      theory: 'Once a reservoir is built, someone must decide how much to release each month. The simplest rule, the <b>standard operating policy</b>, says: give the full demand if there is enough water, give all there is if not, and spill what will not fit.</p><p>Running this rule through the inflows shows when the demand fails and how much water is wasted over the spillway. Better rules save a little in good months to soften the bad ones.',
      formulas: ['Water available = storage + inflow − evaporation', 'Release = min(demand, available)', 'Spill = what is left above full capacity', 'Reliability = months fully met / all months'],
      inputs: [['I', '12 monthly inflows, January first (million m³)', '40, 32, 28, 30, 45, 160, 420, 500, 380, 170, 85, 55', null, 'text'], ['K', 'Live storage (million m³)', 300], ['D', 'Monthly demand (million m³)', 120], ['S0', 'Storage on 1 January (million m³)', 200], ['E', 'Evaporation loss each month (million m³)', 2]],
      solve: function (v) {
        var I = NL.nums(v.I, 12);
        need(I.length === 12 && I.every(function (x) { return x >= 0; }) && v.K >= 0 && v.D > 0 && v.S0 >= 0 && v.S0 <= v.K && v.E >= 0, 'Starting storage must fit in the reservoir.');
        var s = v.S0, store = [], rel = [], spill = 0, short = 0, met = 0, y, t;
        for (y = 0; y < 3; y++) { store = []; rel = []; spill = 0; short = 0; met = 0; for (t = 0; t < 12; t++) { var a = Math.max(0, s + I[t] - v.E), r = Math.min(v.D, a), left = a - r, sp = Math.max(0, left - v.K); s = left - sp; store.push(s); rel.push(r); spill += sp; short += v.D - r; if (v.D - r < 1e-9) met++; } }
        var m = span(1, 12, 11);
        return { out: [['Months the demand is fully met', met + ' of 12', ''], ['Reliability', met / 12 * 100, '%'], ['Total shortage in the year', short, 'million m³'], ['Water spilled in the year', spill, 'million m³'], ['Storage at the end of December', s, 'million m³']],
          note: 'The year is repeated three times so that the starting storage no longer matters much.',
          plots: [chartOf('Storage through the year', m, [{ name: 'Storage', values: store }, { name: 'Capacity', values: store.map(function () { return v.K; }), color: 2 }], 'million m³', 'month (1 = January)'),
            chartOf('Inflow and release', m, [{ name: 'Inflow', values: I }, { name: 'Release', values: rel, color: 2 }], 'million m³', 'month (1 = January)')] };
      },
      steps: function (v) {
        var I = NL.nums(v.I, 12);
        return ['January: available = ' + v.S0 + ' + ' + I[0] + ' − ' + v.E + ' = ' + n(Math.max(0, +v.S0 + I[0] - v.E)) + ' million m³.', 'Release the smaller of the demand (' + v.D + ') and the water available.', 'Keep what fits in ' + v.K + ' million m³ and spill the rest, then repeat for each month.'];
      },
      tips: 'Halve the storage. Which months fail first?' },
    { key: 'sediment', name: '45. Reservoir sedimentation and useful life',
      theory: 'Rivers carry soil and rock as well as water. In a reservoir the water slows and drops its load, so storage is slowly lost. In the Himalaya, with young mountains and heavy monsoon rain, this is one of the most serious problems a storage project faces.</p><p>The share trapped depends on how large the reservoir is compared with the yearly inflow. A tiny pond lets most silt pass; a big lake keeps nearly all of it. Sluicing and flushing through low gates can extend the life.',
      formulas: ['Brown–Dendy: trap efficiency = 100 × 0.97^(0.19^log₁₀(C/I)) %', 'Trapped volume a year = TE × sediment load / density', 'Capacity shrinks year by year; TE falls as it does'],
      inputs: [['C', 'Reservoir capacity (million m³)', 300], ['I', 'Inflow in a year (million m³)', 2000], ['A', 'Catchment area (km²)', 1500], ['y', 'Sediment yield (tonnes per km² per year)', 2500], ['d', 'Density of the deposit (t/m³)', 1.2], ['lim', 'Life ends when this share of capacity is lost (%)', 50]],
      solve: function (v) {
        need(v.C > 0 && v.I > 0 && v.A > 0 && v.y > 0 && v.d > 0.5 && v.lim > 5 && v.lim <= 100, 'Check the inputs.');
        function te(c) { return c <= 0 ? 0 : Math.pow(0.97, Math.pow(0.19, Math.log(c / v.I) / Math.LN10)); }
        var load = v.y * v.A / 1e6, first = te(v.C) * load / v.d, c = v.C, years = 0, hist = [v.C];
        while (c > v.C * (1 - v.lim / 100) && years < 2000) { c -= te(c) * load / v.d; years++; hist.push(Math.max(0, c)); }
        var step = Math.max(1, Math.ceil(years / 30)), pts = [], yrs = [], k; for (k = 0; k < hist.length; k += step) { pts.push(hist[k]); yrs.push(k); }
        return { out: [['Trap efficiency when new', te(v.C) * 100, '%'], ['Storage lost in the first year', first, 'million m³'], ['Years until ' + v.lim + ' % is lost', years >= 2000 ? 'over 2000' : String(years), ''], ['Sediment arriving each year', load, 'million tonnes']],
          note: 'One great flood or landslide can bring many years of sediment at once.',
          plots: [chartOf('Capacity left as the years pass', yrs, [{ name: 'Capacity', values: pts }], 'million m³', 'years')] };
      },
      steps: function (v) {
        var te = Math.pow(0.97, Math.pow(0.19, Math.log(v.C / v.I) / Math.LN10)), load = v.y * v.A / 1e6;
        return ['C/I = ' + v.C + ' / ' + v.I + ' = ' + n(v.C / v.I) + ', so trap efficiency = ' + n(te * 100) + ' %.', 'Sediment load = ' + v.y + ' × ' + v.A + ' = ' + n(load) + ' million tonnes a year.', 'First year loss = ' + n(te) + ' × ' + n(load) + ' / ' + v.d + ' = ' + n(te * load / v.d) + ' million m³.'];
      },
      tips: 'Make the reservoir ten times larger. Does its life grow ten times?' },
    { key: 'pondage', name: '46. Daily pondage for peaking',
      theory: 'In the dry season a run-of-river plant may only have enough water to run part of its machines all day. With a small pond it can hold the water through the night and release it in the evening, when power is worth most. This is <b>peaking run-of-river</b>.</p><p>The pond only needs to hold a day’s difference between what arrives and what is used, far less than a storage reservoir. Sudden releases change the river level downstream, so warnings and limits are needed.',
      formulas: ['Peak flow = river flow × 24 / peaking hours', 'Pond volume = river flow × (24 − hours) × 3600', 'Peak power = 9.81 η Q_peak H'],
      inputs: [['Q', 'Dry season river flow available (m³/s)', 15], ['h', 'Hours of peaking a day', 6], ['H', 'Net head (m)', 250], ['eta', 'Overall efficiency', 0.86]],
      solve: function (v) {
        need(v.Q > 0 && v.h > 0 && v.h <= 24 && v.H > 0 && v.eta > 0 && v.eta <= 1, 'Peaking hours must be between 0 and 24.');
        var Qp = v.Q * 24 / v.h, hs = span(2, 24, 11);
        return { out: [['Peak flow', Qp, 'm³/s'], ['Pond volume needed', v.Q * (24 - v.h) * 3600, 'm³'], ['Peak power', 9.81 * v.eta * Qp * v.H / 1000, 'MW'], ['Power without a pond', 9.81 * v.eta * v.Q * v.H / 1000, 'MW'], ['Energy a day (same either way)', 9.81 * v.eta * v.Q * v.H * 24 / 1000, 'MWh']],
          plots: [chartOf('Shorter peak, more power', hs, [{ name: 'Peak power', values: hs.map(function (x) { return 9.81 * v.eta * v.Q * 24 / x * v.H / 1000; }) }], 'power (MW)', 'peaking hours a day')] };
      },
      steps: function (v) {
        return ['Peak flow = ' + v.Q + ' × 24 / ' + v.h + ' = ' + n(v.Q * 24 / v.h) + ' m³/s.', 'Pond = ' + v.Q + ' × (24 − ' + v.h + ') × 3600 = ' + n(v.Q * (24 - v.h) * 3600) + ' m³.', 'Peak power = 9.81 × ' + v.eta + ' × ' + n(v.Q * 24 / v.h) + ' × ' + v.H + ' / 1000 = ' + n(9.81 * v.eta * v.Q * 24 / v.h * v.H / 1000) + ' MW.'];
      },
      tips: 'Peak for 4 hours instead of 6. What must change?' },
    { key: 'trench', name: '47. Trench (bottom) intake',
      theory: 'Steep mountain streams roll boulders that would wreck a weir or a side intake. A <b>trench intake</b>, also called a Tyrolean intake, is a channel sunk across the stream bed and covered with sloping bars. Water falls through the bars; boulders roll over the top.</p><p>Small stones do get through, so a gravel trap and settling basin must follow. Bars clog with leaves and pebbles, so the rack is made longer than the clean-water sum needs.',
      formulas: ['Q = μ p b L √(2 g h₀)', 'L = Q / (μ p b √(2 g h₀)), then multiply by a clogging allowance', 'p = clear gap / (gap + bar width)', 'μ about 0.45 to 0.65; h₀ = energy head of the stream above the rack'],
      inputs: [['Q', 'Flow to take (m³/s)', 1.2], ['b', 'Width of the intake across the stream (m)', 4], ['gap', 'Clear gap between bars (mm)', 15], ['bar', 'Bar width (mm)', 30], ['mu', 'Coefficient μ', 0.5], ['h0', 'Energy head above the rack h₀ (m)', 0.3], ['cl', 'Clogging allowance (times)', 1.5]],
      solve: function (v) {
        need(v.Q > 0 && v.b > 0 && v.gap > 0 && v.bar > 0 && v.mu > 0.2 && v.mu < 0.9 && v.h0 > 0.01 && v.cl >= 1, 'Check the inputs.');
        var p = v.gap / (v.gap + v.bar), Lc = v.Q / (v.mu * p * v.b * Math.sqrt(2 * g * v.h0)), bs = span(v.b * 0.5, v.b * 2, 9);
        return { out: [['Open share of the rack', p * 100, '%'], ['Rack length for clean bars', Lc, 'm'], ['Rack length to build', Lc * v.cl, 'm'], ['Flow taken per metre of width', v.Q / v.b, 'm²/s']],
          plots: [chartOf('A wider intake needs a shorter rack', bs, [{ name: 'Rack length', values: bs.map(function (b) { return v.Q * v.cl / (v.mu * p * b * Math.sqrt(2 * g * v.h0)); }) }], 'length (m)', 'intake width (m)')] };
      },
      steps: function (v) {
        var p = v.gap / (+v.gap + +v.bar), L = v.Q / (v.mu * p * v.b * Math.sqrt(2 * g * v.h0));
        return ['p = ' + v.gap + ' / (' + v.gap + ' + ' + v.bar + ') = ' + n(p) + '.', 'L = ' + v.Q + ' / (' + v.mu + ' × ' + n(p) + ' × ' + v.b + ' × √(2 × 9.81 × ' + v.h0 + ')) = ' + n(L) + ' m.', 'With the clogging allowance: ' + n(L) + ' × ' + v.cl + ' = ' + n(L * v.cl) + ' m.'];
      },
      tips: 'Narrow the gaps to 8 mm to keep out more stones. What must the length become?' },
    { key: 'gate', name: '48. Water force on a gate and the hoist',
      theory: 'Gates on spillways, intakes and flushing outlets hold back great weights of water. Pressure grows with depth, so the force on a gate grows with the <b>square</b> of the water height: twice as deep means four times the push, acting a third of the way up from the bottom.</p><p>To lift a vertical gate the hoist must raise its weight and also overcome the friction caused by that push in the guide slots. This is why large gates use rollers.',
      formulas: ['F = ½ ρ g b h²', 'Acts at h/3 above the sill', 'Hoist force = gate weight + friction coefficient × F'],
      inputs: [['b', 'Gate width (m)', 8], ['h', 'Water depth on the gate (m)', 6], ['W', 'Gate weight (tonnes)', 18], ['mu', 'Friction', 0.3, [[0.01, 'Fixed wheels or rollers (0.01)'], [0.15, 'Self-lubricating pads (0.15)'], [0.3, 'Steel on brass or bronze (0.3)']]]],
      solve: function (v) {
        need(v.b > 0 && v.h > 0 && v.W >= 0, 'Width and depth must be above zero.');
        var F = 0.5 * 9.81 * v.b * v.h * v.h, hs = span(0, v.h * 1.4, 10);
        return { out: [['Water force', F, 'kN'], ['Height of the force above the sill', v.h / 3, 'm'], ['Pressure at the sill', 9.81 * v.h, 'kPa'], ['Force needed to lift', v.W * 9.81 + v.mu * F, 'kN'], ['Friction share of the lift', v.mu * F / (v.W * 9.81 + v.mu * F) * 100, '%']],
          plots: [chartOf('Force grows with the square of depth', hs, [{ name: 'Water force', values: hs.map(function (h) { return 0.5 * 9.81 * v.b * h * h; }) }], 'force (kN)', 'water depth (m)')] };
      },
      steps: function (v) {
        var F = 0.5 * 9.81 * v.b * v.h * v.h;
        return ['F = ½ × 9.81 × ' + v.b + ' × ' + v.h + '² = ' + n(F) + ' kN.', 'It acts ' + n(v.h / 3) + ' m above the sill.', 'Lift = ' + v.W + ' × 9.81 + ' + v.mu + ' × ' + n(F) + ' = ' + n(v.W * 9.81 + v.mu * F) + ' kN.'];
      },
      tips: 'Change to rollers. How much smaller can the hoist be?' },
    { key: 'riprap', name: '49. Riprap: stone size to resist flowing water',
      theory: 'Loose heavy stones, <b>riprap</b>, protect river banks, the toe below a stilling basin and dam faces. They work because each stone is too heavy for the water to drag away, and the gaps let water pressure escape.</p><p>Isbash’s formula shows that the stone size needed grows with the <b>square</b> of the speed. Stone <i>weight</i> grows with the sixth power, which is why a fast river can move house-sized boulders.',
      formulas: ['d = V² / (2 g C² (S_s − 1))', 'C = 0.86 for very turbulent flow, 1.20 for calm flow', 'Stone mass = ρ_s π d³ / 6'],
      inputs: [['V', 'Water speed near the stones (m/s)', 4], ['C', 'Flow condition', 0.86, [[0.86, 'Very turbulent, below a basin (0.86)'], [1.2, 'Smooth flow along a bank (1.20)']]], ['Ss', 'Relative density of the rock', 2.65]],
      solve: function (v) {
        need(v.V > 0 && v.Ss > 1.5, 'Speed must be above zero and the rock denser than 1.5.');
        var C = +v.C, d = v.V * v.V / (2 * g * C * C * (v.Ss - 1)), Vs = span(1, 7, 12);
        return { out: [['Median stone diameter', d, 'm'], ['Mass of that stone', v.Ss * 1000 * Math.PI * d * d * d / 6, 'kg'], ['Layer thickness (about twice the diameter)', 2 * d, 'm']],
          plots: [chartOf('Stone size against water speed', Vs, [{ name: 'Diameter', values: Vs.map(function (x) { return x * x / (2 * g * C * C * (v.Ss - 1)); }) }], 'diameter (m)', 'speed (m/s)')] };
      },
      steps: function (v) {
        var d = v.V * v.V / (2 * g * v.C * v.C * (v.Ss - 1));
        return ['d = ' + v.V + '² / (2 × 9.81 × ' + v.C + '² × (' + v.Ss + ' − 1)) = ' + n(d) + ' m.', 'Mass = ' + v.Ss + ' × 1000 × π × ' + n(d) + '³ / 6 = ' + n(v.Ss * 1000 * Math.PI * d * d * d / 6) + ' kg.'];
      },
      tips: 'Double the speed. By how much does the stone mass grow?' },
    { key: 'econpipe', name: '50. Economic penstock diameter',
      theory: 'A narrow penstock saves steel but loses head, and lost head is lost sales every year for fifty years. A wide one does the opposite. Adding the yearly cost of steel to the yearly value of lost energy gives a curve with a lowest point: the <b>economic diameter</b>.</p><p>The curve is flat near the bottom, so a diameter a little smaller than the optimum costs little extra and saves money today.',
      formulas: ['Friction loss h_f = 10.29 n² Q² L / D^(16/3)', 'Wall t = larger of pρD/(2σ) + allowance and (D + 800)/400 mm', 'Yearly cost = CRF × steel cost + 9.81 η Q h_f × hours × tariff', 'CRF = r(1+r)^N / ((1+r)^N − 1)'],
      inputs: [['Q', 'Flow (m³/s)', 20], ['L', 'Penstock length (m)', 600], ['H', 'Design head with water hammer (m)', 250], ['hrs', 'Full-load hours a year', 5000], ['tar', 'Value of energy (US$ per kWh)', 0.07], ['uc', 'Installed steel cost (US$ per kg)', 4], ['r', 'Discount rate', 0.1], ['N', 'Life (years)', 40]],
      solve: function (v) {
        need(v.Q > 0 && v.L > 0 && v.H > 0 && v.hrs > 0 && v.hrs <= 8760 && v.tar > 0 && v.uc > 0 && v.r > 0 && v.r < 0.5 && v.N >= 1, 'Check the inputs.');
        var crf = v.r * Math.pow(1 + v.r, v.N) / (Math.pow(1 + v.r, v.N) - 1);
        function cost(D) { var t = Math.max(9810 * v.H * D / (2 * 150e6 * 0.9) + 0.0015, (D * 1000 + 800) / 400 / 1000), steel = Math.PI * (D + t) * t * v.L * 7850, hf = 10.29 * 0.012 * 0.012 * v.Q * v.Q * v.L / Math.pow(D, 16 / 3), a = crf * steel * v.uc, b = 9.81 * 0.88 * v.Q * hf * v.hrs * v.tar; return { a: a, b: b, sum: a + b, hf: hf, t: t }; }
        var best = 0, bv = Infinity, D;
        for (D = 0.3; D <= 12; D += 0.01) { var c = cost(D).sum; if (c < bv) { bv = c; best = D; } }
        var o = cost(best), Ds = span(best * 0.7, best * 1.5, 16);
        return { out: [['Economic diameter', best, 'm'], ['Water speed', v.Q / (Math.PI * best * best / 4), 'm/s'], ['Wall thickness', o.t * 1000, 'mm'], ['Head lost', o.hf, 'm'], ['Lowest yearly cost', bv / 1000, 'thousand US$']],
          note: 'Steel stress 150 MPa, weld efficiency 0.9, efficiency 0.88 and Manning n 0.012 are assumed.',
          plots: [chartOf('The two costs and their total', Ds, [{ name: 'Total', values: Ds.map(function (d) { return cost(d).sum / 1000; }) }, { name: 'Steel', values: Ds.map(function (d) { return cost(d).a / 1000; }), color: 2 }, { name: 'Lost energy', values: Ds.map(function (d) { return cost(d).b / 1000; }), color: 3 }], 'thousand US$ a year', 'diameter (m)')] };
      },
      steps: function (v) {
        var crf = v.r * Math.pow(1 + +v.r, v.N) / (Math.pow(1 + +v.r, v.N) - 1);
        return ['Capital recovery factor = ' + n(crf) + ', which turns the steel cost into a yearly cost.', 'For a trial diameter: find wall thickness, steel mass, friction loss and the value of lost energy.', 'Repeat for many diameters and keep the one with the lowest total.'];
      },
      tips: 'Raise the price of energy. Should the pipe grow or shrink?' },
    { key: 'headloss', name: '51. Head loss budget and net head',
      theory: 'Between the reservoir and the turbine, water loses head at the entrance, the trash rack, every bend and valve, and by friction along the whole length. Friction usually dominates on long waterways; the small “local” losses matter on short ones.</p><p>Listing each loss shows where money spent on a smoother or wider waterway would help most.',
      formulas: ['Local loss = K V² / 2g', 'Friction h_f = L V² n² / R^(4/3), with R = D/4', 'Net head = gross head − all losses'],
      inputs: [['Q', 'Flow (m³/s)', 30], ['D', 'Diameter (m)', 3], ['L', 'Length (m)', 1500], ['n', 'Manning n (steel 0.012, concrete 0.014, shotcrete 0.025)', 0.014], ['H', 'Gross head (m)', 150], ['ke', 'Entrance and trash rack K', 0.4], ['nb', 'Number of bends', 3], ['kb', 'K for each bend', 0.15], ['kv', 'Valve and exit K', 0.3]],
      solve: function (v) {
        need(v.Q > 0 && v.D > 0 && v.L >= 0 && v.n > 0.005 && v.H > 0 && v.ke >= 0 && v.nb >= 0 && v.kb >= 0 && v.kv >= 0, 'Check the inputs.');
        var V = v.Q / (Math.PI * v.D * v.D / 4), hv = V * V / (2 * g), hf = v.L * V * V * v.n * v.n / Math.pow(v.D / 4, 4 / 3), he = v.ke * hv, hb = v.nb * v.kb * hv, hx = v.kv * hv, tot = hf + he + hb + hx;
        need(tot < v.H, 'The losses exceed the head: use a larger diameter.');
        var Qs = span(0, v.Q * 1.5, 10);
        return { out: [['Water speed', V, 'm/s'], ['Friction loss', hf, 'm'], ['Entrance and rack loss', he, 'm'], ['Bend losses', hb, 'm'], ['Valve and exit loss', hx, 'm'], ['Net head', v.H - tot, 'm'], ['Share of head lost', tot / v.H * 100, '%']],
          plots: [chartOf('Net head falls as the flow rises', Qs, [{ name: 'Net head', values: Qs.map(function (q) { return v.H - tot * Math.pow(q / v.Q, 2); }) }], 'net head (m)', 'flow (m³/s)')] };
      },
      steps: function (v) {
        var V = v.Q / (Math.PI * v.D * v.D / 4), hv = V * V / (2 * g), hf = v.L * V * V * v.n * v.n / Math.pow(v.D / 4, 4 / 3), loc = (+v.ke + v.nb * v.kb + +v.kv) * hv;
        return ['V = ' + n(V) + ' m/s, so V²/2g = ' + n(hv) + ' m.', 'Friction = ' + v.L + ' × ' + n(V) + '² × ' + v.n + '² / (' + v.D + '/4)^(4/3) = ' + n(hf) + ' m.', 'Local losses = sum of K × V²/2g = ' + n(loc) + ' m.', 'Net head = ' + v.H + ' − ' + n(hf + loc) + ' = ' + n(v.H - hf - loc) + ' m.'];
      },
      tips: 'Line a shotcrete tunnel with concrete. How much head do you win back?' },
    { key: 'lining', name: '52. Stress in a concrete tunnel lining',
      theory: 'A pressure tunnel tries to burst its lining. Concrete is strong when squeezed but weak when stretched, so an unreinforced lining cracks at a fairly small water pressure. The stretch is greatest at the <b>inside face</b>.</p><p>Good rock around the tunnel carries much of the pressure, and pressure grouting squeezes the lining beforehand. The sum below ignores that help, so it shows the worst case.',
      formulas: ['Thick cylinder, inner face: σ = p (b² + a²) / (b² − a²)', 'a = inner radius, b = outer radius', 'p = ρ g H'],
      inputs: [['D', 'Inside diameter (m)', 4], ['t', 'Lining thickness (mm)', 350], ['H', 'Water head in the tunnel (m)', 30], ['ft', 'Tensile strength of the concrete (MPa)', 2.5]],
      solve: function (v) {
        need(v.D > 0 && v.t > 0 && v.H >= 0 && v.ft > 0, 'Check the inputs.');
        var a = v.D / 2, b = a + v.t / 1000, k = (b * b + a * a) / (b * b - a * a), p = 9810 * v.H / 1e6, s = p * k, ts = span(150, 800, 13);
        return { out: [['Water pressure', p, 'MPa'], ['Hoop tension at the inside face', s, 'MPa'], ['Head at which it would crack', v.ft / k * 1e6 / 9810, 'm']],
          note: ok(s <= v.ft, 'The concrete can take this tension by itself.', '⚠ The lining would crack unless the rock carries the load: use grouting, reinforcement or a steel liner.'),
          plots: [chartOf('A thicker lining helps only slowly', ts, [{ name: 'Hoop tension', values: ts.map(function (x) { var bb = a + x / 1000; return p * (bb * bb + a * a) / (bb * bb - a * a); }) }], 'stress (MPa)', 'thickness (mm)')] };
      },
      steps: function (v) {
        var a = v.D / 2, b = a + v.t / 1000, p = 9810 * v.H / 1e6;
        return ['a = ' + n(a) + ' m, b = ' + n(b) + ' m.', 'p = 1000 × 9.81 × ' + v.H + ' = ' + n(p) + ' MPa.', 'σ = ' + n(p) + ' × (' + n(b) + '² + ' + n(a) + '²) / (' + n(b) + '² − ' + n(a) + '²) = ' + n(p * (b * b + a * a) / (b * b - a * a)) + ' MPa.'];
      },
      tips: 'Double the thickness. Does the stress halve?' },
    { key: 'thoma', name: '53. Surge tank size (Thoma)',
      theory: 'A surge tank calms the pressure swings when a plant changes load. If the tank is too <b>narrow</b>, the water level can swing wider and wider instead of dying down, because the governor keeps opening the gates to hold the power while the head falls.</p><p>Thoma showed in 1910 that there is a smallest tank area for stable swings. Designers take a margin of about one and a half times that area.',
      formulas: ['Thoma area A_th = V² L A_t / (2 g h_f H)', 'V = tunnel speed, h_f = tunnel head loss, H = net head', 'Design area ≈ 1.5 × A_th'],
      inputs: [['Q', 'Flow (m³/s)', 40], ['D', 'Tunnel diameter (m)', 4.5], ['L', 'Tunnel length to the surge tank (m)', 4000], ['n', 'Manning n', 0.014], ['H', 'Net head on the turbine (m)', 180], ['sf', 'Safety factor on area', 1.5]],
      solve: function (v) {
        need(v.Q > 0 && v.D > 0 && v.L > 0 && v.n > 0.005 && v.H > 0 && v.sf >= 1, 'Check the inputs.');
        var At = Math.PI * v.D * v.D / 4, V = v.Q / At, hf = v.L * V * V * v.n * v.n / Math.pow(v.D / 4, 4 / 3), Ath = V * V * v.L * At / (2 * g * hf * v.H), Ds = span(v.D * 0.7, v.D * 1.4, 10);
        return { out: [['Tunnel head loss', hf, 'm'], ['Thoma area', Ath, 'm²'], ['Tank area to provide', Ath * v.sf, 'm²'], ['Tank diameter', Math.sqrt(4 * Ath * v.sf / Math.PI), 'm']],
          note: 'A smoother tunnel has less friction to damp the swings, so it needs a larger tank.',
          plots: [chartOf('A bigger tunnel needs a much bigger tank', Ds, [{ name: 'Tank diameter', values: Ds.map(function (d) { var a = Math.PI * d * d / 4, u = v.Q / a, h = v.L * u * u * v.n * v.n / Math.pow(d / 4, 4 / 3); return Math.sqrt(4 * v.sf * u * u * v.L * a / (2 * g * h * v.H) / Math.PI); }) }], 'tank diameter (m)', 'tunnel diameter (m)')] };
      },
      steps: function (v) {
        var At = Math.PI * v.D * v.D / 4, V = v.Q / At, hf = v.L * V * V * v.n * v.n / Math.pow(v.D / 4, 4 / 3), Ath = V * V * v.L * At / (2 * g * hf * v.H);
        return ['Tunnel area = ' + n(At) + ' m², speed = ' + n(V) + ' m/s, loss = ' + n(hf) + ' m.', 'A_th = ' + n(V) + '² × ' + v.L + ' × ' + n(At) + ' / (2 × 9.81 × ' + n(hf) + ' × ' + v.H + ') = ' + n(Ath) + ' m².', 'With factor ' + v.sf + ': ' + n(Ath * v.sf) + ' m².'];
      },
      tips: 'A higher head plant: does it need a larger or smaller surge tank?' },
    { key: 'pelton', name: '54. Sizing a Pelton wheel',
      theory: 'For high heads the water is turned into fast jets that strike bucket-shaped cups on a wheel, the <b>Pelton turbine</b>. Lester Pelton’s split bucket, from California gold country in the 1870s, turns the jet almost back on itself and takes nearly all its speed.</p><p>The wheel works best when the buckets move at a little under half the speed of the jet.',
      formulas: ['Jet speed V = C_v √(2 g H),  C_v ≈ 0.98', 'Jet diameter d = √(4 Q / (π z V))  for z jets', 'Wheel diameter D = 60 u / (π N),  u ≈ 0.46 V', 'Number of buckets ≈ 15 + D / (2 d)'],
      inputs: [['Q', 'Flow (m³/s)', 5], ['H', 'Net head (m)', 400], ['N', 'Rotating speed (rpm)', 500], ['z', 'Number of jets', 4]],
      solve: function (v) {
        need(v.Q > 0 && v.H > 20 && v.N > 50 && v.z >= 1 && v.z <= 6, 'A Pelton suits heads above 20 m and 1 to 6 jets.');
        var V = 0.98 * Math.sqrt(2 * g * v.H), d = Math.sqrt(4 * v.Q / (Math.PI * v.z * V)), D = 60 * 0.46 * V / (Math.PI * v.N), m = D / d, zs = [1, 2, 3, 4, 5, 6];
        return { out: [['Jet speed', V, 'm/s'], ['Jet diameter', d * 1000, 'mm'], ['Wheel pitch diameter', D, 'm'], ['Wheel to jet ratio', m, ''], ['Number of buckets', String(Math.round(15 + m / 2)), ''], ['Power', 9.81 * v.Q * v.H * 0.89 / 1000, 'MW']],
          note: ok(m >= 10 && m <= 20, 'The wheel to jet ratio is in the usual range of 10 to 20.', ok(m < 10, '⚠ The buckets would be too big for the wheel: use more jets or a lower speed.', 'A large ratio: fewer jets or a higher speed would give a smaller wheel.')),
          plots: [chartOf('More jets, smaller jets', zs, [{ name: 'Jet diameter', values: zs.map(function (z) { return Math.sqrt(4 * v.Q / (Math.PI * z * V)) * 1000; }) }], 'jet diameter (mm)', 'number of jets')] };
      },
      steps: function (v) {
        var V = 0.98 * Math.sqrt(2 * g * v.H), d = Math.sqrt(4 * v.Q / (Math.PI * v.z * V)), D = 60 * 0.46 * V / (Math.PI * v.N);
        return ['V = 0.98 × √(2 × 9.81 × ' + v.H + ') = ' + n(V) + ' m/s.', 'd = √(4 × ' + v.Q + ' / (π × ' + v.z + ' × ' + n(V) + ')) = ' + n(d * 1000) + ' mm.', 'D = 60 × 0.46 × ' + n(V) + ' / (π × ' + v.N + ') = ' + n(D) + ' m.'];
      },
      tips: 'Double the rotating speed. What happens to the wheel and the ratio?' },
    { key: 'reaction', name: '55. Francis and Kaplan runner size and the draft tube',
      theory: 'At medium and low heads the runner sits full of water and works with both pressure and speed: the <b>Francis</b> turbine and, for low heads, the <b>Kaplan</b> with adjustable blades. A first runner diameter comes from formulas fitted to hundreds of built machines.</p><p>Below the runner, the <b>draft tube</b> widens gradually. It slows the water and recovers head that would otherwise be thrown away into the tailrace.',
      formulas: ['Specific speed n_s = N √P / H^(5/4)  (P in kW)', 'Francis outlet D = 84.5 (0.31 + 0.0025 n_s) √H / N', 'Kaplan D = 84.5 (0.79 + 0.0016 n_s) √H / N', 'Draft tube recovery = η_d (V₂² − V₃²) / 2g'],
      inputs: [['Q', 'Flow (m³/s)', 40], ['H', 'Net head (m)', 80], ['N', 'Rotating speed (rpm)', 300], ['type', 'Runner type', 1, [[1, 'Francis'], [2, 'Kaplan']]], ['V2', 'Speed leaving the runner (m/s)', 7], ['V3', 'Speed leaving the draft tube (m/s)', 2], ['ed', 'Draft tube efficiency', 0.8]],
      solve: function (v) {
        need(v.Q > 0 && v.H > 1 && v.N > 30 && v.V2 >= v.V3 && v.V3 >= 0 && v.ed > 0 && v.ed <= 1, 'The draft tube must slow the water down.');
        var P = 9.81 * v.Q * v.H * 0.9, ns = v.N * Math.sqrt(P) / Math.pow(v.H, 1.25), ku = +v.type === 1 ? 0.31 + 0.0025 * ns : 0.79 + 0.001602 * ns, D = 84.5 * ku * Math.sqrt(v.H) / v.N, rec = v.ed * (v.V2 * v.V2 - v.V3 * v.V3) / (2 * g), Ns = span(v.N * 0.5, v.N * 1.8, 9);
        return { out: [['Turbine power', P / 1000, 'MW'], ['Specific speed', ns, ''], ['Runner diameter', D, 'm'], ['Head recovered by the draft tube', rec, 'm'], ['Extra power from that', 9.81 * v.Q * rec * 0.9, 'kW']],
          note: 'Treat this as a first estimate for layout; the maker sets the final size.',
          plots: [chartOf('A faster machine has a smaller runner', Ns, [{ name: 'Diameter', values: Ns.map(function (N) { var s = N * Math.sqrt(P) / Math.pow(v.H, 1.25), k = +v.type === 1 ? 0.31 + 0.0025 * s : 0.79 + 0.001602 * s; return 84.5 * k * Math.sqrt(v.H) / N; }) }], 'diameter (m)', 'speed (rpm)')] };
      },
      steps: function (v) {
        var P = 9.81 * v.Q * v.H * 0.9, ns = v.N * Math.sqrt(P) / Math.pow(v.H, 1.25);
        return ['P = 9.81 × ' + v.Q + ' × ' + v.H + ' × 0.9 = ' + n(P) + ' kW.', 'n_s = ' + v.N + ' × √' + n(P) + ' / ' + v.H + '^1.25 = ' + n(ns) + '.', 'Put n_s into the diameter formula for the chosen type.', 'Recovered head = ' + v.ed + ' × (' + v.V2 + '² − ' + v.V3 + '²) / 19.62 = ' + n(v.ed * (v.V2 * v.V2 - v.V3 * v.V3) / (2 * g)) + ' m.'];
      },
      tips: 'Remove the draft tube (V3 = V2). How much power is lost?' },
    { key: 'model', name: '56. Turbine model tests and affinity laws',
      theory: 'No one builds a 100 MW turbine and hopes. A small <b>model</b> is tested first, and the <b>affinity laws</b> scale its flow, head and power up to the real machine. The same laws tell what happens when a machine runs at a different speed.</p><p>Large machines are a little more efficient than their models, because friction matters relatively less. Moody’s formula estimates the gain.',
      formulas: ['Q_p = Q_m (N_p/N_m) (D_p/D_m)³', 'H_p = H_m (N_p/N_m)² (D_p/D_m)²', 'P ∝ N³ D⁵', 'Moody: (1 − η_p)/(1 − η_m) = (D_m/D_p)^0.2'],
      inputs: [['Dm', 'Model diameter (m)', 0.4], ['Nm', 'Model speed (rpm)', 1200], ['Qm', 'Model flow (m³/s)', 0.45], ['Hm', 'Model test head (m)', 20], ['em', 'Model efficiency', 0.9], ['Dp', 'Prototype diameter (m)', 3.2], ['Hp', 'Prototype head (m)', 120]],
      solve: function (v) {
        need(v.Dm > 0 && v.Nm > 0 && v.Qm > 0 && v.Hm > 0 && v.em > 0.3 && v.em < 1 && v.Dp >= v.Dm && v.Hp > 0, 'The real machine should be at least as large as the model.');
        var r = v.Dp / v.Dm, Np = v.Nm * Math.sqrt(v.Hp / v.Hm) / r, Qp = v.Qm * (Np / v.Nm) * r * r * r, ep = 1 - (1 - v.em) * Math.pow(1 / r, 0.2), P = 9.81 * Qp * v.Hp * ep / 1000, Ds = span(v.Dm, v.Dp * 1.5, 10);
        return { out: [['Prototype speed', Np, 'rpm'], ['Prototype flow', Qp, 'm³/s'], ['Prototype efficiency', ep * 100, '%'], ['Prototype power', P, 'MW'], ['Unit speed N D / √H', v.Nm * v.Dm / Math.sqrt(v.Hm), ''], ['Unit flow Q / (D² √H)', v.Qm / (v.Dm * v.Dm * Math.sqrt(v.Hm)), '']],
          plots: [chartOf('Efficiency improves with size', Ds, [{ name: 'Efficiency', values: Ds.map(function (D) { return (1 - (1 - v.em) * Math.pow(v.Dm / D, 0.2)) * 100; }) }], 'efficiency (%)', 'diameter (m)')] };
      },
      steps: function (v) {
        var r = v.Dp / v.Dm, Np = v.Nm * Math.sqrt(v.Hp / v.Hm) / r;
        return ['Same flow pattern means N D / √H is the same: N_p = ' + v.Nm + ' × √(' + v.Hp + '/' + v.Hm + ') / ' + n(r) + ' = ' + n(Np) + ' rpm.', 'Q_p = ' + v.Qm + ' × (' + n(Np) + '/' + v.Nm + ') × ' + n(r) + '³ = ' + n(v.Qm * Np / v.Nm * r * r * r) + ' m³/s.', 'η_p = 1 − (1 − ' + v.em + ') × (1/' + n(r) + ')^0.2 = ' + n(1 - (1 - v.em) * Math.pow(1 / r, 0.2)) + '.'];
      },
      tips: 'Run the same machine at 90 % speed. What happens to power?' },
    { key: 'npv', name: '57. Is the project worth it? NPV, IRR and benefit-cost',
      theory: 'A hydropower plant costs a great deal today and earns for decades. Money later is worth less than money now, so each future year is <b>discounted</b>. The sum of discounted earnings minus the cost is the <b>net present value</b>: above zero, the project is worth doing at that rate.</p><p>The <b>internal rate of return</b> is the discount rate at which the value is exactly zero. Compare it with what the money costs to borrow.',
      formulas: ['NPV = Σ (yearly net benefit) / (1 + r)^t − capital cost', 'IRR: the r that gives NPV = 0', 'Benefit-cost ratio = present value of benefits / present value of costs'],
      inputs: [['C', 'Capital cost (million US$)', 90], ['E', 'Energy sold a year (GWh)', 250], ['t', 'Tariff (US$ per kWh)', 0.065], ['om', 'Operation and maintenance (% of capital a year)', 1.5], ['N', 'Years of operation', 30], ['r', 'Discount rate', 0.1]],
      solve: function (v) {
        need(v.C > 0 && v.E > 0 && v.t > 0 && v.om >= 0 && v.N >= 1 && v.N <= 100 && v.r > 0 && v.r < 1, 'Check the inputs.');
        var rev = v.E * v.t, om = v.C * v.om / 100, net = rev - om;
        function pv(r) { return r === 0 ? v.N : (1 - Math.pow(1 + r, -v.N)) / r; }
        var irr = null, lo = 0, hi = 2;
        if (net * v.N > v.C) { for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (net * pv(m) > v.C) lo = m; else hi = m; } irr = (lo + hi) / 2; }
        var rs = span(0.02, 0.24, 11);
        return { out: [['Revenue a year', rev, 'million US$'], ['Net benefit a year', net, 'million US$'], ['Net present value', net * pv(v.r) - v.C, 'million US$'], ['Internal rate of return', irr === null ? 'never pays back' : (irr * 100).toFixed(2) + ' %', ''], ['Benefit-cost ratio', rev * pv(v.r) / (v.C + om * pv(v.r)), ''], ['Simple payback', net > 0 ? (v.C / net).toFixed(1) + ' years' : 'never', '']],
          note: ok(net * pv(v.r) > v.C, '✅ Worth doing at this discount rate, if the energy and price hold.', '⚠ Not worth doing at this rate: the value is negative.'),
          plots: [chartOf('Net present value against discount rate', rs, [{ name: 'NPV', values: rs.map(function (r) { return net * pv(r) - v.C; }) }], 'million US$', 'discount rate')] };
      },
      steps: function (v) {
        var rev = v.E * v.t, om = v.C * v.om / 100, a = (1 - Math.pow(1 + +v.r, -v.N)) / v.r;
        return ['Revenue = ' + v.E + ' GWh × ' + v.t + ' = ' + n(rev) + ' million US$ a year.', 'Net = ' + n(rev) + ' − ' + n(om) + ' = ' + n(rev - om) + '.', 'Present value factor for ' + v.N + ' years at ' + v.r + ' = ' + n(a) + '.', 'NPV = ' + n(rev - om) + ' × ' + n(a) + ' − ' + v.C + ' = ' + n((rev - om) * a - v.C) + ' million US$.'];
      },
      tips: 'Lower the energy by 20 % for a dry decade. Is it still worth it?' },
    { key: 'lcoe', name: '58. Cost of each unit of energy (levelised cost)',
      theory: 'To compare a hydro plant with solar, wind or diesel, work out what each kilowatt-hour really costs over the plant’s whole life. This is the <b>levelised cost of energy</b>: every cost, spread fairly over every unit produced.</p><p>Hydro costs almost nothing to run, so its price is set by the cost of building it and the interest rate. Cheap long-term money makes hydropower cheap.',
      formulas: ['CRF = r(1+r)^N / ((1+r)^N − 1)', 'LCOE = (capital × CRF + yearly running cost) / yearly energy'],
      inputs: [['cap', 'Installed capacity (MW)', 50], ['uc', 'Cost of building (US$ per kW)', 2000], ['pf', 'Plant factor', 0.6], ['om', 'Running cost (% of capital a year)', 1.5], ['r', 'Interest or discount rate', 0.1], ['N', 'Life (years)', 40]],
      solve: function (v) {
        need(v.cap > 0 && v.uc > 0 && v.pf > 0 && v.pf <= 1 && v.om >= 0 && v.r > 0 && v.r < 1 && v.N >= 1, 'Check the inputs.');
        function cost(r) { var crf = r * Math.pow(1 + r, v.N) / (Math.pow(1 + r, v.N) - 1); return v.uc * (crf + v.om / 100) / (8760 * v.pf); }
        var rs = span(0.02, 0.2, 9);
        return { out: [['Capital cost', v.cap * v.uc / 1000, 'million US$'], ['Energy a year', v.cap * 8760 * v.pf / 1000, 'GWh'], ['Cost per kilowatt-hour', (cost(+v.r) * 100).toFixed(2) + ' US cents', ''], ['Share of that due to running costs', v.om / 100 * v.uc / (8760 * v.pf) / cost(+v.r) * 100, '%']],
          plots: [chartOf('Interest rate matters enormously', rs, [{ name: 'Cost', values: rs.map(function (r) { return cost(r) * 100; }) }], 'US cents per kWh', 'discount rate')] };
      },
      steps: function (v) {
        var crf = v.r * Math.pow(1 + +v.r, v.N) / (Math.pow(1 + +v.r, v.N) - 1), C = v.cap * v.uc * 1000, E = v.cap * 1000 * 8760 * v.pf;
        return ['CRF = ' + n(crf) + '.', 'Yearly cost = ' + n(C / 1e6) + ' million × (' + n(crf) + ' + ' + v.om / 100 + ') = ' + n(C * (crf + v.om / 100) / 1e6) + ' million US$.', 'Divide by ' + n(E / 1e6) + ' GWh to get ' + (C * (crf + v.om / 100) / E * 100).toFixed(2) + ' US cents per kWh.'];
      },
      tips: 'Compare 5 % and 15 % interest for the same plant.' },
    { key: 'loan', name: '59. Loan repayment and debt cover',
      theory: 'Most of a project’s cost is borrowed. The bank wants to know that each year’s earnings comfortably cover that year’s repayment. The ratio of the two is the <b>debt service coverage ratio</b>.</p><p>Lenders often look for about 1.2 to 1.5. Below 1, the project cannot pay, however good it looks over forty years. Longer loans ease the early years.',
      formulas: ['Yearly payment = loan × i(1+i)^n / ((1+i)^n − 1)', 'Coverage = (revenue − running cost) / payment'],
      inputs: [['C', 'Project cost (million US$)', 90], ['d', 'Share borrowed (%)', 70], ['i', 'Loan interest rate', 0.11], ['n', 'Years to repay', 12], ['rev', 'Revenue a year (million US$)', 16], ['om', 'Running cost a year (million US$)', 1.5]],
      solve: function (v) {
        need(v.C > 0 && v.d > 0 && v.d <= 100 && v.i > 0 && v.i < 1 && v.n >= 1 && v.rev >= 0 && v.om >= 0, 'Check the inputs.');
        var L = v.C * v.d / 100;
        function pay(yr) { return L * v.i * Math.pow(1 + +v.i, yr) / (Math.pow(1 + +v.i, yr) - 1); }
        var p = pay(v.n), ns = span(6, 20, 14);
        return { out: [['Amount borrowed', L, 'million US$'], ['Own money needed', v.C - L, 'million US$'], ['Yearly payment', p, 'million US$'], ['Coverage ratio', (v.rev - v.om) / p, ''], ['Total interest paid', p * v.n - L, 'million US$']],
          note: ok((v.rev - v.om) / p >= 1.2, '✅ Earnings cover the payments with a margin.', '⚠ Thin cover: lengthen the loan, borrow less or earn more.'),
          plots: [chartOf('A longer loan improves cover', ns, [{ name: 'Coverage', values: ns.map(function (y) { return (v.rev - v.om) / pay(y); }) }], 'coverage ratio', 'years to repay')] };
      },
      steps: function (v) {
        var L = v.C * v.d / 100, p = L * v.i * Math.pow(1 + +v.i, v.n) / (Math.pow(1 + +v.i, v.n) - 1);
        return ['Loan = ' + v.d + ' % of ' + v.C + ' = ' + n(L) + ' million US$.', 'Payment = ' + n(p) + ' million US$ a year.', 'Coverage = (' + v.rev + ' − ' + v.om + ') / ' + n(p) + ' = ' + n((v.rev - v.om) / p) + '.'];
      },
      tips: 'What happens to cover if construction runs 20 % over budget?' },
    { key: 'pumped', name: '60. Pumped storage: a water battery',
      theory: 'Solar panels make power at noon; homes want it at night. <b>Pumped storage</b> uses cheap surplus power to pump water up to a high pond, then lets it fall through turbines when power is scarce. It is the largest way of storing electricity in the world.</p><p>It loses energy on the round trip, typically returning 70 to 80 %, so it earns only if the selling price is well above the buying price.',
      formulas: ['Energy stored = ρ g V H × η_generating', 'Energy to pump = ρ g V H / η_pumping', 'Round trip efficiency = η_pumping × η_generating'],
      inputs: [['V', 'Water volume moved each day (million m³)', 2], ['H', 'Head between the ponds (m)', 300], ['ep', 'Pumping efficiency', 0.88], ['eg', 'Generating efficiency', 0.89], ['h', 'Hours of generating', 6], ['buy', 'Price paid for pumping (US$ per kWh)', 0.04], ['sell', 'Price earned at peak (US$ per kWh)', 0.09]],
      solve: function (v) {
        need(v.V > 0 && v.H > 0 && v.ep > 0.3 && v.ep <= 1 && v.eg > 0.3 && v.eg <= 1 && v.h > 0 && v.h <= 24 && v.buy >= 0 && v.sell >= 0, 'Check the inputs.');
        var base = 1000 * 9.81 * v.V * 1e6 * v.H / 3.6e9, out = base * v.eg, inp = base / v.ep, profit = (out * v.sell - inp * v.buy) * 1000, ss = span(v.buy, Math.max(v.sell, v.buy) * 2, 10);
        return { out: [['Energy given back', out, 'MWh'], ['Energy used to pump', inp, 'MWh'], ['Round trip efficiency', v.ep * v.eg * 100, '%'], ['Generating power', out / v.h, 'MW'], ['Earning a day', profit, 'US$'], ['Selling price needed to break even', (v.buy / (v.ep * v.eg)).toFixed(3) + ' US$ per kWh', '']],
          plots: [chartOf('Daily earning against peak price', ss, [{ name: 'Earning', values: ss.map(function (s) { return (out * s - inp * v.buy) * 1000; }) }], 'US$ a day', 'selling price (US$ per kWh)')] };
      },
      steps: function (v) {
        var base = 1000 * 9.81 * v.V * 1e6 * v.H / 3.6e9;
        return ['ρgVH = ' + n(base) + ' MWh.', 'Given back = ' + n(base) + ' × ' + v.eg + ' = ' + n(base * v.eg) + ' MWh; used = ' + n(base) + ' / ' + v.ep + ' = ' + n(base / v.ep) + ' MWh.', 'Earning = (' + n(base * v.eg) + ' × ' + v.sell + ' − ' + n(base / v.ep) + ' × ' + v.buy + ') × 1000 US$.'];
      },
      tips: 'At what price difference does it stop earning?' },
    { key: 'rockshare', name: '61. Steel liner and rock sharing the pressure',
      theory: 'Inside a mountain a steel tunnel liner does not have to hold the water pressure alone. As it swells it presses on the concrete and the rock, and <b>good rock takes a large share</b>. That can save a great deal of steel in a high head pressure shaft.</p><p>Steel first has to close the tiny gap left by shrinkage and cooling. Until it touches, the rock does nothing. Designers therefore grout the gap and use rock sharing only where the rock cover is ample and tests support it.',
      formulas: ['Steel expansion u = p_s r² / (E_s t)', 'Rock expansion = gap + p_r r (1 + ν) / E_r', 'Both are equal, and p = p_s + p_r', 'Hoop stress σ = p_s r / t'],
      inputs: [['H', 'Design head with water hammer (m)', 400], ['D', 'Liner inside diameter (m)', 2.5], ['t', 'Liner thickness (mm)', 22], ['Er', 'Rock deformation modulus (GPa)', 10], ['gap', 'Gap between steel and concrete (mm)', 0.3], ['nu', 'Poisson ratio of rock', 0.25]],
      solve: function (v) {
        need(v.H > 0 && v.D > 0 && v.t > 0 && v.Er > 0 && v.gap >= 0 && v.nu >= 0 && v.nu < 0.5, 'Check the inputs.');
        var p = 9810 * v.H / 1e6, r = v.D / 2, t = v.t / 1000, d0 = v.gap / 1000, Es = 200000;
        function ps(Er) { var a = r * r / (Es * t), b = r * (1 + v.nu) / (Er * 1000); return Math.min(p, (d0 + p * b) / (a + b)); }
        var s = ps(v.Er), Es_ = span(1, 40, 13);
        return { out: [['Internal pressure', p, 'MPa'], ['Pressure carried by the steel', s, 'MPa'], ['Share taken by the rock', (1 - s / p) * 100, '%'], ['Hoop stress in the liner', s * r / t, 'MPa'], ['Stress if the steel stood alone', p * r / t, 'MPa']],
          note: 'This is a simplified thin-liner estimate. Codes add limits on rock cover and on how much sharing may be counted.',
          plots: [chartOf('Better rock relieves the steel', Es_, [{ name: 'Hoop stress', values: Es_.map(function (E) { return ps(E) * r / t; }) }], 'stress (MPa)', 'rock modulus (GPa)')] };
      },
      steps: function (v) {
        var p = 9810 * v.H / 1e6, r = v.D / 2, t = v.t / 1000, a = r * r / (200000 * t), b = r * (1 + +v.nu) / (v.Er * 1000), s = Math.min(p, (v.gap / 1000 + p * b) / (a + b));
        return ['p = ' + n(p) + ' MPa.', 'Make the two expansions equal and solve for the steel share p_s = ' + n(s) + ' MPa.', 'Rock takes ' + n((1 - s / p) * 100) + ' %.', 'σ = ' + n(s) + ' × ' + n(r) + ' / ' + n(t) + ' = ' + n(s * r / t) + ' MPa.'];
      },
      tips: 'Poor grouting leaves a 2 mm gap. What happens to the rock share?' },
    { key: 'buckling', name: '62. Buckling of a steel liner under outside water',
      theory: 'A steel liner is strong when pushed from inside and surprisingly weak when pushed from outside. When a tunnel is <b>emptied</b> for inspection, groundwater trapped behind the liner can crumple it inwards like a drinks can.</p><p>Remedies are a thicker shell, stiffener rings or anchors, and drains that lower the water pressure. The formula below is for a free tube, which is cautious: concrete around the liner raises the real buckling pressure, as Amstutz and others showed.',
      formulas: ['Free tube: p_cr = 2E (t/D)³ / (1 − ν²)', 'Allowable = p_cr / safety factor (at least 1.5)', 'Outside pressure = ρ g h of the water table above the tunnel'],
      inputs: [['D', 'Liner diameter (m)', 2.5], ['t', 'Thickness (mm)', 22], ['hw', 'Groundwater head above the tunnel (m)', 80], ['SF', 'Safety factor', 1.5]],
      solve: function (v) {
        need(v.D > 0 && v.t > 0 && v.hw >= 0 && v.SF >= 1, 'Check the inputs.');
        var k = 2 * 200000 / (1 - 0.09), pc = k * Math.pow(v.t / 1000 / v.D, 3), p = 9810 * v.hw / 1e6, need_t = Math.pow(v.SF * p / k, 1 / 3) * v.D * 1000, ts = span(v.t * 0.6, v.t * 2, 10);
        return { out: [['Outside water pressure', p, 'MPa'], ['Buckling pressure of a free tube', pc, 'MPa'], ['Safety factor', p > 0 ? pc / p : 0, ''], ['Thickness needed without stiffeners', need_t, 'mm']],
          note: ok(pc >= v.SF * p, '✅ Safe even without help from stiffeners.', '⚠ Add stiffeners or anchors, drain the rock, or use a thicker shell.'),
          plots: [chartOf('Buckling strength grows with the cube of thickness', ts, [{ name: 'Buckling pressure', values: ts.map(function (x) { return k * Math.pow(x / 1000 / v.D, 3); }) }, { name: 'Needed', values: ts.map(function () { return v.SF * p; }), color: 2 }], 'pressure (MPa)', 'thickness (mm)')] };
      },
      steps: function (v) {
        var pc = 2 * 200000 / 0.91 * Math.pow(v.t / 1000 / v.D, 3);
        return ['Outside pressure = 9810 × ' + v.hw + ' = ' + n(9810 * v.hw / 1e6) + ' MPa.', 'p_cr = 2 × 200000 × (' + v.t / 1000 + '/' + v.D + ')³ / 0.91 = ' + n(pc) + ' MPa.', 'Compare p_cr with ' + v.SF + ' times the outside pressure.'];
      },
      tips: 'Make the shell half as thick. By what factor does the buckling pressure fall?' },
    { key: 'thermal', name: '63. Temperature movement and expansion joints',
      theory: 'An exposed steel penstock grows on a hot day and shrinks on a cold night. A long pipe can move several centimetres. An <b>expansion joint</b> just below each anchor block lets it slide.</p><p>If the pipe is held at both ends instead, it cannot move and the steel is stressed: the force can be hundreds of tonnes, enough to shift a badly designed anchor.',
      formulas: ['Movement ΔL = α L ΔT,  α = 12 × 10⁻⁶ per °C for steel', 'Stress if held σ = E α ΔT', 'Force = σ × π D t'],
      inputs: [['L', 'Length between anchor blocks (m)', 120], ['dT', 'Temperature change (°C)', 30], ['D', 'Pipe diameter (m)', 1], ['t', 'Wall thickness (mm)', 8]],
      solve: function (v) {
        need(v.L > 0 && v.dT >= 0 && v.D > 0 && v.t > 0, 'Check the inputs.');
        var dl = 12e-6 * v.L * v.dT * 1000, s = 200000 * 12e-6 * v.dT, F = s * Math.PI * v.D * v.t / 1000 * 1000, ts = span(0, 60, 12);
        return { out: [['Free movement of the pipe', dl, 'mm'], ['Stress if it is held at both ends', s, 'MPa'], ['Force on the anchors if held', F, 'kN']],
          plots: [chartOf('Movement against temperature change', ts, [{ name: 'Movement', values: ts.map(function (x) { return 12e-6 * v.L * x * 1000; }) }], 'movement (mm)', 'temperature change (°C)')] };
      },
      steps: function (v) {
        var s = 200000 * 12e-6 * v.dT;
        return ['ΔL = 12×10⁻⁶ × ' + v.L + ' × ' + v.dT + ' = ' + n(12e-6 * v.L * v.dT * 1000) + ' mm.', 'Held: σ = 200000 × 12×10⁻⁶ × ' + v.dT + ' = ' + n(s) + ' MPa.', 'Force = σ × π × ' + v.D + ' × ' + v.t / 1000 + ' = ' + n(s * Math.PI * v.D * v.t) + ' kN.'];
      },
      tips: 'Why does an empty penstock in the sun move more than a full one?' },
    { key: 'combined', name: '64. Combined stresses in a penstock shell',
      theory: 'The wall of a penstock is stretched in two directions at once: <b>around</b> the pipe by water pressure and <b>along</b> it by temperature and by being held. Checking only one direction can miss a failure.</p><p>Steel designers combine them into one equivalent stress (the Hencky–Mises rule) and compare that with the allowable stress.',
      formulas: ['Hoop σ₁ = p D / (2 t)', 'Along, anchored pipe: σ₂ = ν σ₁ + E α ΔT (temperature drop positive)', 'Equivalent σ = √(σ₁² + σ₂² − σ₁ σ₂)'],
      inputs: [['H', 'Head with water hammer (m)', 300], ['D', 'Diameter (m)', 1.5], ['t', 'Thickness without corrosion allowance (mm)', 18], ['dT', 'Temperature drop from installation (°C)', 20], ['all', 'Allowable stress (MPa)', 160]],
      solve: function (v) {
        need(v.H >= 0 && v.D > 0 && v.t > 0 && v.all > 0, 'Check the inputs.');
        var p = 9810 * v.H / 1e6, s1 = p * v.D / (2 * v.t / 1000), s2 = 0.3 * s1 + 200000 * 12e-6 * v.dT, se = Math.sqrt(s1 * s1 + s2 * s2 - s1 * s2), ts = span(v.t * 0.6, v.t * 1.8, 10);
        return { out: [['Hoop stress', s1, 'MPa'], ['Stress along the pipe', s2, 'MPa'], ['Equivalent stress', se, 'MPa'], ['Share of allowable used', se / v.all * 100, '%']],
          note: ok(se <= v.all, '✅ Within the allowable stress.', '⚠ Overstressed: thicken the wall or add an expansion joint.'),
          plots: [chartOf('Stress against wall thickness', ts, [{ name: 'Equivalent stress', values: ts.map(function (x) { var a = p * v.D / (2 * x / 1000), b = 0.3 * a + 2.4 * v.dT; return Math.sqrt(a * a + b * b - a * b); }) }, { name: 'Allowable', values: ts.map(function () { return v.all; }), color: 2 }], 'stress (MPa)', 'thickness (mm)')] };
      },
      steps: function (v) {
        var p = 9810 * v.H / 1e6, s1 = p * v.D / (2 * v.t / 1000), s2 = 0.3 * s1 + 2.4 * v.dT;
        return ['σ₁ = ' + n(p) + ' × ' + v.D + ' / (2 × ' + v.t / 1000 + ') = ' + n(s1) + ' MPa.', 'σ₂ = 0.3 × ' + n(s1) + ' + 2.4 × ' + v.dT + ' = ' + n(s2) + ' MPa.', 'Equivalent = ' + n(Math.sqrt(s1 * s1 + s2 * s2 - s1 * s2)) + ' MPa.'];
      },
      tips: 'Add an expansion joint (ΔT effect removed). How much stress do you save?' },
    { key: 'radial', name: '65. Forces on a radial (Tainter) gate',
      theory: 'A <b>radial gate</b> has a curved face that turns about two pins, the trunnions. Water pressure always acts at right angles to the face, so every bit of it points at the centre of the curve, straight through the trunnion.</p><p>That is the clever part: the water has no turning effect about the pin, so a small hoist can lift a very large gate. The trunnions and their anchors must carry the whole push.',
      formulas: ['Horizontal force F_h = ½ ρ g b h²', 'Vertical force F_v = ρ g b × (area between the curved face and the vertical line through the sill), upward', 'Resultant F = √(F_h² + F_v²), through the trunnion'],
      inputs: [['b', 'Gate width (m)', 10], ['h', 'Water depth above the sill (m)', 8], ['R', 'Radius of the gate face (m)', 10], ['a', 'Trunnion height above the sill (m)', 6]],
      solve: function (v) {
        need(v.b > 0 && v.h > 0 && v.R > 0 && v.a >= 0 && v.a < v.R && v.h - v.a <= v.R, 'The trunnion must be lower than the radius, and the water must stay within reach of the face.');
        function area(h) { var N = 400, s = 0, i, x0 = Math.sqrt(v.R * v.R - v.a * v.a); for (i = 0; i < N; i++) { var y = (i + 0.5) * h / N; s += Math.sqrt(Math.max(0, v.R * v.R - (y - v.a) * (y - v.a))) - x0; } return s * h / N; }
        var Fh = 0.5 * 9.81 * v.b * v.h * v.h, Fv = 9.81 * v.b * area(v.h), hs = span(0, v.h, 8);
        return { out: [['Horizontal force', Fh, 'kN'], ['Vertical force (upward)', Fv, 'kN'], ['Resultant on the two trunnions', Math.sqrt(Fh * Fh + Fv * Fv), 'kN'], ['Angle of the resultant above horizontal', Math.atan2(Fv, Fh) * 180 / Math.PI, 'degrees']],
          plots: [chartOf('Trunnion load as the water rises', hs, [{ name: 'Resultant', values: hs.map(function (h) { var x = 0.5 * 9.81 * v.b * h * h, y = 9.81 * v.b * area(h); return Math.sqrt(x * x + y * y); }) }], 'force (kN)', 'water depth (m)')] };
      },
      steps: function (v) {
        return ['F_h = ½ × 9.81 × ' + v.b + ' × ' + v.h + '² = ' + n(0.5 * 9.81 * v.b * v.h * v.h) + ' kN.', 'Find the area between the curved face and the vertical through the sill, by adding thin horizontal strips.', 'F_v = 9.81 × ' + v.b + ' × that area, upward.', 'Combine the two; the line of the resultant passes through the trunnion.'];
      },
      tips: 'Lower the trunnion to 3 m. How does the vertical force change?' },
    { key: 'shape', name: '66. Tunnel shape and size',
      theory: 'A <b>circle</b> is best for resisting pressure, but its curved floor is awkward to drive machines on. A <b>D shape</b> gives a flat floor and suits good rock. A <b>horseshoe</b> is the compromise for weaker ground.</p><p>Size comes from the water speed. The Indian code suggests about 6 m/s on average in a concrete lined tunnel; unlined tunnels are run much slower, and every tunnel must still be big enough to build.',
      formulas: ['Area needed A = Q / V', 'Circle A = 0.785 D²', 'D shape (half circle on half square) A = 0.893 D²', 'Standard horseshoe A = 0.829 D²'],
      inputs: [['Q', 'Flow (m³/s)', 60], ['V', 'Water speed (m/s)', 4], ['min', 'Smallest size you can excavate (m)', 2]],
      solve: function (v) {
        need(v.Q > 0 && v.V > 0 && v.min > 0, 'Check the inputs.');
        var A = v.Q / v.V, Dc = Math.sqrt(A / 0.7854), Dd = Math.sqrt(A / 0.8927), Dh = Math.sqrt(A / 0.8293), Vs = span(1, 7, 12);
        return { out: [['Flow area needed', A, 'm²'], ['Circular diameter', Math.max(Dc, v.min), 'm'], ['D shaped width and height', Math.max(Dd, v.min), 'm'], ['Horseshoe diameter', Math.max(Dh, v.min), 'm']],
          note: ok(Dc < v.min, 'Construction, not water, decides the size here.', ok(v.V > 6, '⚠ Faster than about 6 m/s: high head loss and risk of damage.', 'The speed is within the usual range.')),
          plots: [chartOf('Faster water, smaller tunnel', Vs, [{ name: 'Circular diameter', values: Vs.map(function (u) { return Math.sqrt(v.Q / u / 0.7854); }) }], 'diameter (m)', 'speed (m/s)')] };
      },
      steps: function (v) {
        var A = v.Q / v.V;
        return ['A = ' + v.Q + ' / ' + v.V + ' = ' + n(A) + ' m².', 'Circle: D = √(A / 0.785) = ' + n(Math.sqrt(A / 0.7854)) + ' m.', 'D shape: ' + n(Math.sqrt(A / 0.8927)) + ' m; horseshoe: ' + n(Math.sqrt(A / 0.8293)) + ' m.'];
      },
      tips: 'For the same flow, which shape needs the least excavation width?' },
    { key: 'compn', name: '67. Friction when the floor and walls differ',
      theory: 'Many Himalayan tunnels are not lined all round. The floor is concreted so vehicles can pass, while walls and roof are sprayed concrete or bare rock. Each surface has its own roughness.</p><p>An <b>equivalent n</b> weighs each surface by its length around the section. It shows how much head a smoother floor really buys, which is often less than people hope.',
      formulas: ['n_e = [ Σ (P_i n_i^1.5) / Σ P_i ]^(2/3)', 'h_f = L V² n_e² / R^(4/3)', 'R = area / wetted perimeter'],
      inputs: [['Q', 'Flow (m³/s)', 40], ['W', 'Width of D shaped tunnel (m)', 4.5], ['nf', 'n of the floor (concrete 0.014)', 0.014], ['nw', 'n of walls and roof (shotcrete 0.022, rock 0.033)', 0.025], ['L', 'Length (m)', 3000]],
      solve: function (v) {
        need(v.Q > 0 && v.W > 0 && v.nf > 0.008 && v.nw > 0.008 && v.L > 0, 'Check the inputs.');
        var A = 0.8927 * v.W * v.W, Pf = v.W, Pw = v.W + Math.PI * v.W / 2, P = Pf + Pw, V = v.Q / A, R = A / P;
        function hf(nn) { return v.L * V * V * nn * nn / Math.pow(R, 4 / 3); }
        var ne = Math.pow((Pf * Math.pow(v.nf, 1.5) + Pw * Math.pow(v.nw, 1.5)) / P, 2 / 3), ns = span(0.012, 0.04, 14);
        return { out: [['Equivalent n', ne.toFixed(4), ''], ['Water speed', V, 'm/s'], ['Head loss', hf(ne), 'm'], ['Head loss if fully lined with the floor material', hf(v.nf), 'm'], ['Head loss if the floor were like the walls', hf(v.nw), 'm']],
          plots: [chartOf('Head loss against wall roughness', ns, [{ name: 'Head loss', values: ns.map(function (x) { return hf(Math.pow((Pf * Math.pow(v.nf, 1.5) + Pw * Math.pow(x, 1.5)) / P, 2 / 3)); }) }], 'head loss (m)', 'n of walls and roof')] };
      },
      steps: function (v) {
        var Pw = +v.W + Math.PI * v.W / 2, P = +v.W + Pw, ne = Math.pow((v.W * Math.pow(v.nf, 1.5) + Pw * Math.pow(v.nw, 1.5)) / P, 2 / 3);
        return ['Floor perimeter ' + v.W + ' m, walls and roof ' + n(Pw) + ' m.', 'n_e = ' + ne.toFixed(4) + '.', 'R = ' + n(0.8927 * v.W * v.W) + ' / ' + n(P) + ' = ' + n(0.8927 * v.W * v.W / P) + ' m, then Manning gives the head loss.'];
      },
      tips: 'Which saves more head: smoothing the floor or smoothing the walls?' },
    { key: 'ribs', name: '68. Rock load and steel rib supports (Terzaghi)',
      theory: 'When a tunnel is cut, some rock above it loses its support and hangs. Karl Terzaghi described how high that loosened block reaches for different kinds of rock. Solid rock puts almost no load on a support; crushed or squeezing rock puts a great deal.</p><p>Curved <b>steel ribs</b> at regular spacing carry the load down to the floor. The Indian tunnel code still refers to this classification when better measurements are missing.',
      formulas: ['Rock load height H_p = k × (B + H_t)', 'Pressure p = γ H_p', 'Thrust in each rib leg ≈ p B s / 2', 'Steel area = thrust / allowable stress'],
      inputs: [['B', 'Tunnel width (m)', 4.5], ['Ht', 'Tunnel height (m)', 4.5], ['k', 'Rock condition', 0.35, [[0.05, 'Hard and intact (about 0)'], [0.12, 'Hard stratified or moderately jointed'], [0.35, 'Moderately blocky and seamy'], [0.75, 'Very blocky and seamy'], [1.1, 'Completely crushed'], [1.6, 'Squeezing, moderate depth'], [3.3, 'Squeezing, great depth']]], ['gam', 'Rock unit weight (kN/m³)', 26], ['s', 'Rib spacing (m)', 1], ['fa', 'Allowable steel stress (MPa)', 165]],
      solve: function (v) {
        need(v.B > 0 && v.Ht > 0 && v.gam > 0 && v.s > 0 && v.fa > 0, 'Check the inputs.');
        var Hp = v.k * (v.B + v.Ht), p = v.gam * Hp, T = p * v.B * v.s / 2, ss = span(0.5, 2, 6);
        return { out: [['Rock load height', Hp, 'm'], ['Pressure on the supports', p, 'kPa'], ['Thrust in each rib leg', T, 'kN'], ['Steel area needed for thrust', T / v.fa * 10, 'cm²']],
          note: 'Real ribs also bend, so the section chosen is larger than this thrust area. Measure loads in poor ground.',
          plots: [chartOf('Wider rib spacing, heavier ribs', ss, [{ name: 'Thrust', values: ss.map(function (x) { return p * v.B * x / 2; }) }], 'thrust (kN)', 'rib spacing (m)')] };
      },
      steps: function (v) {
        var Hp = v.k * (+v.B + +v.Ht), p = v.gam * Hp;
        return ['H_p = ' + v.k + ' × (' + v.B + ' + ' + v.Ht + ') = ' + n(Hp) + ' m.', 'p = ' + v.gam + ' × ' + n(Hp) + ' = ' + n(p) + ' kPa.', 'Thrust = ' + n(p) + ' × ' + v.B + ' × ' + v.s + ' / 2 = ' + n(p * v.B * v.s / 2) + ' kN.'];
      },
      tips: 'The rock turns from blocky to crushed. How many times heavier is the load?' },
    { key: 'bolts', name: '69. Rock bolt length and spacing',
      theory: 'A <b>rock bolt</b> ties loose rock to sound rock behind it, so that the arch of rock helps to hold itself. It is quick, cheap and flexible, and it is the backbone of modern tunnel support in Norway and Nepal.</p><p>Length grows with the width of the opening. Spacing follows from how much loose rock each bolt must carry.',
      formulas: ['Bolt length L = (2 + 0.15 B) / ESR  (metres)', 'Load per bolt = p × spacing²', 'Spacing s = √(capacity / (p × safety factor))'],
      inputs: [['B', 'Tunnel span (m)', 6], ['ESR', 'Excavation support ratio (1.6 for water tunnels, 1.0 for powerhouses)', 1.6], ['p', 'Support pressure needed (kPa)', 100], ['T', 'Bolt capacity (kN)', 150], ['SF', 'Safety factor', 1.5]],
      solve: function (v) {
        need(v.B > 0 && v.ESR > 0 && v.p > 0 && v.T > 0 && v.SF >= 1, 'Check the inputs.');
        var L = (2 + 0.15 * v.B) / v.ESR, s = Math.sqrt(v.T / (v.p * v.SF)), ps = span(20, 250, 10);
        return { out: [['Bolt length', L, 'm'], ['Bolt spacing', s, 'm'], ['Rock area per bolt', s * s, 'm²'], ['Spacing to length ratio', s / L, '']],
          note: ok(s <= L / 2 * 1.2, 'The bolts overlap well enough to act as an arch.', '⚠ Spacing is large compared with length: keep it to about half the bolt length.'),
          plots: [chartOf('Higher rock pressure, closer bolts', ps, [{ name: 'Spacing', values: ps.map(function (x) { return Math.sqrt(v.T / (x * v.SF)); }) }], 'spacing (m)', 'support pressure (kPa)')] };
      },
      steps: function (v) {
        return ['L = (2 + 0.15 × ' + v.B + ') / ' + v.ESR + ' = ' + n((2 + 0.15 * v.B) / v.ESR) + ' m.', 's = √(' + v.T + ' / (' + v.p + ' × ' + v.SF + ')) = ' + n(Math.sqrt(v.T / (v.p * v.SF))) + ' m.'];
      },
      tips: 'A powerhouse cavern has ESR 1.0 and a span of 20 m. How long are its bolts?' },
    { key: 'prelining', name: '70. First estimate of concrete lining',
      theory: 'A concrete lining smooths the flow, stops leakage and holds loose rock. For reasonably stable rock the Indian code gives a simple starting thickness: about <b>6 cm for each metre of finished diameter</b>.</p><p>It recommends at least 15 cm for hand placed plain concrete and 30 cm where there is reinforcement. Rock is never cut exactly to line, so real concrete use is more than the neat sum: this <b>overbreak</b> matters in the budget.',
      formulas: ['t ≈ 6 cm × finished diameter (m)', 'At least 15 cm plain, 30 cm reinforced', 'Concrete per metre = π (D + t) t, plus overbreak'],
      inputs: [['D', 'Finished inside diameter (m)', 4], ['reinf', 'Lining type', 0.15, [[0.15, 'Plain concrete (min 15 cm)'], [0.3, 'Reinforced (min 30 cm)']]], ['ob', 'Overbreak beyond the neat line (cm)', 15], ['L', 'Tunnel length (m)', 3000]],
      solve: function (v) {
        need(v.D > 0 && v.ob >= 0 && v.L > 0, 'Check the inputs.');
        var t = Math.max(0.06 * v.D, +v.reinf), neat = Math.PI * (+v.D + t) * t, to = t + v.ob / 100, real = Math.PI * (+v.D + to) * to, Ds = span(2, 10, 8);
        return { out: [['Lining thickness', t * 100, 'cm'], ['Neat concrete per metre', neat, 'm³'], ['With overbreak, per metre', real, 'm³'], ['Concrete for the whole tunnel', real * v.L, 'm³'], ['Extra due to overbreak', (real / neat - 1) * 100, '%']],
          plots: [chartOf('Thickness against diameter', Ds, [{ name: 'Thickness', values: Ds.map(function (d) { return Math.max(0.06 * d, +v.reinf) * 100; }) }], 'thickness (cm)', 'finished diameter (m)')] };
      },
      steps: function (v) {
        var t = Math.max(0.06 * v.D, +v.reinf);
        return ['t = larger of 0.06 × ' + v.D + ' and ' + v.reinf + ' = ' + n(t * 100) + ' cm.', 'Neat volume = π × (' + v.D + ' + ' + n(t) + ') × ' + n(t) + ' = ' + n(Math.PI * (+v.D + t) * t) + ' m³ per metre.', 'Add ' + v.ob + ' cm of overbreak and multiply by ' + v.L + ' m.'];
      },
      tips: 'Cut the overbreak in half by careful blasting. How much concrete is saved?' },
    { key: 'extpress', name: '71. Lining squeezed by outside water',
      theory: 'When a tunnel is drained, the groundwater outside presses inward on the lining. Concrete is strong in <b>compression</b>, so this is usually less of a problem than internal pressure, but deep under a saturated mountain the values grow large.</p><p>Drainage holes through the lining relieve the water pressure and are often cheaper than thicker concrete.',
      formulas: ['Inside face compression σ = 2 p b² / (b² − a²)', 'p = ρ g h of water above the tunnel', 'Keep σ below the allowable compression of the concrete'],
      inputs: [['D', 'Inside diameter (m)', 4], ['t', 'Thickness (mm)', 300], ['h', 'Groundwater head (m)', 100], ['fc', 'Allowable compression of concrete (MPa)', 8], ['dr', 'Pressure relieved by drain holes (%)', 0]],
      solve: function (v) {
        need(v.D > 0 && v.t > 0 && v.h >= 0 && v.fc > 0 && v.dr >= 0 && v.dr <= 100, 'Check the inputs.');
        var a = v.D / 2, b = a + v.t / 1000, k = 2 * b * b / (b * b - a * a), p = 9810 * v.h / 1e6 * (1 - v.dr / 100), hs = span(0, Math.max(v.h * 1.5, 10), 10);
        return { out: [['Outside pressure on the lining', p, 'MPa'], ['Compression at the inside face', p * k, 'MPa'], ['Highest water head the lining can take', v.dr >= 100 ? 'any' : n(v.fc / k / (1 - v.dr / 100) * 1e6 / 9810) + ' m', '']],
          note: ok(p * k <= v.fc, '✅ Within the allowable compression.', '⚠ Too high: add drain holes or thicken the lining.'),
          plots: [chartOf('Compression against groundwater head', hs, [{ name: 'Compression', values: hs.map(function (h) { return k * 9810 * h / 1e6 * (1 - v.dr / 100); }) }, { name: 'Allowable', values: hs.map(function () { return v.fc; }), color: 2 }], 'stress (MPa)', 'groundwater head (m)')] };
      },
      steps: function (v) {
        var a = v.D / 2, b = a + v.t / 1000, p = 9810 * v.h / 1e6 * (1 - v.dr / 100);
        return ['p = ' + n(p) + ' MPa after drainage.', 'σ = 2 × ' + n(p) + ' × ' + n(b) + '² / (' + n(b) + '² − ' + n(a) + '²) = ' + n(2 * p * b * b / (b * b - a * a)) + ' MPa.'];
      },
      tips: 'Drain half the pressure. What head can the lining now take?' },
    { key: 'plug', name: '72. Concrete plug in a tunnel',
      theory: 'After construction, side tunnels used to get in and out (adits) and river diversion tunnels are closed with a thick <b>concrete plug</b>. The plug must not be pushed out by the water behind it.</p><p>It resists by shear along its surface against the rock. The Indian code also asks that it be at least as long as the diameter of the tunnel, and grouting all round it is essential.',
      formulas: ['Water force F = ρ g H × area', 'Length L = F / (allowable shear × perimeter)', 'L not less than the tunnel diameter'],
      inputs: [['H', 'Water head at the plug (m)', 120], ['D', 'Excavated diameter (m)', 5], ['tau', 'Allowable shear stress on the contact (MPa)', 0.3]],
      solve: function (v) {
        need(v.H > 0 && v.D > 0 && v.tau > 0, 'All values must be above zero.');
        var F = 9810 * v.H * Math.PI * v.D * v.D / 4 / 1e6, L = F / (v.tau * Math.PI * v.D), use = Math.max(L, +v.D), hs = span(20, Math.max(v.H * 1.5, 40), 10);
        return { out: [['Water force on the plug', F, 'MN'], ['Length needed for shear', L, 'm'], ['Length to build', use, 'm'], ['Concrete volume', Math.PI * v.D * v.D / 4 * use, 'm³']],
          note: ok(L < v.D, 'The minimum length (one diameter) governs.', 'Shear governs the length.'),
          plots: [chartOf('Plug length against head', hs, [{ name: 'Length to build', values: hs.map(function (h) { return Math.max(9810 * h * v.D / 4 / 1e6 / v.tau, +v.D); }) }], 'length (m)', 'water head (m)')] };
      },
      steps: function (v) {
        var F = 9810 * v.H * Math.PI * v.D * v.D / 4 / 1e6, L = F / (v.tau * Math.PI * v.D);
        return ['F = 9810 × ' + v.H + ' × π × ' + v.D + '² / 4 = ' + n(F) + ' MN.', 'L = ' + n(F) + ' / (' + v.tau + ' × π × ' + v.D + ') = ' + n(L) + ' m.', 'Build at least ' + n(Math.max(L, +v.D)) + ' m.'];
      },
      tips: 'Why does a longer plug also leak less?' }
  ];

  /* ---------- compact lessons: calc(v) returns [outputs, steps, plot, note] ---------- */
  function A(key, title, theory, formulas, inputs, tips, calc) {
    function run(v) {
      inputs.forEach(function (i) { if (!i[3]) need(isFinite(v[i[0]]) && +v[i[0]] >= 0, 'Enter a value of zero or more for: ' + i[1] + '.'); });
      var r = calc(v);
      r[0].forEach(function (o) { need(typeof o[1] === 'string' ? !/NaN|Infinity|undefined/.test(o[1]) : isFinite(o[1]), 'These values do not give a sensible answer; check the inputs.'); });
      return r;
    }
    PARTS.push({ key: key, name: (PARTS.length + 1) + '. ' + title, theory: theory, formulas: formulas, inputs: inputs, tips: tips,
      solve: function (v) {
        var r = run(v), p = r[2], xs = span(p[3], p[4], 12), ys = xs.map(function (x) { return p[6](x); });
        var series = p[5].map(function (name, k) { return { name: name, values: ys.map(function (y) { var z = p[5].length > 1 ? y[k] : y; return isFinite(z) ? z : 0; }), color: k ? k + 1 : undefined }; });
        return { out: r[0], note: r[3] || '', plots: [chartOf(p[0], xs, series, p[1], p[2])] };
      },
      steps: function (v) { return run(v)[1]; } });
  }
  var RW = 9.81, PI = Math.PI, rad = function (d) { return d * Math.PI / 180; };

  /* ===== dams, spillways and weirs ===== */
  A('uplift', 'Uplift pressure under a gravity dam',
    'Water finds its way along the joint between a dam and its rock and pushes <b>upward</b> on the base. This uplift cancels part of the dam’s weight, the very thing that holds it in place.</p><p>A row of <b>drain holes</b> near the upstream face lets the water escape and lowers the pressure sharply. Keeping drains clean is one of the most important jobs in dam safety.',
    ['No drains: pressure falls in a straight line from γH₁ at the heel to γH₂ at the toe', 'At the drain line: h_d = H₂ + (1 − E)(h_line − H₂)', 'E = drain efficiency (0 none, about 0.5 to 0.67 typical)'],
    [['H1', 'Upstream water depth (m)', 60], ['H2', 'Tailwater depth (m)', 5], ['B', 'Base width (m)', 48], ['xd', 'Drain distance from the heel (m)', 6], ['E', 'Drain efficiency (0 to 1)', 0.5]],
    'Block the drains (E = 0). How much extra uplift appears?',
    function (v) {
      need(v.B > 0 && v.xd < v.B && v.E <= 1 && v.H1 >= v.H2, 'The drain must be inside the base and efficiency between 0 and 1.');
      function u(E) { var hl = v.H2 + (v.H1 - v.H2) * (1 - v.xd / v.B), hd = v.H2 + (1 - E) * (hl - v.H2); return { hd: hd, U: RW * ((+v.H1 + hd) / 2 * v.xd + (hd + +v.H2) / 2 * (v.B - v.xd)) }; }
      var a = u(+v.E), b = u(0);
      return [[['Pressure head at the drains', a.hd, 'm'], ['Uplift force per metre of dam', a.U, 'kN'], ['Uplift with no drains', b.U, 'kN'], ['Saved by the drains', b.U - a.U, 'kN']],
        ['Head on the drain line without drains is interpolated between ' + v.H1 + ' and ' + v.H2 + ' m.', 'With drains h_d = ' + n(a.hd) + ' m.', 'Add the two trapezoids of pressure: U = ' + n(a.U) + ' kN per metre.'],
        ['Uplift against drain efficiency', 'uplift (kN per m)', 'drain efficiency', 0, 1, ['Uplift'], function (E) { return u(E).U; }]];
    });
  A('basestress', 'Stresses at the base of a dam (middle third)',
    'The weight of a dam and the push of the water combine into one force on the foundation. If it lands in the <b>middle third</b> of the base, the whole base stays pressed against the rock. Outside it, one edge lifts and cracks open.</p><p>Water then enters the crack, uplift grows, and the trouble feeds itself. Masons knew the middle third rule long before reinforced concrete.',
    ['x = (M_resisting − M_overturning) / ΣV', 'Eccentricity e = B/2 − x', 'Stress = (ΣV / B)(1 ± 6e / B)', 'No tension if |e| ≤ B/6'],
    [['V', 'Total downward force ΣV (kN per m)', 30000], ['Mr', 'Resisting moment about the toe (kN·m)', 1000000], ['Mo', 'Overturning moment about the toe (kN·m)', 420000], ['B', 'Base width (m)', 48]],
    'Raise the overturning moment by 30 %. Does the heel go into tension?',
    function (v) {
      need(v.V > 0 && v.B > 0 && v.Mr >= v.Mo, 'The resisting moment must be at least the overturning moment.');
      var x = (v.Mr - v.Mo) / v.V, e = v.B / 2 - x, s = v.V / v.B;
      return [[['Position of the resultant from the toe', x, 'm'], ['Eccentricity', e, 'm'], ['Stress at the toe', s * (1 + 6 * e / v.B), 'kPa'], ['Stress at the heel', s * (1 - 6 * e / v.B), 'kPa'], ['Safety against overturning', v.Mo > 0 ? v.Mr / v.Mo : 0, '']],
        ['x = (' + v.Mr + ' − ' + v.Mo + ') / ' + v.V + ' = ' + n(x) + ' m.', 'e = ' + v.B + '/2 − ' + n(x) + ' = ' + n(e) + ' m.', 'Stresses = ' + n(s) + ' × (1 ± 6 × ' + n(e) + ' / ' + v.B + ').'],
        ['Edge stresses against overturning moment', 'stress (kPa)', 'overturning moment (kN·m)', v.Mo * 0.4, v.Mo * 1.6, ['Toe', 'Heel'], function (M) { var ee = v.B / 2 - (v.Mr - M) / v.V; return [s * (1 + 6 * ee / v.B), s * (1 - 6 * ee / v.B)]; }],
        ok(Math.abs(e) <= v.B / 6, '✅ Resultant inside the middle third: no tension.', '⚠ Outside the middle third: part of the base is in tension.')];
    });
  A('silt', 'Silt pressure against a dam',
    'Over the years a reservoir fills with silt against the dam face. Wet silt pushes harder than water alone, because its grains add their own sideways pressure to the water in the pores.</p><p>Designers add an <b>active earth pressure</b> from the submerged silt on top of the full water pressure.',
    ['Kₐ = tan²(45° − φ/2)', 'P_silt = ½ Kₐ γ_sub h²', 'γ_sub = saturated unit weight − 9.81', 'Acts at h/3 above the base'],
    [['h', 'Depth of silt (m)', 15], ['gs', 'Saturated unit weight of silt (kN/m³)', 18], ['phi', 'Friction angle of silt (degrees)', 30], ['H', 'Water depth (m)', 60]],
    'How much larger is the total push when the silt is 30 m deep?',
    function (v) {
      need(v.gs > RW && v.phi < 45 && v.h <= v.H, 'Silt cannot be deeper than the water, and must be heavier than water.');
      var K = Math.pow(Math.tan(rad(45 - v.phi / 2)), 2), P = function (h) { return 0.5 * K * (v.gs - RW) * h * h; }, W = 0.5 * RW * v.H * v.H;
      return [[['Active pressure coefficient', K, ''], ['Extra push from the silt', P(+v.h), 'kN per m'], ['Water push', W, 'kN per m'], ['Silt adds', W > 0 ? P(+v.h) / W * 100 : 0, '%']],
        ['Kₐ = tan²(45 − ' + v.phi + '/2) = ' + n(K) + '.', 'P = ½ × ' + n(K) + ' × (' + v.gs + ' − 9.81) × ' + v.h + '² = ' + n(P(+v.h)) + ' kN per metre.'],
        ['Silt push against silt depth', 'force (kN per m)', 'silt depth (m)', 0, v.H, ['Silt push'], P]];
    });
  A('westergaard', 'Earthquake push of the reservoir (Westergaard)',
    'When the ground shakes, the dam accelerates into the water and the water resists. This <b>hydrodynamic pressure</b> comes on top of the ordinary pressure and on top of the inertia of the dam itself.</p><p>H. M. Westergaard solved it in 1933. Nepal lies on one of the most active seismic belts in the world, so this is never a small detail here.',
    ['Pressure at depth y: p = 0.875 k_h γ √(H y)', 'Force P = (7/12) k_h γ H²', 'Acts about 0.4 H above the base', 'k_h = horizontal seismic coefficient'],
    [['H', 'Water depth (m)', 60], ['k', 'Horizontal seismic coefficient k_h', 0.15]],
    'How does the force change if the dam is twice as high?',
    function (v) {
      var F = function (H) { return 7 / 12 * v.k * RW * H * H; };
      return [[['Extra pressure at the base', 0.875 * v.k * RW * v.H, 'kPa'], ['Extra force per metre', F(+v.H), 'kN'], ['Height of the force above the base', 0.4 * v.H, 'm'], ['As a share of the still water push', v.H > 0 ? F(+v.H) / (0.5 * RW * v.H * v.H) * 100 : 0, '%']],
        ['Base pressure = 0.875 × ' + v.k + ' × 9.81 × ' + v.H + ' = ' + n(0.875 * v.k * RW * v.H) + ' kPa.', 'P = 7/12 × ' + v.k + ' × 9.81 × ' + v.H + '² = ' + n(F(+v.H)) + ' kN.'],
        ['Force against water depth', 'force (kN per m)', 'water depth (m)', 0, v.H * 1.5, ['Earthquake push'], F]];
    });
  A('khosla', 'Exit gradient below a weir (Khosla)',
    'Water seeping under a weir comes up at the downstream end. If it rises too steeply it lifts the soil grains and carries them away, and piping begins.</p><p>A. N. Khosla and colleagues in India showed that the <b>exit gradient</b> depends mainly on the depth of the downstream cutoff wall. With no cutoff at all, the theory says the gradient is infinite.',
    ['G_E = (H / d) × 1 / (π √λ)', 'λ = (1 + √(1 + α²)) / 2,  α = b / d', 'Safe G_E: shingle 1/4 to 1/5, coarse sand 1/5 to 1/6, fine sand 1/6 to 1/7'],
    [['H', 'Seepage head (m)', 4], ['b', 'Length of floor b (m)', 30], ['d', 'Depth of downstream cutoff d (m)', 4], ['safe', 'Foundation', 0.1667, [[0.22, 'Shingle'], [0.18, 'Coarse sand'], [0.1667, 'Medium sand'], [0.15, 'Fine sand']]]],
    'Which helps more: a longer floor or a deeper cutoff?',
    function (v) {
      need(v.d > 0 && v.b > 0 && v.H > 0, 'Head, floor length and cutoff depth must be above zero.');
      var G = function (d) { var a = v.b / d, l = (1 + Math.sqrt(1 + a * a)) / 2; return v.H / d / (PI * Math.sqrt(l)); }, g0 = G(+v.d), a = v.b / v.d, l = (1 + Math.sqrt(1 + a * a)) / 2;
      return [[['α = b / d', a, ''], ['λ', l, ''], ['Exit gradient', g0, ''], ['Safe value', +v.safe, ''], ['Factor of safety', v.safe / g0, '']],
        ['α = ' + v.b + ' / ' + v.d + ' = ' + n(a) + ', λ = ' + n(l) + '.', 'G_E = (' + v.H + '/' + v.d + ') / (π × √' + n(l) + ') = ' + n(g0) + '.', 'Compare with the safe value ' + v.safe + '.'],
        ['Exit gradient against cutoff depth', 'gradient', 'cutoff depth (m)', v.d * 0.4, v.d * 2.5, ['Exit gradient', 'Safe'], function (d) { return [G(d), +v.safe]; }],
        ok(g0 <= v.safe, '✅ The exit gradient is safe.', '⚠ Too steep: deepen the downstream cutoff.')];
    });
  A('bligh', 'Floor length by Bligh’s creep theory',
    'The oldest rule for weirs on sand is Bligh’s (1910): water creeping along the underside of the structure loses head evenly along the whole path, flat or vertical alike. The path must be at least <b>C times the head</b>.</p><p>It is simple and still used for small works, but it treats a vertical cutoff as no better than a flat floor. Lane and Khosla later improved on it.',
    ['Creep length L = b + 2 (d₁ + d₂)', 'Safe if L ≥ C H', 'C: fine silt 18, fine sand 15, coarse sand 12, shingle 5 to 9'],
    [['H', 'Seepage head (m)', 3], ['C', 'Creep coefficient C', 12], ['d1', 'Upstream cutoff depth (m)', 2], ['d2', 'Downstream cutoff depth (m)', 3]],
    'How much floor does a 1 m deeper cutoff save?',
    function (v) {
      var L = v.C * v.H, cut = 2 * (+v.d1 + +v.d2), b = Math.max(0, L - cut);
      return [[['Creep length required', L, 'm'], ['Given by the cutoffs', cut, 'm'], ['Flat floor still needed', b, 'm'], ['Hydraulic gradient', L > 0 ? v.H / L : 0, '']],
        ['L = ' + v.C + ' × ' + v.H + ' = ' + n(L) + ' m.', 'Cutoffs give 2 × (' + v.d1 + ' + ' + v.d2 + ') = ' + n(cut) + ' m.', 'Floor b = ' + n(b) + ' m.'],
        ['Floor needed against head', 'floor length (m)', 'head (m)', 0, v.H * 2, ['Flat floor'], function (H) { return Math.max(0, v.C * H - cut); }]];
    });
  A('floorthk', 'Thickness of an apron against uplift',
    'Seepage water presses up under the downstream floor of a weir. Unless the floor is heavy enough, it cracks and lifts, often just when the gates are closed and the head is greatest.</p><p>A floor that is itself under water weighs less, so the buoyant weight is what counts.',
    ['t = h_u / (G − 1) for a submerged floor', 'h_u = uplift head at the point', 'G = specific gravity of concrete (about 2.4)', 'Add a safety margin of about one third'],
    [['hu', 'Uplift head at the point (m)', 1.8], ['G', 'Specific gravity of the floor', 2.4], ['SF', 'Safety factor', 1.33]],
    'Would stone masonry (G = 2.2) need much more thickness?',
    function (v) {
      need(v.G > 1, 'The floor must be heavier than water.');
      var t = v.hu / (v.G - 1);
      return [[['Thickness for balance', t, 'm'], ['Thickness to build', t * v.SF, 'm'], ['Uplift pressure', RW * v.hu, 'kPa']],
        ['t = ' + v.hu + ' / (' + v.G + ' − 1) = ' + n(t) + ' m.', 'With factor ' + v.SF + ': ' + n(t * v.SF) + ' m.'],
        ['Thickness against uplift head', 'thickness (m)', 'uplift head (m)', 0, v.hu * 2, ['Thickness to build'], function (h) { return h / (v.G - 1) * v.SF; }]];
    });
  A('laceyscour', 'Scour depth at a structure (Lacey)',
    'A river in flood digs into its own bed. Around weirs and bridge piers it digs deeper still. Cutoff walls and foundations must reach below that depth or they will be undermined.</p><p>Gerald Lacey’s formula, fitted to sandy rivers of the Indian plains, gives the <b>regime scour depth</b> below flood level. It does not apply to boulder rivers in the hills.',
    ['Silt factor f = 1.76 √d (d in mm)', 'Regime depth R = 1.35 (q² / f)^(1/3)', 'Design scour = factor × R (1.25 upstream, 1.5 downstream of a weir)'],
    [['q', 'Flood flow per metre width (m²/s)', 10], ['d', 'Mean bed grain size (mm)', 0.32], ['F', 'Location factor', 1.5]],
    'Make the bed material coarse gravel. What happens to the scour?',
    function (v) {
      need(v.d > 0 && v.q > 0, 'Flow and grain size must be above zero.');
      var f = 1.76 * Math.sqrt(v.d), R = function (q) { return 1.35 * Math.pow(q * q / f, 1 / 3); };
      return [[['Silt factor', f, ''], ['Regime scour depth R', R(+v.q), 'm'], ['Design scour depth below flood level', R(+v.q) * v.F, 'm']],
        ['f = 1.76 × √' + v.d + ' = ' + n(f) + '.', 'R = 1.35 × (' + v.q + '² / ' + n(f) + ')^(1/3) = ' + n(R(+v.q)) + ' m.', 'Design depth = ' + v.F + ' × ' + n(R(+v.q)) + '.'],
        ['Scour against flow per metre', 'depth (m)', 'flow per metre (m²/s)', v.q * 0.2, v.q * 2, ['Design scour'], function (q) { return R(q) * v.F; }]];
    });
  A('laceyway', 'How wide should a weir be? (Lacey waterway)',
    'A weir narrower than the river forces the flood into a smaller space: the water rises and scours. A much wider one invites silt banks in front of some bays.</p><p>Lacey found that stable alluvial rivers settle to a wetted perimeter proportional to the square root of the flow. Weirs are often sized near that width; the ratio used to the Lacey width is the <b>looseness factor</b>.',
    ['Lacey waterway P = 4.75 √Q  (metres, Q in m³/s)', 'Looseness factor = actual waterway / P', 'Flow per metre q = Q / width'],
    [['Q', 'Design flood (m³/s)', 3000], ['W', 'Proposed waterway (m)', 300]],
    'What happens to the flow per metre if the weir is built 20 % narrower?',
    function (v) {
      need(v.Q > 0 && v.W > 0, 'Flood and width must be above zero.');
      var P = 4.75 * Math.sqrt(v.Q);
      return [[['Lacey waterway', P, 'm'], ['Looseness factor', v.W / P, ''], ['Flow per metre of the proposed weir', v.Q / v.W, 'm²/s']],
        ['P = 4.75 × √' + v.Q + ' = ' + n(P) + ' m.', 'Looseness = ' + v.W + ' / ' + n(P) + ' = ' + n(v.W / P) + '.', 'q = ' + n(v.Q / v.W) + ' m²/s.'],
        ['Lacey width against flood', 'width (m)', 'flood (m³/s)', v.Q * 0.2, v.Q * 2, ['Lacey waterway'], function (Q) { return 4.75 * Math.sqrt(Q); }]];
    });
  A('submweir', 'A drowned weir (Villemonte)',
    'A weir passes its full flow only while the water downstream stays below the crest. When the tailwater rises above it, the weir is <b>submerged</b>, or drowned, and passes less for the same upstream level.</p><p>This matters in big floods, when the river downstream is high. Forgetting it can make the upstream flood level much higher than planned.',
    ['Free flow Q_f = C L H₁^(3/2)', 'Submerged Q = Q_f [1 − (H₂/H₁)^(3/2)]^0.385', 'H₁, H₂ = upstream and downstream heads above the crest'],
    [['C', 'Weir coefficient', 1.7], ['L', 'Crest length (m)', 20], ['H1', 'Upstream head over crest (m)', 2], ['H2', 'Downstream head over crest (m)', 1.2]],
    'How high can the tailwater be before the weir loses 10 %?',
    function (v) {
      need(v.H1 > 0 && v.H2 <= v.H1, 'The downstream head cannot exceed the upstream head.');
      var Qf = v.C * v.L * Math.pow(v.H1, 1.5), f = function (s) { return Math.pow(Math.max(0, 1 - Math.pow(s, 1.5)), 0.385); }, s = v.H2 / v.H1;
      return [[['Flow if the weir were free', Qf, 'm³/s'], ['Submergence ratio', s, ''], ['Flow when drowned', Qf * f(s), 'm³/s'], ['Flow lost', (1 - f(s)) * 100, '%']],
        ['Q_f = ' + v.C + ' × ' + v.L + ' × ' + v.H1 + '^1.5 = ' + n(Qf) + ' m³/s.', 'S = ' + v.H2 + ' / ' + v.H1 + ' = ' + n(s) + '.', 'Q = Q_f × (1 − S^1.5)^0.385 = ' + n(Qf * f(s)) + ' m³/s.'],
        ['Flow against submergence', 'flow (m³/s)', 'H₂ / H₁', 0, 1, ['Flow'], function (x) { return Qf * f(x); }]];
    });
  A('cavindex', 'Cavitation index on a spillway chute',
    'Water racing down a steep chute can reach such speeds that a small bump in the concrete drops the local pressure to vapour pressure. Bubbles form and collapse like tiny hammers, and can gouge holes metres deep.</p><p>Engineers watch the <b>cavitation index</b>. Where it falls below about 0.2, they cut aerator slots that mix air into the underside of the flow.',
    ['σ = (p_a/γ − p_v/γ + h) / (V² / 2g)', 'p_a/γ ≈ 10.3 m at sea level (less at altitude), p_v/γ ≈ 0.25 m', 'Aeration usually needed if σ < 0.2'],
    [['V', 'Flow speed (m/s)', 30], ['h', 'Water depth (m)', 1.5], ['z', 'Site elevation (m)', 800]],
    'Does a high mountain site make cavitation more or less likely?',
    function (v) {
      need(v.V > 0, 'Speed must be above zero.');
      var pa = 10.33 * Math.exp(-v.z / 8430), s = function (V) { return (pa - 0.25 + +v.h) / (V * V / (2 * RW)); };
      return [[['Atmospheric pressure head', pa, 'm'], ['Velocity head', v.V * v.V / (2 * RW), 'm'], ['Cavitation index', s(+v.V), '']],
        ['p_a/γ at ' + v.z + ' m = ' + n(pa) + ' m.', 'σ = (' + n(pa) + ' − 0.25 + ' + v.h + ') / (' + v.V + '² / 19.62) = ' + n(s(+v.V)) + '.'],
        ['Cavitation index against speed', 'index σ', 'speed (m/s)', 10, 45, ['σ', 'Limit 0.2'], function (V) { return [s(V), 0.2]; }],
        ok(s(+v.V) >= 0.2, 'Above 0.2: a smooth, well built surface should be safe.', '⚠ Below 0.2: provide aerators and a very smooth finish.')];
    });
  A('siphon', 'Siphon spillway',
    'A siphon spillway is a closed hump-shaped duct. Once the reservoir rises high enough to fill it, the air is swept out and it runs full, drawing water over the hump with the whole drop to the outlet.</p><p>It passes much more than an open crest of the same size and starts by itself, but it can block with debris and it switches on and off abruptly.',
    ['Q = C_d A √(2 g H)', 'H = reservoir level − outlet level', 'The pressure at the crown must stay above vapour pressure: keep the summit less than about 7 m above the outlet'],
    [['Cd', 'Discharge coefficient', 0.65], ['b', 'Throat width (m)', 4], ['d', 'Throat height (m)', 1], ['H', 'Operating head (m)', 6]],
    'Compare with an open crest of 4 m length under 0.5 m head.',
    function (v) {
      var Q = function (H) { return v.Cd * v.b * v.d * Math.sqrt(2 * RW * H); };
      return [[['Discharge', Q(+v.H), 'm³/s'], ['Speed in the throat', v.Cd * Math.sqrt(2 * RW * v.H), 'm/s'], ['Open crest of same length at 0.5 m head', 1.7 * v.b * Math.pow(0.5, 1.5), 'm³/s']],
        ['A = ' + v.b + ' × ' + v.d + ' = ' + n(v.b * v.d) + ' m².', 'Q = ' + v.Cd + ' × ' + n(v.b * v.d) + ' × √(19.62 × ' + v.H + ') = ' + n(Q(+v.H)) + ' m³/s.'],
        ['Discharge against head', 'flow (m³/s)', 'head (m)', 0, v.H * 1.5, ['Siphon'], Q],
        ok(v.H > 7, '⚠ A head above about 7 m risks vapour pressure at the crown.', '')];
    });
  A('glory', 'Morning glory (shaft) spillway',
    'Where a narrow gorge leaves no room for a side spillway, a huge funnel can be built in the reservoir itself. Water pours in all round its rim, drops down a shaft and leaves through a tunnel.</p><p>While the rim controls the flow it behaves like a circular weir. In a very big flood the funnel drowns, the tunnel takes control, and extra head adds very little flow: a real danger.',
    ['Crest control Q = C (2πR) H^(3/2)', 'C about 1.6 to 2.2, lower as H/R grows', 'Keep H/R small (below about 0.45) for free crest flow'],
    [['R', 'Crest radius (m)', 10], ['H', 'Head over the rim (m)', 2], ['C', 'Coefficient', 1.9]],
    'Why is this spillway risky for floods bigger than the design?',
    function (v) {
      need(v.R > 0, 'The radius must be above zero.');
      var Q = function (H) { return v.C * 2 * PI * v.R * Math.pow(H, 1.5); };
      return [[['Crest length', 2 * PI * v.R, 'm'], ['Discharge', Q(+v.H), 'm³/s'], ['H / R', v.H / v.R, '']],
        ['Crest length = 2π × ' + v.R + ' = ' + n(2 * PI * v.R) + ' m.', 'Q = ' + v.C + ' × ' + n(2 * PI * v.R) + ' × ' + v.H + '^1.5 = ' + n(Q(+v.H)) + ' m³/s.'],
        ['Discharge against head', 'flow (m³/s)', 'head (m)', 0, v.H * 2, ['Crest control'], Q],
        ok(v.H / v.R > 0.45, '⚠ The funnel is likely to drown: the crest formula no longer holds.', 'The crest controls the flow.')];
    });
  A('flip', 'Flip bucket: jet throw and scour',
    'Instead of building a long stilling basin, a high dam can throw its flood clear. A curved lip, the <b>flip bucket</b> or ski jump, launches the water into the air to land well away from the dam.</p><p>The jet digs a plunge pool where it lands. In good rock that is acceptable; near a weak bank or a powerhouse it is not.',
    ['Throw X = (V² sin θ cos θ + V cos θ √(V² sin² θ + 2 g y)) / g', 'y = lip height above the tailwater', 'Scour depth below tailwater (Veronese) D = 1.9 H^0.225 q^0.54'],
    [['V', 'Speed leaving the bucket (m/s)', 30], ['th', 'Lip angle (degrees)', 30], ['y', 'Lip height above tailwater (m)', 15], ['q', 'Flow per metre width (m²/s)', 40], ['H', 'Fall from reservoir to tailwater (m)', 70]],
    'Which lip angle throws furthest from a raised lip?',
    function (v) {
      need(v.th < 90, 'The lip angle must be below 90 degrees.');
      var X = function (th) { var s = Math.sin(rad(th)), c = Math.cos(rad(th)); return (v.V * v.V * s * c + v.V * c * Math.sqrt(v.V * v.V * s * s + 2 * RW * v.y)) / RW; }, D = 1.9 * Math.pow(v.H, 0.225) * Math.pow(v.q, 0.54);
      return [[['Jet throw (no air resistance)', X(+v.th), 'm'], ['Highest point above the lip', Math.pow(v.V * Math.sin(rad(v.th)), 2) / (2 * RW), 'm'], ['Scour depth below tailwater', D, 'm']],
        ['X = ' + n(X(+v.th)) + ' m from the trajectory equation.', 'D = 1.9 × ' + v.H + '^0.225 × ' + v.q + '^0.54 = ' + n(D) + ' m.'],
        ['Throw against lip angle', 'distance (m)', 'lip angle (degrees)', 10, 50, ['Throw'], X],
        'Air resistance shortens a real jet, often noticeably.'];
    });
  A('gatenum', 'Number of spillway gates (the N − 1 rule)',
    'Gates let a reservoir be kept high and still pass great floods. But a gate can jam, lose power or be under repair exactly when the flood arrives.</p><p>Good practice is to check that the design flood still passes, even with a higher water level, when <b>one gate stays shut</b>.',
    ['One gate: Q = C b H^(3/2)', 'Gates needed N = flood / Q (round up)', 'N − 1 check: H = (flood / ((N − 1) C b))^(2/3)'],
    [['F', 'Design flood (m³/s)', 6000], ['b', 'Width of each gate (m)', 12], ['H', 'Head on the crest at design flood (m)', 10], ['C', 'Coefficient', 2.0]],
    'Would fewer, wider gates be safer or less safe if one fails?',
    function (v) {
      need(v.F > 0 && v.b > 0 && v.H > 0 && v.C > 0, 'All values must be above zero.');
      var q = v.C * v.b * Math.pow(v.H, 1.5), N = Math.ceil(v.F / q - 1e-9), H1 = N > 1 ? Math.pow(v.F / ((N - 1) * v.C * v.b), 2 / 3) : 0;
      return [[['Flow through one gate', q, 'm³/s'], ['Gates needed', String(N), ''], ['Total flow with all open', N * q, 'm³/s'], ['Head needed with one gate shut', N > 1 ? n(H1) + ' m' : 'no second gate', ''], ['Water rises by', N > 1 ? n(H1 - v.H) + ' m' : 'cannot pass', '']],
        ['q = ' + v.C + ' × ' + v.b + ' × ' + v.H + '^1.5 = ' + n(q) + ' m³/s.', 'N = ' + v.F + ' / ' + n(q) + ', rounded up = ' + N + '.', 'With one shut the other gates need H = ' + n(H1) + ' m.'],
        ['Gates needed against flood', 'number of gates', 'flood (m³/s)', v.F * 0.3, v.F * 2, ['Gates'], function (F) { return Math.ceil(F / q - 1e-9); }]];
    });
  A('sluice', 'Under-sluice flushing flow',
    'Low gates beside the intake, the <b>under-sluices</b>, are opened in floods to scour away the gravel and sand that would otherwise enter the canal. They work only if the water through them is fast enough to move the stones.</p><p>Flushing uses water, so it is done when the river has plenty to spare.',
    ['Q = C_d b a √(2 g H)', 'Speed V = C_d √(2 g H)', 'Largest stone moved roughly d = V² / (2 g × 0.86² × (S_s − 1))'],
    [['b', 'Sluice width (m)', 3], ['a', 'Gate opening (m)', 1], ['H', 'Head on the opening (m)', 3], ['Cd', 'Coefficient', 0.6]],
    'Does opening the gate further move bigger stones?',
    function (v) {
      var V = v.Cd * Math.sqrt(2 * RW * v.H), d = V * V / (2 * RW * 0.86 * 0.86 * 1.65);
      return [[['Discharge', v.b * v.a * V, 'm³/s'], ['Speed through the sluice', V, 'm/s'], ['Largest stone moved', d, 'm']],
        ['V = ' + v.Cd + ' × √(19.62 × ' + v.H + ') = ' + n(V) + ' m/s.', 'Q = ' + v.b + ' × ' + v.a + ' × ' + n(V) + ' = ' + n(v.b * v.a * V) + ' m³/s.', 'Stone size from Isbash: ' + n(d) + ' m.'],
        ['Stone size against head', 'diameter (m)', 'head (m)', 0, v.H * 2, ['Stone moved'], function (H) { return v.Cd * v.Cd * 2 * RW * H / (2 * RW * 0.86 * 0.86 * 1.65); }]];
    });
  A('fishpass', 'Pool-and-weir fish pass',
    'A weir blocks fish that must swim upstream to breed, such as the Himalayan mahseer and snow trout. A <b>fish pass</b> breaks the drop into small steps with resting pools between them.</p><p>Two limits matter: the speed at each step must be within what the fish can swim, and the pools must be large enough that the water is not too churned to rest in.',
    ['Number of drops = total head / drop per pool', 'Speed at a drop V = √(2 g Δh)', 'Turbulence P = ρ g Q Δh / pool volume, keep below about 150 W/m³'],
    [['H', 'Height to climb (m)', 4], ['dh', 'Drop per pool (m)', 0.2], ['Q', 'Flow in the pass (m³/s)', 0.3], ['L', 'Pool length (m)', 2], ['W', 'Pool width (m)', 1.5], ['y', 'Pool depth (m)', 1]],
    'Halve the drop per pool. What happens to speed, turbulence and length?',
    function (v) {
      need(v.dh > 0 && v.L > 0 && v.W > 0 && v.y > 0, 'Drop and pool sizes must be above zero.');
      var N = Math.ceil(v.H / v.dh - 1e-9), V = Math.sqrt(2 * RW * v.dh), P = function (dh) { return 1000 * RW * v.Q * dh / (v.L * v.W * v.y); };
      return [[['Number of drops', String(N), ''], ['Speed at each drop', V, 'm/s'], ['Turbulence in each pool', P(+v.dh), 'W/m³'], ['Length of the pass', N * v.L, 'm']],
        ['N = ' + v.H + ' / ' + v.dh + ' = ' + N + '.', 'V = √(19.62 × ' + v.dh + ') = ' + n(V) + ' m/s.', 'P = 1000 × 9.81 × ' + v.Q + ' × ' + v.dh + ' / ' + n(v.L * v.W * v.y) + ' = ' + n(P(+v.dh)) + ' W/m³.'],
        ['Turbulence against drop per pool', 'W per m³', 'drop (m)', 0.05, v.dh * 2, ['Turbulence', 'Limit'], function (d) { return [P(d), 150]; }],
        ok(P(+v.dh) <= 150 && V <= 2.5, 'Within usual limits; check the swimming speed of your own species.', '⚠ Too fast or too turbulent: use smaller drops or larger pools.')];
    });
  A('drawdown', 'Time to empty a reservoir through the bottom outlet',
    'In an emergency, or for repairs, a reservoir must be lowered. A <b>bottom outlet</b> does this. As the level falls the head falls too, so the flow slows and the last metres take longest.</p><p>Banks and earth dam faces can slide if the water is lowered too fast, so there is a speed limit as well.',
    ['Q = C_d A √(2 g h)', 'For a reservoir with constant surface area S: t = 2 S (√h₁ − √h₂) / (C_d A √(2g))', 'Inflow is neglected here'],
    [['S', 'Surface area (km²)', 0.5], ['h1', 'Starting head above the outlet (m)', 40], ['h2', 'Final head (m)', 10], ['D', 'Outlet diameter (m)', 2.5], ['Cd', 'Coefficient', 0.6]],
    'How much faster is it with two outlets?',
    function (v) {
      need(v.S > 0 && v.D > 0 && v.Cd > 0 && v.h1 >= v.h2, 'The starting head must be above the final head.');
      var a = v.Cd * PI * v.D * v.D / 4, t = function (h2) { return 2 * v.S * 1e6 * (Math.sqrt(v.h1) - Math.sqrt(h2)) / (a * Math.sqrt(2 * RW)) / 86400; };
      return [[['Flow at the start', a * Math.sqrt(2 * RW * v.h1), 'm³/s'], ['Flow at the end', a * Math.sqrt(2 * RW * v.h2), 'm³/s'], ['Time to lower the water', t(+v.h2), 'days'], ['Average fall of level', t(+v.h2) > 0 ? (v.h1 - v.h2) / t(+v.h2) : 0, 'm per day']],
        ['C_d A = ' + n(a) + ' m².', 't = 2 × ' + v.S + '×10⁶ × (√' + v.h1 + ' − √' + v.h2 + ') / (' + n(a) + ' × √19.62) = ' + n(t(+v.h2)) + ' days.'],
        ['Head left as days pass', 'days needed', 'final head (m)', 0, v.h1, ['Time'], t]];
    });
  A('filter', 'Filter material for an earth dam (Terzaghi)',
    'Water seeping through an earth core tries to carry fine particles into the coarser shell. A <b>filter</b> is a layer of graded sand that lets water through but holds the soil. It is what saves many embankment dams.</p><p>Terzaghi’s two rules: the filter must be fine enough to catch the soil, and coarse enough to drain it.',
    ['Retention: D15 of filter ≤ 4 to 5 × D85 of soil', 'Drainage: D15 of filter ≥ 4 to 5 × D15 of soil', 'D15 = size that 15 % of the material is finer than'],
    [['s15', 'Soil D15 (mm)', 0.01], ['s85', 'Soil D85 (mm)', 0.1], ['f15', 'Proposed filter D15 (mm)', 0.2]],
    'Why can one filter layer be not enough between clay and rockfill?',
    function (v) {
      need(v.s85 >= v.s15 && v.s15 > 0, 'D85 must not be smaller than D15.');
      var lo = 5 * v.s15, hi = 5 * v.s85, good = v.f15 >= lo && v.f15 <= hi;
      return [[['Smallest D15 allowed', lo, 'mm'], ['Largest D15 allowed', hi, 'mm'], ['Retention ratio D15f / D85s', v.f15 / v.s85, ''], ['Drainage ratio D15f / D15s', v.f15 / v.s15, ''], ['Verdict', good ? 'suitable' : 'not suitable', '']],
        ['Drainage: D15f ≥ 5 × ' + v.s15 + ' = ' + n(lo) + ' mm.', 'Retention: D15f ≤ 5 × ' + v.s85 + ' = ' + n(hi) + ' mm.', 'Proposed ' + v.f15 + ' mm is ' + (good ? 'inside' : 'outside') + ' the window.'],
        ['Allowed window against soil D85', 'filter D15 (mm)', 'soil D85 (mm)', v.s85 * 0.5, v.s85 * 2, ['Largest', 'Smallest', 'Proposed'], function (x) { return [5 * x, lo, +v.f15]; }]];
    });
  A('breach', 'Flood from a dam break (Froehlich)',
    'If an embankment dam fails, the breach grows within an hour or two and sends a flood far larger than any natural one. Villages downstream need to know how large, to plan warnings and escape routes.</p><p>D. C. Froehlich fitted a formula to real failures for the <b>peak outflow</b>. It is a rough estimate, useful for first screening of dams and glacial lakes alike.',
    ['Q_p = 0.607 V_w^0.295 h_w^1.24', 'V_w = water volume above the breach bottom (m³)', 'h_w = water depth above the breach bottom (m)'],
    [['V', 'Stored water (million m³)', 5], ['h', 'Water depth at failure (m)', 30]],
    'Which matters more, the depth or the volume?',
    function (v) {
      need(v.V > 0 && v.h > 0, 'Volume and depth must be above zero.');
      var Q = function (h) { return 0.607 * Math.pow(v.V * 1e6, 0.295) * Math.pow(h, 1.24); };
      return [[['Estimated peak outflow', Q(+v.h), 'm³/s'], ['Time to empty at half that rate', v.V * 1e6 / (Q(+v.h) / 2) / 60, 'minutes']],
        ['Q_p = 0.607 × (' + v.V + '×10⁶)^0.295 × ' + v.h + '^1.24 = ' + n(Q(+v.h)) + ' m³/s.'],
        ['Peak outflow against depth', 'flow (m³/s)', 'depth (m)', v.h * 0.3, v.h * 1.7, ['Peak'], Q],
        'Real peaks can differ from this by a factor of two or more.'];
    });

  /* ===== tunnels ===== */
  A('rmr', 'Rock Mass Rating (RMR)',
    'Before supporting a tunnel you must describe the rock in numbers. Z. T. Bieniawski’s <b>Rock Mass Rating</b> adds marks for five things an engineer can observe: strength, how often it is jointed, joint spacing, joint surfaces and water.</p><p>The total out of 100 places the rock in one of five classes, from very good to very poor, and suggests the support.',
    ['RMR = strength + RQD + spacing + condition + water + orientation correction', 'Ranges: strength 0–15, RQD 3–20, spacing 5–20, condition 0–30, water 0–15', 'Class I > 80, II 61–80, III 41–60, IV 21–40, V ≤ 20'],
    [['r1', 'Rating: intact strength (0 to 15)', 7], ['r2', 'Rating: RQD (3 to 20)', 13], ['r3', 'Rating: joint spacing (5 to 20)', 10], ['r4', 'Rating: joint condition (0 to 30)', 20], ['r5', 'Rating: groundwater (0 to 15)', 7], ['adj', 'Orientation penalty (0 to 12)', 5]],
    'Drain the rock (water rating 15). Does the class improve?',
    function (v) {
      need(v.r1 <= 15 && v.r2 <= 20 && v.r3 <= 20 && v.r4 <= 30 && v.r5 <= 15 && v.adj <= 12, 'A rating is above its maximum.');
      var R = Math.max(0, +v.r1 + +v.r2 + +v.r3 + +v.r4 + +v.r5 - v.adj), c = R > 80 ? 0 : R > 60 ? 1 : R > 40 ? 2 : R > 20 ? 3 : 4;
      var sup = ['Occasional spot bolts', 'Local bolts, thin shotcrete in the crown', 'Systematic bolts and 50–100 mm shotcrete', 'Bolts, 100–150 mm shotcrete and light ribs', 'Heavy ribs, forepoling and thick shotcrete'];
      return [[['RMR', R, ''], ['Rock class', ['I very good', 'II good', 'III fair', 'IV poor', 'V very poor'][c], ''], ['Typical support', sup[c], ''], ['Estimated friction angle of the mass', ['over 45', '35–45', '25–35', '15–25', 'under 15'][c] + ' degrees', '']],
        ['Add the five ratings and subtract the orientation penalty: RMR = ' + n(R) + '.', 'That falls in class ' + ['I', 'II', 'III', 'IV', 'V'][c] + '.'],
        ['RMR as joint condition improves', 'RMR', 'joint condition rating', 0, 30, ['RMR'], function (x) { return Math.max(0, +v.r1 + +v.r2 + +v.r3 + x + +v.r5 - v.adj); }]];
    });
  A('hoekbrown', 'Rock mass strength (Hoek–Brown)',
    'A drill core is strong. The mountain it came from is far weaker, because it is cut by joints. Evert Hoek and E. T. Brown gave a way to step down from the laboratory sample to the <b>rock mass</b> using the Geological Strength Index, GSI.</p><p>GSI is judged by eye from how blocky the rock is and how rough its joints are.',
    ['m_b = m_i e^((GSI − 100)/(28 − 14D))', 's = e^((GSI − 100)/(9 − 3D))', 'a = ½ + (e^(−GSI/15) − e^(−20/3))/6', 'Mass compressive strength = σ_ci s^a'],
    [['sci', 'Intact strength σ_ci (MPa)', 60], ['mi', 'Intact constant m_i', 10], ['gsi', 'GSI (10 to 90)', 45], ['D', 'Blast damage D (0 careful, 1 heavy)', 0]],
    'Careless blasting gives D = 0.8. How much strength is lost?',
    function (v) {
      need(v.gsi <= 100 && v.D <= 1 && v.sci > 0 && v.mi > 0, 'GSI up to 100 and D between 0 and 1.');
      var f = function (g) { var mb = v.mi * Math.exp((g - 100) / (28 - 14 * v.D)), s = Math.exp((g - 100) / (9 - 3 * v.D)), a = 0.5 + (Math.exp(-g / 15) - Math.exp(-20 / 3)) / 6; return { mb: mb, s: s, a: a, sc: v.sci * Math.pow(s, a) }; }, r = f(+v.gsi);
      return [[['m_b', r.mb, ''], ['s', r.s.toFixed(5), ''], ['a', r.a, ''], ['Rock mass compressive strength', r.sc, 'MPa'], ['Share of the core strength', r.sc / v.sci * 100, '%']],
        ['m_b = ' + n(r.mb) + ', s = ' + r.s.toFixed(5) + ', a = ' + n(r.a) + '.', 'σ_c,mass = ' + v.sci + ' × s^a = ' + n(r.sc) + ' MPa.'],
        ['Mass strength against GSI', 'strength (MPa)', 'GSI', 10, 90, ['Strength'], function (g) { return f(g).sc; }]];
    });
  A('rockmod', 'Deformation modulus of a rock mass',
    'How much will the tunnel walls move? That depends on the stiffness of the rock mass, which is very hard to test directly. Hoek and Diederichs fitted a curve to many field measurements linking it to GSI and blast damage.</p><p>This modulus also decides how much of the water pressure the rock can take from a steel or concrete lining.',
    ['E_rm = 100 000 (1 − D/2) / (1 + e^((75 + 25D − GSI)/11))  MPa', 'GSI = Geological Strength Index', 'D = disturbance from blasting'],
    [['gsi', 'GSI', 45], ['D', 'Disturbance D (0 to 1)', 0]],
    'Compare GSI 30 with GSI 70.',
    function (v) {
      need(v.gsi <= 100 && v.D <= 1, 'GSI up to 100 and D up to 1.');
      var E = function (g) { return 100 * (1 - v.D / 2) / (1 + Math.exp((75 + 25 * v.D - g) / 11)); };
      return [[['Rock mass modulus', E(+v.gsi), 'GPa'], ['With careful blasting (D = 0)', 100 / (1 + Math.exp((75 - v.gsi) / 11)), 'GPa']],
        ['E = 100 × (1 − ' + v.D + '/2) / (1 + e^((75 + 25×' + v.D + ' − ' + v.gsi + ')/11)) = ' + n(E(+v.gsi)) + ' GPa.'],
        ['Modulus against GSI', 'modulus (GPa)', 'GSI', 10, 90, ['E'], E]];
    });
  A('insitu', 'Stress already in the mountain',
    'Before any tunnel is cut, the rock is squeezed by the weight above it and by the slow push of the plates. In the Himalaya the sideways push can exceed the weight.</p><p>This <b>in-situ stress</b> controls rock bursts, squeezing, and whether an unlined tunnel can hold water pressure without splitting the rock.',
    ['Vertical σ_v = γ z', 'Horizontal σ_h = k σ_v', 'Terzaghi’s elastic estimate k = ν / (1 − ν), tectonic stress adds to it'],
    [['z', 'Depth of cover (m)', 400], ['g', 'Unit weight of rock (kN/m³)', 27], ['nu', 'Poisson ratio', 0.25], ['st', 'Tectonic horizontal stress (MPa)', 3]],
    'At what depth does vertical stress exceed the tectonic part?',
    function (v) {
      need(v.nu < 0.5, 'Poisson ratio must be below 0.5.');
      var sv = v.g * v.z / 1000, k0 = v.nu / (1 - v.nu), sh = k0 * sv + +v.st;
      return [[['Vertical stress', sv, 'MPa'], ['Horizontal stress', sh, 'MPa'], ['Stress ratio k', sv > 0 ? sh / sv : 0, '']],
        ['σ_v = ' + v.g + ' × ' + v.z + ' / 1000 = ' + n(sv) + ' MPa.', 'σ_h = ' + n(k0) + ' × ' + n(sv) + ' + ' + v.st + ' = ' + n(sh) + ' MPa.'],
        ['Stresses with depth', 'stress (MPa)', 'depth (m)', 0, v.z * 2, ['Vertical', 'Horizontal'], function (z) { var a = v.g * z / 1000; return [a, k0 * a + +v.st]; }]];
    });
  A('kirsch', 'Stress around a round tunnel (Kirsch)',
    'Cutting a hole forces the stress to flow around it, like water around a bridge pier. It crowds at two points of the wall and can even turn into tension at the other two.</p><p>Ernst Kirsch solved this for a circular hole in 1898. The result explains why the roof may spall in one tunnel and the walls in another.',
    ['Greatest hoop stress σ_max = 3σ₁ − σ₃ (where the wall is parallel to σ₁)', 'Least σ_min = 3σ₃ − σ₁', 'Compare σ_max with the rock strength'],
    [['s1', 'Larger stress σ₁ (MPa)', 15], ['s3', 'Smaller stress σ₃ (MPa)', 9], ['sc', 'Rock compressive strength (MPa)', 60]],
    'What ratio σ₁/σ₃ first puts part of the wall into tension?',
    function (v) {
      need(v.s1 >= v.s3, 'σ₁ is the larger of the two.');
      var mx = 3 * v.s1 - v.s3, mn = 3 * v.s3 - v.s1;
      return [[['Greatest hoop stress', mx, 'MPa'], ['Least hoop stress', mn, 'MPa'], ['Stress to strength ratio', v.sc > 0 ? mx / v.sc : 0, '']],
        ['σ_max = 3 × ' + v.s1 + ' − ' + v.s3 + ' = ' + n(mx) + ' MPa.', 'σ_min = 3 × ' + v.s3 + ' − ' + v.s1 + ' = ' + n(mn) + ' MPa.'],
        ['Hoop stress around the wall', 'stress (MPa)', 'angle from σ₁ direction (degrees)', 0, 180, ['Hoop stress'], function (t) { return +v.s1 + +v.s3 - 2 * (v.s1 - v.s3) * Math.cos(rad(2 * t)); }],
        ok(mn < 0, '⚠ Part of the wall is in tension.', 'The whole wall is in compression.')];
    });
  A('squeeze', 'Squeezing ground (Hoek and Marinos)',
    'In weak rock under high cover the tunnel slowly closes, sometimes by a metre or more, crushing steel ribs. This is <b>squeezing</b>, and it has stopped work on several Himalayan tunnels.</p><p>A useful first warning is the ratio of rock mass strength to the overburden stress. As it falls below about one third, closure grows very fast.',
    ['Strain ε (%) ≈ 0.2 (σ_cm / p₀)^−2', 'ε = tunnel closure / diameter × 100', 'Below 1 % few problems; above 2.5 % serious; above 10 % extreme'],
    [['scm', 'Rock mass strength σ_cm (MPa)', 3], ['z', 'Cover (m)', 500], ['g', 'Unit weight (kN/m³)', 27], ['D', 'Tunnel diameter (m)', 5]],
    'How deep can this tunnel go before closure passes 2.5 %?',
    function (v) {
      need(v.scm > 0 && v.z > 0 && v.g > 0, 'Strength and cover must be above zero.');
      var f = function (z) { var p = v.g * z / 1000; return 0.2 * Math.pow(v.scm / p, -2); }, p = v.g * v.z / 1000, e = f(+v.z);
      return [[['Overburden stress', p, 'MPa'], ['Strength to stress ratio', v.scm / p, ''], ['Expected strain', e, '%'], ['Wall closure on the diameter', e / 100 * v.D * 1000, 'mm']],
        ['p₀ = ' + n(p) + ' MPa.', 'ε = 0.2 × (' + v.scm + '/' + n(p) + ')^−2 = ' + n(e) + ' %.'],
        ['Strain against cover', 'strain (%)', 'cover (m)', 100, v.z * 1.6, ['Strain', 'Serious'], function (z) { return [f(z), 2.5]; }],
        ok(e > 2.5, '⚠ Serious squeezing: plan yielding support.', 'Squeezing should be manageable.')];
    });
  A('burst', 'Rock burst risk',
    'In hard, brittle rock under great stress, slabs can fly off the wall with a bang. This <b>rock burst</b> is the opposite problem to squeezing, and it is dangerous to the crew at the face.</p><p>Comparing the greatest stress at the wall with the compressive strength of the intact rock gives an early warning.',
    ['σ_θ = 3σ₁ − σ₃', 'σ_θ / σ_c < 0.3 none; 0.3–0.5 slight; 0.5–0.7 moderate; > 0.7 strong'],
    [['s1', 'σ₁ (MPa)', 30], ['s3', 'σ₃ (MPa)', 15], ['sc', 'Intact rock strength (MPa)', 130]],
    'Does a stronger rock always mean a lower risk?',
    function (v) {
      need(v.sc > 0 && v.s1 >= v.s3, 'σ₁ is the larger stress.');
      var st = 3 * v.s1 - v.s3, r = st / v.sc, lv = r < 0.3 ? 'none expected' : r < 0.5 ? 'slight spalling' : r < 0.7 ? 'moderate bursting' : 'strong bursting';
      return [[['Wall stress', st, 'MPa'], ['σ_θ / σ_c', r, ''], ['Risk', lv, '']],
        ['σ_θ = 3 × ' + v.s1 + ' − ' + v.s3 + ' = ' + n(st) + ' MPa.', 'Ratio = ' + n(r) + ': ' + lv + '.'],
        ['Ratio against major stress', 'σ_θ / σ_c', 'σ₁ (MPa)', v.s3, v.s1 * 2, ['Ratio', 'Strong burst'], function (s) { return [(3 * s - v.s3) / v.sc, 0.7]; }]];
    });
  A('plastic', 'Plastic zone around a tunnel',
    'If the wall stress exceeds what the rock can bear, a ring of broken rock forms around the opening. The ring still helps, but it swells and moves inward.</p><p>Support pressing outward on the wall makes the ring smaller. This interaction between ground and support is the heart of modern tunnelling.',
    ['k = (1 + sin φ)/(1 − sin φ), σ_cm = 2c cos φ/(1 − sin φ)', 'Critical pressure p_cr = (2p₀ − σ_cm)/(1 + k)', 'R_p = a [2(p₀(k − 1) + σ_cm) / ((1 + k)((k − 1)p_i + σ_cm))]^(1/(k − 1))'],
    [['p0', 'In-situ stress p₀ (MPa)', 8], ['c', 'Cohesion of the mass (MPa)', 0.8], ['phi', 'Friction angle (degrees)', 30], ['a', 'Tunnel radius (m)', 3], ['pi', 'Support pressure (MPa)', 0.3]],
    'How much support stops any plastic zone forming?',
    function (v) {
      need(v.phi > 0 && v.phi < 60 && v.c > 0 && v.a > 0, 'Friction angle, cohesion and radius must be above zero.');
      var s = Math.sin(rad(v.phi)), k = (1 + s) / (1 - s), sc = 2 * v.c * Math.cos(rad(v.phi)) / (1 - s), pc = (2 * v.p0 - sc) / (1 + k);
      var R = function (pi) { return pi >= pc ? +v.a : v.a * Math.pow(2 * (v.p0 * (k - 1) + sc) / ((1 + k) * ((k - 1) * pi + sc)), 1 / (k - 1)); };
      return [[['Rock mass strength', sc, 'MPa'], ['Support pressure that keeps it elastic', Math.max(0, pc), 'MPa'], ['Plastic zone radius', R(+v.pi), 'm'], ['Broken ring thickness', R(+v.pi) - v.a, 'm']],
        ['k = ' + n(k) + ', σ_cm = ' + n(sc) + ' MPa.', 'p_cr = (2 × ' + v.p0 + ' − ' + n(sc) + ')/(1 + ' + n(k) + ') = ' + n(pc) + ' MPa.', 'With p_i = ' + v.pi + ' MPa, R_p = ' + n(R(+v.pi)) + ' m.'],
        ['Plastic radius against support pressure', 'radius (m)', 'support pressure (MPa)', 0, Math.max(pc, 0.5), ['Plastic radius'], R]];
    });
  A('shotcrete', 'What can a shotcrete ring carry?',
    '<b>Shotcrete</b> is concrete sprayed at high speed onto the rock. It goes on within hours, fills cracks and locks blocks in place, usually with steel fibres for toughness.</p><p>A closed ring of it can resist a surprising pressure, as long as it is continuous and well bonded.',
    ['p_max = (σ_c / 2) [1 − (r − t)² / r²]', 'r = tunnel radius, t = shotcrete thickness', 'Early strength is much lower than 28 day strength'],
    [['sc', 'Shotcrete strength (MPa)', 30], ['t', 'Thickness (mm)', 100], ['r', 'Tunnel radius (m)', 3], ['SF', 'Safety factor', 1.5]],
    'Young shotcrete has only 8 MPa. What can it carry?',
    function (v) {
      need(v.r > 0 && v.t / 1000 < v.r && v.SF >= 1, 'Thickness must be smaller than the radius.');
      var p = function (t) { var ti = t / 1000; return v.sc / 2 * (1 - Math.pow(v.r - ti, 2) / (v.r * v.r)); };
      return [[['Ultimate support pressure', p(+v.t) * 1000, 'kPa'], ['Working support pressure', p(+v.t) * 1000 / v.SF, 'kPa']],
        ['p = ' + v.sc + '/2 × (1 − (' + v.r + ' − ' + v.t / 1000 + ')²/' + v.r + '²) = ' + n(p(+v.t)) + ' MPa.', 'Divide by ' + v.SF + ' for the working value.'],
        ['Capacity against thickness', 'pressure (kPa)', 'thickness (mm)', 25, v.t * 3, ['Ultimate'], function (t) { return p(t) * 1000; }]];
    });
  A('bond', 'Anchorage length of a grouted bolt',
    'A rock bolt holds only as well as its end is gripped. For a bolt grouted into the hole, the grip comes from <b>bond</b> between grout and rock along the hole wall.</p><p>The bolt fails by whichever is weakest: the steel, the grout on the bar, or the grout on the rock. Pull-out tests on site settle the real values.',
    ['Anchorage length L = T × SF / (π d τ)', 'd = hole diameter, τ = bond strength', 'Steel capacity = area × yield stress'],
    [['T', 'Working load (kN)', 150], ['d', 'Hole diameter (mm)', 45], ['tau', 'Bond strength grout to rock (MPa)', 1], ['SF', 'Safety factor', 2], ['bar', 'Bar diameter (mm)', 25], ['fy', 'Yield stress of the bar (MPa)', 500]],
    'Weak mudstone has a bond of only 0.3 MPa. How long must the anchorage be?',
    function (v) {
      need(v.d > 0 && v.tau > 0 && v.bar > 0 && v.T > 0, 'Sizes, bond and load must be above zero.');
      var L = function (tau) { return v.T * 1000 * v.SF / (PI * v.d * tau) / 1000; }, y = PI * v.bar * v.bar / 4 * v.fy / 1000;
      return [[['Anchorage length needed', L(+v.tau), 'm'], ['Yield load of the bar', y, 'kN'], ['Steel safety factor', y / v.T, '']],
        ['L = ' + v.T + ' kN × ' + v.SF + ' / (π × ' + v.d + ' mm × ' + v.tau + ' MPa) = ' + n(L(+v.tau)) + ' m.', 'Bar yields at ' + n(y) + ' kN.'],
        ['Length against bond strength', 'length (m)', 'bond (MPa)', 0.2, v.tau * 3, ['Anchorage'], L]];
    });
  A('wedge', 'A falling wedge in the roof',
    'Three sets of joints can cut a pyramid of rock that simply drops out of the roof under its own weight. No great stress is needed: gravity is enough.</p><p>The remedy is to weigh the wedge and pin it with enough bolts, each reaching well beyond it into sound rock.',
    ['Weight of a pyramid wedge W = γ A h / 3', 'Bolts needed N = W × SF / T', 'Bolt length = wedge height + anchorage'],
    [['A', 'Area of the wedge face in the roof (m²)', 8], ['h', 'Height of the wedge (m)', 2], ['g', 'Unit weight (kN/m³)', 27], ['T', 'Bolt capacity (kN)', 150], ['SF', 'Safety factor', 2], ['La', 'Anchorage beyond the wedge (m)', 1]],
    'Why should you never stand under unbolted roof after a blast?',
    function (v) {
      need(v.T > 0, 'Bolt capacity must be above zero.');
      var W = v.g * v.A * v.h / 3, N = Math.ceil(W * v.SF / v.T - 1e-9);
      return [[['Weight of the wedge', W, 'kN'], ['Number of bolts', String(N), ''], ['Bolt length at the highest point', +v.h + +v.La, 'm']],
        ['W = ' + v.g + ' × ' + v.A + ' × ' + v.h + ' / 3 = ' + n(W) + ' kN.', 'N = ' + n(W) + ' × ' + v.SF + ' / ' + v.T + ', rounded up = ' + N + '.', 'Length = ' + v.h + ' + ' + v.La + ' m.'],
        ['Bolts against wedge height', 'number of bolts', 'wedge height (m)', 0.5, v.h * 2.5, ['Bolts'], function (h) { return Math.ceil(v.g * v.A * h / 3 * v.SF / v.T - 1e-9); }]];
    });
  A('pregrout', 'Grout quantity for pre-injection',
    'Norwegian tunnellers grout the rock <b>ahead</b> of the face, through a fan of long holes, before blasting into water-bearing ground. It is far cheaper than trying to stop a flood afterwards.</p><p>The grout fills the joints in a ring around the future tunnel. A first quantity estimate uses the volume of that ring and the share of it that is open.',
    ['Ring volume per metre = π [(R + t)² − R²]', 'Grout volume = ring volume × open joint share × length × loss factor', 'Real take varies enormously; record every hole'],
    [['R', 'Tunnel radius (m)', 2.5], ['t', 'Thickness of grouted ring (m)', 5], ['p', 'Open joint share (%)', 1], ['L', 'Length to be treated (m)', 100], ['f', 'Loss and spread factor', 1.5]],
    'A crushed zone has 5 % open space. How much grout then?',
    function (v) {
      var ring = PI * (Math.pow(+v.R + +v.t, 2) - v.R * v.R), V = function (p) { return ring * p / 100 * v.L * v.f; };
      return [[['Ring volume per metre', ring, 'm³'], ['Grout needed', V(+v.p), 'm³'], ['Cement at about 0.75 t per m³ of grout', V(+v.p) * 0.75, 'tonnes']],
        ['Ring = π × ((' + v.R + '+' + v.t + ')² − ' + v.R + '²) = ' + n(ring) + ' m³ per metre.', 'Grout = ' + n(ring) + ' × ' + v.p + '% × ' + v.L + ' × ' + v.f + ' = ' + n(V(+v.p)) + ' m³.'],
        ['Grout against open joint share', 'volume (m³)', 'open share (%)', 0, v.p * 5, ['Grout'], V]];
    });
  A('inflow', 'Water flowing into a tunnel (Goodman)',
    'A tunnel below the water table behaves like a long drain. Sudden inflows can flood the face, soften the rock and dry up village springs above.</p><p>A simple formula gives the steady inflow per metre from the rock permeability and the height of water above the tunnel. Reality is patchy: most water arrives from a few fracture zones.',
    ['q = 2π k H / ln(2H / r)', 'k = permeability, H = water table height above the tunnel, r = radius', 'Grouting lowers k and so lowers the inflow'],
    [['k', 'Permeability k (m/s)', 0.0000001], ['H', 'Water head above tunnel (m)', 100], ['r', 'Tunnel radius (m)', 2.5], ['L', 'Length in wet rock (m)', 1000]],
    'Grouting cuts k by ten. What happens to the pumping?',
    function (v) {
      need(v.r > 0 && 2 * v.H > v.r && v.k > 0, 'The water table must be well above the tunnel.');
      var q = function (H) { return 2 * PI * v.k * H / Math.log(2 * H / v.r); }, Q = q(+v.H) * v.L * 1000;
      return [[['Inflow per 100 m', q(+v.H) * 100 * 1000, 'litres per second'], ['Total inflow', Q, 'litres per second'], ['Water in a day', Q * 86.4, 'm³']],
        ['q = 2π × ' + v.k + ' × ' + v.H + ' / ln(2×' + v.H + '/' + v.r + ') = ' + q(+v.H).toExponential(2) + ' m³/s per metre.', 'Over ' + v.L + ' m: ' + n(Q) + ' litres per second.'],
        ['Inflow against water head', 'litres per second', 'head (m)', v.r, v.H * 2, ['Total inflow'], function (H) { return q(H) * v.L * 1000; }]];
    });
  A('confine', 'Can an unlined tunnel hold the pressure?',
    'An unlined pressure tunnel relies on the rock’s own stress to keep joints shut. If the water pressure exceeds the <b>smallest</b> stress in the rock, the joints open and water escapes, sometimes catastrophically.</p><p>Norway builds unlined shafts under very high heads, but only after the minimum stress is measured in boreholes.',
    ['Safety factor = σ₃ / water pressure ≥ 1.2 to 1.3', 'Water pressure = ρ g H', 'σ₃ must be measured, not guessed, for a final design'],
    [['H', 'Water head in the tunnel (m)', 250], ['s3', 'Smallest rock stress σ₃ (MPa)', 3.5], ['SF', 'Required safety factor', 1.3]],
    'How much head could this rock safely hold?',
    function (v) {
      need(v.H > 0 && v.SF >= 1, 'Head must be above zero.');
      var p = RW * v.H / 1000;
      return [[['Water pressure', p, 'MPa'], ['Safety factor', v.s3 / p, ''], ['Highest safe head', v.s3 / v.SF / RW * 1000, 'm'], ['Lining needed?', v.s3 / p >= v.SF ? 'unlined may work' : 'line this length', '']],
        ['p = 9.81 × ' + v.H + ' / 1000 = ' + n(p) + ' MPa.', 'Factor = ' + v.s3 + ' / ' + n(p) + ' = ' + n(v.s3 / p) + '.'],
        ['Safety factor against head', 'safety factor', 'head (m)', v.H * 0.4, v.H * 1.8, ['Factor', 'Required'], function (H) { return [v.s3 / (RW * H / 1000), +v.SF]; }]];
    });
  A('rocktrap', 'Rock trap in an unlined tunnel',
    'Unlined tunnels shed small stones, and construction leaves debris on the floor. A <b>rock trap</b>, a widened and deepened length just before the steel lining, lets them settle before they reach the turbine.</p><p>The idea is the same as a settling basin, on coarser material.',
    ['Water speed in the trap below about 0.3 to 0.5 m/s is often aimed for', 'Area = Q / V', 'Length ≥ depth × V / fall velocity, with a margin'],
    [['Q', 'Flow (m³/s)', 20], ['V', 'Speed wanted in the trap (m/s)', 0.5], ['B', 'Trap width (m)', 8], ['w', 'Fall velocity of the smallest stone to catch (m/s)', 0.3], ['F', 'Length factor', 2]],
    'What if the trap is made half as deep and twice as wide?',
    function (v) {
      need(v.V > 0 && v.B > 0 && v.w > 0, 'Speed, width and fall velocity must be above zero.');
      var A = v.Q / v.V, h = A / v.B, L = h * v.V / v.w * v.F;
      return [[['Flow area', A, 'm²'], ['Water depth', h, 'm'], ['Trap length', L, 'm'], ['Time water stays', v.V > 0 ? L / v.V : 0, 's']],
        ['A = ' + v.Q + ' / ' + v.V + ' = ' + n(A) + ' m².', 'h = ' + n(A) + ' / ' + v.B + ' = ' + n(h) + ' m.', 'L = ' + n(h) + ' × ' + v.V + ' / ' + v.w + ' × ' + v.F + ' = ' + n(L) + ' m.'],
        ['Length against trap width', 'length (m)', 'width (m)', v.B * 0.5, v.B * 2, ['Length'], function (B) { return A / B * v.V / v.w * v.F; }]];
    });
  A('airvent', 'Air vent behind a tunnel gate',
    'When a gate is partly open in a tunnel, the fast jet drags air away with it. If air cannot get in, a partial vacuum forms that shakes the gate and can collapse a steel liner.</p><p>An <b>air vent</b> just downstream supplies the air. The demand grows with the Froude number of the jet.',
    ['Air demand β = Q_air / Q_water = 0.03 (F − 1)^1.06', 'F = V / √(g y)', 'Vent area = Q_air / allowed air speed (about 30 to 45 m/s)'],
    [['V', 'Jet speed under the gate (m/s)', 25], ['y', 'Jet depth (m)', 1], ['b', 'Jet width (m)', 3], ['va', 'Air speed allowed in the vent (m/s)', 40]],
    'Which gate opening needs the most air: small or half?',
    function (v) {
      need(v.y > 0 && v.va > 0, 'Depth and air speed must be above zero.');
      var F = v.V / Math.sqrt(RW * v.y), beta = function (F) { return F > 1 ? 0.03 * Math.pow(F - 1, 1.06) : 0; }, Qw = v.V * v.y * v.b, Qa = beta(F) * Qw, A = Qa / v.va;
      return [[['Froude number', F, ''], ['Water flow', Qw, 'm³/s'], ['Air demand', Qa, 'm³/s'], ['Vent area', A, 'm²'], ['Vent diameter', Math.sqrt(4 * A / PI), 'm']],
        ['F = ' + v.V + ' / √(9.81 × ' + v.y + ') = ' + n(F) + '.', 'β = 0.03 × (F − 1)^1.06 = ' + n(beta(F)) + '.', 'Q_air = β × ' + n(Qw) + ' = ' + n(Qa) + ' m³/s.'],
        ['Air demand against jet speed', 'air (m³/s)', 'speed (m/s)', 5, v.V * 1.5, ['Air'], function (V) { return beta(V / Math.sqrt(RW * v.y)) * V * v.y * v.b; }]];
    });
  A('tailtunnel', 'Capacity of a free-flow tailrace tunnel',
    'Water leaving the turbines often returns to the river through a tunnel that runs <b>partly full</b>, like a covered canal. The air space above must be kept, or surges slam against the roof.</p><p>Designers usually limit the depth to about three quarters of the height at the greatest flow.',
    ['Manning Q = A R^(2/3) √S / n', 'For a D section below the springing line: A = B y, P = B + 2y', 'Keep y within the straight walls in this simple form'],
    [['B', 'Width (m)', 5], ['y', 'Water depth (m)', 2.5], ['S', 'Slope (m per m)', 0.001], ['n', 'Manning n', 0.016]],
    'Double the slope. By what factor does the flow grow?',
    function (v) {
      need(v.B > 0 && v.n > 0, 'Width and n must be above zero.');
      var Q = function (y) { var A = v.B * y, P = +v.B + 2 * y; return A * Math.pow(A / P, 2 / 3) * Math.sqrt(v.S) / v.n; }, A = v.B * v.y;
      return [[['Flow area', A, 'm²'], ['Hydraulic radius', A / (+v.B + 2 * v.y), 'm'], ['Discharge', Q(+v.y), 'm³/s'], ['Speed', A > 0 ? Q(+v.y) / A : 0, 'm/s'], ['Froude number', A > 0 ? Q(+v.y) / A / Math.sqrt(RW * v.y) : 0, '']],
        ['A = ' + n(A) + ' m², P = ' + n(+v.B + 2 * v.y) + ' m.', 'Q = A R^(2/3) √S / n = ' + n(Q(+v.y)) + ' m³/s.'],
        ['Discharge against depth', 'flow (m³/s)', 'depth (m)', 0, v.y * 1.5, ['Discharge'], Q]];
    });
  A('moveblock', 'Loose rock moved along a tunnel floor',
    'Water drags on the floor of a tunnel with a <b>shear stress</b>. If it is strong enough, stones left after construction begin to roll towards the turbine.</p><p>This is why unlined tunnels are cleaned before filling, and why the floor is often concreted where speeds are high.',
    ['τ = γ R S_f, with S_f = V² n² / R^(4/3)', 'Largest stone just moved d = τ / (0.047 (γ_s − γ))', 'Shields value 0.047 for coarse material'],
    [['V', 'Water speed (m/s)', 2], ['R', 'Hydraulic radius (m)', 1.2], ['n', 'Manning n', 0.033], ['Ss', 'Rock specific gravity', 2.7]],
    'How much larger a stone moves at 3 m/s?',
    function (v) {
      need(v.R > 0 && v.Ss > 1, 'Radius must be above zero and rock heavier than water.');
      var d = function (V) { var tau = 1000 * RW * V * V * v.n * v.n / Math.pow(v.R, 1 / 3); return tau / (0.047 * (v.Ss - 1) * 1000 * RW) * 1000; }, tau = 1000 * RW * v.V * v.V * v.n * v.n / Math.pow(v.R, 1 / 3);
      return [[['Shear stress on the floor', tau, 'Pa'], ['Largest stone that moves', d(+v.V), 'mm']],
        ['τ = 1000 × 9.81 × ' + v.V + '² × ' + v.n + '² / ' + v.R + '^(1/3) = ' + n(tau) + ' Pa.', 'd = τ / (0.047 × (' + v.Ss + ' − 1) × 9810) = ' + n(d(+v.V)) + ' mm.'],
        ['Stone size against speed', 'size (mm)', 'speed (m/s)', 0.5, v.V * 2, ['Stone'], d]];
    });
  A('filling', 'Filling a pressure tunnel safely',
    'The first filling is the most dangerous day in a tunnel’s life. Water soaks into the rock and behind linings. Fill or empty too fast and the pressure outside cannot keep pace, and linings burst or collapse.</p><p>Filling is done in steps, with holds to watch leakage and springs.',
    ['Volume V = π D² L / 4', 'Time to fill = V / Q', 'Time set by the pressure limit = pressure head / allowed rise per hour'],
    [['D', 'Diameter (m)', 4], ['L', 'Length (m)', 3000], ['Q', 'Filling flow (m³/s)', 0.5], ['H', 'Final head (m)', 200], ['rate', 'Allowed head rise (m per hour)', 30], ['hold', 'Hours of holding for checks', 48]],
    'Which limit governs for a short, high head tunnel?',
    function (v) {
      need(v.Q > 0 && v.rate > 0, 'Flow and rise rate must be above zero.');
      var t1 = PI * v.D * v.D / 4 * v.L / v.Q / 3600, t2 = v.H / v.rate;
      return [[['Water volume', PI * v.D * v.D / 4 * v.L, 'm³'], ['Time needed by the flow', t1, 'hours'], ['Time needed by the pressure limit', t2, 'hours'], ['Total with holds', Math.max(t1, t2) + +v.hold, 'hours']],
        ['V = π × ' + v.D + '²/4 × ' + v.L + ' = ' + n(PI * v.D * v.D / 4 * v.L) + ' m³.', 'By flow: ' + n(t1) + ' h; by pressure rise: ' + n(t2) + ' h.', 'Take the longer and add ' + v.hold + ' h.'],
        ['Total time against filling flow', 'hours', 'flow (m³/s)', v.Q * 0.4, v.Q * 3, ['Total'], function (Q) { return Math.max(PI * v.D * v.D / 4 * v.L / Q / 3600, t2) + +v.hold; }]];
    });
  A('cycle', 'Drill and blast cycle and advance rate',
    'A drill and blast tunnel moves forward in <b>rounds</b>: drill the holes, charge and blast, ventilate, scale loose rock, muck out, support, then start again. Each metre of progress is earned by this loop.</p><p>Bad rock lengthens the support step, and that usually decides the programme.',
    ['Cycle time = drilling + charging + ventilation + mucking + support + other', 'Advance per round = hole depth × pull efficiency', 'Monthly advance = rounds a day × advance × working days'],
    [['dr', 'Drilling (h)', 2.5], ['ch', 'Charging and blasting (h)', 1.5], ['ven', 'Ventilation and scaling (h)', 1], ['mu', 'Mucking (h)', 3], ['su', 'Support (h)', 3], ['hd', 'Hole depth (m)', 3], ['pe', 'Pull efficiency (%)', 90], ['wh', 'Working hours a day', 22], ['days', 'Working days a month', 26]],
    'Support time triples in a weak zone. What is the advance then?',
    function (v) {
      var T = +v.dr + +v.ch + +v.ven + +v.mu + +v.su; need(T > 0 && v.pe <= 100 && v.wh <= 24, 'Check the times and hours.');
      var adv = v.hd * v.pe / 100, M = function (su) { return v.wh / (T - v.su + su) * adv * v.days; };
      return [[['Cycle time', T, 'hours'], ['Advance per round', adv, 'm'], ['Advance per day', v.wh / T * adv, 'm'], ['Advance per month', M(+v.su), 'm']],
        ['Cycle = ' + n(T) + ' h.', 'Advance per round = ' + v.hd + ' × ' + v.pe + '% = ' + n(adv) + ' m.', 'Per month = ' + v.wh + ' / ' + n(T) + ' × ' + n(adv) + ' × ' + v.days + ' = ' + n(M(+v.su)) + ' m.'],
        ['Monthly advance against support time', 'metres a month', 'support hours', 0.5, v.su * 4 + 2, ['Advance'], M]];
    });
  A('charge', 'Explosive for one blast round',
    'Tunnel blasting needs far more explosive per cubic metre than a quarry, because there is only one free face to break towards. Small tunnels need the most.</p><p>The <b>powder factor</b>, kilograms per cubic metre of solid rock, is the usual planning figure. Only licensed blasters design and handle the real charges.',
    ['Volume per round = face area × advance', 'Explosive = volume × powder factor', 'Holes are often estimated from face area and hole spacing'],
    [['A', 'Face area (m²)', 20], ['adv', 'Advance per round (m)', 2.7], ['pf', 'Powder factor (kg/m³)', 1.8], ['L', 'Tunnel length (m)', 2000]],
    'Why does the powder factor fall as tunnels get bigger?',
    function (v) {
      need(v.adv > 0, 'Advance must be above zero.');
      var V = v.A * v.adv, W = V * v.pf, rounds = v.L / v.adv;
      return [[['Rock per round (solid)', V, 'm³'], ['Explosive per round', W, 'kg'], ['Number of rounds', rounds, ''], ['Explosive for the tunnel', W * rounds / 1000, 'tonnes']],
        ['V = ' + v.A + ' × ' + v.adv + ' = ' + n(V) + ' m³.', 'Explosive = ' + n(V) + ' × ' + v.pf + ' = ' + n(W) + ' kg.', 'Rounds = ' + v.L + ' / ' + v.adv + ' = ' + n(rounds) + '.'],
        ['Explosive against face area', 'tonnes', 'face area (m²)', v.A * 0.5, v.A * 2, ['Total'], function (a) { return a * v.pf * v.L / 1000; }]];
    });
  A('ppv', 'Blast vibration near houses',
    'Each blast shakes the ground, and nearby homes feel it. The usual measure is <b>peak particle velocity</b>, the greatest speed at which the ground moves.</p><p>It rises with the charge fired at one instant and falls with distance. Delay detonators split a large blast into many small ones.',
    ['PPV = K (D / √W)^(−β)  in mm/s', 'D = distance (m), W = largest charge per delay (kg)', 'K and β come from trial blasts on site'],
    [['D', 'Distance to the house (m)', 100], ['W', 'Charge per delay (kg)', 12], ['K', 'Site constant K', 1100], ['b', 'Site exponent β', 1.6], ['lim', 'Limit at the house (mm/s)', 10]],
    'What charge per delay is safe at 50 m?',
    function (v) {
      need(v.D > 0 && v.W > 0 && v.K > 0 && v.b > 0 && v.lim > 0, 'All values must be above zero.');
      var P = function (D) { return v.K * Math.pow(D / Math.sqrt(v.W), -v.b); }, Wmax = Math.pow(v.D / Math.pow(v.K / v.lim, 1 / v.b), 2);
      return [[['Peak particle velocity', P(+v.D), 'mm/s'], ['Largest safe charge per delay', Wmax, 'kg'], ['Within limit?', P(+v.D) <= v.lim ? 'yes' : 'no', '']],
        ['PPV = ' + v.K + ' × (' + v.D + '/√' + v.W + ')^(−' + v.b + ') = ' + n(P(+v.D)) + ' mm/s.', 'For ' + v.lim + ' mm/s the charge may be ' + n(Wmax) + ' kg.'],
        ['Vibration against distance', 'mm/s', 'distance (m)', v.D * 0.4, v.D * 2.5, ['PPV', 'Limit'], function (D) { return [P(D), +v.lim]; }]];
    });
  A('ventil', 'Fresh air at the tunnel face',
    'Inside a tunnel people breathe, diesel engines smoke and every blast leaves poisonous fumes. Fans push fresh air to the face through a large duct.</p><p>The supply is set by whichever need is largest, then increased for leaks along the duct. Never enter after a blast until the air has been tested.',
    ['People: persons × air per person', 'Diesel: engine kW × air per kW', 'Minimum air speed: area × speed', 'Fan = largest need × leakage factor'],
    [['N', 'People underground', 25], ['qp', 'Air per person (m³/min)', 6], ['kW', 'Diesel power working (kW)', 250], ['qd', 'Air per diesel kW (m³/min)', 4], ['A', 'Tunnel area (m²)', 20], ['u', 'Minimum air speed (m/s)', 0.3], ['lk', 'Leakage factor', 1.3]],
    'What changes if mucking is done with electric machines?',
    function (v) {
      var a = v.N * v.qp, b = v.kW * v.qd, c = v.A * v.u * 60, m = Math.max(a, b, c);
      return [[['For people', a, 'm³/min'], ['For diesel engines', b, 'm³/min'], ['For minimum air speed', c, 'm³/min'], ['Fan capacity', m * v.lk, 'm³/min']],
        ['People ' + n(a) + ', diesel ' + n(b) + ', air speed ' + n(c) + ' m³/min.', 'Take the largest, ' + n(m) + ', and multiply by ' + v.lk + '.'],
        ['Fan capacity against diesel power', 'm³/min', 'diesel power (kW)', 0, v.kW * 2, ['Fan'], function (k) { return Math.max(a, k * v.qd, c) * v.lk; }]];
    });
  A('dewater', 'Pumping water out of a tunnel',
    'A tunnel driven downhill collects its own water at the face. Pumps must lift it out, around the clock, and a power cut can flood the works.</p><p>For that reason tunnels are driven uphill wherever possible, so that water drains away by gravity.',
    ['Power P = ρ g Q H / η', 'H = static lift + friction in the pipe', 'Provide standby pumps and power'],
    [['Q', 'Inflow (litres per second)', 40], ['z', 'Height to lift (m)', 60], ['hf', 'Pipe friction (m)', 8], ['eta', 'Pump efficiency', 0.6], ['tar', 'Power cost (US$ per kWh)', 0.12], ['m', 'Months of pumping', 24]],
    'What does driving uphill save over two years?',
    function (v) {
      need(v.eta > 0 && v.eta <= 1, 'Efficiency between 0 and 1.');
      var P = function (Q) { return RW * Q / 1000 * (+v.z + +v.hf) / v.eta; }, E = P(+v.Q) * 730 * v.m;
      return [[['Pump power', P(+v.Q), 'kW'], ['Energy used', E / 1000, 'MWh'], ['Cost of power', E * v.tar, 'US$']],
        ['P = 9.81 × ' + v.Q / 1000 + ' × ' + n(+v.z + +v.hf) + ' / ' + v.eta + ' = ' + n(P(+v.Q)) + ' kW.', 'Energy = P × 730 h × ' + v.m + ' months = ' + n(E / 1000) + ' MWh.'],
        ['Power against inflow', 'kW', 'inflow (litres per second)', 0, v.Q * 3, ['Power'], P]];
    });
  A('faces', 'Adits and the number of faces',
    'A long tunnel driven from its two ends alone can take years. An extra side tunnel, an <b>adit</b>, opens two more working faces in the middle.</p><p>Each adit costs money and time of its own, so planners compare the months saved with the price.',
    ['Time = adit length / rate + (tunnel length / number of faces) / rate', 'Each adit adds two faces', 'Real layouts depend on where the ground allows access'],
    [['L', 'Tunnel length (m)', 8000], ['r', 'Advance per face per month (m)', 100], ['a', 'Number of adits', 2], ['La', 'Length of each adit (m)', 300]],
    'At how many adits does the time stop falling much?',
    function (v) {
      need(v.r > 0 && v.L > 0, 'Length and rate must be above zero.');
      var T = function (a) { return (a > 0 ? v.La / v.r : 0) + v.L / (2 + 2 * a) / v.r; }, a = Math.round(v.a);
      return [[['Working faces', String(2 + 2 * a), ''], ['Time with these adits', T(a), 'months'], ['Time from the two portals only', T(0), 'months'], ['Extra tunnelling for adits', a * v.La, 'm']],
        ['Faces = 2 + 2 × ' + a + ' = ' + (2 + 2 * a) + '.', 'Time = ' + v.La + '/' + v.r + ' + ' + v.L + '/' + (2 + 2 * a) + '/' + v.r + ' = ' + n(T(a)) + ' months.'],
        ['Months against number of adits', 'months', 'adits', 0, 6, ['Time'], function (x) { return T(Math.round(x)); }]];
    });
  A('tbm', 'Tunnel boring machine or drill and blast?',
    'A <b>tunnel boring machine</b> can advance several times faster than blasting and leaves a smooth round bore. But it costs a great deal, takes many months to arrive and assemble, and dislikes sudden changes in geology.</p><p>So it wins on long tunnels and loses on short ones. Nepal’s Bheri Babai diversion tunnel was a well known success for a machine.',
    ['Time = mobilisation + length / monthly advance', 'Crossover length where the two times are equal', 'Cost and geological risk must be weighed as well as time'],
    [['L', 'Tunnel length (m)', 8000], ['m1', 'Drill and blast mobilisation (months)', 3], ['r1', 'Drill and blast advance (m per month)', 100], ['m2', 'TBM delivery and assembly (months)', 14], ['r2', 'TBM advance (m per month)', 450]],
    'What happens to the crossover if the TBM meets a fault and averages 200 m?',
    function (v) {
      need(v.r1 > 0 && v.r2 > 0, 'Advance rates must be above zero.');
      var a = function (L) { return +v.m1 + L / v.r1; }, b = function (L) { return +v.m2 + L / v.r2; }, x = v.r2 > v.r1 ? (v.m2 - v.m1) / (1 / v.r1 - 1 / v.r2) : 0;
      return [[['Drill and blast time', a(+v.L), 'months'], ['TBM time', b(+v.L), 'months'], ['Crossover length', v.r2 > v.r1 ? n(Math.max(0, x)) + ' m' : 'TBM never faster', ''], ['Faster here', a(+v.L) <= b(+v.L) ? 'drill and blast' : 'TBM', '']],
        ['Blasting: ' + v.m1 + ' + ' + v.L + '/' + v.r1 + ' = ' + n(a(+v.L)) + ' months.', 'TBM: ' + v.m2 + ' + ' + v.L + '/' + v.r2 + ' = ' + n(b(+v.L)) + ' months.'],
        ['Time against length', 'months', 'length (m)', 500, v.L * 2, ['Drill and blast', 'TBM'], function (L) { return [a(L), b(L)]; }]];
    });
  A('trucks', 'Trucks needed to clear one round',
    'After each blast the broken rock, the <b>muck</b>, must be cleared before anything else can happen. Too few trucks and the loader waits; too many and they queue in a narrow tunnel.</p><p>Broken rock takes much more space than solid rock, which is the swell factor.',
    ['Loose volume = face area × advance × swell', 'Truck loads = loose volume / truck capacity', 'Trucks = cycle time / loading time (round up)'],
    [['A', 'Face area (m²)', 20], ['adv', 'Advance (m)', 2.7], ['sw', 'Swell factor', 1.6], ['cap', 'Truck capacity (m³)', 8], ['tl', 'Loading time per truck (min)', 6], ['d', 'Haul distance one way (km)', 1.5], ['sp', 'Truck speed (km/h)', 10], ['tip', 'Tipping and turning (min)', 4]],
    'How does the mucking time change when the face is 3 km from the dump?',
    function (v) {
      need(v.cap > 0 && v.tl > 0 && v.sp > 0, 'Capacity, loading time and speed must be above zero.');
      var vol = v.A * v.adv * v.sw, loads = Math.ceil(vol / v.cap - 1e-9), cyc = function (d) { return +v.tl + 2 * d / v.sp * 60 + +v.tip; }, N = Math.ceil(cyc(+v.d) / v.tl - 1e-9);
      return [[['Loose volume', vol, 'm³'], ['Truck loads', String(loads), ''], ['Truck cycle', cyc(+v.d), 'minutes'], ['Trucks needed', String(N), ''], ['Mucking time', (loads * v.tl) / 60, 'hours']],
        ['Volume = ' + n(vol) + ' m³ = ' + loads + ' loads.', 'Cycle = ' + v.tl + ' + 2 × ' + v.d + '/' + v.sp + ' h + ' + v.tip + ' = ' + n(cyc(+v.d)) + ' min.', 'Trucks = cycle / loading = ' + N + '.'],
        ['Trucks against haul distance', 'trucks', 'distance (km)', 0.2, v.d * 3, ['Trucks'], function (d) { return Math.ceil(cyc(d) / v.tl - 1e-9); }]];
    });
  A('risk', 'Tunnel cost and time with uncertain rock',
    'Nobody knows exactly what a tunnel will meet. A good estimate does not give one number; it says how much of each rock class is expected and what each costs.</p><p>Comparing the expected case with a bad case shows the money that should be held in reserve. This is the idea behind a <b>geotechnical baseline report</b>.',
    ['Expected cost = Σ length share × cost per metre × length', 'Expected time = Σ length share × length / advance rate', 'Bad case: shift length into the worst class'],
    [['L', 'Length (m)', 5000], ['p1', 'Good rock share (%)', 50], ['p2', 'Fair rock share (%)', 35], ['c1', 'Cost per m, good (US$)', 2500], ['c2', 'Cost per m, fair (US$)', 4000], ['c3', 'Cost per m, poor (US$)', 8000], ['r1', 'Advance good (m/month)', 130], ['r2', 'Advance fair (m/month)', 80], ['r3', 'Advance poor (m/month)', 30]],
    'What if poor rock is 30 % instead of 15 %?',
    function (v) {
      need(+v.p1 + +v.p2 <= 100 && v.r1 > 0 && v.r2 > 0 && v.r3 > 0, 'Shares must not exceed 100 % and rates must be above zero.');
      var p3 = 100 - v.p1 - v.p2, est = function (w) { var s = (100 - w) / (+v.p1 + +v.p2 || 1), a = v.p1 * s / 100, b = v.p2 * s / 100, c = w / 100; return { c: v.L * (a * v.c1 + b * v.c2 + c * v.c3) / 1e6, t: v.L * (a / v.r1 + b / v.r2 + c / v.r3) }; };
      var base = { c: v.L * (v.p1 * v.c1 + v.p2 * v.c2 + p3 * v.c3) / 1e8, t: v.L * (v.p1 / v.r1 + v.p2 / v.r2 + p3 / v.r3) / 100 }, bad = est(Math.min(100, p3 * 2));
      return [[['Poor rock share', p3, '%'], ['Expected cost', base.c, 'million US$'], ['Expected time', base.t, 'months'], ['Cost if poor rock doubles', bad.c, 'million US$'], ['Time if poor rock doubles', bad.t, 'months']],
        ['Poor share = 100 − ' + v.p1 + ' − ' + v.p2 + ' = ' + n(p3) + ' %.', 'Expected cost = ' + n(base.c) + ' million US$, time = ' + n(base.t) + ' months.', 'Doubling the poor share gives ' + n(bad.c) + ' million and ' + n(bad.t) + ' months.'],
        ['Months against poor rock share', 'months', 'poor rock (%)', 0, 60, ['Time'], function (w) { return est(w).t; }]];
    });
  A('converge', 'Reading tunnel convergence measurements',
    'Pins are fixed in the tunnel wall and the distance between them is measured again and again. This <b>convergence monitoring</b> tells whether the rock is settling down or still on the move.</p><p>Movement that slows day by day is reassuring. Movement that keeps a steady rate, or speeds up, means act now.',
    ['A settling curve: u(t) = u_final (1 − e^(−t/T))', 'From readings at t and 2t: u_final = u₁² / (2u₁ − u₂)', 'Strain = movement / tunnel diameter'],
    [['t', 'Time of first reading (days)', 10], ['u1', 'Convergence at that time (mm)', 20], ['u2', 'Convergence at twice the time (mm)', 30], ['D', 'Tunnel diameter (m)', 5]],
    'What does it mean if the second reading is twice the first?',
    function (v) {
      need(v.t > 0 && v.u1 > 0 && v.u2 > v.u1 && v.D > 0, 'The second reading must be larger than the first.');
      need(v.u2 < 2 * v.u1, 'The movement is not slowing down: this curve cannot be fitted, and the tunnel needs attention.');
      var uf = v.u1 * v.u1 / (2 * v.u1 - v.u2), T = -v.t / Math.log(1 - v.u1 / uf);
      return [[['Expected final convergence', uf, 'mm'], ['Time constant', T, 'days'], ['Movement still to come after 2t', uf - v.u2, 'mm'], ['Final strain', uf / (v.D * 1000) * 100, '%']],
        ['u_final = ' + v.u1 + '² / (2×' + v.u1 + ' − ' + v.u2 + ') = ' + n(uf) + ' mm.', 'T = −t / ln(1 − u₁/u_final) = ' + n(T) + ' days.'],
        ['Fitted movement with time', 'convergence (mm)', 'days', 0, v.t * 6, ['Fitted', 'Final'], function (x) { return [uf * (1 - Math.exp(-x / T)), uf]; }]];
    });
  A('grouthole', 'Contact and consolidation grouting',
    'After concreting, a gap remains at the crown and the rock around is loosened by blasting. <b>Contact grouting</b> fills the gap at low pressure; <b>consolidation grouting</b> then seals and stiffens the rock at higher pressure.</p><p>Holes are drilled in rings along the tunnel. The pressure must never be high enough to damage the lining.',
    ['Rings = length / ring spacing', 'Total drilling = rings × holes per ring × hole depth', 'Consolidation pressure is often about 1.5 to 2 times the water pressure, within lining limits'],
    [['L', 'Length (m)', 1000], ['s', 'Ring spacing (m)', 3], ['N', 'Holes per ring', 6], ['d', 'Hole depth into rock (m)', 4], ['H', 'Water head in tunnel (m)', 60], ['cem', 'Cement take (kg per metre drilled)', 40]],
    'How much drilling is saved by 4 m ring spacing?',
    function (v) {
      need(v.s > 0, 'Ring spacing must be above zero.');
      var rings = Math.floor(v.L / v.s) + 1, drill = rings * v.N * v.d, p = RW * v.H / 1000;
      return [[['Number of rings', String(rings), ''], ['Total drilling', drill, 'm'], ['Cement', drill * v.cem / 1000, 'tonnes'], ['Indicative grouting pressure', (1.5 * p).toFixed(2) + ' to ' + (2 * p).toFixed(2) + ' MPa', '']],
        ['Rings = ' + v.L + ' / ' + v.s + ' + 1 = ' + rings + '.', 'Drilling = ' + rings + ' × ' + v.N + ' × ' + v.d + ' = ' + n(drill) + ' m.', 'Water pressure = ' + n(p) + ' MPa.'],
        ['Drilling against ring spacing', 'metres', 'ring spacing (m)', 1.5, 6, ['Drilling'], function (s) { return (Math.floor(v.L / s) + 1) * v.N * v.d; }]];
    });

  /* ===== penstocks and gates ===== */
  A('allowable', 'Choosing the allowable steel stress',
    'Steel has two numbers on its certificate: the <b>yield</b> stress, where it starts to stretch for good, and the <b>tensile</b> strength, where it breaks. The design stress sits well below both.</p><p>Codes set the divisors, and allow a higher stress for rare events than for daily service. Use the factors of the code your project follows.',
    ['Basic stress S = smaller of yield / f_y and tensile / f_u', 'Condition stress = S × factor for that load case', 'Then multiply by the weld joint efficiency'],
    [['fy', 'Yield strength (MPa)', 355], ['fu', 'Tensile strength (MPa)', 490], ['ny', 'Divisor on yield', 1.5], ['nu', 'Divisor on tensile', 2.4], ['k', 'Load case', 1, [[1, 'Normal operation (×1.0)'], [1.5, 'Emergency (×1.5)'], [1.33, 'Test pressure (×1.33)']]], ['E', 'Weld joint efficiency', 0.9]],
    'A stronger steel raises the tensile strength. Does the design stress always rise?',
    function (v) {
      need(v.ny > 0 && v.nu > 0 && v.E <= 1, 'Divisors above zero and efficiency up to 1.');
      var S = Math.min(v.fy / v.ny, v.fu / v.nu);
      return [[['From yield', v.fy / v.ny, 'MPa'], ['From tensile', v.fu / v.nu, 'MPa'], ['Basic allowable stress', S, 'MPa'], ['Design stress for this case', S * v.k * v.E, 'MPa']],
        ['Yield: ' + v.fy + '/' + v.ny + ' = ' + n(v.fy / v.ny) + '; tensile: ' + v.fu + '/' + v.nu + ' = ' + n(v.fu / v.nu) + '.', 'S = ' + n(S) + ' MPa.', 'Design = S × ' + v.k + ' × ' + v.E + ' = ' + n(S * v.k * v.E) + ' MPa.'],
        ['Design stress against yield strength', 'stress (MPa)', 'yield (MPa)', 235, 700, ['Design stress'], function (f) { return Math.min(f / v.ny, v.fu / v.nu) * v.k * v.E; }]];
    });
  A('thrustblock', 'Thrust block bearing on soil',
    'A buried pipe under pressure tries to push apart at every bend. A <b>thrust block</b> of concrete spreads that push onto the undisturbed soil behind it.</p><p>The block works only if it bears against firm, natural ground. Backfill behind it will simply give way.',
    ['Thrust T = 2 P A sin(θ/2)', 'Bearing area = T × SF / soil bearing capacity', 'A = pipe cross-section'],
    [['P', 'Design pressure (kPa)', 1200], ['D', 'Outside diameter (m)', 0.6], ['th', 'Bend angle (degrees)', 45], ['q', 'Safe horizontal soil bearing (kPa)', 150], ['SF', 'Safety factor', 1.5]],
    'Which is worse, a 90° bend or a dead end?',
    function (v) {
      need(v.q > 0 && v.th <= 180, 'Bearing must be above zero and angle up to 180.');
      var A0 = PI * v.D * v.D / 4, T = function (th) { return 2 * v.P * A0 * Math.sin(rad(th) / 2); }, a = T(+v.th) * v.SF / v.q;
      return [[['Thrust at the bend', T(+v.th), 'kN'], ['Thrust at a dead end', v.P * A0, 'kN'], ['Bearing area needed', a, 'm²'], ['Block face if twice as wide as high', Math.sqrt(a / 2).toFixed(2) + ' m high × ' + Math.sqrt(2 * a).toFixed(2) + ' m wide', '']],
        ['A = ' + n(A0) + ' m².', 'T = 2 × ' + v.P + ' × ' + n(A0) + ' × sin(' + v.th + '/2) = ' + n(T(+v.th)) + ' kN.', 'Area = ' + n(T(+v.th)) + ' × ' + v.SF + ' / ' + v.q + ' = ' + n(a) + ' m².'],
        ['Thrust against bend angle', 'thrust (kN)', 'angle (degrees)', 0, 90, ['Thrust'], T]];
    });
  A('reducer', 'Thrust at a reducer',
    'Where a pipe narrows, the pressure acts on the sloping wall with no matching force on the other side. The pipe is pushed towards the small end.</p><p>Reducers are placed beside anchor blocks or bifurcations so that this force has somewhere to go.',
    ['T = P (A₁ − A₂) (static pressure)', 'Momentum adds a small part: ρ Q (V₂ − V₁)', 'A₁ is the larger area'],
    [['P', 'Pressure (kPa)', 2000], ['D1', 'Large diameter (m)', 2], ['D2', 'Small diameter (m)', 1.4], ['Q', 'Flow (m³/s)', 8]],
    'Why is the momentum part so small compared with the pressure part?',
    function (v) {
      need(v.D1 >= v.D2 && v.D2 > 0, 'The first diameter is the larger one.');
      var A1 = PI * v.D1 * v.D1 / 4, A2 = PI * v.D2 * v.D2 / 4, Tp = v.P * (A1 - A2), Tm = v.Q * (v.Q / A2 - v.Q / A1);
      return [[['Pressure thrust', Tp, 'kN'], ['Momentum part', Tm, 'kN'], ['Speed before and after', (v.Q / A1).toFixed(2) + ' and ' + (v.Q / A2).toFixed(2) + ' m/s', '']],
        ['T = ' + v.P + ' × (' + n(A1) + ' − ' + n(A2) + ') = ' + n(Tp) + ' kN.', 'Momentum ρQΔV = ' + n(Tm) + ' kN.'],
        ['Thrust against small diameter', 'thrust (kN)', 'small diameter (m)', v.D1 * 0.4, v.D1, ['Pressure thrust'], function (d) { return v.P * (A1 - PI * d * d / 4); }]];
    });
  A('restrain', 'Length of restrained joints at a bend',
    'Instead of a concrete block, the joints near a bend can be locked so that a length of pipe works together. Friction between that buried pipe and the soil resists the thrust.</p><p>The method needs well compacted backfill, and the locked length must be marked so that nobody later cuts into it without care.',
    ['Required restrained length each side L = SF × P A tan(θ/2) / F', 'F = friction resistance of soil per metre of pipe', 'For small pipes, add soil bearing as well'],
    [['P', 'Pressure (kPa)', 1200], ['D', 'Diameter (m)', 0.6], ['th', 'Bend angle (degrees)', 45], ['F', 'Friction resistance per metre of pipe (kN/m)', 15], ['SF', 'Safety factor', 1.5]],
    'What happens to the length if the trench floods and friction halves?',
    function (v) {
      need(v.F > 0 && v.th < 180, 'Friction must be above zero and angle below 180.');
      var A0 = PI * v.D * v.D / 4, L = function (th) { return v.SF * v.P * A0 * Math.tan(rad(th) / 2) / v.F; };
      return [[['Restrained length each side', L(+v.th), 'm'], ['Pressure force along the pipe', v.P * A0, 'kN']],
        ['PA = ' + n(v.P * A0) + ' kN.', 'L = ' + v.SF + ' × ' + n(v.P * A0) + ' × tan(' + v.th + '/2) / ' + v.F + ' = ' + n(L(+v.th)) + ' m.'],
        ['Length against bend angle', 'length (m)', 'angle (degrees)', 0, 90, ['Restrained length'], L]];
    });
  A('wye', 'Head loss at a Y branch (bifurcation)',
    'One penstock often splits to feed two turbines. The splitting piece, a <b>bifurcation</b> or wye, is a difficult shape: it must be strong, and it disturbs the flow.</p><p>Its loss coefficient depends on angle and shape and comes from charts or model tests. A smooth, narrow angle loses least.',
    ['Loss h = K V² / 2g (V in the main pipe)', 'Branch flow = total / 2 for equal units', 'Power lost = ρ g Q h'],
    [['Q', 'Total flow (m³/s)', 20], ['D', 'Main diameter (m)', 2.4], ['d', 'Branch diameter (m)', 1.7], ['K', 'Loss coefficient', 0.25], ['h', 'Hours a year', 5000], ['t', 'Value of energy (US$/kWh)', 0.07]],
    'Is it worth paying more for a better shape with K = 0.15?',
    function (v) {
      need(v.D > 0 && v.d > 0, 'Diameters must be above zero.');
      var V = v.Q / (PI * v.D * v.D / 4), hl = function (K) { return K * V * V / (2 * RW); }, E = function (K) { return RW * v.Q * hl(K) * 0.88 * v.h; };
      return [[['Speed in main pipe', V, 'm/s'], ['Speed in each branch', v.Q / 2 / (PI * v.d * v.d / 4), 'm/s'], ['Head lost', hl(+v.K), 'm'], ['Energy lost a year', E(+v.K) / 1000, 'MWh'], ['Money lost a year', E(+v.K) * v.t, 'US$']],
        ['V = ' + n(V) + ' m/s.', 'h = ' + v.K + ' × ' + n(V) + '² / 19.62 = ' + n(hl(+v.K)) + ' m.', 'Energy = 9.81 Q h × 0.88 × ' + v.h + ' h.'],
        ['Yearly loss against coefficient', 'US$ a year', 'K', 0.05, 0.8, ['Money lost'], function (K) { return E(K) * v.t; }]];
    });
  A('manhole', 'Reinforcing an opening in a penstock',
    'Cutting a manhole or branch into a pipe removes steel that was carrying hoop tension. That steel must be put back beside the hole, as a thicker collar or plate.</p><p>The simple <b>area replacement</b> rule: add at least as much cross-section as was taken away.',
    ['Required area A = d × t_required', 'Spare wall thickness also counts: (t − t_required) × d', 'Collar width about half the hole diameter each side'],
    [['d', 'Opening diameter (mm)', 600], ['tr', 'Thickness required by pressure (mm)', 14], ['t', 'Actual wall thickness (mm)', 16], ['tc', 'Collar plate thickness (mm)', 16]],
    'Make the shell 20 mm thick. Is a collar still needed?',
    function (v) {
      need(v.d > 0 && v.tc > 0 && v.t >= v.tr, 'The wall must be at least the required thickness.');
      var need_ = v.d * v.tr, spare = (v.t - v.tr) * v.d, rest = Math.max(0, need_ - spare);
      return [[['Area removed', need_ / 100, 'cm²'], ['Spare in the shell', spare / 100, 'cm²'], ['Collar area needed', rest / 100, 'cm²'], ['Collar width each side of the hole', rest / v.tc / 2, 'mm']],
        ['Removed = ' + v.d + ' × ' + v.tr + ' = ' + n(need_) + ' mm².', 'Spare = (' + v.t + ' − ' + v.tr + ') × ' + v.d + ' = ' + n(spare) + ' mm².', 'Collar width = ' + n(rest) + ' / ' + v.tc + ' / 2.'],
        ['Collar width against shell thickness', 'width each side (mm)', 'shell thickness (mm)', v.tr, v.tr * 2, ['Width'], function (t) { return Math.max(0, need_ - (t - v.tr) * v.d) / v.tc / 2; }]];
    });
  A('bolts2', 'Bolts for a penstock flange or manhole cover',
    'A manhole cover or flanged valve is held by a circle of bolts that must resist the whole pressure force and still keep the seal tight.</p><p>Bolts are pre-tightened, evenly and in a cross pattern. A leak often comes from uneven tightening, not from weak bolts.',
    ['Force F = p π d² / 4', 'Bolts N = F × factor / (bolt area × allowable stress), round up to a multiple of 4', 'd = seal diameter'],
    [['p', 'Pressure (MPa)', 2], ['d', 'Seal diameter (mm)', 650], ['M', 'Bolt stress area (mm²; M24 = 353, M30 = 561)', 353], ['s', 'Allowable bolt stress (MPa)', 160], ['f', 'Factor for gasket seating', 1.3]],
    'How many M30 bolts would replace the M24 ones?',
    function (v) {
      need(v.M > 0 && v.s > 0, 'Bolt area and stress must be above zero.');
      var F = v.p * PI * v.d * v.d / 4 / 1000, N = function (p) { return 4 * Math.ceil(p * PI * v.d * v.d / 4 * v.f / (v.M * v.s) / 4 - 1e-9); };
      return [[['Pressure force on the cover', F, 'kN'], ['Capacity of one bolt', v.M * v.s / 1000, 'kN'], ['Bolts to use', String(N(+v.p)), '']],
        ['F = ' + v.p + ' × π × ' + v.d + '² / 4 = ' + n(F) + ' kN.', 'One bolt = ' + n(v.M * v.s / 1000) + ' kN.', 'N = F × ' + v.f + ' / bolt, rounded up to a multiple of 4 = ' + N(+v.p) + '.'],
        ['Bolts against pressure', 'number of bolts', 'pressure (MPa)', 0.2, v.p * 2, ['Bolts'], N]];
    });
  A('pierfric', 'Friction forces on piers and the anchor',
    'As an exposed penstock warms and cools, it slides over its support piers. Each sliding point resists, and these friction forces add up along the pipe and arrive at the anchor block.</p><p>Low friction bearings, such as steel on a greased plate or rubber, cut the load sharply.',
    ['Force per pier = μ × W × L_s cos θ', 'W = weight of pipe and water per metre, L_s = pier spacing', 'Anchor receives the sum of all piers in that length'],
    [['w', 'Weight of pipe and water (kN/m)', 10], ['Ls', 'Pier spacing (m)', 6], ['n', 'Number of piers', 15], ['mu', 'Friction coefficient', 0.25], ['th', 'Pipe slope (degrees)', 30]],
    'What if the piers have bearings with μ = 0.1?',
    function (v) {
      need(v.th < 90, 'Slope below 90 degrees.');
      var f = function (mu) { return mu * v.w * v.Ls * Math.cos(rad(v.th)); };
      return [[['Vertical-plane load on each pier', v.w * v.Ls * Math.cos(rad(v.th)), 'kN'], ['Friction at each pier', f(+v.mu), 'kN'], ['Total on the anchor', f(+v.mu) * v.n, 'kN'], ['Weight component down the slope', v.w * v.Ls * v.n * Math.sin(rad(v.th)), 'kN']],
        ['Load per pier = ' + v.w + ' × ' + v.Ls + ' × cos ' + v.th + '° = ' + n(v.w * v.Ls * Math.cos(rad(v.th))) + ' kN.', 'Friction = μ × that = ' + n(f(+v.mu)) + ' kN.', 'Times ' + v.n + ' piers = ' + n(f(+v.mu) * v.n) + ' kN.'],
        ['Anchor load against friction', 'force (kN)', 'friction coefficient', 0.05, 0.5, ['Total friction'], function (mu) { return f(mu) * v.n; }]];
    });
  A('stiffring', 'Stiffener rings against outside pressure',
    'A thin liner can be made far stronger against buckling by welding <b>rings</b> around it. The rings break the long tube into short drums that are much harder to crumple.</p><p>Closer rings mean a thinner shell but more welding, so there is a best spacing to find.',
    ['Windenburg–Trilling: p_cr = 2.42 E (t/D)^2.5 / [(1 − ν²)^0.75 (L/D − 0.45 √(t/D))]', 'L = ring spacing', 'The rings themselves must also be checked'],
    [['D', 'Diameter (m)', 2.5], ['t', 'Shell thickness (mm)', 16], ['L', 'Ring spacing (m)', 2], ['p', 'Outside pressure (MPa)', 0.5], ['SF', 'Safety factor', 1.5]],
    'Halve the ring spacing. Does the strength double?',
    function (v) {
      need(v.D > 0 && v.t > 0 && v.L > 0 && v.SF >= 1, 'Sizes must be above zero.');
      var td = v.t / 1000 / v.D, f = function (L) { var den = L / v.D - 0.45 * Math.sqrt(td); return den > 0 ? 2.42 * 200000 * Math.pow(td, 2.5) / (Math.pow(0.91, 0.75) * den) : 0; };
      need(f(+v.L) > 0, 'The ring spacing is too small for this formula.');
      return [[['Buckling pressure with rings', f(+v.L), 'MPa'], ['Safety factor', v.p > 0 ? f(+v.L) / v.p : 0, ''], ['Buckling pressure without rings', 2 * 200000 / 0.91 * Math.pow(td, 3), 'MPa']],
        ['t/D = ' + td.toFixed(5) + '.', 'p_cr = ' + n(f(+v.L)) + ' MPa with rings every ' + v.L + ' m.', 'Compare with ' + v.SF + ' × ' + v.p + ' MPa.'],
        ['Strength against ring spacing', 'pressure (MPa)', 'spacing (m)', v.L * 0.4, v.L * 3, ['Buckling', 'Needed'], function (L) { return [f(L), v.SF * v.p]; }],
        ok(f(+v.L) >= v.SF * v.p, '✅ Safe with these rings.', '⚠ Bring the rings closer or thicken the shell.')];
    });
  A('airvalve', 'Air valve size for draining a penstock',
    'When a penstock is drained, or bursts, water leaves and air must take its place. If it cannot, the pressure inside drops and the pipe can be crushed by the atmosphere.</p><p>An <b>air valve</b> or vent pipe at the top lets air in. It must be sized for the fastest draining that can happen.',
    ['Air flow needed = water outflow', 'Orifice: Q = C A √(2 Δp / ρ_air)', 'Keep Δp small (for example 10 to 30 kPa) within the pipe’s buckling strength'],
    [['Q', 'Water outflow (m³/s)', 5], ['dp', 'Allowed pressure drop (kPa)', 15], ['C', 'Orifice coefficient', 0.6], ['rho', 'Air density (kg/m³)', 1.1]],
    'Why must vents be protected from freezing?',
    function (v) {
      need(v.dp > 0 && v.C > 0 && v.rho > 0, 'Pressure drop, coefficient and density must be above zero.');
      var d = function (Q) { return Math.sqrt(4 * Q / (v.C * Math.sqrt(2 * v.dp * 1000 / v.rho)) / PI); }, V = v.C * Math.sqrt(2 * v.dp * 1000 / v.rho);
      return [[['Air speed through the valve', V, 'm/s'], ['Opening area', v.Q / V, 'm²'], ['Opening diameter', d(+v.Q) * 1000, 'mm']],
        ['Effective speed = ' + v.C + ' × √(2 × ' + v.dp * 1000 + ' / ' + v.rho + ') = ' + n(V) + ' m/s.', 'A = ' + v.Q + ' / ' + n(V) + ' = ' + n(v.Q / V) + ' m².', 'd = ' + n(d(+v.Q) * 1000) + ' mm.'],
        ['Vent size against outflow', 'diameter (mm)', 'outflow (m³/s)', v.Q * 0.2, v.Q * 3, ['Diameter'], function (Q) { return d(Q) * 1000; }],
        'At higher pressure drops air becomes compressible and this simple formula overstates the flow.'];
    });
  A('fillpipe', 'Filling a penstock through the bypass',
    'An empty penstock must be filled slowly through a small <b>bypass valve</b>. A rush of water traps air, and the air can burst out violently or cause a sharp water hammer when the column meets a closed valve.</p><p>Operators follow a written filling time and watch the joints.',
    ['Volume = π D² L / 4', 'Time = volume / filling flow', 'Keep the filling speed in the pipe low, often below about 0.3 m/s'],
    [['D', 'Diameter (m)', 1.8], ['L', 'Length (m)', 900], ['Vf', 'Filling speed allowed (m/s)', 0.2]],
    'How long would filling take at half the speed?',
    function (v) {
      need(v.D > 0 && v.Vf > 0, 'Diameter and speed must be above zero.');
      var A0 = PI * v.D * v.D / 4;
      return [[['Water volume', A0 * v.L, 'm³'], ['Filling flow', A0 * v.Vf, 'm³/s'], ['Filling time', v.L / v.Vf / 60, 'minutes']],
        ['V = π × ' + v.D + '²/4 × ' + v.L + ' = ' + n(A0 * v.L) + ' m³.', 'Q = area × speed = ' + n(A0 * v.Vf) + ' m³/s.', 'Time = ' + v.L + ' / ' + v.Vf + ' s = ' + n(v.L / v.Vf / 60) + ' minutes.'],
        ['Filling time against speed', 'minutes', 'speed (m/s)', 0.05, v.Vf * 3, ['Time'], function (s) { return v.L / s / 60; }]];
    });
  A('closetime', 'Safe valve closing time',
    'Close a valve suddenly and the moving water column slams into it: <b>water hammer</b>. Close it slowly and the pressure rise is modest.</p><p>A simple estimate, good when the closure is much slower than the time for a pressure wave to go and return, treats the water as a rigid column.',
    ['Rigid column rise ΔH = L V / (g T) (uniform slowing)', 'Michaud’s upper value for linear valve closure ΔH = 2 L V / (g T)', 'Valid when T is well above 2L/a'],
    [['L', 'Penstock length (m)', 800], ['V', 'Water speed (m/s)', 4], ['T', 'Closing time (s)', 20], ['H', 'Static head (m)', 250], ['a', 'Wave speed (m/s)', 1000]],
    'How long must closure be to keep the rise under 20 % of the static head?',
    function (v) {
      need(v.T > 0 && v.H > 0 && v.a > 0, 'Time, head and wave speed must be above zero.');
      var f = function (T) { return 2 * v.L * v.V / (RW * T); };
      return [[['Wave return time 2L/a', 2 * v.L / v.a, 's'], ['Pressure rise (Michaud)', f(+v.T), 'm'], ['As a share of static head', f(+v.T) / v.H * 100, '%'], ['Closing time for a 20 % rise', 2 * v.L * v.V / (RW * 0.2 * v.H), 's']],
        ['2L/a = ' + n(2 * v.L / v.a) + ' s.', 'ΔH = 2 × ' + v.L + ' × ' + v.V + ' / (9.81 × ' + v.T + ') = ' + n(f(+v.T)) + ' m.'],
        ['Rise against closing time', 'head rise (m)', 'closing time (s)', Math.max(2 * v.L / v.a, v.T * 0.3), v.T * 2.5, ['Rise'], f],
        ok(v.T <= 2 * v.L / v.a, '⚠ This is a rapid closure: the estimate does not apply; use Joukowsky.', 'Slow closure: the estimate applies.')];
    });
  A('wavespeed', 'Pressure wave speed and Joukowsky rise',
    'A pressure wave in a pipe travels more slowly than sound in open water, because the pipe wall stretches. A thin or plastic pipe is “soft” and slows the wave a great deal.</p><p>Joukowsky showed in 1898 that a sudden stop raises the head by the wave speed times the lost velocity, divided by g.',
    ['a = √( (K/ρ) / (1 + K D / (E t)) )', 'ΔH = a ΔV / g', 'K water ≈ 2.1 GPa; E steel 200, ductile iron 170, GRP 20, HDPE about 1 GPa'],
    [['D', 'Diameter (m)', 1], ['t', 'Wall thickness (mm)', 12], ['E', 'Pipe material', 200, [[200, 'Steel'], [170, 'Ductile iron'], [20, 'GRP'], [1, 'HDPE']]], ['dV', 'Velocity suddenly stopped (m/s)', 3]],
    'Why can a plastic pipe suffer less water hammer than steel?',
    function (v) {
      need(v.D > 0 && v.t > 0, 'Sizes must be above zero.');
      var a = function (t) { return Math.sqrt(2.1e9 / 1000 / (1 + 2.1 * v.D / (v.E * t / 1000))); };
      return [[['Wave speed', a(+v.t), 'm/s'], ['Head rise if stopped suddenly', a(+v.t) * v.dV / RW, 'm'], ['Pressure rise', a(+v.t) * v.dV / 1000, 'MPa']],
        ['K D / (E t) = ' + n(2.1 * v.D / (v.E * v.t / 1000)) + '.', 'a = √(2.1×10⁶ / (1 + that)) = ' + n(a(+v.t)) + ' m/s.', 'ΔH = a × ' + v.dV + ' / 9.81 = ' + n(a(+v.t) * v.dV / RW) + ' m.'],
        ['Wave speed against thickness', 'm/s', 'thickness (mm)', v.t * 0.4, v.t * 3, ['Wave speed'], a]];
    });
  A('corrosion', 'Corrosion and remaining life of a penstock',
    'Old penstocks thin from rust outside and sand wear inside. Inspectors measure the wall with ultrasound and compare it with what the pressure needs.</p><p>From two readings years apart comes the rate of loss, and from that the years left. Repainting and relining slow the clock.',
    ['Rate = (old thickness − new thickness) / years', 'Required t = p D / (2 σ η)', 'Remaining life = (present − required) / rate'],
    [['t0', 'Earlier thickness (mm)', 16], ['t1', 'Present thickness (mm)', 14.5], ['yr', 'Years between readings', 15], ['p', 'Design pressure (MPa)', 2], ['D', 'Diameter (m)', 1.5], ['s', 'Allowable stress (MPa)', 140], ['E', 'Weld efficiency', 0.9]],
    'What does a new coating that halves the rate do to the life?',
    function (v) {
      need(v.yr > 0 && v.t0 >= v.t1 && v.s > 0 && v.E > 0, 'The earlier reading must be the thicker one.');
      var rate = (v.t0 - v.t1) / v.yr, tr = v.p * v.D * 1000 / (2 * v.s * v.E), left = rate > 0 ? Math.max(0, (v.t1 - tr) / rate) : null;
      return [[['Rate of loss', rate, 'mm a year'], ['Thickness required', tr, 'mm'], ['Margin left', v.t1 - tr, 'mm'], ['Years remaining', left === null ? 'no loss measured' : n(left), '']],
        ['Rate = (' + v.t0 + ' − ' + v.t1 + ') / ' + v.yr + ' = ' + n(rate) + ' mm/year.', 'Required t = ' + n(tr) + ' mm.', 'Life = (' + v.t1 + ' − ' + n(tr) + ') / rate.'],
        ['Thickness in years to come', 'mm', 'years from now', 0, 40, ['Wall', 'Required'], function (y) { return [Math.max(0, v.t1 - rate * y), tr]; }],
        ok(v.t1 < tr, '⚠ Already thinner than required: reduce pressure and repair.', '')];
    });
  A('hdpe', 'Pressure rating of HDPE pipe',
    'Small hydro in the hills often uses black <b>HDPE</b> pipe: light, flexible, welded by heat and carried up slopes by hand. Its wall is described by the SDR, diameter divided by thickness.</p><p>Plastic weakens with temperature and time, so the rating includes a design factor.',
    ['PN (bar) = 20 × MRS / (C × (SDR − 1))', 'MRS = long-term strength (PE80: 8 MPa, PE100: 10 MPa)', 'C ≥ 1.25 design factor; SDR = D / t'],
    [['mrs', 'Material', 10, [[8, 'PE80'], [10, 'PE100']]], ['sdr', 'SDR', 17], ['C', 'Design factor', 1.25], ['D', 'Outside diameter (mm)', 315], ['H', 'Static head on the pipe (m)', 60], ['s', 'Surge allowance (%)', 20]],
    'Which SDR do you need for 100 m of head?',
    function (v) {
      need(v.sdr > 2 && v.C >= 1, 'SDR above 2 and factor at least 1.');
      var PN = function (s) { return 20 * v.mrs / (v.C * (s - 1)); }, req = v.H * (1 + v.s / 100) * 0.0981;
      return [[['Wall thickness', v.D / v.sdr, 'mm'], ['Pressure rating', PN(+v.sdr), 'bar'], ['Pressure with surge', req, 'bar'], ['Verdict', PN(+v.sdr) >= req ? 'suitable' : 'too weak', '']],
        ['PN = 20 × ' + v.mrs + ' / (' + v.C + ' × (' + v.sdr + ' − 1)) = ' + n(PN(+v.sdr)) + ' bar.', 'Demand = ' + v.H + ' m × ' + n(1 + v.s / 100) + ' = ' + n(req) + ' bar.'],
        ['Rating against SDR', 'bar', 'SDR', 7, 33, ['Rating', 'Demand'], function (s) { return [PN(s), req]; }]];
    });
  A('stoplog', 'Stoplog beam for maintenance closure',
    '<b>Stoplogs</b> are beams dropped into slots to close an opening so that a gate can be repaired. The lowest one carries the most water pressure and sets the size.</p><p>Each is a simple beam spanning the opening, checked for bending and for sag, since a bent log leaks.',
    ['Load per metre w = ρ g H × h', 'Moment M = w L² / 8', 'Section modulus needed Z = M / σ'],
    [['H', 'Water depth to the middle of the log (m)', 6], ['h', 'Height of one log (m)', 0.5], ['L', 'Span (m)', 4], ['s', 'Allowable bending stress (MPa)', 120]],
    'Why are logs near the surface made the same size anyway?',
    function (v) {
      need(v.s > 0, 'Stress must be above zero.');
      var w = RW * v.H * v.h, M = w * v.L * v.L / 8;
      return [[['Load on the log', w, 'kN per m'], ['Bending moment', M, 'kN·m'], ['Section modulus needed', M / v.s * 1000, 'cm³'], ['Load on each end', w * v.L / 2, 'kN']],
        ['w = 9.81 × ' + v.H + ' × ' + v.h + ' = ' + n(w) + ' kN/m.', 'M = ' + n(w) + ' × ' + v.L + '² / 8 = ' + n(M) + ' kN·m.', 'Z = M / σ = ' + n(M / v.s * 1000) + ' cm³.'],
        ['Section needed against span', 'cm³', 'span (m)', 1, v.L * 2, ['Z'], function (L) { return w * L * L / 8 / v.s * 1000; }]];
    });
  A('girders', 'Spacing the girders of a vertical gate',
    'Water pressure grows with depth, so horizontal girders spread evenly would leave the bottom one overloaded. Instead they are placed <b>closer near the bottom</b>, so that each carries the same share.</p><p>Then all girders can be made from the same section, which is cheaper to build.',
    ['Divide the pressure triangle into n equal areas: depth of division k = H √(k/n)', 'Girder depth (centroid of part k) y_k = (2H / (3√n)) [k^1.5 − (k−1)^1.5]', 'Load on each = ρ g H² b / (2n)'],
    [['H', 'Water depth on the gate (m)', 6], ['b', 'Gate width (m)', 5], ['nn', 'Number of girders', 4]],
    'How does the load on each girder change with five girders?',
    function (v) {
      var N = Math.round(v.nn); need(N >= 2 && N <= 8 && v.H > 0 && v.b > 0, 'Choose 2 to 8 girders.');
      var y = function (k) { return 2 * v.H / (3 * Math.sqrt(N)) * (Math.pow(k, 1.5) - Math.pow(k - 1, 1.5)); }, out = [], i;
      for (i = 1; i <= N; i++) out.push(['Depth of girder ' + i, y(i), 'm']);
      out.push(['Load on each girder', RW * v.H * v.H * v.b / (2 * N), 'kN']);
      return [out, ['Total force = ½ × 9.81 × ' + v.H + '² × ' + v.b + ' = ' + n(0.5 * RW * v.H * v.H * v.b) + ' kN.', 'Share per girder = total / ' + N + '.', 'Depths from the formula for y_k; the top girder is at ' + n(y(1)) + ' m.'],
        ['Girder depths', 'depth (m)', 'girder number', 1, N, ['Depth'], function (k) { return y(k); }]];
    });
  A('skinplate', 'Skin plate thickness of a gate',
    'The <b>skin plate</b> is the steel face of a gate that touches the water. It spans between stiffeners in small rectangular panels, each bending like a little floor slab.</p><p>Halving the stiffener spacing lets the plate be half as thick, at the price of more welding.',
    ['Panel stress σ = k p a² / t², so t = a √(k p / σ)', 'a = shorter side of the panel, k ≈ 0.5 for edges held', 'Add a corrosion allowance'],
    [['H', 'Water head at the panel (m)', 8], ['a', 'Shorter panel side (mm)', 500], ['k', 'Panel coefficient k', 0.5], ['s', 'Allowable stress (MPa)', 120], ['c', 'Corrosion allowance (mm)', 1.5]],
    'What spacing lets a 10 mm plate work?',
    function (v) {
      need(v.s > 0 && v.k > 0, 'Stress and coefficient must be above zero.');
      var p = RW * v.H / 1000, t = function (a) { return a * Math.sqrt(v.k * p / v.s); };
      return [[['Water pressure', p * 1000, 'kPa'], ['Thickness for stress', t(+v.a), 'mm'], ['Thickness to use', Math.ceil(t(+v.a) + +v.c), 'mm']],
        ['p = ' + n(p * 1000) + ' kPa.', 't = ' + v.a + ' × √(' + v.k + ' × ' + n(p) + ' / ' + v.s + ') = ' + n(t(+v.a)) + ' mm.', 'Add ' + v.c + ' mm and round up.'],
        ['Thickness against panel size', 'mm', 'panel side (mm)', v.a * 0.5, v.a * 2, ['Thickness'], function (a) { return t(a) + +v.c; }]];
    });
  A('wheel', 'Wheel loads on a fixed wheel gate',
    'A large vertical gate rides on <b>wheels</b> in slots, so that it can be moved under full water pressure with little friction. The water force is shared among the wheels and then passed into the concrete through steel tracks.</p><p>Wheels are placed at depths chosen so that each takes a similar load.',
    ['Total force F = ½ ρ g b (h₂² − h₁²)', 'Load per wheel = F / number of wheels × unevenness factor', 'Rolling resistance ≈ F × 2(f + μ r) / D'],
    [['b', 'Gate width (m)', 6], ['h1', 'Water depth at gate top (m)', 4], ['h2', 'Water depth at gate bottom (m)', 10], ['N', 'Number of wheels', 8], ['u', 'Unevenness factor', 1.2], ['D', 'Wheel diameter (mm)', 600], ['f', 'Rolling friction arm f (mm)', 1], ['mu', 'Bearing friction', 0.015], ['r', 'Bearing radius (mm)', 75]],
    'What is the advantage over sliding pads?',
    function (v) {
      need(v.N >= 2 && v.h2 > v.h1 && v.D > 0, 'At least two wheels, and the bottom deeper than the top.');
      var F = 0.5 * RW * v.b * (v.h2 * v.h2 - v.h1 * v.h1), Fr = F * 2 * (+v.f + v.mu * v.r) / v.D;
      return [[['Water force on the gate', F, 'kN'], ['Design load per wheel', F / v.N * v.u, 'kN'], ['Rolling resistance while moving', Fr, 'kN'], ['Friction if it slid on bronze (0.3)', 0.3 * F, 'kN']],
        ['F = ½ × 9.81 × ' + v.b + ' × (' + v.h2 + '² − ' + v.h1 + '²) = ' + n(F) + ' kN.', 'Per wheel = F/' + v.N + ' × ' + v.u + ' = ' + n(F / v.N * v.u) + ' kN.', 'Rolling = F × 2(' + v.f + ' + ' + v.mu + ' × ' + v.r + ')/' + v.D + ' = ' + n(Fr) + ' kN.'],
        ['Load per wheel against number', 'kN', 'wheels', 4, 16, ['Load'], function (N) { return F / N * v.u; }]];
    });
  A('hoistpower', 'Hoist motor power for a gate',
    'The hoist must overcome the gate’s weight, friction and sometimes the <b>downpull</b> of water rushing under its lip. Motor size then follows from how fast the gate should move.</p><p>Spillway gates need a second source of power, a diesel set or hand drive, because floods and power cuts arrive together.',
    ['Lifting force F = weight + friction + downpull + seal drag', 'Power = F × speed / efficiency', 'Gate travel time = lift height / speed'],
    [['W', 'Gate weight (tonnes)', 25], ['fr', 'Friction (kN)', 180], ['dp', 'Downpull and seals (kN)', 90], ['v', 'Lifting speed (m per minute)', 0.3], ['eta', 'Mechanical efficiency', 0.6], ['h', 'Lift height (m)', 6]],
    'What motor would be needed to open twice as fast?',
    function (v) {
      need(v.eta > 0 && v.eta <= 1 && v.v > 0, 'Efficiency between 0 and 1 and speed above zero.');
      var F = v.W * 9.81 + +v.fr + +v.dp, P = function (s) { return F * s / 60 / v.eta; };
      return [[['Lifting force', F, 'kN'], ['Motor power', P(+v.v), 'kW'], ['Time to open fully', v.h / v.v, 'minutes']],
        ['F = ' + v.W + ' × 9.81 + ' + v.fr + ' + ' + v.dp + ' = ' + n(F) + ' kN.', 'P = F × ' + v.v + '/60 / ' + v.eta + ' = ' + n(P(+v.v)) + ' kW.', 'Time = ' + v.h + ' / ' + v.v + ' minutes.'],
        ['Power against speed', 'kW', 'speed (m/min)', 0.05, v.v * 3, ['Power'], P]];
    });

  /* ===== powerhouse, canals, rivers and the environment (lessons 143 to 162) ===== */
  function manningDepth(Q, b, z, S, nn) {
    var lo = 0, hi = 60, i, y, A, P, q;
    for (i = 0; i < 80; i++) {
      y = (lo + hi) / 2; A = (b + z * y) * y; P = b + 2 * y * Math.sqrt(1 + z * z); q = A * Math.pow(A / P, 2 / 3) * Math.sqrt(S) / nn;
      if (q > Q) hi = y; else lo = y;
    }
    return (lo + hi) / 2;
  }
  function trapProps(y, b, z) { var A = (b + z * y) * y; return { A: A, T: b + 2 * z * y }; }

  A('crane', 'Powerhouse crane: capacity and hoist motor',
    'One overhead crane lifts every heavy part of the machines, once during erection and again at every overhaul. Its size is set by the <b>heaviest single lift</b>, usually the generator rotor with its shaft, or sometimes the main transformer or the turbine runner.</p><p>The hook, the lifting beam and a margin go on top of that weight. Then the next standard crane size is chosen, and the hoist motor is sized from the weight and the hoisting speed.',
    ['Lifted load = heaviest part + lifting beam and hook', 'Rating = load × (1 + margin), then the next standard size', 'Hoist power P = F v / η, with F = rating × g'],
    [['m', 'Heaviest part to lift (tonnes)', 110], ['beam', 'Lifting beam and hook (tonnes)', 8], ['mar', 'Margin on the load (%)', 10], ['v', 'Hoisting speed (m per minute)', 1.5], ['eff', 'Hoist efficiency (%)', 85], ['h', 'Lifting height (m)', 22]],
    'Use a rotor that is 30 tonnes heavier. Does the crane move up one standard size?',
    function (v) {
      need(v.eff > 0 && v.eff <= 100 && v.v > 0, 'Efficiency must be above 0 and at most 100, and the speed above 0.');
      var load = +v.m + +v.beam, rating = load * (1 + v.mar / 100), std = [10, 16, 20, 25, 32, 40, 50, 63, 80, 100, 125, 160, 200, 250, 320, 400, 500], pick = std[std.length - 1], i;
      for (i = 0; i < std.length; i++) if (std[i] >= rating) { pick = std[i]; break; }
      var F = rating * RW, P = function (sp) { return F * (sp / 60) / (v.eff / 100); };
      return [[['Lifted load', load, 't'], ['Rating with margin', rating, 't'], ['Standard crane to choose', pick, 't'], ['Hoist motor power', P(+v.v), 'kW'], ['Time for one lift', v.h / v.v, 'min']],
        ['Load = ' + v.m + ' + ' + v.beam + ' = ' + n(load) + ' t.', 'With margin: ' + n(load) + ' × ' + n(1 + v.mar / 100) + ' = ' + n(rating) + ' t.', 'Force = ' + n(rating) + ' × 9.81 = ' + n(F) + ' kN.', 'P = ' + n(F) + ' × ' + n(v.v / 60) + ' / ' + n(v.eff / 100) + ' = ' + n(P(+v.v)) + ' kW.'],
        ['Hoist power against speed', 'power (kW)', 'speed (m per minute)', 0.5, 5, ['Power'], P],
        rating > 500 ? '⚠ Above 500 t: use two cranes working together, or lighter shipping pieces.' : ''];
    });

  A('floorlevel', 'Powerhouse floor level above the flood',
    'A powerhouse floor must stay dry in the worst flood. The tailwater at the powerhouse is simply the <b>river level</b> for that flood, so the first job is to find the depth of the river in the design flood.</p><p>For a prepared channel, <b>Manning’s equation</b> gives the depth. The floor goes above the flood level by a safety margin, because debris, waves and an uncertain flood estimate can all push the water higher.',
    ['Q = (1/n) A R^(2/3) S^(1/2), solved for the depth y', 'Flood level = river bed + y', 'Floor level = flood level + safety margin'],
    [['Q', 'Design flood at the powerhouse (m³/s)', 900], ['b', 'River bottom width (m)', 25], ['z', 'Side slope (horizontal per 1 vertical)', 2], ['S', 'River slope (m per m)', 0.004], ['n', 'Manning n', 0.04], ['bed', 'River bed level at the powerhouse (m)', 1000], ['fb', 'Safety margin (m)', 1.5]],
    'Raise the flood by 20 %. How far does the floor have to rise?',
    function (v) {
      need(v.Q > 0 && v.b > 0 && v.S > 0 && v.n > 0, 'Flood, width, slope and n must all be above zero.');
      var y = manningDepth(v.Q, v.b, +v.z, v.S, v.n), t = trapProps(y, +v.b, +v.z), V = v.Q / t.A, Fr = V / Math.sqrt(RW * t.A / t.T);
      return [[['Flood depth', y, 'm'], ['Flood water level', +v.bed + y, 'm'], ['Water speed', V, 'm/s'], ['Froude number', Fr, ''], ['Powerhouse floor level', +v.bed + y + +v.fb, 'm']],
        ['Solve Q = (1/n) A R^(2/3) √S for y by trial: y = ' + n(y) + ' m.', 'A = ' + n(t.A) + ' m², V = ' + n(V) + ' m/s.', 'Flood level = ' + v.bed + ' + ' + n(y) + ' = ' + n(+v.bed + y) + ' m.', 'Floor = flood level + ' + v.fb + ' m = ' + n(+v.bed + y + +v.fb) + ' m.'],
        ['Flood level against flood size', 'flood level (m)', 'flood (m³/s)', v.Q * 0.2, v.Q * 1.6, ['Level'], function (q) { return +v.bed + manningDepth(q, +v.b, +v.z, v.S, v.n); }],
        Fr > 1 ? '⚠ The flow is supercritical here. Use a river-model level instead of this simple estimate.' : 'Rivers bring boulders and logs: keep the margin generous.'];
    });

  A('tw', 'Water starting time and governor stability',
    'When the gate opens, the water in the tunnel and penstock must be <b>speeded up</b>, and that takes time. The <b>water starting time</b> T_w is the time a head H would take to accelerate the water to its normal speed. A long waterway has a large T_w.</p><p>The turbine governor must work against this delay, and against the <b>mechanical starting time</b> T_m of the spinning machine. A governor is hard to keep stable if T_w is large compared with T_m. A surge tank cuts the water column that matters.',
    ['T_w = Σ (L V) / (g H)', 'With a surge tank only the penstock below it counts', 'Rule of thumb: T_w below about 3 s, and T_m at least 3 × T_w'],
    [['Q', 'Flow (m³/s)', 30], ['H', 'Net head (m)', 250], ['L1', 'Tunnel length (m)', 3000], ['A1', 'Tunnel area (m²)', 15.9], ['L2', 'Penstock length (m)', 800], ['A2', 'Penstock area (m²)', 8], ['st', 'Surge tank between them (1 = yes, 0 = no)', 1], ['Tm', 'Mechanical starting time T_m (s)', 7]],
    'Remove the surge tank (0). What happens to T_w and to the governor?',
    function (v) {
      need(v.H > 0 && v.A1 > 0 && v.A2 > 0 && v.Tm > 0, 'Head, areas and T_m must be above zero.');
      var V1 = v.Q / v.A1, V2 = v.Q / v.A2, Tw = function (L1) { return ((+v.st === 1 ? 0 : L1 * V1) + v.L2 * V2) / (RW * v.H); }, tw = Tw(+v.L1);
      return [[['Speed in the tunnel', V1, 'm/s'], ['Speed in the penstock', V2, 'm/s'], ['Water starting time T_w', tw, 's'], ['Ratio T_m / T_w', v.Tm / tw, '']],
        ['V₁ = ' + n(+v.Q) + ' / ' + n(+v.A1) + ' = ' + n(V1) + ' m/s; V₂ = ' + n(V2) + ' m/s.', 'T_w = ' + (+v.st === 1 ? '' : n(v.L1 * V1) + ' + ') + n(v.L2 * V2) + ' / (9.81 × ' + v.H + ') = ' + n(tw) + ' s.', 'T_m / T_w = ' + n(v.Tm / tw) + '.'],
        ['Water starting time against tunnel length', 'T_w (s)', 'tunnel length (m)', 0, v.L1 * 2 || 1000, ['T_w'], function (L) { return Tw(L); }],
        ok(tw <= 3 && v.Tm >= 3 * tw, '✅ Within the usual rule of thumb: the governor should be stable.', '⚠ T_w is large or T_m is small: add a surge tank, a heavier flywheel or a slower governor setting.')];
    });

  A('speedrise', 'Flywheel effect and speed rise on load rejection',
    'If the grid trips, the generator suddenly loses its load while the water is still pushing the runner. The machine <b>speeds up</b> until the gates close. The heavier the rotating parts, the less the speed rises.</p><p>The rotating mass is described by its inertia, or by the flywheel effect GD². Designers keep the speed rise below a limit, often about 40 to 45 %, to protect the generator.',
    ['Inertia J = GD² / 4 and ω = 2πN / 60', 'Inertia constant H = J ω² / (2 P)', '(n_max / n)² = 1 + T_c / (2H)  for a straight-line gate closing'],
    [['P', 'Rated output (MW)', 50], ['N', 'Speed (rpm)', 300], ['GD2', 'Flywheel effect GD² of generator and turbine (t·m²)', 1300], ['Tc', 'Gate closing time (s)', 8], ['lim', 'Speed rise allowed (%)', 40]],
    'Close the gates twice as fast. How much does the speed rise fall, and what gets worse?',
    function (v) {
      need(v.P > 0 && v.N > 0 && v.GD2 > 0 && v.Tc > 0, 'Output, speed, GD² and the closing time must be above zero.');
      var w = 2 * PI * v.N / 60, J = v.GD2 * 1000 / 4, Hc = J * w * w / (2 * v.P * 1e6), rise = function (Tc) { return (Math.sqrt(1 + Tc / (2 * Hc)) - 1) * 100; },
          need_ = 2 * v.P * 1e6 / (w * w) * (v.Tc / (2 * (Math.pow(1 + v.lim / 100, 2) - 1))) * 4 / 1000;
      return [[['Inertia constant H', Hc, 's'], ['Speed rise', rise(+v.Tc), '%'], ['Highest speed', v.N * (1 + rise(+v.Tc) / 100), 'rpm'], ['GD² needed for the limit', need_, 't·m²']],
        ['J = ' + v.GD2 + ' × 1000 / 4 = ' + n(J) + ' kg·m², ω = ' + n(w) + ' rad/s.', 'H = J ω² / (2P) = ' + n(Hc) + ' s.', 'n_max / n = √(1 + ' + v.Tc + ' / (2 × ' + n(Hc) + ')) = ' + n(1 + rise(+v.Tc) / 100) + '.'],
        ['Speed rise against closing time', 'speed rise (%)', 'closing time (s)', 1, 20, ['Speed rise'], rise],
        ok(rise(+v.Tc) <= v.lim, '✅ The speed rise is within the limit.', '⚠ Too high: add flywheel mass, close the gates faster, or use a deflector (Pelton). Faster closing raises the water-hammer pressure.')];
    });

  A('vent', 'Powerhouse ventilation and cooling air',
    'Generators, transformers and pumps turn some of their power into heat, and an underground or closed powerhouse has nowhere to put it. <b>Moving air</b> carries the heat away. The more heat, and the smaller the temperature rise you allow, the more air is needed.</p><p>Air changes per hour tell you whether the hall is being refreshed enough for the people working in it.',
    ['Air flow Q = heat / (ρ c_p ΔT)', 'ρ = 1.2 kg/m³ and c_p = 1.005 kJ/(kg·K)', 'Fan power = Q Δp / η'],
    [['G', 'Generator and exciter losses (kW)', 600], ['O', 'Other heat: transformers, pumps, lights (kW)', 150], ['dT', 'Allowed air temperature rise (°C)', 8], ['Vol', 'Volume of the hall (m³)', 12000], ['dp', 'Fan pressure (Pa)', 400], ['eff', 'Fan efficiency (%)', 60]],
    'Allow a 4 °C rise instead of 8 °C. What happens to the air flow and the fan power?',
    function (v) {
      need(v.dT > 0 && v.eff > 0 && v.Vol > 0, 'The temperature rise, efficiency and volume must be above zero.');
      var Q = function (dT) { return (+v.G + +v.O) / (1.2 * 1.005 * dT); }, q = Q(+v.dT);
      return [[['Total heat to remove', +v.G + +v.O, 'kW'], ['Air flow needed', q, 'm³/s'], ['Air changes per hour', q * 3600 / v.Vol, '1/h'], ['Fan power', q * v.dp / (v.eff / 100) / 1000, 'kW']],
        ['Heat = ' + v.G + ' + ' + v.O + ' = ' + n(+v.G + +v.O) + ' kW.', 'Q = ' + n(+v.G + +v.O) + ' / (1.2 × 1.005 × ' + v.dT + ') = ' + n(q) + ' m³/s.', 'Changes per hour = ' + n(q) + ' × 3600 / ' + v.Vol + ' = ' + n(q * 3600 / v.Vol) + '.'],
        ['Air flow against the allowed temperature rise', 'air flow (m³/s)', 'temperature rise (°C)', 3, 15, ['Air flow'], Q],
        'Add fresh air for the people working underground, and ducts to carry smoke out in a fire.'];
    });

  A('sump', 'Drainage sump and pumps for an underground powerhouse',
    'An underground powerhouse always has water seeping in through the rock and leaking from seals. A <b>sump</b> collects it and pumps lift it out. The sump must be big enough that a pump does not start and stop too often, and the pump must be bigger than the inflow.</p><p>A pump cycles: it rests while the sump fills, then runs while it empties.',
    ['Fill time = V / Q_in', 'Empty time = V / (Q_pump − Q_in)', 'Starts per hour = 3600 / (fill + empty)', 'Pump power = ρ g Q H / η'],
    [['Qin', 'Water coming in (L/s)', 35], ['V', 'Sump volume between start and stop levels (m³)', 50], ['Qp', 'One pump (L/s)', 60], ['lift', 'Height to lift (m)', 28], ['hf', 'Friction loss in the pipe (m)', 4], ['eff', 'Pump efficiency (%)', 65]],
    'Halve the sump volume. What happens to the number of pump starts per hour?',
    function (v) {
      need(v.Qin > 0 && v.V > 0 && v.eff > 0, 'The inflow, the volume and the efficiency must be above zero.');
      need(v.Qp > v.Qin, 'The pump (' + v.Qp + ' L/s) must be bigger than the inflow (' + v.Qin + ' L/s).');
      var cyc = function (V) { var f = V * 1000 / v.Qin, e = V * 1000 / (v.Qp - v.Qin); return { f: f, e: e, s: 3600 / (f + e) }; }, c = cyc(+v.V);
      return [[['Time to fill', c.f / 60, 'min'], ['Time to empty', c.e / 60, 'min'], ['Pump starts per hour', c.s, '1/h'], ['Share of time pumping', c.e / (c.f + c.e) * 100, '%'], ['Pump power', RW * (v.Qp / 1000) * (+v.lift + +v.hf) / (v.eff / 100), 'kW']],
        ['Fill = ' + v.V + ' × 1000 / ' + v.Qin + ' = ' + n(c.f) + ' s.', 'Empty = ' + v.V + ' × 1000 / (' + v.Qp + ' − ' + v.Qin + ') = ' + n(c.e) + ' s.', 'Starts per hour = 3600 / ' + n(c.f + c.e) + ' = ' + n(c.s) + '.'],
        ['Starts per hour against sump volume', 'starts per hour', 'sump volume (m³)', 10, 200, ['Starts'], function (V) { return cyc(V).s; }],
        ok(c.s <= 8, '✅ Not too many starts (motors usually allow 6 to 10 per hour).', '⚠ Too many starts: enlarge the sump or choose a pump closer to the inflow. Always add a standby pump.')];
    });

  A('trafo', 'Transformer size and losses',
    'A step-up transformer raises the generator voltage to the line voltage. It is chosen from the plant output and power factor, then rounded <b>up to a standard size</b>. Every transformer wastes a little energy all the time (the core, or no-load loss) and more when it is loaded (the winding, or load loss).</p><p>Over a long life those losses cost real money, so a slightly larger, more efficient unit can pay back.',
    ['S = P / power factor, plus a margin', 'Losses = P₀ + P_k x², with x = load / rating', 'Efficiency = output / (output + losses)'],
    [['P', 'Plant output (MW)', 50], ['pf', 'Power factor', 0.9], ['mar', 'Margin on the size (%)', 5], ['P0', 'No-load loss (kW)', 35], ['Pk', 'Load loss at full rating (kW)', 170], ['hr', 'Hours per year at this output', 6500], ['price', 'Value of one kWh', 8]],
    'Choose a transformer one size larger with the same losses. Is the annual loss smaller or larger?',
    function (v) {
      need(v.pf > 0 && v.pf <= 1, 'The power factor must be above 0 and at most 1.');
      var S = v.P / v.pf * (1 + v.mar / 100), std = [5, 6.3, 8, 10, 12.5, 16, 20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200], pick = std[std.length - 1], i;
      for (i = 0; i < std.length; i++) if (std[i] >= S) { pick = std[i]; break; }
      function lossAt(x) { return +v.P0 + v.Pk * x * x; }
      var x = (v.P / v.pf) / pick, L = lossAt(x), eff = v.P * 1000 / (v.P * 1000 + L) * 100, E = (v.P0 * 8760 + v.Pk * x * x * v.hr) / 1000;
      return [[['MVA needed', S, 'MVA'], ['Standard size', pick, 'MVA'], ['Loading at full output', x * 100, '%'], ['Losses at full output', L, 'kW'], ['Efficiency', eff, '%'], ['Energy lost in a year', E, 'MWh'], ['Value of the lost energy', E * 1000 * v.price, '']],
        ['S = ' + v.P + ' / ' + v.pf + ' × ' + n(1 + v.mar / 100) + ' = ' + n(S) + ' MVA, so choose ' + pick + ' MVA.', 'x = ' + n(v.P / v.pf) + ' / ' + pick + ' = ' + n(x) + '.', 'Losses = ' + v.P0 + ' + ' + v.Pk + ' × ' + n(x * x) + ' = ' + n(L) + ' kW.', 'Annual energy = (' + v.P0 + ' × 8760 + ' + v.Pk + ' × ' + n(x * x) + ' × ' + v.hr + ') / 1000 = ' + n(E) + ' MWh.'],
        ['Losses against loading', 'losses (kW)', 'loading (fraction of rating)', 0.2, 1.1, ['Losses'], lossAt]];
    });

  A('canal', 'Lined canal: best section, speed and freeboard',
    'A headrace canal carries the water along the hillside. A trapezoid section has a <b>best hydraulic shape</b>: for a given slope and roughness it carries the most water for the least digging and lining. In that shape the hydraulic radius is half the depth.</p><p>The water speed must stay below what the lining can bear, and a freeboard above the water keeps waves and a flood surge inside.',
    ['Best section: b = 2y(√(1+m²) − m), R = y/2', 'A = y²(2√(1+m²) − m)', 'y = [ Q n 2^(2/3) / ((2√(1+m²) − m) √S) ]^(3/8)', 'Freeboard from the discharge table of the Nepal design guideline'],
    [['Q', 'Flow (m³/s)', 6], ['m', 'Side slope (horizontal per 1 vertical)', 1], ['n', 'Manning n of the lining', 0.015], ['S', 'Bed slope (m per m)', 0.0005], ['fc', 'Concrete cube strength (kg/cm²)', 210]],
    'Double the bed slope. Does the canal become shallower or deeper, and is the speed still allowed?',
    function (v) {
      need(v.Q > 0 && v.n > 0 && v.S > 0, 'The flow, n and the slope must be above zero.');
      var k = 2 * Math.sqrt(1 + v.m * v.m) - v.m, y = function (S) { return Math.pow(v.Q * v.n * Math.pow(2, 2 / 3) / (k * Math.sqrt(S)), 3 / 8); }, yy = y(+v.S), b = 2 * yy * (Math.sqrt(1 + v.m * v.m) - v.m), A_ = k * yy * yy, V = v.Q / A_,
          lim = v.fc >= 210 ? 7.4 : v.fc >= 170 ? 6.6 : v.fc >= 130 ? 5.8 : v.fc >= 110 ? 4.4 : 3.8, bins = [0.1, 0.5, 1.0, 1.5, 2.0, 3.0, 5.0, 10.0, 30.0], fbt = [0.10, 0.15, 0.15, 0.20, 0.20, 0.25, 0.30, 0.35, 0.45, 0.50], j = 0;
      while (j < bins.length && v.Q > bins[j]) j++;
      var Fr = V / Math.sqrt(RW * A_ / (b + 2 * v.m * yy));
      return [[['Water depth', yy, 'm'], ['Bottom width', b, 'm'], ['Water speed', V, 'm/s'], ['Speed allowed by the lining', lim, 'm/s'], ['Froude number', Fr, ''], ['Freeboard (guideline table)', fbt[j], 'm'], ['Lined depth', yy + fbt[j], 'm']],
        ['k = 2√(1 + ' + v.m + '²) − ' + v.m + ' = ' + n(k) + '.', 'y = [' + v.Q + ' × ' + v.n + ' × 1.587 / (' + n(k) + ' × √' + v.S + ')]^(3/8) = ' + n(yy) + ' m.', 'b = ' + n(b) + ' m, A = ' + n(A_) + ' m², V = ' + n(V) + ' m/s.'],
        ['Depth against bed slope', 'depth (m)', 'bed slope (m per m)', 0.0002, 0.003, ['Depth'], y],
        ok(V <= lim && Fr < 0.8, '✅ The speed is allowed and the flow is calm.', '⚠ The speed is above what the lining allows, or the flow is too fast. Flatten the slope or use a stronger lining.')];
    });

  A('siphon', 'Inverted siphon: head lost under a stream',
    'Where a canal meets a gully, it can dip under it through a <b>pressure pipe</b> and come up on the other side. The pipe is an inverted siphon. It is cheaper than a bridge, but water must be lost to push through it.</p><p>The loss is the friction along the pipe plus small losses at the entrance, the bends and the exit. The canal level on the far side must be lower by that amount.',
    ['D = √(4Q / (π V))', 'Head loss h = (K_in + K_bends + K_out + f L / D) V² / 2g', 'Keep V about 1.5 to 3 m/s so that silt does not settle'],
    [['Q', 'Flow (m³/s)', 4], ['V', 'Chosen water speed (m/s)', 2.2], ['L', 'Pipe length (m)', 120], ['f', 'Friction factor f', 0.02], ['Kin', 'Entrance loss coefficient', 0.5], ['Kb', 'Bend loss coefficients, total', 0.4], ['Ko', 'Exit loss coefficient', 1]],
    'Pick a higher speed of 3 m/s. How much smaller is the pipe and how much more head is lost?',
    function (v) {
      need(v.Q > 0 && v.V > 0 && v.L >= 0, 'The flow, the speed and the length must be valid.');
      function d(V) { return Math.sqrt(4 * v.Q / (PI * V)); }
      function h(V) { var D = d(V); return (+v.Kin + +v.Kb + +v.Ko + v.f * v.L / D) * V * V / (2 * RW); }
      var D = d(+v.V);
      return [[['Pipe diameter', D, 'm'], ['Velocity head', v.V * v.V / (2 * RW), 'm'], ['Friction loss', v.f * v.L / D * v.V * v.V / (2 * RW), 'm'], ['Total head loss', h(+v.V), 'm']],
        ['D = √(4 × ' + v.Q + ' / (π × ' + v.V + ')) = ' + n(D) + ' m.', 'Velocity head = ' + n(v.V * v.V / (2 * RW)) + ' m.', 'Loss = (' + n(+v.Kin + +v.Kb + +v.Ko) + ' + ' + n(v.f * v.L / D) + ') × ' + n(v.V * v.V / (2 * RW)) + ' = ' + n(h(+v.V)) + ' m.'],
        ['Head loss against chosen speed', 'head loss (m)', 'speed (m/s)', 1, 4, ['Head loss'], h]];
    });

  A('sluice', 'Sluice gate discharge: free and submerged',
    'A sluice gate lets water pass under a raised leaf. Just beyond the gate the jet <b>contracts</b> to about 0.6 of the opening. If the water downstream is low, the jet shoots out freely. If the tailwater is deep, it drowns the jet and the flow drops.</p><p>The same simple formula, with the correct head, covers both cases and gives the discharge for any opening.',
    ['Free: Q = C_d b a √(2 g y₁),  C_d = C_c / √(1 + C_c a / y₁),  C_c = 0.61', 'Contracted depth y_c = C_c a; the jump needs y₂ = (y_c/2)(√(1+8F²) − 1)', 'Submerged when the tailwater y₃ is above y₂: use head (y₁ − y₃)'],
    [['y1', 'Water depth upstream (m)', 3], ['a', 'Gate opening (m)', 0.5], ['b', 'Gate width (m)', 2], ['y3', 'Water depth downstream (m, 0 if free)', 0.8]],
    'Raise the tailwater to 2.2 m. By how much does the discharge fall?',
    function (v) {
      need(v.y1 > 0 && v.a > 0 && v.b > 0 && v.a < v.y1, 'The opening must be smaller than the upstream depth.');
      var Cc = 0.61, Cd = function (a) { return Cc / Math.sqrt(1 + Cc * a / v.y1); }, free = function (a) { return Cd(a) * v.b * a * Math.sqrt(2 * RW * v.y1); }, Qf = free(+v.a),
          yc = Cc * v.a, Vc = Qf / (v.b * yc), F = Vc / Math.sqrt(RW * yc), y2 = yc / 2 * (Math.sqrt(1 + 8 * F * F) - 1), sub = v.y3 > y2 && v.y3 < v.y1, Qs = Cd(+v.a) * v.b * v.a * Math.sqrt(2 * RW * Math.max(v.y1 - v.y3, 0));
      return [[['Free-flow discharge', Qf, 'm³/s'], ['Contracted depth', yc, 'm'], ['Froude number at the contraction', F, ''], ['Depth needed to drown the jet', y2, 'm'], ['Discharge to use', sub ? Qs : Qf, 'm³/s']],
        ['C_d = 0.61 / √(1 + 0.61 × ' + v.a + ' / ' + v.y1 + ') = ' + n(Cd(+v.a)) + '.', 'Q free = ' + n(Cd(+v.a)) + ' × ' + v.b + ' × ' + v.a + ' × √(2 × 9.81 × ' + v.y1 + ') = ' + n(Qf) + ' m³/s.', 'Jump depth y₂ = ' + n(y2) + ' m; tailwater ' + v.y3 + ' m is ' + (sub ? 'above it, so the gate is submerged: Q = ' + n(Qs) + ' m³/s.' : 'not above it, so the flow is free.')],
        ['Free discharge against gate opening', 'discharge (m³/s)', 'opening (m)', 0.05, Math.max(v.y1 * 0.8, 0.1), ['Discharge'], free],
        'The submerged formula is approximate. For a design, use model tests or the gate maker’s discharge curves.'];
    });

  A('flushbasin', 'Flushing a settling basin',
    'A settling basin fills with sand, and it must be flushed. Flushing opens a gate at the bottom, and the fast water scours the sand out through a <b>flushing channel</b>. The sand leaves as a thick slurry.</p><p>If the flushing water carries a small share of sand by volume, the sand and the water used can be counted from just that share. Flushing is quick, but it uses water, and that water is not available for power.',
    ['Time to flush T = V_s / (c Q_f)', 'Water used = Q_f T', 'Speed in the channel from Manning’s equation'],
    [['Vs', 'Sand to flush (m³)', 30], ['Qf', 'Flushing discharge (m³/s)', 0.8], ['c', 'Sand share in the flushing water (% by volume)', 8], ['b', 'Flushing channel width (m)', 0.6], ['S', 'Channel slope (m per m)', 0.03], ['n', 'Manning n', 0.015], ['Q', 'Plant flow (m³/s)', 0.45]],
    'Double the flushing discharge. Is the flush shorter, and how much more water does it use?',
    function (v) {
      need(v.Vs > 0 && v.Qf > 0 && v.c > 0 && v.c <= 50 && v.b > 0 && v.S > 0 && v.n > 0, 'Check the inputs; the sand share must be between 0 and 50 %.');
      function yN(Q) { var lo = 0, hi = 10, y, i; for (i = 0; i < 80; i++) { y = (lo + hi) / 2; var q = v.b * y * Math.pow(v.b * y / (v.b + 2 * y), 2 / 3) * Math.sqrt(v.S) / v.n; if (q > Q) hi = y; else lo = y; } return (lo + hi) / 2; }
      var T = v.Vs / (v.c / 100 * v.Qf), y = yN(+v.Qf), V = v.Qf / (v.b * y), W = v.Qf * T;
      return [[['Flushing time', T / 60, 'min'], ['Water used', W, 'm³'], ['Water per m³ of sand', W / v.Vs, 'm³/m³'], ['Depth in the flushing channel', y, 'm'], ['Speed in the flushing channel', V, 'm/s'], ['Flushing flow compared with plant flow', v.Qf / v.Q * 100, '%']],
        ['T = ' + v.Vs + ' / (' + v.c / 100 + ' × ' + v.Qf + ') = ' + n(T) + ' s = ' + n(T / 60) + ' min.', 'Water = ' + v.Qf + ' × ' + n(T) + ' = ' + n(W) + ' m³.', 'Manning in the channel: y = ' + n(y) + ' m, V = ' + n(V) + ' m/s.'],
        ['Flushing time against flushing discharge', 'time (min)', 'discharge (m³/s)', v.Qf * 0.3, v.Qf * 3, ['Time'], function (q) { return v.Vs / (v.c / 100 * q) / 60; }],
        ok(V >= 2.5, '✅ The channel is fast enough to carry coarse sand and gravel out.', '⚠ The speed is low. A steeper channel or a larger discharge scours better.')];
    });

  A('diversion', 'River diversion tunnel and cofferdam',
    'To build a dam in the river bed, the river must be sent around. A <b>diversion tunnel</b> carries it past the site, and a <b>cofferdam</b> holds back the water so the dam foundation stays dry. The cofferdam must be high enough for the flood you choose to design for, often the 10-year or 20-year flood.</p><p>For a short, full tunnel the water behaves like flow in a pipe: the head is spent on the entrance, the friction and the exit speed.',
    ['V = (Q / N) / A', 'Head above the outlet axis H = (1 + K_e + f L / D) V² / 2g', 'Cofferdam crest = outlet invert + D/2 + H + freeboard'],
    [['Q', 'Diversion flood (m³/s)', 450], ['D', 'Tunnel diameter (m)', 7], ['L', 'Tunnel length (m)', 450], ['f', 'Friction factor f', 0.02], ['Ke', 'Entrance loss coefficient', 0.5], ['N', 'Number of tunnels', 1], ['zo', 'Outlet invert level (m)', 1000], ['fb', 'Freeboard on the cofferdam (m)', 2]],
    'Use a tunnel 1 m wider. How much lower can the cofferdam be?',
    function (v) {
      need(v.Q > 0 && v.D > 0 && v.L > 0 && v.N >= 1, 'Check the inputs; at least one tunnel.');
      function H(Q) { var V = Q / v.N / (PI * v.D * v.D / 4); return (1 + +v.Ke + v.f * v.L / v.D) * V * V / (2 * RW); }
      var V = v.Q / v.N / (PI * v.D * v.D / 4), h = H(+v.Q), up = +v.zo + v.D / 2 + h;
      return [[['Speed in the tunnel', V, 'm/s'], ['Head needed above the outlet axis', h, 'm'], ['Upstream flood level', up, 'm'], ['Cofferdam crest level', up + +v.fb, 'm'], ['Cofferdam height above the outlet invert', up + +v.fb - v.zo, 'm']],
        ['A = π × ' + v.D + '² / 4 = ' + n(PI * v.D * v.D / 4) + ' m², V = ' + n(V) + ' m/s.', 'H = (1 + ' + v.Ke + ' + ' + v.f + ' × ' + v.L + ' / ' + v.D + ') × ' + n(V * V / (2 * RW)) + ' = ' + n(h) + ' m.', 'Crest = ' + v.zo + ' + ' + n(v.D / 2) + ' + ' + n(h) + ' + ' + v.fb + ' = ' + n(up + +v.fb) + ' m.'],
        ['Head needed against diversion flood', 'head (m)', 'flood (m³/s)', v.Q * 0.2, v.Q * 1.5, ['Head'], H],
        h < v.D ? '⚠ The head is small, so the tunnel may not run full. Check it as open-channel flow.' : 'The tunnel flows full. A larger tunnel costs more, but a lower cofferdam saves money. Compare both.'];
    });

  A('earthdam', 'Earth dam: crest width, slopes and volume',
    'An earth dam is a big heap of soil with gentle slopes. Its crest must be wide enough for a road and for safe working, and its slopes must be flat enough for the soil to stand. A rule of thumb gives the crest width from the height.</p><p>The volume of fill sets the cost, and it grows <b>roughly with the square of the height</b>: a dam twice as high needs about four times the soil.',
    ['Crest width W = H / 5 + 3 m (rule of thumb)', 'Base width = W + (z_u + z_d) H', 'Section area = H (W + (z_u + z_d) H / 2)', 'Volume ≈ section area × crest length × valley factor'],
    [['H', 'Dam height (m)', 35], ['zu', 'Upstream slope (horizontal per 1 vertical)', 3], ['zd', 'Downstream slope (horizontal per 1 vertical)', 2.5], ['L', 'Crest length (m)', 400], ['vf', 'Valley shape factor (0.3 to 0.6)', 0.45]],
    'Raise the dam by 10 m. By what factor does the volume grow?',
    function (v) {
      need(v.H > 0 && v.L > 0 && v.vf > 0 && v.vf <= 1, 'The height, the length and a valley factor between 0 and 1 are needed.');
      function area(H) { var W = H / 5 + 3; return H * (W + (+v.zu + +v.zd) * H / 2); }
      var W = v.H / 5 + 3, a = area(+v.H), vol = a * v.L * v.vf;
      return [[['Crest width', W, 'm'], ['Base width', W + (+v.zu + +v.zd) * v.H, 'm'], ['Section area', a, 'm²'], ['Volume of fill', vol / 1e6, 'million m³'], ['Volume if 10 m higher', area(+v.H + 10) * v.L * v.vf / 1e6, 'million m³']],
        ['W = ' + v.H + ' / 5 + 3 = ' + n(W) + ' m.', 'Area = ' + v.H + ' × (' + n(W) + ' + ' + n(+v.zu + +v.zd) + ' × ' + v.H + ' / 2) = ' + n(a) + ' m².', 'Volume = ' + n(a) + ' × ' + v.L + ' × ' + v.vf + ' = ' + n(vol) + ' m³.'],
        ['Volume against dam height', 'volume (million m³)', 'dam height (m)', 10, 60, ['Volume'], function (H) { return area(H) * v.L * v.vf / 1e6; }],
        'This is a first estimate. Real slopes come from the soil tests and a stability analysis.'];
    });

  A('evap', 'Evaporation loss from a reservoir',
    'A reservoir spreads water out in the sun, and some of it <b>evaporates</b>. In a hot dry place this can be a large share of the inflow. It is estimated from the evaporation measured in an open pan, multiplied by a pan coefficient of about 0.7, because a lake loses less than a small pan.</p><p>Rain on the lake adds water back, so the real loss is evaporation minus rain.',
    ['Lake evaporation = K_p × pan evaporation', 'Volume lost = area × depth lost', 'Net loss = evaporation − rain on the lake'],
    [['A', 'Lake area at the normal level (ha)', 250], ['Ep', 'Pan evaporation in a year (mm)', 1500], ['Kp', 'Pan coefficient', 0.7], ['R', 'Rain on the lake in a year (mm)', 1800], ['Q', 'Mean inflow (m³/s)', 25], ['H', 'Mean head at the plant (m)', 150], ['eff', 'Plant efficiency (%)', 88]],
    'In a dry area, rain is 400 mm. How much bigger is the net loss?',
    function (v) {
      need(v.A > 0 && v.Q > 0 && v.eff > 0, 'The area, the inflow and the efficiency must be above zero.');
      function net(A) { return A * 1e4 * (v.Ep * v.Kp - v.R) / 1000 / 1e6; }
      var ev = v.Ep * v.Kp, vol = v.A * 1e4 * ev / 1000 / 1e6, nt = net(+v.A), q = Math.max(nt, 0) * 1e6 / (365 * 86400), E = RW * q * v.H * v.eff / 100 * 8760 / 1000;
      return [[['Evaporation from the lake', ev, 'mm'], ['Volume evaporated', vol, 'million m³'], ['Net loss after the rain', nt, 'million m³'], ['Equal to a flow of', q, 'm³/s'], ['Share of the inflow', q / v.Q * 100, '%'], ['Energy lost', E, 'GWh']],
        ['Lake evaporation = ' + v.Kp + ' × ' + v.Ep + ' = ' + n(ev) + ' mm.', 'Volume = ' + v.A + ' × 10⁴ × ' + n(ev) + ' / 1000 = ' + n(vol * 1e6) + ' m³.', 'Net loss = ' + n(nt) + ' million m³, which is ' + n(q) + ' m³/s.'],
        ['Net loss against lake area', 'net loss (million m³)', 'lake area (ha)', 0, v.A * 2, ['Net loss'], net],
        nt < 0 ? 'Rain is more than evaporation here, so the lake does not lose water in a normal year. A dry year still can.' : ''];
    });

  A('tennant', 'Environmental flow: the Tennant method',
    'A river below a dam or intake still needs water for its fish and plants. The <b>Tennant method</b> is a quick first rule: it asks for a share of the <b>mean annual flow</b>, a larger share in the wet half of the year than in the dry half. A small share keeps the river alive; a larger share gives a healthy river.</p><p>It is a rough screening tool made for rivers in the USA. Check what your project’s environmental rules require, and use a fuller study for a licence.',
    ['Dry half (Oct–Mar): 10 % fair, 20 % good, 30 % excellent, 40 % outstanding', 'Wet half (Apr–Sep): 30 % fair, 40 % good, 50 % excellent, 60 % outstanding', 'Energy lost = ρ g Q_env H η × time'],
    [['maf', 'Mean annual flow (m³/s)', 30], ['fd', 'Share released in the dry months (% of mean annual flow)', 20], ['fw', 'Share released in the wet months (%)', 40], ['md', 'Dry months in a year', 6], ['H', 'Head of the plant (m)', 250], ['eff', 'Plant efficiency (%)', 90]],
    'Move from the “good” release to the “outstanding” one (40 % dry, 60 % wet). How much more energy is lost?',
    function (v) {
      need(v.maf > 0 && v.md >= 0 && v.md <= 12 && v.fd <= 200 && v.fw <= 200 && v.eff > 0, 'Check the inputs; months between 0 and 12.');
      var qd = v.maf * v.fd / 100, qw = v.maf * v.fw / 100, dsec = v.md / 12 * 365 * 86400, wsec = (12 - v.md) / 12 * 365 * 86400, vol = (qd * dsec + qw * wsec) / 1e6,
          en = function (a, b) { return RW * v.H * v.eff / 100 * (a * dsec + b * wsec) / 3.6e9; };
      var cd = v.fd >= 40 ? 'outstanding' : v.fd >= 30 ? 'excellent' : v.fd >= 20 ? 'good' : v.fd >= 10 ? 'fair or poor' : 'severely degraded',
          cw = v.fw >= 60 ? 'outstanding' : v.fw >= 50 ? 'excellent' : v.fw >= 40 ? 'good' : v.fw >= 30 ? 'fair' : v.fw >= 10 ? 'poor' : 'severely degraded';
      return [[['Release in the dry months', qd, 'm³/s'], ['Release in the wet months', qw, 'm³/s'], ['Dry-month class', cd, ''], ['Wet-month class', cw, ''], ['Water released in a year', vol, 'million m³'], ['Energy lost in a year', en(qd, qw), 'GWh']],
        ['Dry release = ' + v.maf + ' × ' + v.fd + ' % = ' + n(qd) + ' m³/s; wet release = ' + n(qw) + ' m³/s.', 'Volume = (' + n(qd) + ' × dry seconds + ' + n(qw) + ' × wet seconds) = ' + n(vol) + ' million m³.', 'Energy = 9.81 × ' + v.H + ' × ' + n(v.eff / 100) + ' × volume = ' + n(en(qd, qw)) + ' GWh.'],
        ['Energy lost against the wet-month share', 'energy lost (GWh)', 'wet-month share (%)', 10, 60, ['Energy'], function (f) { return en(qd, v.maf * f / 100); }]];
    });

  A('rational', 'Peak flood from a small catchment (rational method)',
    'For a small catchment the <b>rational method</b> gives a quick peak flood: the peak flow is a share of the rain that falls on the catchment, at the rate it falls in the time the water needs to run from the farthest point to the outlet. That time is the <b>time of concentration</b>.</p><p>It suits catchments up to a few tens of square kilometres, such as the gullies that cross a canal or the slopes above a powerhouse.',
    ['Q = C i A / 3.6  (i in mm/h, A in km², Q in m³/s)', 'Kirpich: t_c = 0.0195 L^0.77 S^(−0.385) minutes (L in m, S in m/m)', 'Rain rate for t_c hours: i = (P₂₄ / 24)(24 / t_c)^(2/3)'],
    [['A', 'Catchment area (km²)', 4], ['C', 'Runoff coefficient (0.2 to 0.9)', 0.5], ['L', 'Longest flow path (km)', 3.5], ['dh', 'Fall along the path (m)', 600], ['P', 'Design rain in 24 hours (mm)', 150]],
    'Clear the forest so that C rises from 0.5 to 0.7. How much does the peak flood grow?',
    function (v) {
      need(v.A > 0 && v.C > 0 && v.C <= 1 && v.L > 0 && v.dh > 0 && v.P > 0, 'Check the inputs; C must be between 0 and 1.');
      var S = v.dh / (v.L * 1000), tc = 0.0195 * Math.pow(v.L * 1000, 0.77) * Math.pow(S, -0.385), i = v.P / 24 * Math.pow(24 / (tc / 60), 2 / 3), Q = function (C) { return C * i * v.A / 3.6; };
      return [[['Slope of the path', S, 'm/m'], ['Time of concentration', tc, 'min'], ['Rain rate', i, 'mm/h'], ['Peak flood', Q(+v.C), 'm³/s']],
        ['S = ' + v.dh + ' / ' + v.L * 1000 + ' = ' + n(S) + '.', 't_c = 0.0195 × ' + v.L * 1000 + '^0.77 × ' + n(S) + '^(−0.385) = ' + n(tc) + ' min.', 'i = (' + v.P + ' / 24) × (24 / ' + n(tc / 60) + ')^(2/3) = ' + n(i) + ' mm/h.', 'Q = ' + v.C + ' × ' + n(i) + ' × ' + v.A + ' / 3.6 = ' + n(Q(+v.C)) + ' m³/s.'],
        ['Peak flood against runoff coefficient', 'peak flood (m³/s)', 'runoff coefficient C', 0.2, 0.9, ['Peak'], Q],
        v.A > 25 ? '⚠ The catchment is large for the rational method. Use a unit hydrograph.' : 'Check the answer against any gauged data or a regional flood formula.'];
    });

  A('mpm', 'Bed load in a river (Meyer-Peter and Müller)',
    'A steep river rolls stones along its bed in floods. This <b>bed load</b> fills settling basins, raises the river bed at the intake and wears the weir. Meyer-Peter and Müller found that stones move only when the bed shear stress passes a threshold, and then the rate grows quickly.</p><p>In steep Himalayan rivers the formula is best used as a guide to the order of magnitude, and a field measurement should be used where possible.',
    ['Shear stress τ = ρ g y S', 'Shields number θ = τ / ((ρ_s − ρ) g d)', 'Transport q* = 8 (θ − 0.047)^1.5 (zero below 0.047)', 'q_b = q* √((s − 1) g d³) per metre of width, s = 2.65'],
    [['S', 'River slope (m per m)', 0.005], ['y', 'Flow depth (m)', 1.5], ['d', 'Median stone size (mm)', 60], ['W', 'Width of the flow (m)', 30], ['days', 'Days a year at this flow', 40]],
    'Make the flood 50 % deeper. How much faster do the stones move?',
    function (v) {
      need(v.S > 0 && v.y > 0 && v.d > 0 && v.W > 0 && v.days >= 0, 'Check the inputs.');
      var s = 2.65, d = v.d / 1000;
      function qb(y) { var th = 9810 * y * v.S / ((s - 1) * 9810 * d); return th > 0.047 ? 8 * Math.pow(th - 0.047, 1.5) * Math.sqrt((s - 1) * RW * d * d * d) : 0; }
      var tau = 9810 * v.y * v.S, th = tau / ((s - 1) * 9810 * d), q = qb(+v.y), Q = q * v.W;
      return [[['Bed shear stress', tau, 'Pa'], ['Shields number', th, ''], ['Bed load per metre of width', q * 1000, 'L/s per m'], ['Bed load, whole width', Q, 'm³/s'], ['Bed load per year', Q * 86400 * v.days, 'm³']],
        ['τ = 9810 × ' + v.y + ' × ' + v.S + ' = ' + n(tau) + ' Pa.', 'θ = ' + n(tau) + ' / (1.65 × 9810 × ' + n(d) + ') = ' + n(th) + '.', 'q* = 8 × (' + n(th) + ' − 0.047)^1.5, q_b = q* × √(1.65 × 9.81 × ' + n(d) + '³) = ' + n(q) + ' m³/s per m.'],
        ['Bed load against flow depth', 'bed load per metre (L/s)', 'flow depth (m)', 0.3, v.y * 2.5, ['Bed load'], function (y) { return qb(y) * 1000; }],
        th <= 0.047 ? 'The stones do not move at this depth and slope.' : 'These are solid volumes, with no gaps. The stone in the bed takes about 1.5 times more space.'];
    });

  A('hgl', 'Penstock over a ridge: is the pressure still positive?',
    'The pressure in a pipe depends on how its line sits against the <b>hydraulic grade line</b>, the level the water would rise to in a standpipe. That line falls steadily as the water loses head to friction. If the pipe rises above that line the pressure there is negative, a vacuum.</p><p>A steel pipe can collapse under vacuum and the water can boil. A pipe over a ridge needs a check, and often an air valve at the crest.',
    ['Velocity V = Q / A, velocity head V² / 2g', 'Grade line at distance L = reservoir − K_in V²/2g − f L V²/(2g D) − V²/2g', 'Pressure head at the crest = grade line − pipe level'],
    [['zr', 'Reservoir level (m)', 1300], ['zc', 'Pipe level at the crest (m)', 1296], ['L', 'Distance from the intake to the crest (m)', 600], ['D', 'Pipe diameter (m)', 2], ['Q', 'Flow (m³/s)', 8], ['f', 'Friction factor f', 0.015], ['Kin', 'Entrance loss coefficient', 0.2], ['vac', 'Lowest pressure allowed (m of water below atmosphere)', 5]],
    'Increase the flow to 14 m³/s. Does the crest go into vacuum?',
    function (v) {
      need(v.D > 0 && v.Q > 0 && v.L >= 0, 'The diameter, the flow and the length must be valid.');
      function p(Q) { var V = Q / (PI * v.D * v.D / 4), vh = V * V / (2 * RW); return v.zr - v.Kin * vh - v.f * v.L / v.D * vh - vh - v.zc; }
      var V = v.Q / (PI * v.D * v.D / 4), vh = V * V / (2 * RW), pc = p(+v.Q);
      return [[['Water speed', V, 'm/s'], ['Friction loss to the crest', v.f * v.L / v.D * vh, 'm'], ['Pressure head at the crest', pc, 'm'], ['Margin above the lowest allowed', pc + +v.vac, 'm']],
        ['V = ' + n(V) + ' m/s, velocity head = ' + n(vh) + ' m.', 'Grade line = ' + v.zr + ' − ' + n(v.Kin * vh) + ' − ' + n(v.f * v.L / v.D * vh) + ' − ' + n(vh) + ' = ' + n(v.zr - v.Kin * vh - v.f * v.L / v.D * vh - vh) + ' m.', 'Pressure head = ' + n(pc) + ' m.'],
        ['Pressure head at the crest against flow', 'pressure head (m)', 'flow (m³/s)', v.Q * 0.2, v.Q * 2, ['Pressure head'], p],
        ok(pc >= -v.vac, '✅ The crest stays above the lowest allowed pressure.', '⚠ The pressure is too low. Lower the pipe at the crest, enlarge it, or add an air valve.')];
    });

  A('areacap', 'Reservoir level–volume curve from two points',
    'The water stored in a reservoir changes with its level in a smooth, curved way. In a V-shaped valley the volume grows roughly as a <b>power of the depth</b>: V = a d^b, with b between 2 and 4. Two surveyed points are enough to fit the curve.</p><p>The curve gives the volume at any level, the lake area at that level, and the level for any wanted volume.',
    ['V = a d^b', 'b = ln(V₂ / V₁) / ln(d₂ / d₁), a = V₁ / d₁^b', 'Area = dV / dd = a b d^(b−1)'],
    [['d1', 'First depth above the river bed (m)', 20], ['V1', 'Volume at the first depth (million m³)', 5], ['d2', 'Second depth (m)', 50], ['V2', 'Volume at the second depth (million m³)', 40], ['d0', 'Minimum operating depth (m)', 30], ['dF', 'Full supply depth (m)', 50]],
    'Set the full supply depth to 45 m. How much live storage is lost?',
    function (v) {
      need(v.d1 > 0 && v.d2 > v.d1 && v.V1 > 0 && v.V2 > v.V1 && v.dF > v.d0, 'The second point must be deeper and bigger than the first, and the full level above the minimum.');
      var b = Math.log(v.V2 / v.V1) / Math.log(v.d2 / v.d1), a = v.V1 / Math.pow(v.d1, b), V = function (d) { return a * Math.pow(d, b); }, live = V(+v.dF) - V(+v.d0);
      return [[['Shape exponent b', b, ''], ['Volume at full supply', V(+v.dF), 'million m³'], ['Lake area at full supply', a * b * Math.pow(v.dF, b - 1) * 100, 'ha'], ['Live storage', live, 'million m³'], ['Dead storage', V(+v.d0), 'million m³']],
        ['b = ln(' + v.V2 + ' / ' + v.V1 + ') / ln(' + v.d2 + ' / ' + v.d1 + ') = ' + n(b) + '.', 'a = ' + v.V1 + ' / ' + v.d1 + '^' + n(b) + ' = ' + n(a) + '.', 'Live storage = V(' + v.dF + ') − V(' + v.d0 + ') = ' + n(V(+v.dF)) + ' − ' + n(V(+v.d0)) + ' = ' + n(live) + ' million m³.'],
        ['Volume against depth', 'volume (million m³)', 'depth (m)', 5, v.dF * 1.2, ['Volume'], V],
        b < 1.5 || b > 5 ? '⚠ The exponent is unusual. Check the survey values.' : 'Use the real survey curve for design. This fit is good between and near the two points.'];
    });

  A('tailnet', 'Net head when the tailwater rises in a flood',
    'In the monsoon the river below the powerhouse rises. The <b>tailwater</b> goes up and the head across the turbine goes down, so the plant makes less power just when there is more water. In a low-head plant this effect can be large.</p><p>The tailwater level comes from the river itself. The net head is the reservoir level, minus the tailwater level, minus the head lost in the waterway.',
    ['Tailwater depth from Manning’s equation for the river flow', 'Net head = reservoir level − tailwater level − waterway loss', 'Power is proportional to net head at a fixed flow'],
    [['zr', 'Reservoir level (m)', 1250], ['bed', 'River bed level at the powerhouse (m)', 1000], ['b', 'River bottom width (m)', 25], ['z', 'Side slope (horizontal per 1 vertical)', 2], ['S', 'River slope (m per m)', 0.004], ['n', 'Manning n', 0.04], ['hl', 'Head lost in the waterway (m)', 8], ['ql', 'River flow in the dry season (m³/s)', 20], ['qh', 'River flow in the flood (m³/s)', 600]],
    'Raise the flood to 1200 m³/s. What happens to the net head and the power?',
    function (v) {
      need(v.b > 0 && v.S > 0 && v.n > 0 && v.ql > 0 && v.qh > v.ql && v.zr > v.bed, 'Check the inputs; the flood flow must exceed the dry flow.');
      function head(Q) { return v.zr - (+v.bed + manningDepth(Q, +v.b, +v.z, v.S, v.n)) - v.hl; }
      var hl = head(+v.ql), hh = head(+v.qh);
      return [[['Net head in the dry season', hl, 'm'], ['Net head in the flood', hh, 'm'], ['Tailwater rise', manningDepth(+v.qh, +v.b, +v.z, v.S, v.n) - manningDepth(+v.ql, +v.b, +v.z, v.S, v.n), 'm'], ['Power lost in the flood', (1 - hh / hl) * 100, '%']],
        ['Dry: depth = ' + n(manningDepth(+v.ql, +v.b, +v.z, v.S, v.n)) + ' m, net head = ' + v.zr + ' − ' + n(+v.bed + manningDepth(+v.ql, +v.b, +v.z, v.S, v.n)) + ' − ' + v.hl + ' = ' + n(hl) + ' m.', 'Flood: depth = ' + n(manningDepth(+v.qh, +v.b, +v.z, v.S, v.n)) + ' m, net head = ' + n(hh) + ' m.', 'Power falls by 1 − ' + n(hh) + ' / ' + n(hl) + ' = ' + n((1 - hh / hl) * 100) + ' %.'],
        ['Net head against river flow', 'net head (m)', 'river flow (m³/s)', v.ql * 0.5, v.qh * 1.3, ['Net head'], head]];
    });

  window.DESIGN = {};
  PARTS.forEach(function (p) { window.DESIGN[p.key] = p; });
  window.HXTRA = { key: 'design-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['NTNU “Hydropower Development”, Volumes 1 to 17 (Norwegian University of Science and Technology).', 'Gulliver, J. S. and Arndt, R. E. A., editors (1991). Hydropower Engineering Handbook. McGraw-Hill.', 'Mosonyi, E. Water Power Development. Akadémiai Kiadó.', 'Chow, V. T., Maidment, D. R. and Mays, L. W. (1988). Applied Hydrology. McGraw-Hill.']],
    ['Headworks and small hydro', ['Civil Works Guidelines for Micro-Hydropower Projects in Nepal (BPC Hydroconsult and ITDG).', 'European Small Hydropower Association. Layman’s Guidebook on How to Develop a Small Hydro Site.', 'US Bureau of Reclamation. Design of Small Dams.', 'Arcement, G. J. and Schneider, V. R. Guide for Selecting Manning’s Roughness Coefficients. USGS Water-Supply Paper 2339.', 'Lane, E. W. (1935). Security from under-seepage of masonry dams on earth foundations. Transactions of ASCE, 100.', 'Gordon, J. L. (1970). Vortices at intakes. Water Power, 22.']],
    ['Methods and standards', ['Barton, N., Lien, R. and Lunde, J. (1974). Engineering classification of rock masses for the design of tunnel support. Rock Mechanics, 6, 189–236.', 'Broch, E. (1982). The development of unlined pressure shafts and tunnels in Norway. Rock Mechanics, Supplement 12.', 'Weibull, W. (1951). A statistical distribution function of wide applicability. Journal of Applied Mechanics, 18, 293–297.', 'Indian Standards IS 11639 (penstocks), IS 4880 (tunnels), IS 12837 (hydraulic turbines).']],
    ['Note', ['These calculators teach the method and give first estimates. A real project needs checked design, local standards and site data.']]
  ] };
})();
