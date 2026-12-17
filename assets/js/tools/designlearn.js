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
          plots: [chartOf('A year of flow', span(1, 12, 12), [{ name: 'Monthly flow', values: q }], 'flow (m³/s)', 'month (1 = January)')] };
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
          plots: [chartOf('Predicted year of flow', span(1, 12, 12), [{ name: 'Monthly flow', values: q }], 'flow (m³/s)', 'month (1 = January)')] };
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
      tips: 'Line the canal with concrete (n = 0.015). What happens to depth and speed?' }
  ];

  window.DESIGN = {};
  PARTS.forEach(function (p) { window.DESIGN[p.key] = p; });
  window.HXTRA = { key: 'design-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['NTNU “Hydropower Development”, Volumes 1 to 17 (Norwegian University of Science and Technology).', 'Gulliver, J. S. and Arndt, R. E. A., editors (1991). Hydropower Engineering Handbook. McGraw-Hill.', 'Mosonyi, E. Water Power Development. Akadémiai Kiadó.', 'Chow, V. T., Maidment, D. R. and Mays, L. W. (1988). Applied Hydrology. McGraw-Hill.']],
    ['Headworks and small hydro', ['Civil Works Guidelines for Micro-Hydropower Projects in Nepal (BPC Hydroconsult and ITDG).', 'European Small Hydropower Association. Layman’s Guidebook on How to Develop a Small Hydro Site.', 'US Bureau of Reclamation. Design of Small Dams.', 'Arcement, G. J. and Schneider, V. R. Guide for Selecting Manning’s Roughness Coefficients. USGS Water-Supply Paper 2339.', 'Lane, E. W. (1935). Security from under-seepage of masonry dams on earth foundations. Transactions of ASCE, 100.', 'Gordon, J. L. (1970). Vortices at intakes. Water Power, 22.']],
    ['Methods and standards', ['Barton, N., Lien, R. and Lunde, J. (1974). Engineering classification of rock masses for the design of tunnel support. Rock Mechanics, 6, 189–236.', 'Broch, E. (1982). The development of unlined pressure shafts and tunnels in Norway. Rock Mechanics, Supplement 12.', 'Weibull, W. (1951). A statistical distribution function of wide applicability. Journal of Applied Mechanics, 18, 293–297.', 'Indian Standards IS 11639 (penstocks), IS 4880 (tunnels), IS 12837 (hydraulic turbines).']],
    ['Note', ['These calculators teach the method and give first estimates. A real project needs checked design, local standards and site data.']]
  ] };
})();
