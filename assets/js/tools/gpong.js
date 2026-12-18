/* Pong: first to seven points beats the computer. Drag or move the pointer up and down, or use the arrow keys or W and S. */
(function () {
  var W = 480, H = 300, PH = 64, PW = 10, ob = GC.make(W, H, 'Pong game', 'Move your finger or mouse up and down over the table, or use the arrow keys or W and S. Press space or tap to serve. First to 7 wins. The ball speeds up with every hit.'), cx = ob.cx, cv = ob.cv;
  var $ = T.$, you = 0, cpu = 0, wins = G.getBest('pong') || 0, py = H / 2, ay = H / 2, ball, state = 'serve', keys = { up: false, down: false }, hitSpeed;
  var hud = $('#s').parentNode; hud.firstChild.textContent = 'You '; $('#s').textContent = '0';
  var bestSpan = $('#b').parentNode; bestSpan.firstChild.textContent = 'Games won '; $('#b').textContent = wins;
  function serve(dir) { hitSpeed = 270; ball = { x: W / 2, y: H / 2, vx: dir * hitSpeed, vy: (Math.random() * 2 - 1) * 140 }; state = 'play'; }
  function point(who) {
    if (who === 'you') you++; else cpu++;
    $('#s').textContent = you + ' : ' + cpu; G.beep(who === 'you' ? 640 : 220, 140);
    if (you >= 7 || cpu >= 7) {
      state = 'over'; if (you >= 7) { wins++; T.store.set('best-pong', wins); $('#b').textContent = wins; }
      $('#msg').textContent = you >= 7 ? 'You win ' + you + ' to ' + cpu + '! Tap New game to play again.' : 'The computer wins ' + cpu + ' to ' + you + '. Tap New game to try again.';
    } else { state = 'serve'; ball = { x: W / 2, y: H / 2, vx: 0, vy: 0 }; $('#msg').textContent = 'Press space or tap to serve.'; }
  }
  function step(dt) {
    var u = G.color('--accent') || '#0b3a75';
    if (keys.up) py -= 320 * dt; if (keys.down) py += 320 * dt; py = Math.max(PH / 2, Math.min(H - PH / 2, py));
    if (state === 'play') {
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.y < 6) { ball.y = 6; ball.vy = Math.abs(ball.vy); } if (ball.y > H - 6) { ball.y = H - 6; ball.vy = -Math.abs(ball.vy); }
      var aim = ball.vx > 0 ? ball.y : H / 2, sp = 175 + Math.min(you, 6) * 9; ay += Math.max(-sp * dt, Math.min(sp * dt, aim - ay));
      ay = Math.max(PH / 2, Math.min(H - PH / 2, ay));
      if (ball.vx < 0 && ball.x < 24 + PW && ball.x > 14 && Math.abs(ball.y - py) < PH / 2 + 6) { var k = (ball.y - py) / (PH / 2); hitSpeed = Math.min(560, hitSpeed * 1.07); ball.vx = hitSpeed; ball.vy = k * 260 + ball.vy * 0.2; ball.x = 24 + PW; G.beep(520, 40); }
      if (ball.vx > 0 && ball.x > W - 24 - PW && ball.x < W - 14 && Math.abs(ball.y - ay) < PH / 2 + 6) { var k2 = (ball.y - ay) / (PH / 2); hitSpeed = Math.min(560, hitSpeed * 1.07); ball.vx = -hitSpeed; ball.vy = k2 * 260 + ball.vy * 0.2; ball.x = W - 24 - PW; G.beep(430, 40); }
      if (ball.x < 0) point('cpu'); else if (ball.x > W) point('you');
    }
    cx.fillStyle = '#0f172a'; cx.fillRect(0, 0, W, H);
    cx.strokeStyle = '#334155'; cx.setLineDash([8, 10]); cx.lineWidth = 3; cx.beginPath(); cx.moveTo(W / 2, 0); cx.lineTo(W / 2, H); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = '#38bdf8'; cx.fillRect(24, py - PH / 2, PW, PH);
    cx.fillStyle = '#fb7185'; cx.fillRect(W - 24 - PW, ay - PH / 2, PW, PH);
    cx.fillStyle = '#f8fafc'; cx.beginPath(); cx.arc(ball.x, ball.y, 7, 0, 7); cx.fill();
    GC.text(cx, you + '', W / 2 - 40, 28, 28, '#94a3b8'); GC.text(cx, cpu + '', W / 2 + 40, 28, 28, '#94a3b8');
    if (state === 'serve') GC.text(cx, 'Tap or press space to serve', W / 2, H - 28, 16, '#cbd5e1');
    return u;
  }
  function reset() { you = 0; cpu = 0; py = H / 2; ay = H / 2; ball = { x: W / 2, y: H / 2, vx: 0, vy: 0 }; state = 'serve'; $('#s').textContent = '0 : 0'; $('#msg').textContent = ''; }
  function act() { if (state === 'serve') serve(Math.random() < 0.5 ? -1 : 1); else if (state === 'over') reset(); }
  cv.addEventListener('pointerdown', function (e) { e.preventDefault(); act(); });
  cv.addEventListener('pointermove', function (e) { var p = GC.at(cv, e, W); py = p.y * (cv.clientHeight ? 1 : 1); py = Math.max(PH / 2, Math.min(H - PH / 2, py * (H / H))); });
  G.keys({ ' ': act });
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { keys.up = true; e.preventDefault(); } if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') { keys.down = true; e.preventDefault(); } });
  document.addEventListener('keyup', function (e) { if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.up = false; if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.down = false; });
  $('#new').addEventListener('click', reset);
  reset(); GC.loop(step);
})();
