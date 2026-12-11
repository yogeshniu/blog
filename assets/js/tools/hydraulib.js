/* Hydraulics solvers (SI units), exposed as window.HX. Pure functions.
 * Open channel: uniform, critical, gradually, rapidly and spatially varied flow, surges, dam break, routing.
 * Closed conduit: friction, pipe systems, water hammer (method of characteristics), surge tank, culverts.
 * Transport: 1D advection-diffusion schemes.
 */
(function () {
  var g = 9.81;

  function bisect(f, lo, hi, n) {
    var flo = f(lo), i, mid, fm;
    for (i = 0; i < (n || 100); i++) {
      mid = (lo + hi) / 2; fm = f(mid);
      if ((fm < 0) === (flo < 0)) { lo = mid; flo = fm; } else hi = mid;
    }
    return (lo + hi) / 2;
  }

  /* ---- sections: shape 'rect' | 'trap' | 'tri' | 'circle' ---- */
  function geom(s, y) {
    if (s.shape === 'circle') {
      var th = 2 * Math.acos(Math.max(-1, Math.min(1, 1 - 2 * y / s.D)));
      var A = s.D * s.D / 8 * (th - Math.sin(th)), P = s.D * th / 2;
      return { A: A, P: P, T: Math.max(1e-6, s.D * Math.sin(th / 2)), R: P ? A / P : 0 };
    }
    var b = s.shape === 'tri' ? 0 : s.b, z = s.shape === 'rect' ? 0 : s.z;
    var area = (b + z * y) * y, per = b + 2 * y * Math.sqrt(1 + z * z);
    return { A: area, P: per, T: b + 2 * z * y, R: per ? area / per : 0 };
  }
  function top(s) { return s.shape === 'circle' ? s.D * 0.999 : 200; }
  function manningQ(s, y, n, S) { var q = geom(s, y); return q.A * Math.pow(q.R, 2 / 3) * Math.sqrt(S) / n; }
  function normalDepth(s, Q, n, S) {
    if (!(S > 0)) return null;
    var hi = s.shape === 'circle' ? 0.938 * s.D : top(s);
    if (manningQ(s, hi, n, S) < Q) return null;
    return bisect(function (y) { return manningQ(s, y, n, S) - Q; }, 1e-6, hi);
  }
  function froude2(s, Q, y) { var q = geom(s, y); return Q * Q * q.T / (g * Math.pow(q.A, 3)); }
  function criticalDepth(s, Q) {
    var hi = top(s);
    if (froude2(s, Q, hi) > 1) return null;
    return bisect(function (y) { return 1 - froude2(s, Q, y); }, 1e-5, hi);
  }
  function energy(s, Q, y) { var A = geom(s, y).A; return y + Q * Q / (2 * g * A * A); }
  function frictionSlope(s, Q, y, n) { var q = geom(s, y); return n * n * Q * Math.abs(Q) / (q.A * q.A * Math.pow(q.R, 4 / 3)); }
  /* first moment of area about the water surface: integral of A(h) dh */
  function moment(s, y) {
    var N = 200, h = y / N, sum = geom(s, y).A, i;
    for (i = 1; i < N; i++) sum += (i % 2 ? 4 : 2) * geom(s, i * h).A;
    return sum * h / 3;
  }
  function momentum(s, Q, y) { return Q * Q / (g * geom(s, y).A) + moment(s, y); }
  function conjugate(s, Q, y) {
    var yc = criticalDepth(s, Q), M = momentum(s, Q, y);
    if (!yc) return null;
    return y < yc ? bisect(function (d) { return momentum(s, Q, d) - M; }, yc, top(s)) : bisect(function (d) { return M - momentum(s, Q, d); }, 1e-4, yc);
  }

  /* ---- gradually varied flow ---- */
  function slopeDy(s, Q, n, S0, y) { return (S0 - frictionSlope(s, Q, y, n)) / (1 - froude2(s, Q, y)); }
  function classify(s, Q, n, S0, y) {
    var yc = criticalDepth(s, Q), yn = normalDepth(s, Q, n, S0);
    if (!(S0 > 0)) return (S0 === 0 ? 'H' : 'A') + (y > yc ? '2' : '3');
    if (!yn) return 'above conveyance';
    var letter = Math.abs(yn - yc) / yc < 0.01 ? 'C' : yn > yc ? 'M' : 'S';
    var hi = Math.max(yn, yc), lo = Math.min(yn, yc);
    return letter + (y > hi ? '1' : y < lo ? '3' : '2');
  }
  /* direct step: distance for each depth increment from y1 to y2. x is positive downstream. */
  function directStep(s, Q, n, S0, y1, y2, N) {
    var x = 0, out = [{ y: y1, x: 0 }], i, ya, yb;
    for (i = 1; i <= N; i++) {
      ya = y1 + (y2 - y1) * (i - 1) / N; yb = y1 + (y2 - y1) * i / N;
      x += (energy(s, Q, yb) - energy(s, Q, ya)) / (S0 - (frictionSlope(s, Q, ya, n) + frictionSlope(s, Q, yb, n)) / 2);
      out.push({ y: yb, x: x });
    }
    return out;
  }
  /* march a fixed distance from the control depth. method: 'standard' | 'euler' | 'heun' | 'rk4' */
  function profile(s, Q, n, S0, y0, length, N, method) {
    var yc = criticalDepth(s, Q), sub = y0 >= yc, dx = (sub ? -1 : 1) * length / N, y = y0, out = [{ x: 0, y: y0 }], i, next, k1, k2, k3, k4;
    var f = function (d) { return slopeDy(s, Q, n, S0, d); };
    for (i = 1; i <= N; i++) {
      if (method === 'standard') {
        var E1 = energy(s, Q, y), S1 = frictionSlope(s, Q, y, n);
        var res = function (d) { return energy(s, Q, d) - E1 - (S0 - (S1 + frictionSlope(s, Q, d, n)) / 2) * dx; };
        var lo = sub ? yc * 1.0001 : 1e-4, hi = sub ? top(s) : yc * 0.9999;
        if ((res(lo) < 0) === (res(hi) < 0)) break;
        next = bisect(res, lo, hi, 80);
      } else {
        var left = dx, guard = 0, h;
        next = y;
        while (Math.abs(left) > 1e-9 && guard++ < 20000) {
          k1 = f(next);
          h = left;
          if (Math.abs(k1 * h) > 0.002 * next) h = (left < 0 ? -1 : 1) * Math.min(Math.abs(left), Math.max(Math.abs(dx) / 5000, 0.002 * next / Math.abs(k1)));
          if (method === 'euler') next += k1 * h;
          else if (method === 'heun') { k2 = f(next + k1 * h); next += (k1 + k2) * h / 2; }
          else { k2 = f(next + k1 * h / 2); k3 = f(next + k2 * h / 2); k4 = f(next + k3 * h); next += (k1 + 2 * k2 + 2 * k3 + k4) * h / 6; }
          left -= h;
          if (!isFinite(next) || (sub ? next < yc : next > yc)) break;
        }
      }
      /* stop at the critical depth, where the gradually varied assumption ends */
      if (!isFinite(next) || next <= 0 || (sub ? next < yc : next > yc)) break;
      y = next;
      out.push({ x: i * dx, y: y });
    }
    return out;
  }

  /* ---- spatially varied flow, integrated upstream from the downstream end ---- */
  function spatially(s, n, S0, L, Qend, yend, lateral, N) {
    var dx = L / N, x = L, y = yend, Q = Qend, out = [{ x: x, y: y, Q: Q }], i;
    function rates(yy, QQ) {
      var q = lateral(yy);                                   /* dQ/dx: positive = water coming in */
      var A = geom(s, yy).A, share = q > 0 ? 2 : 1;          /* entering side flow has no downstream momentum */
      return { q: q, dy: (S0 - frictionSlope(s, QQ, yy, n) - share * QQ * q / (g * A * A)) / (1 - froude2(s, QQ, yy)) };
    }
    for (i = 0; i < N; i++) {
      var a = rates(y, Q), b = rates(y - a.dy * dx, Q - a.q * dx);
      y -= (a.dy + b.dy) * dx / 2; Q -= (a.q + b.q) * dx / 2; x -= dx;
      if (!isFinite(y) || y <= 0 || Q < -1e-6) break;
      out.push({ x: x, y: y, Q: Math.max(0, Q) });
    }
    return out.reverse();
  }

  /* ---- surge from a gate movement: wave travelling upstream in a rectangular channel ---- */
  function surge(y1, V1, V2) {
    function speed(y2) { return Math.sqrt(g * y2 * (y1 + y2) / (2 * y1)) - V1; }
    var rising = V2 < V1;
    var y2 = bisect(function (d) { var w = speed(d); return (V1 + w) * y1 - (V2 + w) * d; }, rising ? y1 : 1e-3, rising ? y1 + 50 : y1);
    return { y2: y2, speed: speed(y2), height: y2 - y1 };
  }

  /* ---- dam break on a flat frictionless bed ---- */
  function damExact(h0, hd, t, x) {
    var c0 = Math.sqrt(g * h0);
    if (x <= -c0 * t) return h0;
    if (hd <= 0) return x >= 2 * c0 * t ? 0 : Math.pow(2 * c0 - x / t, 2) / (9 * g);
    function behind(S) { return hd / 2 * (Math.sqrt(1 + 8 * S * S / (g * hd)) - 1); }
    var S = bisect(function (v) { return (v - v * hd / behind(v)) - 2 * (c0 - Math.sqrt(g * behind(v))); }, Math.sqrt(g * hd) * 1.000001, 10 * c0 + 10);
    var hm = behind(S), um = 2 * (c0 - Math.sqrt(g * hm)), tail = um - Math.sqrt(g * hm);
    if (x >= S * t) return hd;
    if (x >= tail * t) return hm;
    return Math.pow(2 * c0 - x / t, 2) / (9 * g);
  }
  function damNumeric(h0, hd, t, half, N, scheme) {
    var dx = 2 * half / N, h = [], q = [], i, time = 0;
    var dry = Math.max(hd, 1e-3);
    for (i = 0; i < N; i++) { h.push(-half + (i + 0.5) * dx < 0 ? h0 : dry); q.push(0); }
    function f1(a, b) { return b; }
    function f2(a, b) { return b * b / a + g * a * a / 2; }
    while (time < t - 1e-9) {
      var smax = 0;
      for (i = 0; i < N; i++) smax = Math.max(smax, Math.abs(q[i] / h[i]) + Math.sqrt(g * h[i]));
      var dt = Math.min(0.8 * dx / smax, t - time), r = dt / dx, nh = h.slice(), nq = q.slice();
      if (scheme === 'lax') {
        for (i = 1; i < N - 1; i++) {
          nh[i] = (h[i - 1] + h[i + 1]) / 2 - r / 2 * (f1(h[i + 1], q[i + 1]) - f1(h[i - 1], q[i - 1]));
          nq[i] = (q[i - 1] + q[i + 1]) / 2 - r / 2 * (f2(h[i + 1], q[i + 1]) - f2(h[i - 1], q[i - 1]));
        }
      } else {
        var ph = h.slice(), pq = q.slice();
        for (i = 0; i < N - 1; i++) {
          ph[i] = Math.max(1e-4, h[i] - r * (f1(h[i + 1], q[i + 1]) - f1(h[i], q[i])));
          pq[i] = q[i] - r * (f2(h[i + 1], q[i + 1]) - f2(h[i], q[i]));
        }
        for (i = 1; i < N - 1; i++) {
          nh[i] = (h[i] + ph[i] - r * (f1(ph[i], pq[i]) - f1(ph[i - 1], pq[i - 1]))) / 2;
          nq[i] = (q[i] + pq[i] - r * (f2(ph[i], pq[i]) - f2(ph[i - 1], pq[i - 1]))) / 2;
        }
        /* a little smoothing where the surface jumps, to stop the scheme ringing at the front */
        var sh = nh.slice(), sq = nq.slice();
        function sensor(k) { return Math.abs(sh[k + 1] - 2 * sh[k] + sh[k - 1]) / (sh[k + 1] + 2 * sh[k] + sh[k - 1]); }
        for (i = 2; i < N - 3; i++) {
          var e1 = 0.5 * Math.max(sensor(i), sensor(i + 1)), e0 = 0.5 * Math.max(sensor(i), sensor(i - 1));
          nh[i] = sh[i] + e1 * (sh[i + 1] - sh[i]) - e0 * (sh[i] - sh[i - 1]);
          nq[i] = sq[i] + e1 * (sq[i + 1] - sq[i]) - e0 * (sq[i] - sq[i - 1]);
        }
      }
      for (i = 0; i < N; i++) { if (nh[i] < 1e-3) { nh[i] = 1e-3; nq[i] = 0; } }
      h = nh; q = nq; time += dt;
    }
    return { x: h.map(function (v, k) { return -half + (k + 0.5) * dx; }), h: h };
  }

  /* ---- kinematic wave routing in a wide rectangular channel ---- */
  function kinematic(b, n, S0, L, base, peak, tp, tb, linear) {
    var alpha = Math.sqrt(S0) / (n * Math.pow(b, 2 / 3)), m = 5 / 3;
    function area(Q) { return Math.pow(Q / alpha, 1 / m); }
    var N = 40, dx = L / N, cmax = m * alpha * Math.pow(area(peak), m - 1), dt = 0.8 * dx / cmax, cref = m * alpha * Math.pow(area((base + peak) / 2), m - 1);
    var A = [], i, t, time = [], inflow = [], outflow = [], end = tb + 2 * L / (m * alpha * Math.pow(area(base), m - 1));
    for (i = 0; i <= N; i++) A.push(area(base));
    function inQ(tt) { return tt <= tp ? base + (peak - base) * tt / tp : tt < tb ? peak - (peak - base) * (tt - tp) / (tb - tp) : base; }
    for (t = 0; t <= end && time.length < 100000; t += dt) {
      var next = A.slice();
      next[0] = area(inQ(t + dt));
      for (i = 1; i <= N; i++) {
        var flux = linear ? cref * (A[i] - A[i - 1]) : alpha * (Math.pow(A[i], m) - Math.pow(A[i - 1], m));
        next[i] = Math.max(1e-6, A[i] - dt / dx * flux);
      }
      A = next;
      time.push(t + dt); inflow.push(inQ(t + dt));
      outflow.push(linear ? base + cref * (A[N] - area(base)) : alpha * Math.pow(A[N], m));
    }
    return { time: time, inflow: inflow, outflow: outflow, celerity: cref };
  }

  /* ---- pipes ---- */
  function friction(Re, rel) {
    if (Re < 2300) return 64 / Math.max(Re, 1);
    var f = 0.25 / Math.pow(Math.log(rel / 3.7 + 5.74 / Math.pow(Re, 0.9)) / Math.LN10, 2), i;   /* Swamee-Jain start */
    for (i = 0; i < 20; i++) f = Math.pow(-2 * Math.log(rel / 3.7 + 2.51 / (Re * Math.sqrt(f))) / Math.LN10, -2);  /* Colebrook-White */
    return f;
  }
  function pipe(Q, D, L, ks, K, nu) {
    var V = Q / (Math.PI * D * D / 4), Re = V * D / nu, f = friction(Re, ks / D), hf = f * L / D * V * V / (2 * g), hm = K * V * V / (2 * g);
    return { V: V, Re: Re, f: f, hf: hf, hm: hm, h: hf + hm };
  }
  function pipeFlow(h, D, L, ks, K, nu) { return bisect(function (Q) { return pipe(Q, D, L, ks, K, nu).h - h; }, 1e-8, 1e5); }

  /* water hammer: reservoir - pipe - valve, valve closing linearly in Tc seconds */
  function hammer(H0, L, D, e, E, K, f, Q0, Tc, duration) {
    var A = Math.PI * D * D / 4, a = Math.sqrt(K / 1000 / (1 + K * D / (E * e))), N = 20, dx = L / N, dt = dx / a;
    var B = a / (g * A), R = f * dx / (2 * g * D * A * A), H = [], Q = [], i, t;
    for (i = 0; i <= N; i++) { H.push(H0 - i * R * Q0 * Q0); Q.push(Q0); }
    var Hv = H[N], time = [0], valve = [H[N]], middle = [H[N / 2]], profiles = [H.slice()], frameTime = [0];
    var every = Math.max(1, Math.round(duration / dt / 80)), count = 0;
    if (!(Hv > 0)) return null;
    for (t = dt; t <= duration && time.length < 20000; t += dt) {
      var h2 = H.slice(), q2 = Q.slice(), CP, CM;
      for (i = 1; i < N; i++) {
        CP = H[i - 1] + B * Q[i - 1] - R * Q[i - 1] * Math.abs(Q[i - 1]);
        CM = H[i + 1] - B * Q[i + 1] + R * Q[i + 1] * Math.abs(Q[i + 1]);
        h2[i] = (CP + CM) / 2; q2[i] = (h2[i] - CM) / B;
      }
      CM = H[1] - B * Q[1] + R * Q[1] * Math.abs(Q[1]);
      h2[0] = H0; q2[0] = (H0 - CM) / B;
      CP = H[N - 1] + B * Q[N - 1] - R * Q[N - 1] * Math.abs(Q[N - 1]);
      var tau = t >= Tc ? 0 : 1 - t / Tc, Cv = Math.pow(tau * Q0, 2) / (2 * Hv);
      q2[N] = tau === 0 ? 0 : -B * Cv + Math.sqrt(Math.max(0, Math.pow(B * Cv, 2) + 2 * Cv * CP));
      h2[N] = CP - B * q2[N];
      H = h2; Q = q2;
      time.push(t); valve.push(H[N]); middle.push(H[N / 2]);
      if (++count % every === 0) { profiles.push(H.slice()); frameTime.push(t); }
    }
    return { a: a, profiles: profiles, frameTime: frameTime, time: time, valve: valve, middle: middle, max: Math.max.apply(null, valve), min: Math.min.apply(null, valve), steady: Hv, V0: Q0 / A };
  }

  /* simple surge tank after a load change from Q0 to Q1 (turbine flow), level z measured from reservoir level */
  function surgeTank(L, At, As, hf, Q0, Q1, duration) {
    var c = Q0 ? hf / (Q0 * Q0) : 0, dt = 0.5, Q = Q0, z = -hf, t, time = [0], level = [z];
    function dQ(q, zz) { return g * At / L * (-zz - c * q * Math.abs(q)); }
    function dz(q) { return (q - Q1) / As; }
    for (t = dt; t <= duration; t += dt) {
      var k1q = dQ(Q, z), k1z = dz(Q), k2q = dQ(Q + k1q * dt / 2, z + k1z * dt / 2), k2z = dz(Q + k1q * dt / 2);
      var k3q = dQ(Q + k2q * dt / 2, z + k2z * dt / 2), k3z = dz(Q + k2q * dt / 2), k4q = dQ(Q + k3q * dt, z + k3z * dt), k4z = dz(Q + k3q * dt);
      Q += dt * (k1q + 2 * k2q + 2 * k3q + k4q) / 6;
      z += dt * (k1z + 2 * k2z + 2 * k3z + k4z) / 6;
      time.push(t); level.push(z);
    }
    return { time: time, level: level, max: Math.max.apply(null, level), min: Math.min.apply(null, level) };
  }

  /* box culvert headwater above the inlet invert: the larger of inlet and outlet control */
  function culvert(Q, B, H, L, S0, n, Ke, TW) {
    var unsub = Math.pow(Q / (B * Math.pow(2 / 3, 1.5) * Math.sqrt(g) * 0.9), 2 / 3);
    var sub = H / 2 + Math.pow(Q / (0.6 * B * H), 2) / (2 * g);
    var inlet = unsub <= 1.2 * H ? unsub : Math.max(sub, 1.2 * H);
    var A = B * H, R = A / (2 * (B + H)), V = Q / A, yc = Math.pow(Q * Q / (g * B * B), 1 / 3);
    var tail = Math.max(TW, (Math.min(yc, H) + H) / 2);
    var outlet = tail + (1 + Ke + 2 * g * n * n * L / Math.pow(R, 4 / 3)) * V * V / (2 * g) - S0 * L;
    return { inlet: inlet, outlet: outlet, HW: Math.max(inlet, outlet), V: V };
  }

  /* ---- 1D advection-diffusion of a pulse ---- */
  function transport(U, D, L, dx, dt, T, x0, sigma) {
    var N = Math.round(L / dx), steps = Math.max(1, Math.round(T / dt)), i, k;
    dt = T / steps;
    var cr = U * dt / dx, d = D * dt / (dx * dx), x = [], first = [], second = [], exact = [];
    for (i = 0; i <= N; i++) { x.push(i * dx); var c = Math.exp(-Math.pow(i * dx - x0, 2) / (2 * sigma * sigma)); first.push(c); second.push(c); }
    for (k = 0; k < steps; k++) {
      var a = first.slice(), b = second.slice();
      for (i = 1; i < N; i++) {
        a[i] = first[i] - cr * (first[i] - first[i - 1]) + d * (first[i + 1] - 2 * first[i] + first[i - 1]);
        var up2 = i >= 2 ? second[i - 2] : 0;
        /* second-order upwind in space and time (Beam-Warming) */
        b[i] = second[i] - cr / 2 * (3 * second[i] - 4 * second[i - 1] + up2) + cr * cr / 2 * (second[i] - 2 * second[i - 1] + up2) +
          d * (second[i + 1] - 2 * second[i] + second[i - 1]);
      }
      first = a; second = b;
    }
    var s2 = sigma * sigma + 2 * D * T;
    for (i = 0; i <= N; i++) exact.push(sigma / Math.sqrt(s2) * Math.exp(-Math.pow(i * dx - x0 - U * T, 2) / (2 * s2)));
    return { x: x, first: first, second: second, exact: exact, courant: cr, diffusion: d, falseD: U * dx * (1 - cr) / 2 };
  }

  /* ---- compound channel: main channel with two flood plains (vertical divisions) ---- */
  function compound(b, d, bl, br, nm, nf, S, y) {
    var parts = [{ A: b * Math.min(y, d) + b * Math.max(0, y - d), P: b + 2 * Math.min(y, d), n: nm }];
    if (y > d) [bl, br].forEach(function (w) { if (w > 0) parts.push({ A: w * (y - d), P: w + (y - d), n: nf }); });
    var K = 0, A = 0, P = 0, cube = 0;
    parts.forEach(function (p) {
      p.K = p.A > 0 ? p.A * Math.pow(p.A / p.P, 2 / 3) / p.n : 0;
      K += p.K; A += p.A; P += p.P; if (p.A > 0) cube += Math.pow(p.K, 3) / (p.A * p.A);
    });
    var nSum = parts.reduce(function (s, p) { return s + p.P * Math.pow(p.n, 1.5); }, 0);
    return { Q: K * Math.sqrt(S), A: A, V: K * Math.sqrt(S) / A, alpha: cube / (Math.pow(K, 3) / (A * A)), ne: Math.pow(nSum / P, 2 / 3), mainShare: parts[0].K / K * 100 };
  }

  /* ---- sediment ---- */
  /* fall velocity of natural grains (Ferguson and Church, 2004); d in metres */
  function fallVelocity(d, s) { var R = s - 1, nu = 1.0e-6; return R * g * d * d / (18 * nu + Math.sqrt(0.75 * 1.0 * R * g * d * d * d)); }
  /* critical Shields number (Soulsby fit of the Shields curve) */
  function shields(d, s) { var D = d * Math.pow(g * (s - 1) / 1.0e-12, 1 / 3); return 0.30 / (1 + 1.2 * D) + 0.055 * (1 - Math.exp(-0.02 * D)); }

  /* ---- level-pool reservoir routing with an ungated spillway (storage-indication) ---- */
  function reservoir(area, crestL, C, peak, tp, tb, base, h0) {
    var dt = Math.max(30, tb / 600), t, h = h0, time = [], inflow = [], outflow = [], level = [];
    function inQ(tt) { return tt <= tp ? base + (peak - base) * tt / tp : tt < tb ? peak - (peak - base) * (tt - tp) / (tb - tp) : base; }
    function outQ(head) { return C * crestL * Math.pow(Math.max(0, head), 1.5); }
    for (t = 0; t <= tb * 2 && time.length < 5000; t += dt) {
      var I = (inQ(t) + inQ(t + dt)) / 2, mid = h + dt / 2 * (inQ(t) - outQ(h)) / area;
      h = Math.max(0, h + dt * (I - outQ(mid)) / area);
      time.push(t + dt); inflow.push(inQ(t + dt)); outflow.push(outQ(h)); level.push(h);
    }
    return { time: time, inflow: inflow, outflow: outflow, level: level };
  }

  /* ---- Muskingum-Cunge: Muskingum constants taken from the channel itself (wide rectangle) ---- */
  function cunge(b, n, S, L, base, peak, tp, tb, reaches) {
    var ref = base + (peak - base) / 2, y = Math.pow(ref * n / (b * Math.sqrt(S)), 0.6), c = 5 / 3 * ref / (b * y), dx = L / reaches;
    var K = dx / c, X = 0.5 * (1 - ref / (b * S * c * dx)), dt = Math.max(60, Math.min(tp / 20, 2 * K));
    var den = 2 * K * (1 - X) + dt, c0 = (dt - 2 * K * X) / den, c1 = (dt + 2 * K * X) / den, c2 = (2 * K * (1 - X) - dt) / den;
    function inQ(tt) { return tt <= tp ? base + (peak - base) * tt / tp : tt < tb ? peak - (peak - base) * (tt - tp) / (tb - tp) : base; }
    var time = [], t, I = [], i, j;
    for (t = 0; t <= tb + 2.5 * L / c && time.length < 4000; t += dt) { time.push(t); I.push(inQ(t)); }
    var Q = I.slice();
    for (j = 0; j < reaches; j++) {
      var O = [Q[0]];
      for (i = 1; i < Q.length; i++) O.push(c0 * Q[i] + c1 * Q[i - 1] + c2 * O[i - 1]);
      Q = O;
    }
    return { time: time, inflow: I, outflow: Q, K: K, X: X, celerity: c };
  }

  /* ---- Preissmann implicit scheme for the full Saint-Venant equations, rectangular channel ----
     upstream: discharge hydrograph; downstream: uniform-flow rating. Solved by Newton iteration. */
  function preissmann(b, n, S, L, base, peak, tp, tb, N, theta) {
    var dx = L / N, y0 = normalDepth({ shape: 'rect', b: b, z: 0 }, base, n, S), c = 5 / 3 * base / (b * y0);
    var dt = Math.max(60, tp / 25), M = 2 * (N + 1), y = [], Q = [], i, t;
    for (i = 0; i <= N; i++) { y.push(y0); Q.push(base); }
    function inQ(tt) { return tt <= tp ? base + (peak - base) * tt / tp : tt < tb ? peak - (peak - base) * (tt - tp) / (tb - tp) : base; }
    function Sf(q, h) { var A = b * h, R = A / (b + 2 * h); return n * n * q * Math.abs(q) / (A * A * Math.pow(R, 4 / 3)); }
    var time = [0], inflow = [base], outflow = [base], depth = [y0], mid = [y0];
    var end = tb + 2.5 * L / c;
    for (t = dt; t <= end && time.length < 600; t += dt) {
      var yo = y.slice(), qo = Q.slice(), yn = y.slice(), qn = Q.slice(), it;
      var residual = function (v) {
        var r = [v[1] - inQ(t)], j;
        for (j = 0; j < N; j++) {
          var h1 = v[2 * j], q1 = v[2 * j + 1], h2 = v[2 * j + 2], q2 = v[2 * j + 3], H1 = yo[j], q10 = qo[j], H2 = yo[j + 1], q20 = qo[j + 1];
          var A1 = b * h1, A2 = b * h2, A10 = b * H1, A20 = b * H2;
          r.push((A1 + A2 - A10 - A20) / (2 * dt) + (theta * (q2 - q1) + (1 - theta) * (q20 - q10)) / dx);
          var flux = theta * (q2 * q2 / A2 - q1 * q1 / A1) / dx + (1 - theta) * (q20 * q20 / A20 - q10 * q10 / A10) / dx;
          var area = theta * (A1 + A2) / 2 + (1 - theta) * (A10 + A20) / 2;
          var surface = theta * (h2 - h1) / dx + (1 - theta) * (H2 - H1) / dx;
          var drag = theta * (Sf(q1, h1) + Sf(q2, h2)) / 2 + (1 - theta) * (Sf(q10, H1) + Sf(q20, H2)) / 2;
          r.push((q1 + q2 - q10 - q20) / (2 * dt) + flux + g * area * (surface - S + drag));
        }
        var last = v[2 * N];
        r.push(v[2 * N + 1] - b * last * Math.pow(b * last / (b + 2 * last), 2 / 3) * Math.sqrt(S) / n);
        return r;
      };
      var v = [];
      for (i = 0; i <= N; i++) v.push(yn[i], qn[i]);
      for (it = 0; it < 12; it++) {
        var r = residual(v), norm = 0, J = [], k, row, col;
        for (k = 0; k < M; k++) norm = Math.max(norm, Math.abs(r[k]));
        if (norm < 1e-7) break;
        for (row = 0; row < M; row++) J.push(new Array(M + 1).fill(0));
        for (col = 0; col < M; col++) {
          var step = col % 2 ? 1e-3 : 1e-6, keep = v[col];
          v[col] = keep + step;
          var rp = residual(v);
          v[col] = keep;
          for (row = 0; row < M; row++) J[row][col] = (rp[row] - r[row]) / step;
        }
        for (row = 0; row < M; row++) J[row][M] = -r[row];
        for (col = 0; col < M; col++) {             /* Gaussian elimination with pivoting; the matrix is narrow-banded */
          var best = col;
          for (row = col + 1; row < Math.min(M, col + 4); row++) if (Math.abs(J[row][col]) > Math.abs(J[best][col])) best = row;
          var swapRow = J[col]; J[col] = J[best]; J[best] = swapRow;
          if (!J[col][col]) return null;
          for (row = col + 1; row < Math.min(M, col + 4); row++) {
            var f = J[row][col] / J[col][col];
            if (f) for (k = col; k <= M; k++) J[row][k] -= f * J[col][k];
          }
        }
        var d = new Array(M);
        for (row = M - 1; row >= 0; row--) {
          var sum = J[row][M];
          for (k = row + 1; k < M; k++) sum -= J[row][k] * d[k];
          d[row] = sum / J[row][row];
        }
        for (k = 0; k < M; k++) v[k] += d[k];
        if (!isFinite(v[0])) return null;
      }
      for (i = 0; i <= N; i++) { y[i] = v[2 * i]; Q[i] = v[2 * i + 1]; }
      time.push(t); inflow.push(inQ(t)); outflow.push(Q[N]); depth.push(y[0]); mid.push(y[Math.floor(N / 2)]);
    }
    return { time: time, inflow: inflow, outflow: outflow, upstreamDepth: depth, midDepth: mid };
  }

  /* Wide rectangular channel: upstream constant discharge per metre, downstream gate changing the velocity to
     `share` of its starting value in Tc seconds. Subcritical flow only. */
  function characteristics(y0, V0, L, n, S0, share, Tc, duration, N) {
    var dx = L / N, y = [], V = [], i, t = 0, q = V0 * y0, times = [0], gate = [y0], up = [y0], frames = [y0], profiles = [], frameTime = [0], nextFrame = duration / 60;
    for (i = 0; i <= N; i++) { y.push(y0); V.push(V0); }
    profiles.push(y.slice());
    function Sf(v, h) { return n * n * v * Math.abs(v) / Math.pow(h, 4 / 3); }
    function at(arr, j, k, f) { return arr[j] + (arr[k] - arr[j]) * f; }
    var guard = 0;
    while (t < duration - 1e-9 && guard++ < 20000) {
      var fastest = 0;
      for (i = 0; i <= N; i++) fastest = Math.max(fastest, Math.abs(V[i]) + Math.sqrt(g * y[i]));
      var dt = Math.min(0.9 * dx / fastest, duration - t), ny = y.slice(), nV = V.slice();
      for (i = 0; i <= N; i++) {
        var c = Math.sqrt(g * y[i]), plus = null, minus = null, f, vv, cc;
        if (i > 0) {                       /* C+ arrives from upstream */
          f = Math.min(1, (V[i] + c) * dt / dx);
          vv = at(V, i, i - 1, f); cc = Math.sqrt(g * at(y, i, i - 1, f));
          plus = vv + 2 * cc + g * (S0 - Sf(vv, cc * cc / g)) * dt;
        }
        if (i < N) {                       /* C- arrives from downstream */
          f = Math.min(1, (c - V[i]) * dt / dx);
          vv = at(V, i, i + 1, f); cc = Math.sqrt(g * at(y, i, i + 1, f));
          minus = vv - 2 * cc + g * (S0 - Sf(vv, cc * cc / g)) * dt;
        }
        var cp, vp;
        if (i === 0) {                     /* upstream: keep the discharge */
          cp = bisect(function (x) { return (minus + 2 * x) * x * x / g - q; }, Math.max(1e-3, -minus / 2), 60);
          vp = minus + 2 * cp;
        } else if (i === N) {              /* downstream: gate sets the velocity */
          var now = t + dt;
          vp = V0 * (now >= Tc ? share : 1 + (share - 1) * now / Tc);
          cp = (plus - vp) / 2;
        } else { vp = (plus + minus) / 2; cp = (plus - minus) / 4; }
        if (!(cp > 0) || Math.abs(vp) >= cp * 1.5) return null;
        ny[i] = cp * cp / g; nV[i] = vp;
      }
      y = ny; V = nV; t += dt;
      times.push(t); gate.push(y[N]); up.push(y[0]);
      if (t >= nextFrame - 1e-9) { profiles.push(y.slice()); frameTime.push(t); nextFrame += duration / 60; }
    }
    return { time: times, gate: gate, upstream: up, profiles: profiles, frameTime: frameTime, x: y.map(function (v, k) { return k * dx; }), y: y, V: V };
  }

  window.HX = { g: g, characteristics: characteristics, compound: compound, fallVelocity: fallVelocity, shields: shields, reservoir: reservoir, cunge: cunge, preissmann: preissmann, bisect: bisect, geom: geom, manningQ: manningQ, normalDepth: normalDepth, criticalDepth: criticalDepth, energy: energy, froude2: froude2,
    frictionSlope: frictionSlope, momentum: momentum, conjugate: conjugate, classify: classify, directStep: directStep, profile: profile, spatially: spatially,
    surge: surge, damExact: damExact, damNumeric: damNumeric, kinematic: kinematic, friction: friction, pipe: pipe, pipeFlow: pipeFlow, hammer: hammer,
    surgeTank: surgeTank, culvert: culvert, transport: transport };
})();
