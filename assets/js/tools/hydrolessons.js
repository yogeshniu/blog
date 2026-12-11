/* Lessons and demo set-ups for the Hydropower Design tool. window.HLESSONS is read by hydrodesign.js.
 * Each part: lecture (HTML), inputs [key, label, default], and calc(values) -> { out: [[label, value, unit]], checks: [], profile? }.
 * Calculations come from hydrolib.js (window.HydroCalc). SI units.
 */
(function () {
  var H = window.HydroCalc, G = 9.81;

  function eq(text) { return '<p class="hd-eq">' + text + '</p>'; }
  function list(items) { return '<ul><li>' + items.join('</li><li>') + '</li></ul>'; }
  function lesson(purpose, how, equations, rules, mistakes) {
    return '<h3>What it is for</h3><p>' + purpose + '</p><h3>How it works</h3>' + list(how) + '<h3>Key equations</h3>' + equations.map(eq).join('') +
      '<h3>Usual design values</h3>' + list(rules) + '<h3>Common mistakes</h3>' + list(mistakes);
  }

  window.HLESSONS = [
    {
      id: 'scheme', name: '1. Scheme and power',
      lecture: lesson('A hydropower scheme turns the energy of falling water into electricity. Its size comes from two numbers: the discharge it can use and the head it can develop.',
        ['<b>Run-of-river:</b> little or no storage; output follows the river. <b>Peaking run-of-river:</b> a few hours of storage. <b>Storage:</b> holds monsoon water for the dry season.',
          'Water path: weir or dam → intake → gravel trap → settling basin → headrace (canal or tunnel) → headpond or surge tank → penstock → powerhouse → tailrace.',
          'The design discharge is picked from the flow duration curve, often Q40 to Q45 for run-of-river schemes in Nepal, then optimised on cost and energy.'],
        ['P = ρ g Q H<sub>net</sub> η', 'H<sub>net</sub> = gross head − all head losses', 'Energy = Σ P × hours (day by day over the flow record)'],
        ['Overall efficiency 0.82 to 0.88 (turbine × generator × transformer)', 'Head losses about 4 to 8 % of gross head', 'A downstream release is kept in the river (in Nepal commonly 10 % of the minimum monthly mean flow)'],
        ['Using mean annual flow as design flow', 'Forgetting the downstream release and planned outages', 'Taking gross head as net head']),
      inputs: [['Q', 'Design discharge (m³/s)', 40], ['Hg', 'Gross head (m)', 200], ['loss', 'Head loss (% of gross)', 5], ['eta', 'Overall efficiency', 0.86], ['pf', 'Plant factor', 0.62], ['tariff', 'Tariff (NPR per kWh)', 6]],
      calc: function (v) {
        var Hn = v.Hg * (1 - v.loss / 100), mw = G * v.Q * Hn * v.eta / 1000, gwh = mw * 8.76 * v.pf;
        return { out: [['Installed capacity', mw, 'MW'], ['Net head', Hn, 'm'], ['Energy per year', gwh, 'GWh'], ['Revenue per year', gwh * v.tariff / 1000, 'billion NPR']], checks: [] };
      }
    },
    {
      id: 'storage', name: '2. Peaking storage',
      lecture: lesson('Storage lets a run-of-river plant generate at full load during the evening peak even when the river carries less than the design discharge.',
        ['Water is stored during off-peak hours and released during peak hours.', 'The live storage lies between the full supply level (FSL) and the minimum operating level (MOL).', 'Sediment slowly fills the reservoir, so dead storage and flushing must be planned.'],
        ['V = (Q<sub>peak</sub> − Q<sub>river</sub>) × t × 3600', 'Filling time = V / (Q<sub>river</sub> − Q<sub>off-peak</sub>)', 'Drawdown ≈ V / water surface area'],
        ['Peaking periods of 1 to 6 hours for daily peaking schemes', 'Add allowance for sediment and evaporation', 'Check that the pond can refill before the next peak'],
        ['Sizing for wet-season flow instead of the dry season', 'Ignoring loss of head during drawdown', 'No plan for sediment flushing']),
      inputs: [['Qpeak', 'Peak generating flow (m³/s)', 40], ['Qriver', 'Dry-season river flow (m³/s)', 15], ['hours', 'Peaking hours a day', 4], ['area', 'Reservoir surface area (ha)', 12]],
      calc: function (v) {
        var vol = Math.max(0, H.peakingStorage({ Qpeak: v.Qpeak, Qmin: v.Qriver, hours: v.hours }));
        var fill = v.Qriver > 0 ? vol / (v.Qriver * 3600) : 0;
        return { out: [['Live storage needed', vol / 1e6, 'million m³'], ['Drawdown', vol / (v.area * 1e4), 'm'], ['Refill time with no generation', fill, 'h']],
          checks: [{ name: 'Can refill in the off-peak hours', ok: fill <= 24 - v.hours, value: fill, limit: 24 - v.hours }] };
      }
    },
    {
      id: 'spillway', name: '3. Spillway and energy dissipation',
      lecture: lesson('The spillway passes floods safely. The stilling basin destroys the extra energy so the river bed and the dam toe are not scoured.',
        ['An ogee crest follows the shape of the falling nappe, giving a high discharge coefficient.', 'Piers and abutments contract the flow, so the effective length is less than the clear length.', 'A hydraulic jump in the basin changes fast shallow flow into slow deep flow. Ski-jump buckets are used where tailwater is low and rock is sound.'],
        ['Q = C L<sub>e</sub> H<sub>e</sub><sup>1.5</sup>', 'L<sub>e</sub> = L − 2 (N K<sub>p</sub> + K<sub>a</sub>) H<sub>e</sub>', 'y₂ = (y₁/2)(√(1 + 8 Fr₁²) − 1)', 'Energy lost = (y₂ − y₁)³ / (4 y₁ y₂)'],
        ['Design flood: often 1,000-year or larger for dams, with a check flood; include glacier-lake outburst floods in the Himalaya', 'Fr₁ between 4.5 and 9 gives a steady jump', 'Tailwater depth should reach the sequent depth y₂'],
        ['Designing the basin only for the design flood and not smaller flows', 'Ignoring the n−1 gate case (one gate stuck)', 'Neglecting abrasion by boulders']),
      inputs: [['Q', 'Flood discharge (m³/s)', 2000], ['L', 'Crest length (m)', 44], ['He', 'Head over crest (m)', 8], ['P', 'Crest height above river bed (m)', 22], ['tw', 'Tailwater depth (m)', 8], ['floor', 'Basin floor below river bed (m)', 6]],
      calc: function (v) {
        var r = H.stillingBasin({ Q: v.Q, L: v.L, crestElev: v.P, upstreamApron: 0, He: v.He, dsBedElev: 0, dsDepth: v.tw, dsWidth: v.L * 1.2, basinFloorDrop: v.floor });
        var s = r.results;
        return { out: [['Basin length needed', s.Lreq, 'm'], ['Sequent depth y₂', s.y2, 'm'], ['Incoming depth y₁', s.y1, 'm'], ['Froude number Fr₁', s.Fr1, ''], ['Energy head lost', s.HL, 'm'],
          ['Discharge the crest can pass (C = 2.1)', 2.1 * v.L * Math.pow(v.He, 1.5), 'm³/s']],
          checks: r.checks.slice(0, 1).concat([{ name: 'Crest can pass the flood', ok: 2.1 * v.L * Math.pow(v.He, 1.5) >= v.Q, value: 2.1 * v.L * Math.pow(v.He, 1.5), limit: v.Q }]) };
      }
    },
    {
      id: 'intake', name: '4. Intake and trashrack',
      lecture: lesson('The intake takes the design water from the river while keeping out boulders, floating debris, air and as much sediment as possible.',
        ['Side intakes are placed on the outer bank of a bend, where the secondary current carries bed load away.', 'A sill keeps rolling stones out; a coarse rack stops logs and debris.', 'Enough water above the intake prevents air-sucking vortices.'],
        ['v = Q (1 + flushing) / opening area', 'Rack area = Q / V × (t + b) / b / sin α', 'Gordon submergence S = 0.54 V √D (symmetric approach)'],
        ['Intake velocity about 0.6 to 1.2 m/s', 'Rack approach velocity up to about 1.0 m/s for hand or machine raking', 'Add 10 to 20 % flow for flushing'],
        ['Sill too low, letting bed load in', 'Submergence checked at normal level instead of the lowest level', 'No allowance for rack blockage']),
      inputs: [['Qd', 'Design discharge (m³/s)', 40], ['openingW', 'Width of each of 2 openings (m)', 7], ['openingH', 'Opening height (m)', 3.5], ['minSubmergence', 'Water above opening, lowest level (m)', 2], ['rackW', 'Width of each rack (m)', 8], ['rackH', 'Rack height (m)', 4.5]],
      calc: function (v) {
        var r = H.intake({ Qd: v.Qd, openingW: v.openingW, openingH: v.openingH, lowestRegWL: 100, minSubmergence: v.minSubmergence, rackWidth: v.rackW, rackHeight: v.rackH });
        var s = r.results;
        return { out: [['Intake velocity', s.v, 'm/s'], ['Rack approach velocity', s.Vapproach, 'm/s'], ['Submergence needed (Gordon)', s.SgordonSI, 'm'], ['Rack width needed', s.WrackReq, 'm']], checks: r.checks };
      }
    },
    {
      id: 'gravel', name: '5. Gravel trap',
      lecture: lesson('The gravel trap catches particles from about 2 mm upwards before they reach the settling basin and waterway.',
        ['Flow is slowed so coarse particles fall to a sloping floor.', 'Deposits are flushed back to the river through a gate or pipe.'],
        ['Camp critical velocity V<sub>c</sub> = a √d (a = 0.36 for d > 1 mm, d in mm)', 'Length L = H V / w (w = fall velocity)'],
        ['Design particle 2 to 5 mm', 'Fall velocity about 0.18 m/s for 2 mm sand', 'Bed slope steep enough to flush (often 2 to 5 %)'],
        ['Flushing outlet drowned by the river in the monsoon', 'No smooth transition, so the flow jets through the trap']),
      inputs: [['Q', 'Discharge (m³/s)', 40], ['B', 'Width of each of 2 bays (m)', 8], ['Hb', 'Water depth (m)', 6], ['Lprov', 'Length (m)', 22], ['w', 'Fall velocity (m/s)', 0.18]],
      calc: function (v) {
        var r = H.settlingBasin({ Q: v.Q, nBays: 2, d_mm: 2, w: v.w, B: v.B, Hb: v.Hb, Lprov: v.Lprov, LBmin: 0.4, extras: false }), s = r.results;
        return { out: [['Length needed', s.Lreq, 'm'], ['Flow velocity', s.V, 'm/s'], ['Critical velocity', s.Vc, 'm/s'], ['Trap efficiency (Vetter)', s.etaVetter * 100, '%']], checks: r.checks };
      }
    },
    {
      id: 'settling', name: '6. Settling basin',
      lecture: lesson('The settling basin (desander) removes fine sand that would wear the turbines. Himalayan rivers carry hard quartz, so this part decides turbine life.',
        ['Velocity is kept low and uniform so particles settle before the outlet.', 'Turbulence keeps particles up, which makes the needed length longer than the simple value.', 'Hoppers collect sediment, flushed through a pipe or gate, often while the plant keeps running.'],
        ['L = H V / w, and with turbulence L = H V / (w − u*)', 'Vetter efficiency η = 1 − e<sup>−w A<sub>s</sub>/Q</sup>', 'Sediment stored = Q × time × concentration'],
        ['Design particle 0.15 to 0.2 mm for high heads (finer for higher head)', 'Velocity below about 0.2 to 0.3 m/s', 'Length to width ratio 4 to 10; inlet expansion angle about 10° or less per side'],
        ['A short, wide inlet that leaves dead zones', 'Using mean sediment concentration instead of monsoon values', 'No space to flush when the river is high']),
      inputs: [['Q', 'Discharge (m³/s)', 40], ['B', 'Width of each of 3 bays (m)', 14], ['Hb', 'Water depth (m)', 6], ['Lprov', 'Length (m)', 90], ['w', 'Fall velocity (m/s)', 0.022], ['conc', 'Sediment concentration (ppm)', 3000]],
      calc: function (v) {
        var r = H.settlingBasin({ Q: v.Q, nBays: 3, d_mm: 0.2, w: v.w, conc_ppm: v.conc, B: v.B, Hb: v.Hb, Lprov: v.Lprov, extras: false }), s = r.results;
        return { out: [['Trap efficiency (Vetter)', s.etaVetter * 100, '%'], ['Length needed, with turbulence', s.LreqShear, 'm'], ['Length needed, simple', s.Lreq, 'm'], ['Flow velocity', s.V, 'm/s'],
          ['Sediment per bay in 8 h', s.Vsed, 'm³']], checks: r.checks };
      }
    },
    {
      id: 'waterway', name: '7. Tunnel and penstock',
      lecture: lesson('The headrace carries water with little loss to a point above the powerhouse; the penstock then takes it down under pressure.',
        ['A pressure tunnel needs enough rock cover to hold the internal water pressure.', 'Concrete lining is smooth; shotcrete or unlined rock is rough and needs a larger section.', 'The penstock diameter balances steel cost against energy lost to friction.'],
        ['Manning friction h<sub>f</sub> = n² V² L / R<sup>4/3</sup>', 'Darcy-Weisbach h<sub>f</sub> = f (L/D) V²/2g', 'Rock cover (Norwegian rule) h ≥ γ<sub>w</sub> H / (γ<sub>r</sub> cos β)'],
        ['Tunnel velocity about 1.5 to 3 m/s (lined higher)', 'Penstock velocity about 3 to 6 m/s', 'Manning n: concrete 0.012 to 0.015, shotcrete 0.025 to 0.035'],
        ['Forgetting rock support classes in cost', 'Ignoring water hammer in penstock thickness', 'A pressure line that rises above the hydraulic grade line']),
      inputs: [['Q', 'Discharge (m³/s)', 40], ['Dt', 'Tunnel diameter (m)', 5], ['Lt', 'Tunnel length (m)', 3500], ['n', 'Tunnel Manning n', 0.025], ['Dp', 'Penstock diameter (m)', 3.5], ['Lp', 'Penstock length (m)', 350], ['Hg', 'Gross head (m)', 200]],
      calc: function (v) {
        var A = Math.PI * v.Dt * v.Dt / 4, R = v.Dt / 4, vt = v.Q / A, ht = 1.1 * H.manningHf(v.n, v.Q, v.Lt, A, R);
        var Ap = Math.PI * v.Dp * v.Dp / 4, vp = v.Q / Ap, hp = 1.1 * 0.012 * v.Lp / v.Dp * vp * vp / (2 * G), net = v.Hg - ht - hp;
        return { out: [['Net head', net, 'm'], ['Tunnel loss', ht, 'm'], ['Penstock loss', hp, 'm'], ['Tunnel velocity', vt, 'm/s'], ['Penstock velocity', vp, 'm/s'], ['Power at η = 0.86', G * v.Q * net * 0.86 / 1000, 'MW']],
          checks: [{ name: 'Tunnel velocity 1 to 3.5 m/s', ok: vt >= 1 && vt <= 3.5, value: vt, limit: '1–3.5' }, { name: 'Penstock velocity up to 6 m/s', ok: vp <= 6, value: vp, limit: 6 },
            { name: 'Losses within 8 % of gross head', ok: (ht + hp) / v.Hg <= 0.08, value: (ht + hp) / v.Hg * 100, limit: '8 %' }] };
      }
    },
    {
      id: 'surge', name: '8. Headpond and surge tank',
      lecture: lesson('A headpond or surge tank sits where the waterway meets the penstock. It supplies water when the turbines open quickly and absorbs it when they close.',
        ['A headpond has a free surface and a spillway for load rejection.', 'On pressure tunnels a surge tank limits water hammer in the tunnel and keeps the plant stable.', 'The tank needs at least the Thoma area to damp oscillations.'],
        ['Storage ≥ Q × response time', 'Thoma area A<sub>th</sub> = L A<sub>t</sub> / (2 g β H<sub>net</sub>), with β = h<sub>f</sub>/V²', 'Frictionless upsurge z = V √(L A<sub>t</sub> / (g A<sub>s</sub>))'],
        ['Headpond holding 1 to 3 minutes of design flow', 'Surge tank area 1.5 or more times the Thoma area', 'Water level never falls below the penstock intake submergence'],
        ['Checking only the full load rejection, not load acceptance', 'Air entering the penstock at minimum level']),
      inputs: [['Q', 'Discharge (m³/s)', 40], ['Lt', 'Tunnel length (m)', 3500], ['Dt', 'Tunnel diameter (m)', 5], ['Ds', 'Surge tank diameter (m)', 8], ['hf', 'Tunnel head loss (m)', 8], ['Hn', 'Net head (m)', 190]],
      calc: function (v) {
        var At = Math.PI * v.Dt * v.Dt / 4, As = Math.PI * v.Ds * v.Ds / 4, vel = v.Q / At, beta = v.hf / (vel * vel);
        var thoma = v.Lt * At / (2 * G * beta * v.Hn), up = vel * Math.sqrt(v.Lt * At / (G * As));
        return { out: [['Maximum upsurge (no friction)', up, 'm'], ['Thoma area', thoma, 'm²'], ['Tank area', As, 'm²'], ['Safety factor on Thoma', As / thoma, ''], ['Oscillation period', 2 * Math.PI * Math.sqrt(v.Lt * As / (G * At)), 's'], ['Water for 2 minutes', v.Q * 120, 'm³']],
          checks: [{ name: 'Tank area ≥ 1.5 × Thoma area', ok: As >= 1.5 * thoma, value: As, limit: 1.5 * thoma }] };
      }
    },
    {
      id: 'power', name: '9. Powerhouse and turbine',
      lecture: lesson('The powerhouse holds turbines, generators and controls. The turbine type follows mainly from head and discharge.',
        ['<b>Pelton</b> (impulse): high head, small flow. <b>Francis</b> (reaction): medium head. <b>Kaplan</b>: low head, large flow.', 'Several units keep efficiency high at part load and allow maintenance.', 'Reaction turbines must be set low enough to avoid cavitation.'],
        ['Unit power P = ρ g Q H η', 'Specific speed N<sub>s</sub> = N √P / H<sup>5/4</sup> (N rpm, P kW, H m)', 'Synchronous speed N = 120 f / poles (f = 50 Hz in Nepal)'],
        ['N<sub>s</sub> about 10–60 Pelton, 60–300 Francis, 300–1,000 Kaplan', 'Two to four units for most medium plants'],
        ['Setting a Francis runner too high', 'Ignoring sediment erosion when choosing speed and coating']),
      inputs: [['Q', 'Plant discharge (m³/s)', 40], ['Hn', 'Net head (m)', 190], ['units', 'Number of units', 3], ['rpm', 'Speed (rpm)', 600], ['eta', 'Turbine efficiency', 0.91]],
      calc: function (v) {
        var kw = G * (v.Q / v.units) * v.Hn * v.eta, ns = v.rpm * Math.sqrt(kw) / Math.pow(v.Hn, 1.25);
        return { out: [['Specific speed', ns, ''], ['Power per unit', kw / 1000, 'MW'], ['Flow per unit', v.Q / v.units, 'm³/s']], checks: [],
          note: 'Suggested type: ' + (ns < 60 ? 'Pelton' : ns <= 300 ? 'Francis' : 'Kaplan') + (v.Hn > 300 && ns >= 60 ? ' (at this head also compare a Pelton)' : '') };
      }
    }
  ];
})();
