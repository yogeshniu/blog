/* Dirt bike: ride over hills, bumps, ramps and gaps to the flag. Twelve levels, three stars each.
   Physics by Planck.js (a JavaScript Box2D, MIT licence); the bike, levels and drawing are written for this site. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  root.innerHTML = '<div class="tcard"><p>Loading the game…</p></div>';
  function boot() {
  var W = 800, H = 450, PX = 36, STEP = 1 / 60;
  var KEYS = { gas: false, brake: false, back: false, fwd: false };

  /* ---------------------------------------------------------------- levels
     A level is a list of terrain pieces laid end to end, starting flat at height 0.
       flat L · rise L h (smooth) · ramp L h (straight, good for jumps) · hill L h (up and down) · gap L [dy]
       bumps n spacing h · wave L h periods · stairs n width h · crates cols rows · rocks n spacing h (sharp bumps) */
  var LEVELS = [
    { name: 'Warm-up', ops: [['flat', 14], ['hill', 12, 1.2], ['flat', 8], ['hill', 14, 1.8], ['flat', 8], ['rise', 12, 2], ['flat', 8], ['rise', 12, -2], ['flat', 12]] },
    { name: 'Bumpy road', ops: [['flat', 10], ['bumps', 6, 3.2, 0.35], ['flat', 6], ['bumps', 8, 2.6, 0.5], ['flat', 6], ['bumps', 10, 2.2, 0.5], ['flat', 12]] },
    { name: 'First jump', ops: [['flat', 14], ['ramp', 6, 1.4], ['gap', 5, -1.4], ['flat', 12], ['ramp', 6, 1.6], ['gap', 6, -1.6], ['flat', 14]] },
    { name: 'Big hill', ops: [['flat', 10], ['rise', 18, 5], ['flat', 6], ['hill', 16, 2.5], ['rise', 16, 5], ['flat', 5], ['rise', 22, -10], ['flat', 14]] },
    { name: 'Roller coaster', ops: [['flat', 10], ['wave', 50, 1.6, 3], ['flat', 6], ['wave', 60, 2.4, 3], ['flat', 14]] },
    { name: 'Gap city', ops: [['flat', 12], ['ramp', 6, 1.5], ['gap', 6, -1.5], ['flat', 6], ['ramp', 6, 1.5], ['gap', 7, -1.5], ['flat', 6], ['ramp', 6, 2.0], ['gap', 8.5, -2.0], ['flat', 14]] },
    { name: 'Crate crash', ops: [['flat', 14], ['crates', 2, 1], ['flat', 10], ['crates', 3, 1], ['flat', 8], ['hill', 12, 1.5], ['crates', 2, 1], ['flat', 18]] },
    { name: 'Stairs', ops: [['flat', 10], ['stairs', 5, 3.2, 0.28], ['flat', 6], ['stairs', 6, 3.0, -0.28], ['flat', 8], ['stairs', 8, 2.6, 0.3], ['flat', 14]] },
    { name: 'Long jump', ops: [['flat', 16], ['ramp', 9, 3.2], ['gap', 7.5, -3.2], ['flat', 10], ['ramp', 9, 3.5], ['gap', 8.5, -3.5], ['flat', 16]] },
    { name: 'Rhythm section', ops: [['flat', 12], ['ramp', 5, 1.1], ['gap', 4, -1.1], ['ramp', 5, 1.1], ['gap', 4, -1.1], ['ramp', 5, 1.1], ['gap', 4, -1.1], ['flat', 6], ['bumps', 6, 2.6, 0.45], ['hill', 14, 2.6], ['flat', 14]] },
    { name: 'Mountain pass', ops: [['flat', 10], ['rise', 14, 5], ['rocks', 8, 2.4, 0.4], ['rise', 12, 4], ['flat', 4], ['rise', 12, -4], ['rocks', 6, 2.2, 0.45], ['rise', 16, -5], ['flat', 14]] },
    { name: 'The final run', ops: [['flat', 10], ['bumps', 5, 2.6, 0.5], ['ramp', 6, 1.6], ['gap', 6, -1.6], ['rise', 12, 3], ['crates', 2, 1], ['flat', 6], ['wave', 42, 1.2, 3], ['ramp', 8, 2.2], ['gap', 7, -2.2], ['rocks', 6, 2.2, 0.45], ['hill', 14, 2.4], ['flat', 14]] }
  ];
  LEVELS.push(
    { name: 'Desert dunes', th: 1, ops: [['flat', 12], ['wave', 40, 1.4, 3], ['rocks', 6, 2.4, 0.4], ['flat', 4], ['rise', 14, 3], ['hill', 16, 2.2], ['rocks', 5, 2.2, 0.45], ['flat', 14]] },
    { name: 'Ice slide', th: 2, fric: 0.55, ops: [['flat', 10], ['rise', 24, -4], ['flat', 6], ['ramp', 7, 1.8], ['gap', 7, -1.8], ['flat', 8], ['rise', 20, 4], ['flat', 4], ['bumps', 4, 3, 0.4], ['flat', 14]] },
    { name: 'Night jumps', th: 3, ops: [['flat', 14], ['ramp', 6, 1.4], ['gap', 5, -1.4], ['bumps', 3, 3, 0.4], ['ramp', 6, 1.6], ['gap', 6, -1.6], ['flat', 6], ['ramp', 7, 2], ['gap', 7, -2], ['flat', 6], ['ramp', 8, 2.4], ['gap', 8, -2.4], ['flat', 14]] },
    { name: 'Crate canyon', th: 1, ops: [['flat', 12], ['crates', 3, 1], ['flat', 6], ['hill', 14, 2], ['crates', 2, 2], ['flat', 6], ['rise', 14, 3], ['crates', 3, 1], ['flat', 4], ['rise', 14, -3], ['crates', 4, 1], ['flat', 18]] },
    { name: 'Rock garden', th: 0, ops: [['flat', 10], ['rocks', 8, 2.2, 0.4], ['stairs', 4, 3, 0.28], ['hill', 14, 2.4], ['rocks', 8, 2, 0.5], ['rise', 14, -3], ['stairs', 5, 2.6, -0.28], ['flat', 14]] },
    { name: 'Grand finale', th: 3, ops: [['flat', 12], ['bumps', 4, 2.8, 0.45], ['ramp', 6, 1.6], ['gap', 6, -1.6], ['wave', 36, 1.4, 3], ['ramp', 8, 3], ['gap', 8, -3], ['rocks', 6, 2.2, 0.45], ['crates', 2, 1], ['flat', 6], ['rise', 16, 3.5], ['ramp', 8, 2.4], ['gap', 8, -5.9], ['flat', 6], ['hill', 14, 2.6], ['flat', 16]] }
  );
  LEVELS.forEach(function (l, i) { l.th = l.th || 0; l.par = [12, 15, 8, 13, 19, 9, 9, 16, 9, 11, 14, 24, 17, 13, 12, 14, 16, 25][i]; });   // seconds for three stars: about 1.45 times what an automatic rider needs

  var THEMES = [
    { sky: ['#6fb7ee', '#cfe9f7', '#f6f0d8'], h1: '#9ec5d6', h2: '#7fb08a', g1: '#57934a', g2: '#7bbd63', d1: '#9a7040', d2: '#5c3f22', sun: 'rgba(255,244,190,.95)', cloud: 'rgba(255,255,255,.8)' },
    { sky: ['#f0a858', '#f8d9a0', '#fdf0cf'], h1: '#dba56a', h2: '#c98a4f', g1: '#c9a257', g2: '#e0c078', d1: '#c58a50', d2: '#8a5a2c', sun: 'rgba(255,236,170,.95)', cloud: 'rgba(255,245,230,.7)' },
    { sky: ['#8fbde0', '#d6e8f5', '#f3f8fc'], h1: '#c3d6e6', h2: '#a8c2d6', g1: '#e8f1f8', g2: '#ffffff', d1: '#7b695b', d2: '#4a3e34', sun: 'rgba(255,255,255,.85)', cloud: 'rgba(255,255,255,.9)' },
    { sky: ['#0b1736', '#1b2d5c', '#324579'], h1: '#1b2d5c', h2: '#24396b', g1: '#2e6a45', g2: '#3f8a59', d1: '#4a3524', d2: '#241810', sun: 'rgba(230,236,255,.95)', cloud: 'rgba(120,140,190,.35)', night: true }
  ];
  function build(level) {
    var chains = [[]], x = 0, y = 0, crates = [], res = 0.25, cur = chains[0];
    cur.push([-12, 0], [0, 0]); x = 0;
    function pt(px, py) { cur.push([px, py]); }
    function along(len, fn) { var n = Math.max(2, Math.round(len / res)), i; for (i = 1; i <= n; i++) { var t = i / n; pt(x + len * t, fn(t)); } x += len; }
    level.ops.forEach(function (op) {
      var k = op[0], a = op[1], b = op[2], c = op[3], i, base = y;
      if (k === 'flat') along(a, function () { return base; });
      else if (k === 'rise') { along(a, function (t) { return base + b * (1 - Math.cos(Math.PI * t)) / 2; }); y = base + b; }
      else if (k === 'ramp') { along(a, function (t) { return base + b * t; }); y = base + b; }
      else if (k === 'hill') along(a, function (t) { return base + b * (1 - Math.cos(2 * Math.PI * t)) / 2; });
      else if (k === 'gap') { var dy = b || 0; x += a; y = base + dy; cur = []; chains.push(cur); cur.push([x, y]); }
      else if (k === 'bumps') for (i = 0; i < a; i++) along(b, function (t) { return base + c * (1 - Math.cos(2 * Math.PI * t)) / 2; });
      else if (k === 'rocks') for (i = 0; i < a; i++) along(b, function (t) { return base + c * (1 - Math.abs(2 * t - 1)); });
      else if (k === 'wave') along(a, function (t) { return base + b * Math.sin(2 * Math.PI * c * t); });
      else if (k === 'stairs') for (i = 0; i < a; i++) { var h = c; pt(x + 0.01, y); y += h; pt(x + 0.01, y); x += 0; along(b, function () { return y; }); }
      else if (k === 'crates') { var cx = x + 1.2, cw = 0.9, col, row; for (col = 0; col < a; col++) for (row = 0; row < b; row++) crates.push({ x: cx + col * cw, y: y + cw / 2 + row * cw, s: cw }); along(a * cw + 2.4, function () { return base; }); }
    });
    var finish = x - 8; chains.forEach(function (ch) { });
    return { chains: chains, crates: crates, finish: finish, end: x, minY: Math.min.apply(null, [].concat.apply([], chains).map(function (p) { return p[1]; })) };
  }

  /* ---------------------------------------------------------------- physics */
  function makeSim(li) {
    var pl = planck, V = pl.Vec2, lv = LEVELS[li], map = build(lv);
    var world = new pl.World({ gravity: V(0, -19) });
    var ground = world.createBody();
    map.chains.forEach(function (ch) { if (ch.length > 1) ground.createFixture(new pl.Chain(ch.map(function (p) { return V(p[0], p[1]); }), false), { friction: lv.fric || 1.0, userData: 'ground' }); });
    var boxes = map.crates.map(function (c) { var b = world.createBody({ type: 'dynamic', position: V(c.x, c.y) }); b.createFixture(new pl.Box(c.s / 2, c.s / 2), { density: 0.16, friction: 0.5, restitution: 0.05, userData: 'crate' }); return b; });
    var bike = { crashed: false, why: '' }, G0 = -1;
    var startY = 1.25;
    var ch = world.createBody({ type: 'dynamic', position: V(0, startY) });
    ch.createFixture(new pl.Box(0.85, 0.16, V(0, 0), 0), { density: 2.2, filterGroupIndex: G0, friction: 0.2 });
    ch.createFixture(new pl.Box(0.13, 0.30, V(-0.15, 0.55), 0.12), { density: 0.5, filterGroupIndex: G0 });               // rider's body
    ch.createFixture(new pl.Circle(V(0.0, 1.07), 0.21), { density: 0.4, filterGroupIndex: G0, userData: 'head' });       // the head: touching the ground ends the run
    ch.setLinearDamping(0.02); ch.setAngularDamping(0.5);
    function wheel(px) { var w = world.createBody({ type: 'dynamic', position: V(px, startY - 0.32) }); w.createFixture(new pl.Circle(0.37), { density: 1.1, friction: 1.4, restitution: 0.0, filterGroupIndex: G0 }); return w; }
    var rw = wheel(-0.85), fw = wheel(0.95);
    function joint(w) { return world.createJoint(new pl.WheelJoint({ motorSpeed: 0, maxMotorTorque: 0, enableMotor: true, frequencyHz: 4.2, dampingRatio: 0.75 }, ch, w, w.getPosition(), V(0, 1))); }
    var jr = joint(rw), jf = joint(fw);
    world.on('begin-contact', function (c) {
      var a = c.getFixtureA().getUserData(), b = c.getFixtureB().getUserData();
      if ((a === 'head' || b === 'head') && !bike.crashed) { bike.crashed = true; bike.why = 'Head hit the ground'; }
    });
    var sim = { lv: lv, li: li, map: map, world: world, ch: ch, rw: rw, fw: fw, jr: jr, jf: jf, boxes: boxes, bike: bike, t: 0, done: false, flip: 0, lastAng: 0, upsideT: 0, ground: 0, airT: 0, airRot: 0, flips: 0, wasAir: false, events: [], rec: [], recN: 0, lean: 0, landed: 0, maxAir: 0 };
    return sim;
  }
  function stepSim(sim, ctl) {
    if (sim.done || sim.bike.crashed) { sim.world.step(STEP, 8, 3); return; }
    var ch = sim.ch, v = ch.getLinearVelocity(), speed = v.x;
    var gasOn = ctl.gas, brakeOn = ctl.brake;
    // rear wheel drive; the engine fades out at high speed so the bike has a top speed
    var top = 22, power = 1 - Math.min(1, Math.max(0, speed) / top);
    if (gasOn) { sim.jr.setMaxMotorTorque(30); sim.jr.setMotorSpeed(-48 * (0.25 + 0.75 * power) - 6); sim.jf.setMaxMotorTorque(0); }
    else if (brakeOn) { if (speed > 0.8) { sim.jr.setMaxMotorTorque(40); sim.jf.setMaxMotorTorque(14); sim.jr.setMotorSpeed(0); sim.jf.setMotorSpeed(0); } else { sim.jr.setMaxMotorTorque(14); sim.jr.setMotorSpeed(14); sim.jf.setMaxMotorTorque(0); } }
    else { sim.jr.setMaxMotorTorque(0); sim.jf.setMaxMotorTorque(0); }
    if (ctl.back) ch.applyTorque(26, true); if (ctl.fwd) ch.applyTorque(-26, true);
    var av = ch.getAngularVelocity(); if (Math.abs(av) > 7) ch.setAngularVelocity(7 * Math.sign(av));
    sim.world.step(STEP, 8, 3); sim.t += STEP;
    // upside down for a while, or fallen off the world, ends the run
    var ang = ch.getAngle(), a360 = Math.atan2(Math.sin(ang), Math.cos(ang)), p = ch.getPosition();
    if (Math.abs(a360) > 2.1 && Math.hypot(v.x, v.y) < 2.5) { sim.upsideT += STEP; if (sim.upsideT > 0.7) { sim.bike.crashed = true; sim.bike.why = 'Landed on the roof'; } } else sim.upsideT = Math.max(0, sim.upsideT - STEP);
    if (p.y < sim.map.minY - 9) { sim.bike.crashed = true; sim.bike.why = 'Fell into the gap'; }
    if (p.x > sim.map.finish && !sim.bike.crashed) { sim.done = true; }
    var d = a360 - sim.lastAng; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; sim.lastAng = a360; sim.flip += d;
    // tricks: a full turn while both wheels are off the ground counts as a flip; a long jump counts as big air
    var onGround = touchingG(sim.rw) || touchingG(sim.fw);
    if (!onGround) {
      sim.airT += STEP; sim.airRot += d; sim.wasAir = true;
      while (sim.airRot >= 2 * Math.PI - 0.55) { sim.airRot -= 2 * Math.PI; sim.flips++; sim.events.push({ txt: 'BACKFLIP!', col: '#f59e0b', flip: true }); }
      while (sim.airRot <= -(2 * Math.PI - 0.55)) { sim.airRot += 2 * Math.PI; sim.flips++; sim.events.push({ txt: 'FRONT FLIP!', col: '#38bdf8', flip: true }); }
    } else {
      if (sim.wasAir) { sim.maxAir = Math.max(sim.maxAir, sim.airT); sim.landed++; sim.events.push({ landing: true, air: sim.airT, vy: v.y }); if (sim.airT > 1.0) sim.events.push({ txt: 'BIG AIR!', col: '#a3e635' }); }
      sim.airT = 0; sim.airRot = 0; sim.wasAir = false;
    }
    if (sim.recN++ % 6 === 0) sim.rec.push(Math.round(p.x * 20), Math.round(p.y * 20), Math.round(ang * 100));
  }
  function touchingG(body) { for (var c = body.getContactList(); c; c = c.next) if (c.contact.isTouching()) return true; return false; }

  /* ---------------------------------------------------------------- drawing */
  var cam = { x: 0, y: 0 };
  function draw(cx, sim, now) {
    var ch = sim.ch, p = ch.getPosition(), v = ch.getLinearVelocity();
    var tx = p.x + 3.5 + Math.max(0, v.x) * 0.12, ty = p.y + 1.2; cam.x += (tx - cam.x) * 0.12; cam.y += (ty - cam.y) * 0.08;
    var sx = function (x) { return W / 2 + (x - cam.x) * PX; }, sy = function (y) { return H * 0.62 - (y - cam.y) * PX; }, th = THEMES[sim.lv.th || 0];
    // sky
    var g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, th.sky[0]); g.addColorStop(0.7, th.sky[1]); g.addColorStop(1, th.sky[2]); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    if (th.night) { cx.fillStyle = 'rgba(255,255,255,.8)'; for (var si = 0; si < 40; si++) { var stx = (si * 97 + 13) % W, sty = (si * 53 + 7) % (H * 0.5); cx.fillRect(stx, sty, si % 5 ? 1.4 : 2.2, si % 5 ? 1.4 : 2.2); } }
    cx.fillStyle = th.sun; cx.beginPath(); cx.arc(W - 110, 70, th.night ? 24 : 30, 0, 7); cx.fill();
    // far hills and clouds (move slowly)
    function hills(par, col, amp, base, freq) { cx.fillStyle = col; cx.beginPath(); cx.moveTo(0, H); for (var i = 0; i <= W; i += 10) { var wx = cam.x * par + i / PX * 1.0; cx.lineTo(i, H * base - amp * (Math.sin(wx * freq) + 0.6 * Math.sin(wx * freq * 2.3 + 1.3)) - cam.y * par * PX * 0.3); } cx.lineTo(W, H); cx.closePath(); cx.fill(); }
    hills(0.15, th.h1, 38, 0.62, 0.18); hills(0.3, th.h2, 30, 0.72, 0.28);
    cx.fillStyle = th.cloud; [[120, 60, 1], [400, 40, 0.8], [640, 85, 1.1]].forEach(function (c) { var xx = ((c[0] - cam.x * 6 * c[2]) % (W + 160) + W + 160) % (W + 160) - 80; cx.beginPath(); cx.arc(xx, c[1], 18 * c[2], 0, 7); cx.arc(xx + 20 * c[2], c[1] + 4, 14 * c[2], 0, 7); cx.arc(xx - 20 * c[2], c[1] + 5, 13 * c[2], 0, 7); cx.fill(); });
    // ground
    sim.map.chains.forEach(function (chn) {
      if (chn.length < 2) return; var x0 = chn[0][0], x1 = chn[chn.length - 1][0]; if (sx(x1) < -20 || sx(x0) > W + 20) return;
      cx.beginPath(); cx.moveTo(sx(chn[0][0]), sy(chn[0][1])); chn.forEach(function (q, i) { if (i) cx.lineTo(sx(q[0]), sy(q[1])); });
      var line = cx.getLineDash; cx.lineTo(sx(x1), H + 60); cx.lineTo(sx(x0), H + 60); cx.closePath(); var gg = cx.createLinearGradient(0, 0, 0, H); gg.addColorStop(0, th.d1); gg.addColorStop(1, th.d2); cx.fillStyle = gg; cx.fill();
      cx.beginPath(); chn.forEach(function (q, i) { if (i) cx.lineTo(sx(q[0]), sy(q[1])); else cx.moveTo(sx(q[0]), sy(q[1])); }); cx.lineWidth = 7; cx.strokeStyle = th.g1; cx.lineJoin = 'round'; cx.stroke(); cx.lineWidth = 2; cx.strokeStyle = th.g2; cx.stroke();
    });
    // finish flag
    var fx = sim.map.finish, fy = (function () { var best = 0; sim.map.chains.forEach(function (c) { c.forEach(function (q) { if (Math.abs(q[0] - fx) < 0.3) best = q[1]; }); }); return best; })();
    cx.fillStyle = '#e2e8f0'; cx.fillRect(sx(fx) - 2, sy(fy + 3.2), 4, 3.2 * PX); for (var r = 0; r < 4; r++) for (var cc = 0; cc < 5; cc++) { cx.fillStyle = (r + cc) % 2 ? '#111' : '#fff'; cx.fillRect(sx(fx) + 2 + cc * 9, sy(fy + 3.2) + r * 9, 9, 9); }
    // crates
    sim.boxes.forEach(function (b) { var q = b.getPosition(), a = b.getAngle(), s = 0.9 * PX; cx.save(); cx.translate(sx(q.x), sy(q.y)); cx.rotate(-a); cx.fillStyle = '#b98a4e'; cx.fillRect(-s / 2, -s / 2, s, s); cx.strokeStyle = '#6e4b22'; cx.lineWidth = 3; cx.strokeRect(-s / 2 + 1.5, -s / 2 + 1.5, s - 3, s - 3); cx.beginPath(); cx.moveTo(-s / 2, -s / 2); cx.lineTo(s / 2, s / 2); cx.moveTo(s / 2, -s / 2); cx.lineTo(-s / 2, s / 2); cx.stroke(); cx.restore(); });
    // bike
    function wheelDraw(w) { var q = w.getPosition(), a = w.getAngle(), r = 0.37 * PX; cx.save(); cx.translate(sx(q.x), sy(q.y)); cx.rotate(-a); cx.fillStyle = '#1a1a1a'; cx.beginPath(); cx.arc(0, 0, r, 0, 7); cx.fill(); cx.strokeStyle = '#777'; cx.lineWidth = 2; for (var k = 0; k < 6; k++) { cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(Math.cos(k * 1.047) * r * 0.78, Math.sin(k * 1.047) * r * 0.78); cx.stroke(); } cx.fillStyle = '#d9d9d9'; cx.beginPath(); cx.arc(0, 0, r * 0.3, 0, 7); cx.fill(); cx.strokeStyle = '#444'; cx.lineWidth = 3; for (k = 0; k < 14; k++) { cx.beginPath(); cx.moveTo(Math.cos(k * 0.449) * r * 0.94, Math.sin(k * 0.449) * r * 0.94); cx.lineTo(Math.cos(k * 0.449) * r, Math.sin(k * 0.449) * r); cx.stroke(); } cx.restore(); }
    var cq = ch.getPosition(), ca = ch.getAngle(); function bodyPt(lx, ly) { var c = Math.cos(ca), s = Math.sin(ca); return [sx(cq.x + lx * c - ly * s), sy(cq.y + lx * s + ly * c)]; }
    // forks and swing arm (from the wheels up to the frame)
    var rwp = sim.rw.getPosition(), fwp = sim.fw.getPosition(); cx.lineCap = 'round';
    cx.strokeStyle = '#8c8c8c'; cx.lineWidth = 5; var f1 = bodyPt(0.62, 0.22); cx.beginPath(); cx.moveTo(f1[0], f1[1]); cx.lineTo(sx(fwp.x), sy(fwp.y)); cx.stroke();
    var s1 = bodyPt(-0.35, -0.05); cx.beginPath(); cx.moveTo(s1[0], s1[1]); cx.lineTo(sx(rwp.x), sy(rwp.y)); cx.stroke();
    wheelDraw(sim.rw); wheelDraw(sim.fw);
    // frame, tank, seat, bars
    var P = function (pts, col) { cx.fillStyle = col; cx.beginPath(); pts.forEach(function (q, i) { var b = bodyPt(q[0], q[1]); if (i) cx.lineTo(b[0], b[1]); else cx.moveTo(b[0], b[1]); }); cx.closePath(); cx.fill(); };
    P([[-0.85, 0.0], [-0.45, 0.28], [0.5, 0.3], [0.72, 0.15], [0.35, -0.15], [-0.4, -0.18]], '#d9381e');          // body
    P([[-0.55, 0.3], [-0.5, 0.4], [0.0, 0.42], [0.1, 0.3]], '#222');                                              // seat
    P([[0.1, 0.3], [0.2, 0.52], [0.55, 0.5], [0.55, 0.3]], '#f5c518');                                            // tank
    P([[0.0, -0.12], [0.35, -0.12], [0.3, -0.28], [0.0, -0.26]], '#555');                                         // engine
    var hb = bodyPt(0.6, 0.62), hb2 = bodyPt(0.52, 0.28); cx.strokeStyle = '#222'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(hb2[0], hb2[1]); cx.lineTo(hb[0], hb[1]); cx.stroke();
    // rider: legs, body, arm, helmet
    var L = sim.lean, hip = bodyPt(-0.2 + L * 0.3, 0.42), sh = bodyPt(-0.1 + L, 0.95), hd = bodyPt(0.0 + L * 1.4, 1.07), peg = bodyPt(0.1, -0.12), hand = bodyPt(0.6, 0.62);
    cx.lineWidth = 8; cx.strokeStyle = '#2b4c9b'; cx.beginPath(); cx.moveTo(hip[0], hip[1]); cx.lineTo(peg[0] + 4, peg[1] - 4); cx.stroke();
    cx.strokeStyle = '#2d3a8c'; cx.lineWidth = 11; cx.beginPath(); cx.moveTo(hip[0], hip[1]); cx.lineTo(sh[0], sh[1]); cx.stroke();
    cx.strokeStyle = '#ffd24a'; cx.lineWidth = 6; cx.beginPath(); cx.moveTo(sh[0], sh[1]); cx.lineTo(hand[0], hand[1]); cx.stroke();
    cx.fillStyle = sim.bike.crashed ? '#ff5a4a' : '#f1f1f1'; cx.beginPath(); cx.arc(hd[0], hd[1], 0.23 * PX, 0, 7); cx.fill(); cx.fillStyle = '#222'; var vz = bodyPt(0.16 + L * 1.4, 1.07); cx.beginPath(); cx.arc(vz[0], vz[1], 0.1 * PX, 0, 7); cx.fill();
    drawExtras(cx, sim, sx, sy, th);
  }

  /* ghost of the best run, dust and sparks, the speed dial, the progress bar and trick pop-ups */
  var parts = [], pops = [], ghost = null;
  function addPuff(x, y, vx, vy, col, life, size) { parts.push({ x: x, y: y, vx: vx, vy: vy, col: col, life: life, max: life, s: size }); if (parts.length > 160) parts.shift(); }
  function ghostAt(g, tt) { var d = g.d, n = d.length / 3, f = tt / 0.1, i = Math.floor(f); if (i >= n - 1) return null; var u = f - i, k = i * 3; return { x: (d[k] + (d[k + 3] - d[k]) * u) / 20, y: (d[k + 1] + (d[k + 4] - d[k + 1]) * u) / 20, a: (d[k + 2] + (d[k + 5] - d[k + 2]) * u) / 100 }; }
  function drawExtras(cx, sim, sx, sy, th) {
    if (ghost && !sim.done) { var q = ghostAt(ghost, sim.t); if (q) { var c = Math.cos(q.a), s = Math.sin(q.a), at = function (lx, ly) { return [sx(q.x + lx * c - ly * s), sy(q.y + lx * s + ly * c)]; }; cx.save(); cx.globalAlpha = 0.45; cx.fillStyle = '#2563eb'; cx.strokeStyle = '#2563eb'; var w1 = at(-0.85, -0.32), w2 = at(0.95, -0.32), b1 = at(0, 0.05), h1 = at(0, 1.07); cx.lineWidth = 3; [w1, w2].forEach(function (w) { cx.beginPath(); cx.arc(w[0], w[1], 0.37 * PX, 0, 7); cx.stroke(); }); cx.lineWidth = 6; cx.beginPath(); cx.moveTo(w1[0], w1[1]); cx.lineTo(b1[0], b1[1]); cx.lineTo(w2[0], w2[1]); cx.stroke(); cx.beginPath(); cx.arc(h1[0], h1[1], 0.2 * PX, 0, 7); cx.fill(); cx.restore(); } }
    parts.forEach(function (q) { var a = Math.max(0, q.life / q.max); cx.fillStyle = q.col.replace('A', (a * 0.55).toFixed(2)); cx.beginPath(); cx.arc(sx(q.x), sy(q.y), q.s * PX * (1.4 - a * 0.6), 0, 7); cx.fill(); });
    // progress bar (top) and speed (bottom left)
    var prog = Math.min(1, Math.max(0, sim.ch.getPosition().x / sim.map.finish)); cx.fillStyle = 'rgba(15,23,42,.35)'; cx.fillRect(16, 12, W - 32, 7); cx.fillStyle = '#22c55e'; cx.fillRect(16, 12, (W - 32) * prog, 7); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(16 + (W - 32) * prog, 15.5, 6, 0, 7); cx.fill(); cx.fillStyle = '#111'; cx.font = '700 11px system-ui, sans-serif'; cx.textAlign = 'right'; cx.fillText('🏁', W - 8, 32);
    var kmh = Math.max(0, Math.round(sim.ch.getLinearVelocity().x * 3.6)); cx.fillStyle = 'rgba(15,23,42,.55)'; cx.beginPath(); cx.roundRect ? cx.roundRect(14, H - 50, 104, 36, 9) : cx.rect(14, H - 50, 104, 36); cx.fill(); cx.fillStyle = '#fff'; cx.font = '700 22px system-ui, sans-serif'; cx.textAlign = 'left'; cx.fillText(kmh, 24, H - 32); cx.font = '600 12px system-ui, sans-serif'; cx.fillStyle = '#cbd5e1'; cx.fillText('km/h', 70, H - 30);
    pops.forEach(function (o) { var a = Math.min(1, o.life / 0.4); cx.globalAlpha = a; cx.font = '800 ' + (o.big ? 34 : 26) + 'px system-ui, sans-serif'; cx.textAlign = 'center'; cx.lineWidth = 5; cx.strokeStyle = 'rgba(0,0,0,.55)'; cx.strokeText(o.txt, W / 2, 80 + (1.6 - o.life) * 12 + o.row * 34); cx.fillStyle = o.col; cx.fillText(o.txt, W / 2, 80 + (1.6 - o.life) * 12 + o.row * 34); cx.globalAlpha = 1; });
  }

  /* ---------------------------------------------------------------- the game shell */
  var save = T.store.get('dirtbike', { stars: [], best: [] }), ghosts = T.store.get('dirtghost', {}), cur = null, sim = null, running = false, paused = false, acc = 0, last = 0, gen = 0;
  /* the engine note rises with speed; everything is made with the browser's own oscillators */
  var actx = null, eng = null;
  function audio() { if (G.isMuted()) return null; try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); return actx; } catch (e) { return null; } }
  function engineStart() { var a = audio(); if (!a || eng) return; try { var o = a.createOscillator(), o2 = a.createOscillator(), g = a.createGain(); o.type = 'sawtooth'; o2.type = 'square'; g.gain.value = 0.0001; o.connect(g); o2.connect(g); g.connect(a.destination); o.start(); o2.start(); eng = { o: o, o2: o2, g: g }; } catch (e) { eng = null; } }
  function engineSet(speed, gas) { if (!eng || !actx) return; var f = 46 + Math.abs(speed) * 6.5 + (gas ? 22 : 0), now = actx.currentTime; eng.o.frequency.setTargetAtTime(f, now, 0.06); eng.o2.frequency.setTargetAtTime(f * 0.5, now, 0.06); eng.g.gain.setTargetAtTime(G.isMuted() ? 0.0001 : (gas ? 0.03 : 0.012), now, 0.08); }
  function engineStop() { if (!eng || !actx) { eng = null; return; } var e = eng; eng = null; try { e.g.gain.setTargetAtTime(0.0001, actx.currentTime, 0.04); setTimeout(function () { try { e.o.stop(); e.o2.stop(); } catch (x) {} }, 300); } catch (x) {} }
  function stars(li, t) { var par = LEVELS[li].par; return t <= par ? 3 : t <= par * 1.45 ? 2 : 1; }
  function fmt(t) { return t == null ? '–' : (t < 60 ? t.toFixed(1) + ' s' : Math.floor(t / 60) + ':' + T.pad(Math.floor(t % 60)) + '.' + Math.floor((t % 1) * 10)); }
  root.innerHTML = '<div class="g-wrap db"><div id="dbmenu"></div><div id="play" hidden><div class="g-hud"><span>Level <b id="lv">1</b></span><span>Time <b id="tm">0.0</b></span><span>Best <b id="bs">–</b></span><span>Flips <b id="fl">0</b></span>' +
    '<button type="button" class="tbtn" id="pause" aria-label="Pause">⏸</button><button type="button" class="tbtn" id="mute" aria-label="Sound on or off">🔊</button><button type="button" class="tbtn" id="levels">Levels</button><button type="button" class="tbtn tbtn--primary" id="again">Restart (R)</button></div>' +
    '<div class="db-stage"><canvas class="g-canvas" id="cv" tabindex="0" aria-label="Dirt bike game"></canvas><div class="db-over" id="over" hidden></div></div>' +
    '<div class="db-pad" id="pad"><div class="db-l"><button type="button" data-k="back" aria-label="Lean back">⟲</button><button type="button" data-k="fwd" aria-label="Lean forward">⟳</button></div><div class="db-r"><button type="button" data-k="brake" aria-label="Brake">BRAKE</button><button type="button" data-k="gas" aria-label="Gas">GAS</button></div></div>' +
    '<p class="thint">Keys: ↑ or W gas · ↓ or S brake and reverse · ← or A lean back · → or D lean forward · P pause · M sound · R restart. Spin all the way round in the air for flips, and watch the blue ghost of your best run!</p></div></div>';
  var cv = $('#cv'), cx = cv.getContext('2d'), ratio = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * ratio; cv.height = H * ratio; cx.scale(ratio, ratio); cv.style.width = '100%'; cv.style.maxWidth = W + 'px'; cv.style.aspectRatio = W + ' / ' + H; cv.style.height = 'auto';
  function menu() {
    running = false; gen++; engineStop(); $('#play').hidden = true; $('#dbmenu').hidden = false; var unlocked = 1; save.stars.forEach(function (s, i) { if (s > 0) unlocked = Math.max(unlocked, i + 2); }); unlocked = Math.min(unlocked, LEVELS.length);
    var total = save.stars.reduce(function (a, b) { return a + (b || 0); }, 0);
    $('#dbmenu').innerHTML = '<div class="tcard"><h2 style="margin-top:0">Dirt Bike</h2><p>Ride to the chequered flag without hitting your head. Finish fast for three stars. <b>' + total + ' of ' + LEVELS.length * 3 + ' stars</b>. A level opens when you finish the one before it.</p><div class="db-grid">' + LEVELS.map(function (l, i) {
      var s = save.stars[i] || 0, lock = i >= unlocked; return '<button type="button" class="db-tile" data-l="' + i + '"' + (lock ? ' disabled' : '') + '><b>' + (i + 1) + '</b><span>' + esc(l.name) + '</span><i>' + (lock ? '🔒' : '★'.repeat(s) + '☆'.repeat(3 - s)) + '</i><em>' + (save.best[i] ? fmt(save.best[i]) : '&nbsp;') + '</em></button>'; }).join('') + '</div><p class="thint">Progress is saved in this browser. Works on a phone too: use the buttons at the bottom of the screen.</p></div>';
  }
  function start(li) {
    cur = li; sim = makeSim(li); cam.x = 3.5; cam.y = 2; acc = 0; last = 0; paused = false; parts.length = 0; pops.length = 0; ghost = ghosts[li] || null; engineStop(); engineStart(); $('#pause').textContent = '⏸'; $('#mute').textContent = G.isMuted() ? '🔇' : '🔊'; $('#dbmenu').hidden = true; $('#play').hidden = false; $('#over').hidden = true; $('#lv').textContent = li + 1; $('#bs').textContent = save.best[li] ? fmt(save.best[li]) : '–'; running = true; cv.focus({ preventScroll: true });
    var my = ++gen; requestAnimationFrame(function loop(now) { if (my !== gen || !running) return; frame(now); requestAnimationFrame(loop); });
  }
  function finish() {
    var t = sim.t, s = stars(cur, t), better = !save.best[cur] || t < save.best[cur]; if (better) save.best[cur] = Math.round(t * 100) / 100; save.stars[cur] = Math.max(save.stars[cur] || 0, s); T.store.set('dirtbike', save);
    engineStop(); G.beep(880, 120, 'triangle', 0.15); setTimeout(function () { G.beep(1175, 160, 'triangle', 0.12); }, 140);
    if (better) { ghosts[cur] = { t: Math.round(t * 100) / 100, d: sim.rec }; try { T.store.set('dirtghost', ghosts); } catch (e) {} }
    var next = cur + 1 < LEVELS.length;
    $('#over').innerHTML = '<div class="db-card"><h3>Level complete!</h3><div class="db-stars">' + '★'.repeat(s) + '<span>' + '★'.repeat(3 - s) + '</span></div><p>Time <b>' + fmt(t) + '</b>' + (better ? ' · a new best' : '') + ' · three stars under ' + fmt(LEVELS[cur].par) + '</p><div class="db-btns">' + (next ? '<button type="button" class="tbtn tbtn--primary" id="nx">Next level</button>' : '') + '<button type="button" class="tbtn" id="rt">Retry</button><button type="button" class="tbtn" id="ml">Levels</button></div></div>'; $('#over').hidden = false;
    $('#bs').textContent = fmt(save.best[cur]);
  }
  function crash() { engineStop(); G.beep(150, 260, 'sawtooth', 0.14); var cp = sim.ch.getPosition(); for (var k = 0; k < 26; k++) addPuff(cp.x, cp.y + 0.4, (Math.random() - 0.3) * 9, Math.random() * 7, k % 3 ? 'rgba(255,170,40,A)' : 'rgba(60,60,60,A)', 0.8 + Math.random() * 0.5, 0.07 + Math.random() * 0.09); $('#over').innerHTML = '<div class="db-card"><h3>Crash!</h3><p>' + esc(sim.bike.why) + '</p><div class="db-btns"><button type="button" class="tbtn tbtn--primary" id="rt">Try again</button><button type="button" class="tbtn" id="ml">Levels</button></div></div>'; $('#over').hidden = false; }
  function frame(now) {
    if (!running) return;
    if (!last) last = now; var dt = Math.min(0.05, (now - last) / 1000); last = now; acc += dt;
    if (paused) { draw(cx, sim, Math.floor(now / 60)); return; }
    var wasDone = sim.done, wasCrash = sim.bike.crashed;
    while (acc >= STEP) { stepSim(sim, KEYS); acc -= STEP; }
    sim.lean += ((KEYS.fwd ? 0.18 : KEYS.back ? -0.18 : 0) - sim.lean) * 0.2;
    var cp = sim.ch.getPosition(), cv2 = sim.ch.getLinearVelocity(), live = !sim.done && !sim.bike.crashed, rp = sim.rw.getPosition();
    // events from the physics: flips, big air and landings
    sim.events.splice(0).forEach(function (ev) {
      if (ev.landing) { if (ev.air > 0.3) { for (var k = 0; k < 9; k++) addPuff(rp.x, rp.y - 0.25, (Math.random() - 0.5) * 5 - 1, Math.random() * 2.5, 'rgba(200,170,130,A)', 0.6, 0.12 + Math.random() * 0.08); G.beep(110, 90, 'triangle', Math.min(0.12, 0.03 + ev.air * 0.05)); } }
      else { pops.push({ txt: ev.txt, col: ev.col, life: 1.6, row: pops.length % 3, big: !!ev.flip }); G.beep(ev.flip ? 660 : 520, 120, 'square', 0.06); }
    });
    if (live && KEYS.gas && Math.random() < 0.6 && sim.airT < 0.05) addPuff(rp.x - 0.4, rp.y - 0.3, -cv2.x * 0.18 - Math.random() * 1.5, Math.random() * 1.5 + 0.3, 'rgba(190,160,120,A)', 0.5, 0.1 + Math.random() * 0.07);
    for (var qi = parts.length - 1; qi >= 0; qi--) { var q = parts[qi]; q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy -= 3 * dt; if (q.life <= 0) parts.splice(qi, 1); }
    for (var pi = pops.length - 1; pi >= 0; pi--) { pops[pi].life -= dt; if (pops[pi].life <= 0) pops.splice(pi, 1); }
    if (live) engineSet(cv2.x, KEYS.gas);
    if (!wasDone && sim.done) finish(); if (!wasCrash && sim.bike.crashed) crash();
    $('#tm').textContent = sim.t.toFixed(1); $('#fl').textContent = sim.flips;
    draw(cx, sim, Math.floor(now / 60));
  }
  function togglePause() { if (!running || !sim || sim.done || sim.bike.crashed) return; paused = !paused; $('#pause').textContent = paused ? '▶' : '⏸'; if (paused) { engineStop(); $('#over').innerHTML = '<div class="db-card"><h3>Paused</h3><p>Press P or the play button to carry on.</p><div class="db-btns"><button type="button" class="tbtn tbtn--primary" id="resume">Resume</button><button type="button" class="tbtn" id="ml">Levels</button></div></div>'; $('#over').hidden = false; } else { $('#over').hidden = true; last = 0; engineStart(); } }
  function toggleMute() { G.setMuted(!G.isMuted()); $('#mute').textContent = G.isMuted() ? '🔇' : '🔊'; if (G.isMuted()) engineStop(); else if (running && !paused && sim && !sim.done && !sim.bike.crashed) engineStart(); }
  document.addEventListener('visibilitychange', function () { if (document.hidden && running && !paused) togglePause(); });
  /* input */
  var MAP = { ArrowUp: 'gas', w: 'gas', W: 'gas', ArrowDown: 'brake', s: 'brake', S: 'brake', ArrowLeft: 'back', a: 'back', A: 'back', ArrowRight: 'fwd', d: 'fwd', D: 'fwd' };
  window.addEventListener('keydown', function (e) { if (!running || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; var k = MAP[e.key]; if (k) { KEYS[k] = true; e.preventDefault(); } else if (e.key === 'r' || e.key === 'R' || (e.key === 'Enter' && !$('#over').hidden)) { start(cur); e.preventDefault(); } else if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { togglePause(); e.preventDefault(); } else if (e.key === 'm' || e.key === 'M') { toggleMute(); } else if (e.key === ' ') e.preventDefault(); });
  window.addEventListener('keyup', function (e) { var k = MAP[e.key]; if (k) KEYS[k] = false; });
  window.addEventListener('blur', function () { KEYS.gas = KEYS.brake = KEYS.back = KEYS.fwd = false; });
  $('#pad').addEventListener('pointerdown', function (e) { var b = e.target.closest('button'); if (b) { KEYS[b.dataset.k] = true; b.classList.add('on'); e.preventDefault(); b.setPointerCapture(e.pointerId); } });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (ev) { $('#pad').addEventListener(ev, function (e) { var b = e.target.closest('button'); if (b) { KEYS[b.dataset.k] = false; b.classList.remove('on'); } }); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.l !== undefined) start(+b.dataset.l); else if (b.id === 'levels' || b.id === 'ml') menu(); else if (b.id === 'again' || b.id === 'rt') start(cur); else if (b.id === 'nx') start(cur + 1); else if (b.id === 'pause' || b.id === 'resume') togglePause(); else if (b.id === 'mute') toggleMute();
  });
  if (location.search.indexOf('dbtest') >= 0) window.__dirtbike = { LEVELS: LEVELS, makeSim: makeSim, stepSim: stepSim, stars: stars };
  menu();
  }
  if (window.planck) boot(); else { var s = document.createElement('script'); s.src = '/vendor/planck.min.js'; s.onload = boot; s.onerror = function () { root.innerHTML = '<div class="tcard"><p>The game could not load. Check your connection and reload.</p></div>'; }; document.head.appendChild(s); }
})();
