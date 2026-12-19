/* Structural analysis engine for the tools and lessons. Everything is the displacement (stiffness) method:
   beams: 2 unknowns per node (deflection v, rotation θ); plane trusses: 2 unknowns per node (u, v).
   Units are left to the user: kN, m and kN·m² give kN·m, kN and metres. Loads act DOWNWARD when positive. */
window.S = (function () {
  /* ---------- small linear algebra ---------- */
  function solve(A, b) {                          // Gaussian elimination with partial pivoting; returns null if singular
    var n = b.length, M = A.map(function (r, i) { return r.slice().concat([b[i]]); }), i, j, k, scale = 0;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) scale = Math.max(scale, Math.abs(A[i][j]));
    for (i = 0; i < n; i++) {
      var p = i; for (k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      if (Math.abs(M[p][i]) < 1e-11 * scale) return null;
      var t = M[i]; M[i] = M[p]; M[p] = t;
      for (k = i + 1; k < n; k++) { var f = M[k][i] / M[i][i]; if (f) for (j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
    }
    var x = new Array(n).fill(0);
    for (i = n - 1; i >= 0; i--) { var s = M[i][n]; for (j = i + 1; j < n; j++) s -= M[i][j] * x[j]; x[i] = s / M[i][i]; }
    return x;
  }
  var GX = [-0.8611363115940526, -0.3399810435848563, 0.3399810435848563, 0.8611363115940526], GW = [0.3478548451374538, 0.6521451548625461, 0.6521451548625461, 0.3478548451374538];
  function uniq(a, tol) { a = a.slice().sort(function (p, q) { return p - q; }); var o = []; a.forEach(function (x) { if (!o.length || x - o[o.length - 1] > tol) o.push(x); }); return o; }

  /* ---------- beams ----------
     spec = { L, EI, supports:[{x, type:'support'|'fixed'|'spring', k}], loads:[{type:'point', x, P} | {type:'udl', x1, x2, w} | {type:'uvl', x1, x2, w1, w2} | {type:'moment', x, M}],
              hinges:[x] (internal hinges, optional) } */
  function beam(spec) {
    var L = spec.L, EI = spec.EI, tol = 1e-9 * Math.max(1, L), xs = [0, L], i, j;
    if (!(L > 0)) throw new Error('The beam length must be above zero.');
    if (!(EI > 0)) throw new Error('The stiffness EI must be above zero.');
    spec.supports.forEach(function (s) { if (s.x < -tol || s.x > L + tol) throw new Error('A support at x = ' + s.x + ' is outside the beam (0 to ' + L + ').'); xs.push(Math.min(L, Math.max(0, s.x))); });
    spec.loads.forEach(function (l) {
      if (l.type === 'point' || l.type === 'moment') { if (l.x < -tol || l.x > L + tol) throw new Error('A load at x = ' + l.x + ' is outside the beam (0 to ' + L + ').'); xs.push(Math.min(L, Math.max(0, l.x))); }
      else { if (l.x1 < -tol || l.x2 > L + tol || !(l.x2 > l.x1)) throw new Error('A distributed load must have 0 ≤ start < end ≤ ' + L + '.'); xs.push(Math.max(0, l.x1), Math.min(L, l.x2)); }
    });
    (spec.hinges || []).forEach(function (h) { xs.push(h); });
    xs = uniq(xs, tol); var nn = xs.length, ne = nn - 1, nd = 2 * nn;
    function nodeAt(x) { for (var k = 0; k < nn; k++) if (Math.abs(xs[k] - x) <= tol) return k; return -1; }
    var K, F, els = [];
    // hinge handling: a hinge at a node gives the two elements separate rotations (extra unknown)
    var hingeNodes = (spec.hinges || []).map(nodeAt), thetaIndex = {};                // for hinge nodes, the right-hand element gets a new rotation dof
    var extra = hingeNodes.length, dofCount = nd + extra, hk = 0;
    hingeNodes.forEach(function (nIdx) { thetaIndex[nIdx] = nd + hk++; });
    K = []; for (i = 0; i < dofCount; i++) K.push(new Array(dofCount).fill(0)); F = new Array(dofCount).fill(0);
    for (i = 0; i < ne; i++) {
      var l = xs[i + 1] - xs[i], c = EI / (l * l * l);
      var d1 = [2 * i, 2 * i + 1, 2 * (i + 1), 2 * (i + 1) + 1];
      if (thetaIndex[i] !== undefined) d1[1] = thetaIndex[i];                         // this element starts at a hinge: its own rotation
      var k4 = [[12, 6 * l, -12, 6 * l], [6 * l, 4 * l * l, -6 * l, 2 * l * l], [-12, -6 * l, 12, -6 * l], [6 * l, 2 * l * l, -6 * l, 4 * l * l]];
      var a = 0, b = 0;                                                                // load on this element: w(s) = a + b*s, downward
      spec.loads.forEach(function (ld) {
        if (ld.type === 'udl' && ld.x1 <= xs[i] + tol && ld.x2 >= xs[i + 1] - tol) a += ld.w;
        else if (ld.type === 'uvl' && ld.x1 <= xs[i] + tol && ld.x2 >= xs[i + 1] - tol) { var sl = (ld.w2 - ld.w1) / (ld.x2 - ld.x1); a += ld.w1 + sl * (xs[i] - ld.x1); b += sl; }
      });
      var feq = [0, 0, 0, 0], g;
      if (a || b) for (g = 0; g < 4; g++) {
        var s = l / 2 * (1 + GX[g]), xi = s / l, N = [1 - 3 * xi * xi + 2 * xi * xi * xi, l * (xi - 2 * xi * xi + xi * xi * xi), 3 * xi * xi - 2 * xi * xi * xi, l * (-xi * xi + xi * xi * xi)], w = a + b * s;
        for (j = 0; j < 4; j++) feq[j] -= GW[g] * l / 2 * N[j] * w;
      }
      for (j = 0; j < 4; j++) { F[d1[j]] += feq[j]; for (var m = 0; m < 4; m++) K[d1[j]][d1[m]] += c * k4[j][m]; }
      els.push({ i: i, x0: xs[i], l: l, dof: d1, k4: k4.map(function (r) { return r.map(function (v) { return v * c; }); }), feq: feq, a: a, b: b });
    }
    spec.loads.forEach(function (ld) {
      if (ld.type === 'point') { var nI = nodeAt(ld.x); F[2 * nI] -= ld.P; }
      else if (ld.type === 'moment') { var nM = nodeAt(ld.x); F[2 * nM + 1] -= ld.M; }                    // clockwise positive for the user, counter-clockwise for the maths
    });
    var fixed = {}, springs = [], supAt = {}, rank = { spring: 0, support: 1, fixed: 2 };
    spec.supports.forEach(function (s) {
      var nI = nodeAt(Math.min(L, Math.max(0, s.x)));
      if (!supAt[nI] || rank[s.type] > rank[supAt[nI].type]) supAt[nI] = s;
    });
    var supList = Object.keys(supAt).map(function (k) { return { n: +k, s: supAt[k] }; }).sort(function (p, q) { return p.n - q.n; });
    supList.forEach(function (o) {
      var nI = o.n, s = o.s;
      if (s.type === 'spring') { K[2 * nI][2 * nI] += s.k; springs.push({ dof: 2 * nI, k: s.k, node: nI }); }
      else { fixed[2 * nI] = 1; if (s.type === 'fixed') fixed[2 * nI + 1] = 1; }
    });
    var free = [], dof; for (dof = 0; dof < dofCount; dof++) if (!fixed[dof]) free.push(dof);
    var Kff = free.map(function (r) { return free.map(function (c2) { return K[r][c2]; }); }), Ff = free.map(function (r) { return F[r]; });
    var df = free.length ? solve(Kff, Ff) : [];
    if (free.length && df === null) throw new Error('This beam can move freely (it is unstable). Add a support, or a fixed end, until it cannot move.');
    var d = new Array(dofCount).fill(0); free.forEach(function (r, k) { d[r] = df[k]; });
    var reactions = [];
    supList.forEach(function (o) {
      var nI = o.n, s = o.s, rv, rm = 0, Kd = function (r) { var tt = 0; for (var cI = 0; cI < dofCount; cI++) tt += K[r][cI] * d[cI]; return tt - F[r]; };
      if (s.type === 'spring') rv = -s.k * d[2 * nI]; else rv = Kd(2 * nI);
      if (s.type === 'fixed') rm = Kd(2 * nI + 1);
      reactions.push({ x: xs[nI], type: s.type, V: rv, M: rm });
    });
    // member end forces and exact diagrams (polynomials inside each element)
    els.forEach(function (e) {
      var de = e.dof.map(function (q) { return d[q]; }), q = [0, 0, 0, 0], r, cI;
      for (r = 0; r < 4; r++) { var t = 0; for (cI = 0; cI < 4; cI++) t += e.k4[r][cI] * de[cI]; q[r] = t - e.feq[r]; }
      e.q = q; e.d = de;
    });
    // the beam is cut at nodes: left value and right value of V and M at each node
    var diag = [], N = 24;
    els.forEach(function (e) {
      for (var k = 0; k <= N; k++) {
        var x = e.l * k / N, V = e.q[0] - e.a * x - e.b * x * x / 2, M = -e.q[1] + e.q[0] * x - e.a * x * x / 2 - e.b * x * x * x / 6;
        var th = e.d[1] + (-e.q[1] * x + e.q[0] * x * x / 2 - e.a * x * x * x / 6 - e.b * x * x * x * x / 24) / EI;
        var vv = e.d[0] + e.d[1] * x + (-e.q[1] * x * x / 2 + e.q[0] * x * x * x / 6 - e.a * x * x * x * x / 24 - e.b * x * x * x * x * x / 120) / EI;
        diag.push({ x: e.x0 + x, V: V, M: M, th: th, v: vv, el: e.i, end: k === 0 ? 'L' : k === N ? 'R' : '' });
      }
    });
    // statically determinate or not
    var r = 0; supList.forEach(function (o) { if (o.s.type === 'fixed') r += 2; else if (o.s.type === 'support') r += 1; });
    var degree = r - 2 + (spec.hinges || []).length * 0 - (spec.hinges || []).length;
    var U = 0; els.forEach(function (e) {                                  // strain energy  U = integral of M^2 / (2 EI)
      for (var g2 = 0; g2 < 4; g2++) { var sx = e.l / 2 * (1 + GX[g2]), Mx = -e.q[1] + e.q[0] * sx - e.a * sx * sx / 2 - e.b * sx * sx * sx / 6; U += GW[g2] * e.l / 2 * Mx * Mx / (2 * EI); }
    });
    return { xs: xs, nodes: nn, els: els, K: K, F: F, d: d, free: free, fixed: fixed, reactions: reactions, diag: diag, U: U, EI: EI, L: L, restraints: r, degree: degree, hasSpring: springs.length > 0, dofCount: dofCount, hinges: hingeNodes };
  }
  /* exact V, M, slope and deflection at any x of a solved beam. side 'left' or 'right' picks the value just before or after a jump */
  function evalAt(res, x, side) {
    var e = res.els[res.els.length - 1], i, tol = 1e-9 * Math.max(1, res.L);
    for (i = 0; i < res.els.length; i++) { var a0 = res.els[i].x0, b0 = a0 + res.els[i].l; if (side === 'left' ? (x > a0 + tol && x <= b0 + tol) : (x >= a0 - tol && x < b0 - tol)) { e = res.els[i]; break; } if (i === 0 && x <= a0 + tol) { e = res.els[0]; break; } }
    var s = Math.min(Math.max(x - e.x0, 0), e.l);
    return { V: e.q[0] - e.a * s - e.b * s * s / 2, M: -e.q[1] + e.q[0] * s - e.a * s * s / 2 - e.b * s * s * s / 6, th: e.d[1] + (-e.q[1] * s + e.q[0] * s * s / 2 - e.a * s * s * s / 6 - e.b * s * s * s * s / 24) / res.EI, v: e.d[0] + e.d[1] * s + (-e.q[1] * s * s / 2 + e.q[0] * s * s * s / 6 - e.a * s * s * s * s / 24 - e.b * s * s * s * s * s / 120) / res.EI };
  }
  /* maximum and minimum of a diagram, scanning the exact polynomial pieces */
  function extremes(res, key) {
    var mx = { v: -Infinity, x: 0 }, mn = { v: Infinity, x: 0 };
    res.diag.forEach(function (p) { if (p[key] > mx.v) mx = { v: p[key], x: p.x }; if (p[key] < mn.v) mn = { v: p[key], x: p.x }; });
    function refine(e, g, val) {                        // find every zero of the slope function g inside the element and test the value there
      var n = 16, k, lo, hi, g0, g1;
      for (k = 0; k < n; k++) {
        lo = e.l * k / n; hi = e.l * (k + 1) / n; g0 = g(lo); g1 = g(hi);
        if (g0 * g1 < 0) { for (var it = 0; it < 70; it++) { var m = (lo + hi) / 2; if (g(m) * g0 > 0) lo = m; else hi = m; } var xm = (lo + hi) / 2, vm = val(xm); if (vm > mx.v) mx = { v: vm, x: e.x0 + xm }; if (vm < mn.v) mn = { v: vm, x: e.x0 + xm }; }
      }
    }
    if (key === 'M') res.els.forEach(function (e) { refine(e, function (x) { return e.q[0] - e.a * x - e.b * x * x / 2; }, function (x) { return -e.q[1] + e.q[0] * x - e.a * x * x / 2 - e.b * x * x * x / 6; }); });
    if (key === 'v') res.els.forEach(function (e) { refine(e, function (x) { return e.d[1] + (-e.q[1] * x + e.q[0] * x * x / 2 - e.a * x * x * x / 6 - e.b * x * x * x * x / 24) / res.EI; }, function (x) { return e.d[0] + e.d[1] * x + (-e.q[1] * x * x / 2 + e.q[0] * x * x * x / 6 - e.a * x * x * x * x / 24 - e.b * x * x * x * x * x / 120) / res.EI; }); });
    return { max: mx, min: mn, absMax: Math.abs(mx.v) >= Math.abs(mn.v) ? mx : mn };
  }

  /* ---------- plane trusses ----------
     spec = { nodes:[{x,y}], members:[{a, b, EA}], supports:[{n, ux:true/false, uy:true/false}], loads:[{n, fx, fy}] }   (fy positive = UP here) */
  function truss(spec) {
    var nn = spec.nodes.length, nd = 2 * nn, K = [], i, j, F = new Array(nd).fill(0);
    for (i = 0; i < nd; i++) K.push(new Array(nd).fill(0));
    var mem = spec.members.map(function (m, idx) {
      var A = spec.nodes[m.a], B = spec.nodes[m.b], dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy);
      if (!(l > 0)) throw new Error('Member ' + (idx + 1) + ' has zero length.'); var c = dx / l, s = dy / l, k = m.EA / l;
      var dof = [2 * m.a, 2 * m.a + 1, 2 * m.b, 2 * m.b + 1], kk = [[c * c, c * s, -c * c, -c * s], [c * s, s * s, -c * s, -s * s], [-c * c, -c * s, c * c, c * s], [-c * s, -s * s, c * s, s * s]].map(function (r) { return r.map(function (v) { return v * k; }); });
      for (var p = 0; p < 4; p++) for (var q = 0; q < 4; q++) K[dof[p]][dof[q]] += kk[p][q];
      return { a: m.a, b: m.b, l: l, c: c, s: s, EA: m.EA, dof: dof, kk: kk };
    });
    spec.loads.forEach(function (l) { F[2 * l.n] += l.fx || 0; F[2 * l.n + 1] += l.fy || 0; });
    var fixed = {}; spec.supports.forEach(function (s) { if (s.ux) fixed[2 * s.n] = 1; if (s.uy) fixed[2 * s.n + 1] = 1; });
    var free = []; for (i = 0; i < nd; i++) if (!fixed[i]) free.push(i);
    var Kff = free.map(function (r) { return free.map(function (c2) { return K[r][c2]; }); }), Ff = free.map(function (r) { return F[r]; });
    var df = free.length ? solve(Kff, Ff) : [];
    if (free.length && df === null) throw new Error('The truss can move or fold (it is unstable). Add a support or a member so every joint is held.');
    var d = new Array(nd).fill(0); free.forEach(function (r, k) { d[r] = df[k]; });
    mem.forEach(function (m) { var du = (d[m.dof[2]] - d[m.dof[0]]) * m.c + (d[m.dof[3]] - d[m.dof[1]]) * m.s; m.force = m.EA / m.l * du; });         // + tension
    var reactions = []; Object.keys(fixed).forEach(function (k) { k = +k; var t = 0; for (j = 0; j < nd; j++) t += K[k][j] * d[j]; reactions.push({ node: Math.floor(k / 2), dir: k % 2 ? 'y' : 'x', R: t - F[k] }); });
    var r = reactions.length, m2 = spec.members.length;
    return { members: mem, d: d, reactions: reactions, determinacy: m2 + r - 2 * nn, K: K, F: F, free: free, fixed: fixed };
  }

  /* ---------- plane frames ----------
     spec = { nodes:[{x,y}], members:[{a, b, EA, EI, loads:[{type:'normal', p1, p2, side:'left'|'right'} | {type:'global', wv, wh}]}],
              supports:[{n, ux, uy, rz, kx, ky, kr}] (kx, ky, kr are optional spring stiffnesses),
              loads:[{n, fx, fy, m}]  with fx to the right, fy DOWNWARD, m CLOCKWISE (all positive) }
     Pressures: 'normal' loads act perpendicular to the member; side says toward which side of the direction a→b they push. */
  function frame(spec) {
    var nn = spec.nodes.length, nd = 3 * nn, i, j, K = [], F = new Array(nd).fill(0);
    for (i = 0; i < nd; i++) K.push(new Array(nd).fill(0));
    var mem = spec.members.map(function (m, idx) {
      var A = spec.nodes[m.a], B = spec.nodes[m.b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy);
      if (!(L > 0)) throw new Error('Member ' + (idx + 1) + ' has zero length.'); if (!(m.EI > 0) || !(m.EA > 0)) throw new Error('Member ' + (idx + 1) + ' needs EA and EI above zero.');
      var c = dx / L, s = dy / L, EA = m.EA, EI = m.EI;
      var kl = [[EA / L, 0, 0, -EA / L, 0, 0], [0, 12 * EI / L / L / L, 6 * EI / L / L, 0, -12 * EI / L / L / L, 6 * EI / L / L], [0, 6 * EI / L / L, 4 * EI / L, 0, -6 * EI / L / L, 2 * EI / L], [-EA / L, 0, 0, EA / L, 0, 0], [0, -12 * EI / L / L / L, -6 * EI / L / L, 0, 12 * EI / L / L / L, -6 * EI / L / L], [0, 6 * EI / L / L, 2 * EI / L, 0, -6 * EI / L / L, 4 * EI / L]];
      var T = [[c, s, 0, 0, 0, 0], [-s, c, 0, 0, 0, 0], [0, 0, 1, 0, 0, 0], [0, 0, 0, c, s, 0], [0, 0, 0, -s, c, 0], [0, 0, 0, 0, 0, 1]];
      var dof = [3 * m.a, 3 * m.a + 1, 3 * m.a + 2, 3 * m.b, 3 * m.b + 1, 3 * m.b + 2];
      // member loads in local axes: axial a (+ along a→b) and transverse q(s) = q1 + qs*s (+ toward the left of a→b)
      var ax = 0, q1 = 0, qs = 0;
      (m.loads || []).forEach(function (l) {
        if (l.type === 'normal') { var sg = l.side === 'right' ? -1 : 1; q1 += sg * l.p1; qs += sg * (l.p2 - l.p1) / L; }
        else if (l.type === 'global') { var gx = l.wh || 0, gy = -(l.wv || 0); ax += c * gx + s * gy; q1 += -s * gx + c * gy; }
      });
      var feq = [ax * L / 2, 0, 0, ax * L / 2, 0, 0], g;
      for (g = 0; g < 4; g++) {
        var sx = L / 2 * (1 + GX[g]), xi = sx / L, Nh = [1 - 3 * xi * xi + 2 * xi * xi * xi, L * (xi - 2 * xi * xi + xi * xi * xi), 3 * xi * xi - 2 * xi * xi * xi, L * (-xi * xi + xi * xi * xi)], q = q1 + qs * sx, w = GW[g] * L / 2;
        feq[1] += w * Nh[0] * q; feq[2] += w * Nh[1] * q; feq[4] += w * Nh[2] * q; feq[5] += w * Nh[3] * q;
      }
      // global stiffness = Tt k T ; global equivalent loads = Tt feq
      var kg = [], p, q2, r;
      for (p = 0; p < 6; p++) { kg.push([]); for (q2 = 0; q2 < 6; q2++) { var sum = 0; for (r = 0; r < 6; r++) for (var u = 0; u < 6; u++) sum += T[r][p] * kl[r][u] * T[u][q2]; kg[p].push(sum); } }
      var fg = []; for (p = 0; p < 6; p++) { var sf = 0; for (r = 0; r < 6; r++) sf += T[r][p] * feq[r]; fg.push(sf); }
      for (p = 0; p < 6; p++) { F[dof[p]] += fg[p]; for (q2 = 0; q2 < 6; q2++) K[dof[p]][dof[q2]] += kg[p][q2]; }
      return { a: m.a, b: m.b, L: L, c: c, s: s, EA: EA, EI: EI, T: T, kl: kl, dof: dof, feq: feq, ax: ax, q1: q1, qs: qs };
    });
    spec.loads.forEach(function (l) { F[3 * l.n] += l.fx || 0; F[3 * l.n + 1] -= l.fy || 0; F[3 * l.n + 2] -= l.m || 0; });
    var fixed = {};
    spec.supports.forEach(function (s) {
      if (s.ux) fixed[3 * s.n] = 1; if (s.uy) fixed[3 * s.n + 1] = 1; if (s.rz) fixed[3 * s.n + 2] = 1;
      if (s.kx) K[3 * s.n][3 * s.n] += s.kx; if (s.ky) K[3 * s.n + 1][3 * s.n + 1] += s.ky; if (s.kr) K[3 * s.n + 2][3 * s.n + 2] += s.kr;
    });
    var free = []; for (i = 0; i < nd; i++) if (!fixed[i]) free.push(i);
    var Kff = free.map(function (r) { return free.map(function (c2) { return K[r][c2]; }); }), Ff = free.map(function (r) { return F[r]; });
    var df = free.length ? solve(Kff, Ff) : [];
    if (free.length && df === null) throw new Error('The frame can move (it is unstable). Add supports until it is held, for example one pin and one roller.');
    var d = new Array(nd).fill(0); free.forEach(function (r, k) { d[r] = df[k]; });
    var reactions = [];
    Object.keys(fixed).forEach(function (k) { k = +k; var t = 0; for (j = 0; j < nd; j++) t += K[k][j] * d[j]; reactions.push({ node: Math.floor(k / 3), dir: ['x', 'y', 'm'][k % 3], R: t - F[k] }); });
    spec.supports.forEach(function (s) {                                   // spring reactions
      ['kx', 'ky', 'kr'].forEach(function (key, q) { if (s[key] && !fixed[3 * s.n + q]) reactions.push({ node: s.n, dir: ['x', 'y', 'm'][q], R: -s[key] * d[3 * s.n + q], spring: true }); });
    });
    mem.forEach(function (m) {
      var dg = m.dof.map(function (q) { return d[q]; }), dl = [], p, r;
      for (p = 0; p < 6; p++) { var sd = 0; for (r = 0; r < 6; r++) sd += m.T[p][r] * dg[r]; dl.push(sd); }
      var qe = []; for (p = 0; p < 6; p++) { var sq = 0; for (r = 0; r < 6; r++) sq += m.kl[p][r] * dl[r]; qe.push(sq - m.feq[p]); }
      m.dl = dl; m.qe = qe;
      // exact diagrams along the member (local axes, M positive when it stretches the side to the RIGHT of a→b)
      var pts = [], N = 30, k, EI = m.EI, EA = m.EA;
      for (k = 0; k <= N; k++) {
        var x = m.L * k / N, Nf = -qe[0] - m.ax * x, V = qe[1] + m.q1 * x + m.qs * x * x / 2, M = -qe[2] + qe[1] * x + m.q1 * x * x / 2 + m.qs * x * x * x / 6;
        var th = dl[2] + (-qe[2] * x + qe[1] * x * x / 2 + m.q1 * x * x * x / 6 + m.qs * x * x * x * x / 24) / EI;
        var vv = dl[1] + dl[2] * x + (-qe[2] * x * x / 2 + qe[1] * x * x * x / 6 + m.q1 * x * x * x * x / 24 + m.qs * x * x * x * x * x / 120) / EI;
        var uu = dl[0] + (-(qe[0]) * x - m.ax * x * x / 2) / EA;
        pts.push({ s: x, N: Nf, V: V, M: M, th: th, v: vv, u: uu });
      }
      m.pts = pts;
    });
    var r = reactions.filter(function (q) { return !q.spring; }).length;
    return { members: mem, d: d, reactions: reactions, K: K, F: F, free: free, fixed: fixed, nodes: nn };
  }
  return { solve: solve, beam: beam, evalAt: evalAt, extremes: extremes, truss: truss, frame: frame };
})();
