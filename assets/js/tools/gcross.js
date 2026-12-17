/* River Crossing: get across the road and the river to safety. */
(function () {
  var N = 9, S = 40, W = N * S, H = 11 * S, $ = T.$;
  var c = GC.make(W, H, 'River Crossing', 'Arrow keys, W A S D or swipe. Dodge the trucks, ride the logs.'), cx = c.cx;
  var p, lanes, score, lives, state, top, high = G.getBest('crossing') || 0;
  function lane(row, type, speed, len, count) { var items = [], i; for (i = 0; i < count; i++) items.push({ x: i * (W + 80) / count, w: len }); return { row: row, type: type, speed: speed, items: items }; }
  function setLanes(k) {
    lanes = [lane(1, 'log', 40 * k, 110, 3), lane(2, 'log', -55 * k, 90, 3), lane(3, 'log', 34 * k, 130, 2), lane(4, 'log', -46 * k, 100, 3),
      lane(6, 'car', -70 * k, 60, 2), lane(7, 'car', 90 * k, 40, 2), lane(8, 'car', -50 * k, 80, 2), lane(9, 'car', 110 * k, 40, 2)];
  }
  function home() { p = { x: 4 * S, row: 10 }; top = 10; }
  function start() { score = 0; lives = 3; state = 'play'; setLanes(1); home(); $('#msg').textContent = ''; hud(); }
  function hud() { $('#s').textContent = score; $('#b').textContent = high; }
  function lose(why) {
    lives--; G.beep(140, 250, 'sawtooth');
    if (!lives) { state = 'over'; if (score > high) { high = score; G.record('crossing', score); } $('#msg').textContent = why + ' Game over with ' + score + ' points.'; } else { $('#msg').textContent = why + ' ' + lives + ' left.'; home(); }
    hud();
  }
  function move(d) {
    if (state !== 'play') return;
    if (d === 'up') p.row--; if (d === 'down') p.row = Math.min(10, p.row + 1);
    if (d === 'left') p.x = Math.max(0, p.x - S); if (d === 'right') p.x = Math.min(W - S, p.x + S);
    if (p.row < top) { top = p.row; score += 10; }
    if (p.row === 0) { score += 100; G.beep(880, 160); $('#msg').textContent = 'Safe! Now faster.'; setLanes(1 + Math.min(1.2, score / 800)); home(); }
    hud();
  }
  function step(dt) {
    if (state === 'play') {
      var on = null;
      lanes.forEach(function (l) {
        l.items.forEach(function (it) {
          it.x += l.speed * dt;
          if (it.x > W + 40) it.x -= W + it.w + 80; if (it.x < -it.w - 40) it.x += W + it.w + 80;
          if (l.row === p.row && p.x + S - 10 > it.x && p.x + 10 < it.x + it.w) on = l;
        });
      });
      if (p.row >= 6 && p.row <= 9 && on) lose('A truck got you.');
      else if (p.row >= 1 && p.row <= 4) {
        if (!on) lose('Splash!');
        else { p.x += on.speed * dt; if (p.x < -14 || p.x > W - S + 14) lose('Swept away.'); }
      }
    }
    draw();
  }
  function draw() {
    for (var r = 0; r < 11; r++) { cx.fillStyle = r === 0 ? '#3f7d34' : r <= 4 ? '#2f8fd0' : r === 5 || r === 10 ? '#7cae5a' : '#4a4f57'; cx.fillRect(0, r * S, W, S); }
    lanes.forEach(function (l) {
      l.items.forEach(function (it) {
        if (l.type === 'log') { cx.fillStyle = '#8a5a30'; cx.fillRect(it.x, l.row * S + 7, it.w, S - 14); cx.fillStyle = '#b98454'; cx.fillRect(it.x + 6, l.row * S + 13, it.w - 12, 3); }
        else { cx.fillStyle = l.row % 2 ? '#e2533b' : '#e2a33b'; cx.fillRect(it.x, l.row * S + 7, it.w, S - 14); cx.fillStyle = '#111'; cx.fillRect(it.x + 5, l.row * S + S - 8, 10, 4); cx.fillRect(it.x + it.w - 15, l.row * S + S - 8, 10, 4); }
      });
    });
    var x = p.x + S / 2, y = p.row * S + S / 2;
    cx.fillStyle = '#9be15d'; cx.beginPath(); cx.arc(x, y, 14, 0, 7); cx.fill();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x - 6, y - 8, 5, 0, 7); cx.arc(x + 6, y - 8, 5, 0, 7); cx.fill();
    cx.fillStyle = '#123'; cx.beginPath(); cx.arc(x - 6, y - 8, 2, 0, 7); cx.arc(x + 6, y - 8, 2, 0, 7); cx.fill();
    GC.text(cx, 'Lives ' + lives, 40, 20, 14);
  }
  G.arrows(move); G.swipe(c.cv, move);
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
