/* Numerical modelling lessons: working solvers with graphs, pictures and animations.
 * Sets window.HXTRA.only, which hydraulics.js displays.
 */
(function () {
  function need(ok, m) { if (!ok) throw new Error(m); }
  function span(a, b, n) { var out = [], i; for (i = 0; i <= n; i++) out.push(a + (b - a) * i / n); return out; }
  function lab(v) { return Math.abs(v) >= 100 ? String(Math.round(v)) : String(Math.round(v * 1000) / 1000); }
  function n(v, d) { return !isFinite(v) ? '–' : Number(v.toFixed(d === undefined ? 4 : d)).toString(); }
  function chartOf(title, xs, series, unit, xName) { return { title: title, x: xs.map(lab), series: series, unit: unit, xLabel: xName }; }
  function zeros(k) { var a = [], i; for (i = 0; i < k; i++) a.push(0); return a; }
  /* tridiagonal solver: a below, b diagonal, c above, d right side */
  function tdma(a, b, c, d) {
    var k = d.length, p = [], q = [], x = zeros(k), i, m;
    p[0] = c[0] / b[0]; q[0] = d[0] / b[0];
    for (i = 1; i < k; i++) { m = b[i] - a[i] * p[i - 1]; p[i] = c[i] / m; q[i] = (d[i] - a[i] * q[i - 1]) / m; }
    x[k - 1] = q[k - 1];
    for (i = k - 2; i >= 0; i--) x[i] = q[i] - p[i] * x[i + 1];
    return x;
  }
  /* coloured cells: grid[row][column], values between 0 and max */
  function cells(grid, max, title, numbers) {
    var rows = grid.length, cols = grid[0].length, w = 600 / cols, h = Math.min(36, 220 / rows), s = '', i, j;
    for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
      var f = Math.max(0, Math.min(1, grid[j][i] / (max || 1)));
      s += '<rect x="' + (i * w) + '" y="' + (18 + j * h) + '" width="' + (w + 0.5) + '" height="' + (h + 0.5) + '" style="fill:var(--accent);fill-opacity:' + (0.04 + 0.9 * f).toFixed(3) + '"/>';
      if (numbers && cols <= 12 && rows <= 10) s += '<text x="' + ((i + 0.5) * w) + '" y="' + (18 + j * h + h / 2 + 4) + '" text-anchor="middle" style="fill:' + (f > 0.5 ? '#fff' : 'currentColor') + ';font-size:11px">' + grid[j][i].toFixed(2) + '</text>';
    }
    return '<svg viewBox="0 0 600 ' + (22 + rows * h) + '" class="hx-draw" role="img" aria-label="' + title + '"><text x="0" y="12" class="hc-axis">' + title + '</text>' + s + '</svg>';
  }

  /* ---- seepage under a dam: Laplace equation by iteration ---- */
  function seepage(H, B, D, method, w, tol) {
    var W = B + 4 * D, nx = 49, ny = 13, dx = W / (nx - 1), dy = D / (ny - 1), h = [], j, i;
    for (j = 0; j < ny; j++) { h.push([]); for (i = 0; i < nx; i++) h[j].push(H / 2); }
    function type(i) { var x = i * dx - W / 2; return x < -B / 2 - 1e-9 ? 'up' : x > B / 2 + 1e-9 ? 'down' : 'dam'; }
    for (i = 0; i < nx; i++) { if (type(i) === 'up') h[0][i] = H; else if (type(i) === 'down') h[0][i] = 0; }
    var cx = 1 / (dx * dx), cy = 1 / (dy * dy), cp = 2 * cx + 2 * cy, it = 0, change = Infinity, history = [], relax = method === 'sor' ? w : 1;
    while (change > tol && it < 20000) {
      var old = method === 'jacobi' ? h.map(function (r) { return r.slice(); }) : h;
      change = 0;
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        if (j === 0 && type(i) !== 'dam') continue;
        var west = old[j][i > 0 ? i - 1 : 1], east = old[j][i < nx - 1 ? i + 1 : nx - 2], north = old[j > 0 ? j - 1 : 1][i], south = old[j < ny - 1 ? j + 1 : ny - 2][i];
        var value = (cx * (west + east) + cy * (north + south)) / cp, next = old[j][i] + relax * (value - old[j][i]);
        change = Math.max(change, Math.abs(next - h[j][i]));
        h[j][i] = next;
      }
      it++;
      history.push(change);
      if (!isFinite(change) || change > 1e12) break;
    }
    var q = 0;
    for (i = 0; i < nx; i++) if (type(i) === 'up') q += (h[0][i] - h[1][i]) / dy * dx * (i === 0 ? 0.5 : 1);
    var base = [], bx = [];
    for (i = 0; i < nx; i++) if (type(i) === 'dam') { base.push(h[0][i]); bx.push(i * dx - W / 2 + B / 2); }
    return { h: h, q: q, iterations: it, history: history, base: base, bx: bx, converged: change <= tol };
  }

  /* ---- steady convection and diffusion in one dimension (finite volume) ---- */
  function convect(F0, D, L, N, left, right, scheme) {
    var a = zeros(N), b = zeros(N), c = zeros(N), d = zeros(N), i;
    var Pe = F0 / D;
    function nb(Dc, F, sign) { /* neighbour coefficient: sign +1 for the upstream (west) side, -1 for east */
      if (scheme === 'central') return Dc + sign * F / 2;
      if (scheme === 'upwind') return Dc + Math.max(sign * F, 0);
      if (scheme === 'hybrid') return Math.max(sign * F, Dc + sign * F / 2, 0);
      return Dc * Math.max(0, Math.pow(1 - 0.1 * Math.abs(Pe), 5)) + Math.max(sign * F, 0);
    }
    for (i = 0; i < N; i++) {
      var aW = i > 0 ? nb(D, F0, 1) : 0, aE = i < N - 1 ? nb(D, F0, -1) : 0, Sp = 0, Su = 0;
      /* boundary faces sit half a cell from the node, so their diffusion conductance is 2D */
      if (i === 0) { var kw = scheme === 'central' ? 2 * D + F0 : 2 * D + Math.max(F0, 0); Sp -= kw; Su += kw * left; }
      if (i === N - 1) { var ke = scheme === 'central' ? 2 * D - F0 : 2 * D + Math.max(-F0, 0); Sp -= ke; Su += ke * right; }
      a[i] = -aW; c[i] = -aE; b[i] = aW + aE - Sp; d[i] = Su;
    }
    return tdma(a, b, c, d);
  }

  /* ---- sediment from a surface source, first-order upwind in two dimensions ---- */
  function falseDiffusion(U, w, dx, dy, nx, ny, r) {
    var cx = dx / r, cy = dy / r, NX = nx * r, NY = ny * r, aw = U * cy, an = w * cx, c = [], j, i;
    for (j = 0; j < NY; j++) {
      c.push([]);
      for (i = 0; i < NX; i++) {
        var west = i > 0 ? c[j][i - 1] : 0, north = j > 0 ? c[j - 1][i] : (i < r ? 1 : 0);
        c[j].push((aw * west + an * north) / (aw + an));
      }
    }
    /* average back to the original cells */
    var out = [], exact = [];
    for (j = 0; j < ny; j++) {
      out.push([]); exact.push([]);
      for (i = 0; i < nx; i++) {
        var s = 0, a, b;
        for (a = 0; a < r; a++) for (b = 0; b < r; b++) s += c[j * r + a][i * r + b];
        out[j].push(s / (r * r));
        var x0 = (i + 0.5) * dx - U * (j + 0.5) * dy / w;
        exact[j].push(x0 > -1e-9 && x0 < dx - 1e-9 ? 1 : 0);
      }
    }
    return { c: out, exact: exact };
  }

  /* ---- unsteady diffusion on 0..1, ends held at zero, middle third starting at 1 ---- */
  function heat(scheme, N, r, t) {
    var dx = 1 / N, dt = r * dx * dx, steps = Math.max(1, Math.round(t / dt)), u = [], i, k;
    need(steps <= 20000, 'Too many time steps: raise r or shorten the time.');
    for (i = 0; i <= N; i++) { var x = i * dx; u.push(i === 0 || i === N ? 0 : x > 1 / 3 && x < 2 / 3 ? 1 : Math.abs(x - 1 / 3) < 1e-9 || Math.abs(x - 2 / 3) < 1e-9 ? 0.5 : 0); }
    var theta = scheme === 'explicit' ? 0 : scheme === 'implicit' ? 1 : 0.5, frames = [u.slice()], every = Math.max(1, Math.floor(steps / 40)), blown = false;
    for (k = 1; k <= steps && !blown; k++) {
      var a = [], b = [], c = [], d = [];
      for (i = 1; i < N; i++) {
        a.push(-theta * r); b.push(1 + 2 * theta * r); c.push(-theta * r);
        d.push(u[i] + (1 - theta) * r * (u[i - 1] - 2 * u[i] + u[i + 1]));
      }
      u = [0].concat(tdma(a, b, c, d), [0]);
      if (u.some(function (v) { return Math.abs(v) > 20; })) blown = true;
      if (k % every === 0 || k === steps || blown) frames.push(u.slice());
    }
    return { u: u, frames: frames, steps: steps, time: steps * dt, blown: blown, every: every, dt: dt };
  }
  function heatExact(x, t) {
    var s = 0, m;
    for (m = 1; m <= 199; m++) s += 2 / (m * Math.PI) * (Math.cos(m * Math.PI / 3) - Math.cos(2 * m * Math.PI / 3)) * Math.sin(m * Math.PI * x) * Math.exp(-m * m * Math.PI * Math.PI * t);
    return s;
  }

  /* ---- pure transport of a shape round a periodic channel ---- */
  function transport(scheme, C, N, shape, travel) {
    var dx = 1 / N, steps = Math.max(1, Math.round(travel / (C * dx))), u = [], i, k;
    need(steps <= 5000, 'Too many time steps.');
    function start(x) { x = ((x % 1) + 1) % 1; return shape === 'box' ? (x >= 0.1 && x <= 0.3 ? 1 : 0) : Math.exp(-Math.pow((x - 0.2) / 0.07, 2)); }
    for (i = 0; i < N; i++) u.push(start(i * dx));
    var prev = null, frames = [u.slice()], every = Math.max(1, Math.floor(steps / 50)), blown = false;
    for (k = 1; k <= steps && !blown; k++) {
      var next = [];
      for (i = 0; i < N; i++) {
        var l = u[(i - 1 + N) % N], m = u[i], rr = u[(i + 1) % N], v;
        if (scheme === 'upwind') v = m - C * (m - l);
        else if (scheme === 'lax') v = (l + rr) / 2 - C / 2 * (rr - l);
        else if (scheme === 'leapfrog' && prev) v = prev[i] - C * (rr - l);
        else v = m - C / 2 * (rr - l) + C * C / 2 * (rr - 2 * m + l);   /* Lax-Wendroff, also the first leap-frog step */
        next.push(v);
      }
      prev = u; u = next;
      if (u.some(function (v) { return Math.abs(v) > 20; })) blown = true;
      if (k % every === 0 || k === steps || blown) frames.push(u.slice());
    }
    var moved = steps * C * dx, exact = u.map(function (v, i) { return start(i * dx - moved); });
    return { u: u, exact: exact, frames: frames, steps: steps, blown: blown, moved: moved, every: every, dx: dx };
  }

  /* ---- Richards equation, vertical infiltration, mixed form with Picard iteration ---- */
  var SOILS = { sand: ['Sand', 0.045, 0.43, 14.5, 2.68, 29.7], loam: ['Loam', 0.078, 0.43, 3.6, 1.56, 1.04], silt: ['Silt loam', 0.067, 0.45, 2.0, 1.41, 0.45], clay: ['Clay loam', 0.095, 0.41, 1.9, 1.31, 0.26] };
  var soilRun = {};
  function richards(key, depth, hi, hs, hours) {
    var id = [key, depth, hi, hs, hours].join();
    if (soilRun.id === id) return soilRun.result;
    var s = SOILS[key], tr = s[1], ts = s[2], alpha = s[3], nv = s[4], Ks = s[5] / 100, m = 1 - 1 / nv;   /* metres and hours */
    var N = 80, dz = depth / N, h = [], i;
    /* saturated from 2 cm of suction upward (Vogel and others, 2001), so the conductivity slope stays finite */
    var he = -0.02, sc = Math.pow(1 + Math.pow(-alpha * he, nv), -m);
    function Se(p) { return p >= he ? 1 : Math.pow(1 + Math.pow(-alpha * p, nv), -m) / sc; }
    function theta(p) { return tr + (ts - tr) * Se(p); }
    function mualem(x) { return 1 - Math.pow(1 - Math.pow(x, 1 / m), m); }
    function K(p) { var e = Se(p); return e >= 1 ? Ks : Ks * Math.sqrt(e) * Math.pow(mualem(e * sc) / mualem(sc), 2); }
    function C(p) { return p >= he ? 1e-6 : (ts - tr) * alpha * nv * m * Math.pow(-alpha * p, nv - 1) * Math.pow(1 + Math.pow(-alpha * p, nv), -m - 1) / sc + 1e-6; }
    for (i = 0; i <= N; i++) h.push(hi);
    h[0] = hs;
    function stored() { var t = 0, k; for (k = 1; k < N; k++) t += theta(h[k]) * dz; return t; }
    var before = stored(), t = 0, dt = hours / 2000, inflow = 0, outflow = 0, times = [0], total = [0], profiles = [h.map(theta)], frameTime = [0], next = hours / 40, guard = 0;
    while (t < hours - 1e-12 && guard++ < 30000) {
      var step = Math.min(dt, hours - t), old = h.slice(), trial = h.slice(), it = 0, change = 1, kf = [];
      while (change > 1e-5 && it < 25) {
        var a = [], b = [], c = [], d = [];
        for (i = 0; i < N; i++) kf[i] = (K(trial[i]) + K(trial[i + 1])) / 2;
        for (i = 1; i < N; i++) {
          var up = kf[i - 1] / (dz * dz), down = kf[i] / (dz * dz), cap = C(trial[i]) / step;
          var residual = up * (trial[i - 1] - trial[i]) + down * (trial[i + 1] - trial[i]) - (kf[i] - kf[i - 1]) / dz - (theta(trial[i]) - theta(old[i])) / step;
          a.push(i > 1 ? -up : 0); b.push(cap + up + down); c.push(i < N - 1 ? -down : 0); d.push(residual);
        }
        var delta = tdma(a, b, c, d);
        change = 0;
        for (i = 1; i < N; i++) { var was = theta(trial[i]); trial[i] += delta[i - 1]; change = Math.max(change, Math.abs(theta(trial[i]) - was)); }
        it++;
      }
      if (change > 1e-4 && step > hours / 1e6) { dt = step / 2; continue; }
      h = trial; t += step;
      for (i = 0; i < N; i++) kf[i] = (K(h[i]) + K(h[i + 1])) / 2;
      inflow += (kf[0] * (h[0] - h[1]) / dz + kf[0]) * step;
      outflow += (kf[N - 1] * (h[N - 1] - h[N]) / dz + kf[N - 1]) * step;
      if (it < 5) dt = Math.min(step * 1.3, hours / 200); else if (it > 12) dt = step * 0.6; else dt = step;
      if (t >= next - 1e-9) { times.push(t); total.push(inflow); profiles.push(h.map(theta)); frameTime.push(t); next += hours / 40; }
    }
    need(t >= hours - 1e-6, 'This case did not converge. Use a wetter starting soil or a shorter time.');
    var gained = stored() - before;
    soilRun.id = id;
    return soilRun.result = { z: span(0, depth, N), profiles: profiles, frameTime: frameTime, times: times, total: total, inflow: inflow, error: inflow ? Math.abs(gained - (inflow - outflow)) / inflow * 100 : 0, theta: [theta(hi), theta(hs)], Ks: Ks };
  }

  var SCHEMES = [['central', 'Central'], ['upwind', 'Upwind'], ['hybrid', 'Hybrid'], ['power', 'Power law']];

  var PARTS = [
    { name: '1. Finite differences and order of accuracy',
      theory: 'A computer cannot take a limit, so derivatives are replaced by <b>differences</b> between neighbouring values. The error shrinks with the step h: halve h and a first-order formula halves its error, a second-order one quarters it.',
      formulas: ['Forward: [f(x+h) − f(x)] / h  (first order)', 'Central: [f(x+h) − f(x−h)] / 2h  (second order)', 'Second derivative: [f(x+h) − 2f(x) + f(x−h)] / h²'],
      inputs: [['x', 'Point x (radians); f(x) = sin x', 1], ['h', 'Step h', 0.4]],
      solve: function (v) {
        need(v.h > 0 && v.h <= 3, 'Step between 0 and 3.');
        var f = Math.sin, exact = Math.cos(v.x), hs = [], i;
        for (i = 0; i < 7; i++) hs.push(v.h / Math.pow(2, i));
        function fwd(h) { return (f(v.x + h) - f(v.x)) / h; }
        function cen(h) { return (f(v.x + h) - f(v.x - h)) / (2 * h); }
        function two(h) { return (f(v.x + h) - 2 * f(v.x) + f(v.x - h)) / (h * h); }
        return { out: [['Exact slope', exact, ''], ['Forward difference', fwd(v.h), ''], ['Central difference', cen(v.h), ''], ['Second derivative', two(v.h), ''], ['Its exact value', -Math.sin(v.x), '']],
          plots: [{ title: 'Error as the step is halved', x: hs.map(function (h) { return String(Number(h.toPrecision(2))); }), series: [{ name: 'Forward', values: hs.map(function (h) { return Math.log(Math.abs(fwd(h) - exact) + 1e-16) / Math.LN10; }) }, { name: 'Central', values: hs.map(function (h) { return Math.log(Math.abs(cen(h) - exact) + 1e-16) / Math.LN10; }), color: 2 }], unit: 'log10 of error', xLabel: 'step h' }],
          table: { head: ['h', 'Forward error', 'Central error'], rows: hs.map(function (h) { return [String(Number(h.toPrecision(3))), Math.abs(fwd(h) - exact).toExponential(2), Math.abs(cen(h) - exact).toExponential(2)]; }) } };
      } },
    { name: '2. Seepage under a dam: Jacobi, Gauss-Seidel, SOR',
      theory: 'Steady seepage obeys the <b>Laplace equation</b>. On a grid, each head is the average of its neighbours, so we sweep the grid until nothing changes. How the sweep uses new values decides how fast it converges.',
      formulas: ['∂²h/∂x² + ∂²h/∂z² = 0', 'h_P = [(h_W + h_E)/Δx² + (h_N + h_S)/Δz²] / (2/Δx² + 2/Δz²)', 'SOR: h = h_old + ω (h_new − h_old),  1 < ω < 2'],
      inputs: [['H', 'Water head upstream H (m)', 10], ['B', 'Dam base width B (m)', 20], ['D', 'Depth of the permeable layer D (m)', 12], ['k', 'Permeability k (m/day)', 2], ['method', 'Method', 'sor', [['jacobi', 'Jacobi'], ['gs', 'Gauss-Seidel'], ['sor', 'SOR']]], ['w', 'SOR factor ω', 1.8]],
      solve: function (v) {
        need(v.H > 0 && v.B > 0 && v.D > 0 && v.k > 0 && v.w > 0 && v.w < 2, 'Values above zero; ω between 0 and 2.');
        var tol = v.H * 1e-6, r = seepage(v.H, v.B, v.D, v.method, v.w, tol);
        var count = ['jacobi', 'gs', 'sor'].map(function (m) { return m === v.method ? r.iterations : seepage(v.H, v.B, v.D, m, v.w, tol).iterations; });
        var up = 0, i;
        for (i = 1; i < r.base.length; i++) up += (r.base[i] + r.base[i - 1]) / 2 * (r.bx[i] - r.bx[i - 1]);
        var every = Math.max(1, Math.floor(r.history.length / 60)), its = [], res = [];
        for (i = 0; i < r.history.length; i += every) { its.push(i + 1); res.push(Math.log(r.history[i] + 1e-300) / Math.LN10); }
        return { out: [['Seepage per metre of dam', v.k * r.q, 'm³/day'], ['Uplift force per metre', 9.81 * up, 'kN'], ['Sweeps: Jacobi', String(count[0]), ''], ['Sweeps: Gauss-Seidel', String(count[1]), ''], ['Sweeps: SOR', String(count[2]), '']],
          note: r.converged ? '' : 'Not converged within 20,000 sweeps.',
          plots: [chartOf('Uplift pressure head along the base', r.bx, [{ name: 'Head', values: r.base }], 'head (m)', 'distance from the heel (m)'), chartOf('Convergence of the chosen method', its, [{ name: 'Largest change', values: res }], 'log10 of change (m)', 'sweep')] };
      },
      draw: function (v) { return cells(seepage(v.H, v.B, v.D, 'sor', 1.8, v.H * 1e-5).h, v.H, 'Head under the dam (darker = higher); the dam sits on the middle of the top edge'); },
      tips: 'Try ω = 1.0, 1.5, 1.8 and 1.95. Which needs the fewest sweeps?' },
    { name: '3. Convection and diffusion: which scheme?',
      theory: 'When flow carries something that also spreads, the <b>Peclet number</b> says which effect wins. Central differencing is accurate but wiggles when the cell Peclet number exceeds 2; upwind never wiggles but smears. Hybrid and power law switch between them.',
      formulas: ['d(ρuφ)/dx = d(Γ dφ/dx)/dx', 'F = ρu,  D = Γ/Δx,  Pe = F/D', 'Exact: (φ−φ₀)/(φ_L−φ₀) = (e^(ρux/Γ) − 1) / (e^(ρuL/Γ) − 1)'],
      inputs: [['u', 'Velocity u (m/s)', 2.5], ['G', 'Diffusion coefficient Γ (kg/m·s)', 0.1], ['rho', 'Density ρ (kg/m³)', 1], ['L', 'Length (m)', 1], ['N', 'Number of cells', 5], ['left', 'φ at the left end', 1], ['right', 'φ at the right end', 0]],
      solve: function (v) {
        var N = Math.round(v.N);
        need(v.u >= 0 && v.G > 0 && v.rho > 0 && v.L > 0 && N >= 3 && N <= 200, 'Velocity from 0 upward; 3 to 200 cells.');
        var dx = v.L / N, F = v.rho * v.u, D = v.G / dx, P = F * v.L / v.G, x = [], i;
        for (i = 0; i < N; i++) x.push((i + 0.5) * dx);
        var exact = x.map(function (s) {
          if (P < 1e-9) return v.left + (v.right - v.left) * s / v.L;
          return v.left + (v.right - v.left) * (Math.exp(P * (s / v.L - 1)) - Math.exp(-P)) / (1 - Math.exp(-P));
        });
        var res = {};
        SCHEMES.forEach(function (s) { res[s[0]] = convect(F, D, v.L, N, v.left, v.right, s[0]); });
        function err(a) { return Math.max.apply(null, a.map(function (q, k) { return Math.abs(q - exact[k]); })); }
        return { out: [['Cell Peclet number', F / D, ''], ['Largest error: central', err(res.central), ''], ['Largest error: upwind', err(res.upwind), ''], ['Largest error: hybrid', err(res.hybrid), ''], ['Largest error: power law', err(res.power), '']],
          note: F / D > 2 ? 'Cell Peclet number above 2: central differencing is no longer bounded.' : 'Cell Peclet number up to 2: central differencing is well behaved.',
          plots: [chartOf('Schemes against the exact solution', x, [{ name: 'Exact', values: exact }, { name: 'Central', values: res.central, color: 2 }, { name: 'Upwind', values: res.upwind, color: 3 }], 'φ', 'distance (m)')],
          table: { head: ['x (m)', 'Exact', 'Central', 'Upwind', 'Hybrid', 'Power law'], rows: x.map(function (s, k) { return [s, exact[k], res.central[k], res.upwind[k], res.hybrid[k], res.power[k]]; }) } };
      },
      tips: 'Set u = 0.1 (central is nearly exact), then 2.5 with 5 cells and with 20 cells.' },
    { name: '4. False diffusion: sediment in a sand trap',
      theory: 'Sediment released at the surface settles while the water carries it along. With no turbulence it should stay a sharp band. A <b>first-order upwind</b> grid spreads it anyway: this error looks like diffusion and is called false (numerical) diffusion. It is worst when flow crosses the grid at an angle.',
      formulas: ['c_P = (a_W c_W + a_N c_N) / (a_W + a_N)', 'a_W = U Δy,  a_N = w Δx', 'False diffusivity ≈ U Δx Δy sin 2θ / [4 (Δy sin³θ + Δx cos³θ)]'],
      inputs: [['U', 'Water velocity U (m/s)', 0.3], ['w', 'Fall velocity w (m/s)', 0.06], ['dx', 'Cell length Δx (m)', 5], ['dy', 'Cell height Δy (m)', 1], ['nx', 'Cells along', 6], ['ny', 'Cells down', 5], ['r', 'Grid refinement', '1', [['1', 'none'], ['4', '4 times finer'], ['16', '16 times finer']]]],
      solve: function (v) {
        var nx = Math.round(v.nx), ny = Math.round(v.ny), r = +v.r;
        need(v.U > 0 && v.w > 0 && v.dx > 0 && v.dy > 0 && nx >= 2 && nx <= 12 && ny >= 2 && ny <= 10, 'Up to 12 cells along and 10 down.');
        var g = falseDiffusion(v.U, v.w, v.dx, v.dy, nx, ny, r), x = [], i, th = Math.atan2(v.w, v.U), dx = v.dx / r, dy = v.dy / r;
        for (i = 0; i < nx; i++) x.push((i + 0.5) * v.dx);
        var false_d = Math.sqrt(v.U * v.U + v.w * v.w) * dx * dy * Math.sin(2 * th) / (4 * (dy * Math.pow(Math.sin(th), 3) + dx * Math.pow(Math.cos(th), 3)));
        return { out: [['Highest concentration in the bottom row', Math.max.apply(null, g.c[ny - 1]), ''], ['Without false diffusion it would be', Math.max.apply(null, g.exact[ny - 1]), ''], ['Estimated false diffusivity', false_d, 'm²/s']],
          plots: [chartOf('Concentration along the bottom row', x, [{ name: 'Upwind grid', values: g.c[ny - 1] }, { name: 'Exact', values: g.exact[ny - 1], color: 2 }], 'concentration (share of source)', 'distance (m)')],
          table: { head: ['Row'].concat(x.map(function (s) { return 'x = ' + s; })), rows: g.c.map(function (row, j) { return [String(j + 1)].concat(row); }) } };
      },
      draw: function (v) {
        var g = falseDiffusion(v.U, v.w, v.dx, v.dy, Math.min(12, Math.round(v.nx)), Math.min(10, Math.round(v.ny)), +v.r);
        return cells(g.c, 1, 'Computed on the grid', true) + cells(g.exact, 1, 'Exact: a sharp band', true);
      },
      tips: 'Refine the grid 16 times. How much of the smearing goes away, and how many more cells did it take?' },
    { name: '5. Unsteady diffusion: explicit, implicit, Crank-Nicolson',
      theory: 'Heat in a rod, or pollutant in still water, evolves in time. An <b>explicit</b> step is cheap but blows up if the step is too large; an <b>implicit</b> step solves all points together and stays stable; <b>Crank-Nicolson</b> averages the two for second-order accuracy.',
      formulas: ['∂u/∂t = α ∂²u/∂x²  (here α = 1, length 1)', 'r = α Δt / Δx²', 'Explicit is stable only for r ≤ ½'],
      inputs: [['scheme', 'Scheme', 'explicit', [['explicit', 'Explicit'], ['implicit', 'Implicit'], ['cn', 'Crank-Nicolson']]], ['N', 'Number of intervals', 30], ['r', 'r = Δt/Δx²', 0.45], ['t', 'Time', 0.02]],
      solve: function (v) {
        var N = Math.round(v.N);
        need(N >= 6 && N <= 90 && v.r > 0 && v.t > 0 && v.t <= 1, '6 to 90 intervals, r above 0, time up to 1.');
        var h = heat(v.scheme, N, v.r, v.t), x = span(0, 1, N), exact = x.map(function (s) { return heatExact(s, h.time); });
        var err = Math.max.apply(null, h.u.map(function (u, i) { return Math.abs(u - exact[i]); }));
        return { out: [['Time steps', String(h.steps), ''], ['Largest error', h.blown ? 'blew up' : err, ''], ['Stable?', h.blown ? 'no' : 'yes', '']],
          note: v.scheme === 'explicit' && v.r > 0.5 ? 'r is above ½, so the explicit scheme amplifies errors every step.' : '',
          plots: h.blown ? [] : [chartOf('Result and exact solution', x, [{ name: 'Computed', values: h.u }, { name: 'Exact', values: exact, color: 2 }], 'u', 'x')] };
      },
      anim: function (v) {
        var N = Math.round(v.N), h = heat(v.scheme, N, v.r, v.t);
        return { title: 'Watch it evolve', x: span(0, 1, N).map(lab), unit: 'u', xLabel: 'x',
          frames: h.frames.map(function (u, i) { return { label: 'step ' + Math.min(h.steps, i * h.every), series: [{ name: 'u', values: u.map(function (q) { return Math.max(-2, Math.min(2, q)); }) }] }; }) };
      },
      tips: 'Run the explicit scheme with r = 0.45, then r = 0.55, and play the animation.' },
    { name: '6. Transport schemes: upwind, Lax, Lax-Wendroff, leap-frog',
      theory: 'A shape carried by a steady current should arrive unchanged. Each scheme damages it differently: first-order ones <b>flatten</b> it, second-order ones leave <b>ripples</b>. All explicit ones need a Courant number no larger than 1.',
      formulas: ['∂u/∂t + V ∂u/∂x = 0', 'Courant number C = V Δt / Δx ≤ 1', 'Lax-Wendroff: u − (C/2)(u_E − u_W) + (C²/2)(u_E − 2u + u_W)'],
      inputs: [['scheme', 'Scheme', 'upwind', [['upwind', 'Upwind'], ['lax', 'Lax'], ['laxwendroff', 'Lax-Wendroff (also MacCormack here)'], ['leapfrog', 'Leap-frog']]], ['shape', 'Starting shape', 'box', [['box', 'Square block'], ['hump', 'Smooth hump']]], ['C', 'Courant number', 0.8], ['N', 'Grid points', 100], ['travel', 'Distance travelled (channel lengths)', 1]],
      solve: function (v) {
        var N = Math.round(v.N);
        need(N >= 20 && N <= 400 && v.C > 0 && v.C <= 1.5 && v.travel > 0 && v.travel <= 5, '20 to 400 points, Courant up to 1.5, distance up to 5.');
        var r = transport(v.scheme, v.C, N, v.shape, v.travel), x = r.u.map(function (q, i) { return i * r.dx; });
        return { out: [['Time steps', String(r.steps), ''], ['Highest value left', r.blown ? 'blew up' : Math.max.apply(null, r.u), ''], ['Lowest value', r.blown ? 'blew up' : Math.min.apply(null, r.u), ''], ['Average error', r.blown ? 'blew up' : r.u.reduce(function (s, q, i) { return s + Math.abs(q - r.exact[i]); }, 0) / N, '']],
          note: v.C > 1 ? 'Courant number above 1: the information cannot keep up and the solution grows without limit.' : '',
          plots: r.blown ? [] : [chartOf('Computed and exact', x, [{ name: 'Computed', values: r.u }, { name: 'Exact', values: r.exact, color: 2 }], 'u', 'position')] };
      },
      anim: function (v) {
        var N = Math.round(v.N), r = transport(v.scheme, v.C, N, v.shape, v.travel);
        return { title: 'Watch the shape travel', x: r.u.map(function (q, i) { return lab(i * r.dx); }), unit: 'u', xLabel: 'position',
          frames: r.frames.map(function (u, i) { return { label: 'step ' + Math.min(r.steps, i * r.every), series: [{ name: 'u', values: u.map(function (q) { return Math.max(-2, Math.min(2, q)); }) }] }; }) };
      },
      tips: 'Set the Courant number to exactly 1 with the upwind scheme. What happens to the error, and why?' },
    { name: '7. Grid convergence: how far can you trust the answer?',
      theory: 'Run the same model on three grids, each finer by the same ratio. How the answer changes reveals the <b>observed order</b>, an estimate of the value on an infinitely fine grid, and an error band called the Grid Convergence Index.',
      formulas: ['p = ln[(f₃ − f₂)/(f₂ − f₁)] / ln r', 'f_exact ≈ f₁ + (f₁ − f₂)/(r^p − 1)', 'GCI = 1.25 |(f₁ − f₂)/f₁| / (r^p − 1)'],
      inputs: [['f1', 'Result on the fine grid f₁', 0.9705], ['f2', 'Result on the medium grid f₂', 0.96854], ['f3', 'Result on the coarse grid f₃', 0.96178], ['r', 'Refinement ratio r', 2]],
      solve: function (v) {
        var a = v.f2 - v.f1, b = v.f3 - v.f2;
        need(v.r > 1 && a !== 0 && b !== 0 && v.f1 !== 0 && v.f2 !== 0, 'The three results must differ and r must exceed 1.');
        need(b / a > 0, 'The results swing up and down between grids: refine further before estimating the order.');
        var p = Math.log(b / a) / Math.log(v.r);
        need(p > 0, 'The changes do not shrink with refinement: the grids are not yet fine enough.');
        var k = Math.pow(v.r, p) - 1, ext = v.f1 - a / k, g1 = 1.25 * Math.abs(a / v.f1) / k, g2 = 1.25 * Math.abs(b / v.f2) / k;
        return { out: [['Observed order p', p, ''], ['Extrapolated value', String(Number(ext.toPrecision(6))), ''], ['GCI, fine grid', g1 * 100, '%'], ['GCI, medium grid', g2 * 100, '%'], ['Asymptotic check (near 1 is good)', g2 / (Math.pow(v.r, p) * g1), '']],
          plots: [{ title: 'Results approaching the limit', x: ['coarse', 'medium', 'fine', 'extrapolated'], series: [{ name: 'Result', values: [v.f3, v.f2, v.f1, ext] }], unit: 'result' }] };
      } },
    { name: '8. Water entering dry soil: Richards equation',
      theory: 'Flow in partly saturated soil: both the conductivity and the stored water depend on the pressure head, so the equation is strongly <b>nonlinear</b>. It is solved implicitly, iterating within each time step, with van Genuchten soil curves (saturated from 2 cm of suction).',
      formulas: ['∂θ/∂t = ∂/∂z [K(h)(∂h/∂z − 1)]  (z downward)', 'θ(h) = θ_r + (θ_s − θ_r)[1 + |αh|ⁿ]^(−m),  m = 1 − 1/n'],
      inputs: [['soil', 'Soil', 'loam', Object.keys(SOILS).map(function (k) { return [k, SOILS[k][0]]; })], ['depth', 'Column depth (m)', 1], ['hi', 'Starting pressure head (m, negative)', -3], ['hs', 'Head at the surface (m)', 0], ['hours', 'Time (hours)', 6]],
      solve: function (v) {
        need(v.depth >= 0.2 && v.depth <= 5 && v.hi < 0 && v.hi >= -50 && v.hs >= v.hi && v.hs <= 0.5 && v.hours > 0 && v.hours <= 240, 'Depth 0.2 to 5 m, starting head negative, surface head up to 0.5 m, time up to 240 h.');
        var r = richards(v.soil, v.depth, v.hi, v.hs, v.hours), last = r.profiles[r.profiles.length - 1], mid = (r.theta[0] + r.theta[1]) / 2, front = 0, i;
        for (i = 0; i < last.length; i++) if (last[i] > mid) front = r.z[i];
        return { out: [['Water taken in', r.inflow * 1000, 'mm'], ['Depth of the wetting front', front, 'm'], ['Saturated conductivity', r.Ks * 100, 'cm/h'], ['Mass balance error', r.error, '%']],
          note: front > v.depth * 0.95 ? 'The water has reached the bottom, which is held at the starting head.' : '',
          plots: [chartOf('Moisture with depth at the end', r.z, [{ name: 'Start', values: r.profiles[0], color: 2 }, { name: 'End', values: last }], 'water content θ', 'depth (m)'), chartOf('Water taken in over time', r.times, [{ name: 'Cumulative', values: r.total.map(function (q) { return q * 1000; }) }], 'depth of water (mm)', 'time (h)')] };
      },
      anim: function (v) {
        var r = richards(v.soil, v.depth, v.hi, v.hs, v.hours);
        return { title: 'The wetting front moving down', x: r.z.map(lab), unit: 'water content θ', xLabel: 'depth (m)',
          frames: r.profiles.map(function (p, i) { return { label: 't = ' + n(r.frameTime[i], 2) + ' h', series: [{ name: 'θ', values: p }] }; }) };
      },
      tips: 'Compare sand and clay loam for the same six hours.' }
  ];

  window.HXTRA = { key: 'numlearn-part', only: PARTS, extra: {}, more: [], references: [
    ['Books', ['Versteeg, H. K. and Malalasekera, W. (2007). An Introduction to Computational Fluid Dynamics: The Finite Volume Method, 2nd edition. Pearson.', 'Ferziger, J. H. and Perić, M. Computational Methods for Fluid Dynamics. Springer.', 'Patankar, S. V. (1980). Numerical Heat Transfer and Fluid Flow. Hemisphere.', 'Andersson, B. and others. Computational Fluid Dynamics for Engineers. Cambridge University Press.', 'Olsen, N. R. B. Numerical Modelling and Hydraulics (lecture book, NTNU).']],
    ['Papers', ['Roache, P. J. (1994). Perspective: a method for uniform reporting of grid refinement studies. Journal of Fluids Engineering, 116, 405–413.', 'Vogel, T., van Genuchten, M. Th. and Cislerova, M. (2001). Effect of the shape of the soil hydraulic functions near saturation on variably-saturated flow predictions. Advances in Water Resources, 24, 133–144.', 'Celia, M. A., Bouloutas, E. T. and Zarba, R. L. (1990). A general mass-conservative numerical solution for the unsaturated flow equation. Water Resources Research, 26, 1483–1496.', 'van Genuchten, M. Th. (1980). A closed-form equation for predicting the hydraulic conductivity of unsaturated soils. Soil Science Society of America Journal, 44, 892–898.']],
    ['Free software to go further', ['<a href="https://www.openfoam.com/" target="_blank" rel="noopener">OpenFOAM</a>: open-source finite volume flow solver.', '<a href="https://www.hec.usace.army.mil/software/hec-ras/" target="_blank" rel="noopener">HEC-RAS</a>: river hydraulics in one and two dimensions.']]
  ] };
})();
