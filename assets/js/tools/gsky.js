/* Sky Defender: drag to move, your cannon fires by itself. Stop the invaders before they land. */
(function () {
  var W = 360, H = 480, ob = GC.make(W, H, 'Sky Defender game', 'Drag your finger or mouse left and right to move (or use the arrow keys). The cannon fires by itself. Shoot every invader before they reach the ground. Three lives.'), cx = ob.cx, cv = ob.cv;
  var $ = T.$, best = G.getBest('sky') || 0, score, lives, wave, px, shots, bombs, inv, dir, drop, speed, fireT, bombT, state, keys = { l: false, r: false }, flash = 0, stars = [];
  for (var s = 0; s < 40; s++) stars.push([Math.random() * W, Math.random() * H, Math.random() * 1.5 + 0.5]);
  function makeWave() {
    inv = []; for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) inv.push({ x: 36 + c * 44, y: 60 + r * 36, r: r, alive: true });
    dir = 1; speed = 28 + wave * 8; shots = []; bombs = [];
  }
  function reset() { score = 0; lives = 3; wave = 1; px = W / 2; fireT = 0; bombT = 1; state = 'play'; makeWave(); $('#s').textContent = 0; $('#b').textContent = best; $('#msg').textContent = ''; }
  function over() { state = 'over'; var nb = G.record('sky', score); if (nb) best = score; $('#b').textContent = best; $('#msg').textContent = 'Game over. Score ' + score + (nb ? ' – a new best!' : '.') + ' Tap New game to try again.'; G.beep(180, 300, 'sawtooth'); }
  function step(dt) {
    var i, j;
    if (state === 'play') {
      if (keys.l) px -= 240 * dt; if (keys.r) px += 240 * dt; px = Math.max(18, Math.min(W - 18, px));
      fireT -= dt; if (fireT <= 0) { shots.push({ x: px, y: H - 52 }); fireT = 0.34; G.beep(900, 30, 'square', 0.03); }
      shots.forEach(function (b) { b.y -= 420 * dt; }); shots = shots.filter(function (b) { return b.y > -10; });
      var alive = inv.filter(function (v) { return v.alive; }), left = Math.min.apply(null, alive.map(function (v) { return v.x; })), right = Math.max.apply(null, alive.map(function (v) { return v.x; }));
      var k = speed * (1 + (28 - alive.length) / 14) * dt * dir;
      if ((dir > 0 && right + k > W - 20) || (dir < 0 && left + k < 20)) { dir = -dir; alive.forEach(function (v) { v.y += 14; }); } else alive.forEach(function (v) { v.x += k; });
      bombT -= dt; if (bombT <= 0 && alive.length) { var b = alive[T.rnd(alive.length)]; bombs.push({ x: b.x, y: b.y + 10 }); bombT = Math.max(0.35, 1.2 - wave * 0.1) * (0.5 + Math.random()); }
      bombs.forEach(function (b) { b.y += 150 * dt; }); bombs = bombs.filter(function (b) { return b.y < H + 10; });
      for (i = 0; i < shots.length; i++) for (j = 0; j < inv.length; j++) {
        var v = inv[j], s = shots[i]; if (v.alive && s && Math.abs(s.x - v.x) < 15 && Math.abs(s.y - v.y) < 12) { v.alive = false; shots.splice(i, 1); i--; score += 10 + (3 - v.r) * 5; $('#s').textContent = score; G.beep(300, 60, 'triangle'); break; }
      }
      bombs.forEach(function (b) { if (!b.hit && Math.abs(b.x - px) < 16 && Math.abs(b.y - (H - 36)) < 14) { b.hit = true; lives--; flash = 0.4; G.beep(140, 200, 'sawtooth'); } });
      bombs = bombs.filter(function (b) { return !b.hit; }); if (lives <= 0) over();
      if (alive.some(function (v) { return v.y > H - 70; })) over();
      if (!alive.length && state === 'play') { wave++; score += 50; $('#s').textContent = score; makeWave(); G.beep(660, 200); }
    }
    cx.fillStyle = flash > 0 ? '#450a0a' : '#020617'; cx.fillRect(0, 0, W, H); flash -= dt;
    cx.fillStyle = '#e2e8f0'; stars.forEach(function (t) { cx.globalAlpha = 0.4 + 0.4 * Math.sin(Date.now() / 600 + t[0]); cx.fillRect(t[0], t[1], t[2], t[2]); }); cx.globalAlpha = 1;
    inv.forEach(function (v) { if (!v.alive) return; cx.fillStyle = ['#f472b6', '#fb923c', '#a3e635', '#38bdf8'][v.r]; cx.fillRect(v.x - 13, v.y - 8, 26, 16); cx.fillStyle = '#020617'; cx.fillRect(v.x - 7, v.y - 3, 4, 4); cx.fillRect(v.x + 3, v.y - 3, 4, 4); cx.fillStyle = ['#f472b6', '#fb923c', '#a3e635', '#38bdf8'][v.r]; cx.fillRect(v.x - 13, v.y + 8, 5, 4); cx.fillRect(v.x + 8, v.y + 8, 5, 4); });
    cx.fillStyle = '#fde047'; shots.forEach(function (b) { cx.fillRect(b.x - 2, b.y - 8, 4, 12); });
    cx.fillStyle = '#f87171'; bombs.forEach(function (b) { cx.beginPath(); cx.arc(b.x, b.y, 5, 0, 7); cx.fill(); });
    cx.fillStyle = '#22d3ee'; cx.fillRect(px - 16, H - 36, 32, 14); cx.fillRect(px - 4, H - 46, 8, 12);
    GC.text(cx, '♥'.repeat(Math.max(lives, 0)), 48, 20, 16, '#f87171'); GC.text(cx, 'Wave ' + wave, W - 44, 20, 14, '#94a3b8');
    if (state === 'over') GC.text(cx, 'GAME OVER', W / 2, H / 2, 32, '#f8fafc');
  }
  cv.addEventListener('pointermove', function (e) { if (state === 'play') px = Math.max(18, Math.min(W - 18, GC.at(cv, e, W).x)); });
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); if (state === 'over') reset(); else px = Math.max(18, Math.min(W - 18, GC.at(cv, e, W).x)); });
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.l = true; e.preventDefault(); } if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.r = true; e.preventDefault(); } });
  document.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.l = false; if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.r = false; });
  $('#new').addEventListener('click', reset);
  reset(); GC.loop(step);
})();
