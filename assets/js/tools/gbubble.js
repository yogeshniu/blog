/* Bubble Burst: shoot bubbles to make groups of three or more. */
(function () {
  var W = 360, H = 520, R = 18, COLS = 10, RH = 31, $ = T.$;
  var c = GC.make(W, H, 'Bubble Burst', 'Aim with the mouse or finger and release to shoot. Arrow keys aim, Space shoots.'), cx = c.cx;
  var COL = ['#e2533b', '#3b82e2', '#33b36b', '#f0b429', '#a35bd6'], grid, ball, nextC, aim, score, shots, state, high = G.getBest('bubble') || 0;
  function pos(r, k) { return { x: R + k * 2 * R + (r % 2 ? R : 0), y: R + r * RH }; }
  function rowLen(r) { return r % 2 ? COLS - 1 : COLS; }
  function present() { var s = {}; grid.forEach(function (row) { row.forEach(function (v) { if (v !== null) s[v] = 1; }); }); var a = Object.keys(s).map(Number); return a.length ? a : [0]; }
  function pick() { var a = present(); return a[T.rnd(a.length)]; }
  function start() {
    grid = []; for (var r = 0; r < 15; r++) { grid.push([]); for (var k = 0; k < rowLen(r); k++) grid[r].push(r < 6 ? T.rnd(COL.length) : null); }
    ball = { c: pick(), live: false }; nextC = pick(); aim = -Math.PI / 2; score = 0; shots = 0; state = 'play'; $('#msg').textContent = ''; hud();
  }
  function hud() { $('#s').textContent = score; $('#b').textContent = high; }
  function near(r, k) { var d = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]]; return d.map(function (o) { return [r + o[0], k + o[1]]; }).filter(function (q) { return q[0] >= 0 && q[0] < grid.length && q[1] >= 0 && q[1] < rowLen(q[0]); }); }
  function flood(starts, test) { var seen = {}, out = [], stack = starts.slice(); while (stack.length) { var q = stack.pop(), id = q.join(); if (seen[id] || !test(q)) continue; seen[id] = 1; out.push(q); near(q[0], q[1]).forEach(function (n) { stack.push(n); }); } return out; }
  function shoot() { if (state !== 'play' || ball.live) return; ball.live = true; ball.x = W / 2; ball.y = H - 30; ball.vx = Math.cos(aim) * 620; ball.vy = Math.sin(aim) * 620; G.beep(300, 50); }
  function land() {
    var best = null, bd = 1e9;
    grid.forEach(function (row, r) { row.forEach(function (v, k) { if (v !== null) return; var p = pos(r, k), d = Math.hypot(p.x - ball.x, p.y - ball.y); if (d < bd && (r === 0 || near(r, k).some(function (n) { return grid[n[0]][n[1]] !== null; }))) { bd = d; best = [r, k]; } }); });
    ball.live = false;
    if (!best) return;
    grid[best[0]][best[1]] = ball.c;
    var same = flood([best], function (q) { return grid[q[0]][q[1]] === ball.c; });
    if (same.length >= 3) {
      same.forEach(function (q) { grid[q[0]][q[1]] = null; });
      var tops = []; grid[0].forEach(function (v, k) { tops.push([0, k]); });
      var held = {}; flood(tops, function (q) { return grid[q[0]][q[1]] !== null; }).forEach(function (q) { held[q.join()] = 1; });
      var fell = 0; grid.forEach(function (row, r) { row.forEach(function (v, k) { if (v !== null && !held[r + ',' + k]) { row[k] = null; fell++; } }); });
      score += same.length * 10 + fell * 20; G.beep(700 + same.length * 60, 140);
    } else if (++shots % 5 === 0) {
      grid.pop(); grid.pop();
      grid.unshift(Array.from({ length: COLS }, function () { return T.rnd(COL.length); }), Array.from({ length: COLS - 1 }, function () { return T.rnd(COL.length); }));
    }
    var empty = grid.every(function (row) { return row.every(function (v) { return v === null; }); });
    var low = grid.some(function (row, r) { return r >= 13 && row.some(function (v) { return v !== null; }); });
    if (empty || low) { state = 'over'; if (empty) score += 500; if (score > high) { high = score; G.record('bubble', score); } $('#msg').textContent = (empty ? 'Cleared! ' : 'The bubbles reached the bottom. ') + score + ' points.'; }
    ball.c = nextC; nextC = pick(); hud();
  }
  function step(dt) {
    if (ball.live) {
      for (var i = 0; i < 4 && ball.live; i++) {
        ball.x += ball.vx * dt / 4; ball.y += ball.vy * dt / 4;
        if (ball.x < R || ball.x > W - R) { ball.vx = -ball.vx; ball.x = Math.max(R, Math.min(W - R, ball.x)); }
        if (ball.y <= R || grid.some(function (row, r) { return row.some(function (v, k) { if (v === null) return false; var p = pos(r, k); return Math.hypot(p.x - ball.x, p.y - ball.y) < 2 * R - 5; }); })) land();
      }
    }
    draw();
  }
  function bubble(x, y, col) { cx.fillStyle = COL[col]; cx.beginPath(); cx.arc(x, y, R - 1, 0, 7); cx.fill(); cx.fillStyle = 'rgba(255,255,255,.45)'; cx.beginPath(); cx.arc(x - 6, y - 6, 4, 0, 7); cx.fill(); }
  function draw() {
    cx.fillStyle = '#152238'; cx.fillRect(0, 0, W, H);
    grid.forEach(function (row, r) { row.forEach(function (v, k) { if (v !== null) { var p = pos(r, k); bubble(p.x, p.y, v); } }); });
    cx.strokeStyle = '#ffffff66'; cx.setLineDash([4, 8]); cx.beginPath(); cx.moveTo(W / 2, H - 30); cx.lineTo(W / 2 + Math.cos(aim) * 110, H - 30 + Math.sin(aim) * 110); cx.stroke(); cx.setLineDash([]);
    if (ball.live) bubble(ball.x, ball.y, ball.c); else bubble(W / 2, H - 30, ball.c);
    bubble(40, H - 24, nextC); GC.text(cx, 'next', 40, H - 52, 12);
  }
  function point(e) { var q = GC.at(c.cv, e, W); aim = Math.max(-Math.PI + 0.2, Math.min(-0.2, Math.atan2(q.y - (H - 30), q.x - W / 2))); }
  c.cv.addEventListener('pointermove', point);
  c.cv.addEventListener('pointerdown', function (e) { e.preventDefault(); point(e); });
  c.cv.addEventListener('pointerup', function (e) { point(e); shoot(); });
  G.keys({ ' ': shoot, ArrowLeft: function () { aim = Math.max(-Math.PI + 0.2, aim - 0.06); }, ArrowRight: function () { aim = Math.min(-0.2, aim + 0.06); } });
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
