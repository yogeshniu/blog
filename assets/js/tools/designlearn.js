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

  window.DESIGN = {};
  PARTS.forEach(function (p) { window.DESIGN[p.key] = p; });
  window.HXTRA = { key: 'design-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['NTNU “Hydropower Development”, Volumes 1 to 17 (Norwegian University of Science and Technology).', 'Gulliver, J. S. and Arndt, R. E. A., editors (1991). Hydropower Engineering Handbook. McGraw-Hill.', 'Mosonyi, E. Water Power Development. Akadémiai Kiadó.', 'Chow, V. T., Maidment, D. R. and Mays, L. W. (1988). Applied Hydrology. McGraw-Hill.']],
    ['Headworks and small hydro', ['Civil Works Guidelines for Micro-Hydropower Projects in Nepal (BPC Hydroconsult and ITDG).', 'European Small Hydropower Association. Layman’s Guidebook on How to Develop a Small Hydro Site.', 'US Bureau of Reclamation. Design of Small Dams.', 'Arcement, G. J. and Schneider, V. R. Guide for Selecting Manning’s Roughness Coefficients. USGS Water-Supply Paper 2339.', 'Lane, E. W. (1935). Security from under-seepage of masonry dams on earth foundations. Transactions of ASCE, 100.', 'Gordon, J. L. (1970). Vortices at intakes. Water Power, 22.']],
    ['Methods and standards', ['Barton, N., Lien, R. and Lunde, J. (1974). Engineering classification of rock masses for the design of tunnel support. Rock Mechanics, 6, 189–236.', 'Broch, E. (1982). The development of unlined pressure shafts and tunnels in Norway. Rock Mechanics, Supplement 12.', 'Weibull, W. (1951). A statistical distribution function of wide applicability. Journal of Applied Mechanics, 18, 293–297.', 'Indian Standards IS 11639 (penstocks), IS 4880 (tunnels), IS 12837 (hydraulic turbines).']],
    ['Note', ['These calculators teach the method and give first estimates. A real project needs checked design, local standards and site data.']]
  ] };
})();
