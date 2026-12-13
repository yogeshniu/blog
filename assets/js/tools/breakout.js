/* Breakout: bounce the ball, clear the bricks. Mouse, touch or keys. */
(function () {
  var root = T.root, $ = T.$, W = 480, Hh = 360, COLS = 9, ROWS = 5, BW = 48, BH = 18, GAP = 4;
  var paddle, ball, bricks, lives, score, level, running, over, last, keysDown = { left: false, right: false }, raf = 0;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Score <b id="s">0</b></span><span>Lives <b id="lv">3</b></span><span>Level <b id="l">1</b></span><span>Best <b id="b">0</b></span></div>' +
    '<canvas class="g-canvas" id="cv" width="' + W + '" height="' + Hh + '" role="img" aria-label="Breakout game"></canvas>' +
    '<div class="g-msg" id="msg" aria-live="polite">Click or press Space to launch the ball.</div>' +
    '<div class="g-row"><button type="button" class="tbtn tbtn--primary" id="go">New game</button></div>' +
    '<p class="thint">Move the paddle with the mouse, your finger or the ← → keys. Click, tap or press Space to launch.</p></div>';
  var cv = $('#cv'), ctx = cv.getContext('2d');
  var ROWCOLORS = ['#f87171', '#fb923c', '#facc15', '#4ade80', '#60a5fa'];

  function build() {
    bricks = [];
    var r, c;
    for (r = 0; r < ROWS; r++) for (c = 0; c < COLS; c++) bricks.push({ x: 10 + c * (BW + GAP), y: 40 + r * (BH + GAP), alive: true, row: r });
  }
  function serve() {
    paddle = { x: W / 2 - 40, w: 80 };
    ball = { x: W / 2, y: Hh - 40, vx: 0, vy: 0, r: 7, stuck: true };
  }
  function newGame() {
    score = 0; lives = 3; level = 1; over = false; build(); serve(); stats();
    $('#msg').textContent = 'Click or press Space to launch the ball.';
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  function launch() {
    if (over) return;
    if (ball.stuck) { var sp = 230 + level * 20; ball.vx = sp * 0.5 * (Math.random() < .5 ? -1 : 1); ball.vy = -Math.sqrt(sp * sp - ball.vx * ball.vx); ball.stuck = false; $('#msg').textContent = ''; }
  }
  function stats() { $('#s').textContent = score; $('#lv').textContent = lives; $('#l').textContent = level; $('#b').textContent = Math.max(G.getBest('breakout') || 0, score); }
  function frame(t) {
    var dt = Math.min(0.03, (t - (last || t)) / 1000); last = t;
    if (!document.hidden) step(dt);
    draw();
    raf = requestAnimationFrame(frame);
  }
  function step(dt) {
    if (over) return;
    if (keysDown.left) paddle.x -= 420 * dt;
    if (keysDown.right) paddle.x += 420 * dt;
    paddle.x = Math.max(0, Math.min(W - paddle.w, paddle.x));
    if (ball.stuck) { ball.x = paddle.x + paddle.w / 2; ball.y = Hh - 40; return; }
    ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.x < ball.r) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); }
    if (ball.x > W - ball.r) { ball.x = W - ball.r; ball.vx = -Math.abs(ball.vx); }
    if (ball.y < ball.r) { ball.y = ball.r; ball.vy = Math.abs(ball.vy); }
    var py = Hh - 28;
    if (ball.vy > 0 && ball.y + ball.r >= py && ball.y + ball.r <= py + 14 && ball.x >= paddle.x - ball.r && ball.x <= paddle.x + paddle.w + ball.r) {
      var hit = (ball.x - (paddle.x + paddle.w / 2)) / (paddle.w / 2), sp = Math.hypot(ball.vx, ball.vy);
      hit = Math.max(-0.9, Math.min(0.9, hit));
      ball.vx = sp * hit * 0.9; ball.vy = -Math.sqrt(Math.max(sp * sp - ball.vx * ball.vx, 1)); ball.y = py - ball.r;
      G.beep(300, 40, 'square', 0.03);
    }
    var i, b;
    for (i = 0; i < bricks.length; i++) {
      b = bricks[i];
      if (!b.alive) continue;
      if (ball.x + ball.r > b.x && ball.x - ball.r < b.x + BW && ball.y + ball.r > b.y && ball.y - ball.r < b.y + BH) {
        b.alive = false; score += 10 * (ROWS - b.row); G.beep(500 + (ROWS - b.row) * 60, 50, 'square', 0.03);
        var ox = Math.min(ball.x + ball.r - b.x, b.x + BW - (ball.x - ball.r)), oy = Math.min(ball.y + ball.r - b.y, b.y + BH - (ball.y - ball.r));
        if (ox < oy) ball.vx = -ball.vx; else ball.vy = -ball.vy;
        stats();
        break;
      }
    }
    if (bricks.every(function (x) { return !x.alive; })) { level++; build(); serve(); stats(); $('#msg').textContent = 'Level ' + level + '. Launch when ready.'; }
    if (ball.y > Hh + 20) {
      lives--; stats(); G.beep(150, 250, 'sawtooth', 0.05);
      if (lives <= 0) {
        over = true;
        var fresh = G.record('breakout', score);
        $('#msg').textContent = 'Game over. Score ' + score + (fresh ? ' – a new best!' : '.');
      } else { serve(); $('#msg').textContent = 'Click or press Space to launch.'; }
    }
  }
  function draw() {
    ctx.fillStyle = G.color('--entry'); ctx.fillRect(0, 0, W, Hh);
    bricks.forEach(function (b) { if (b.alive) { ctx.fillStyle = ROWCOLORS[b.row]; ctx.fillRect(b.x, b.y, BW, BH); } });
    ctx.fillStyle = G.color('--accent'); ctx.fillRect(paddle.x, Hh - 28, paddle.w, 10);
    ctx.fillStyle = G.color('--accent2'); ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, 7); ctx.fill();
  }
  function moveTo(clientX) {
    var rect = cv.getBoundingClientRect(), x = (clientX - rect.left) * (W / rect.width);
    paddle.x = Math.max(0, Math.min(W - paddle.w, x - paddle.w / 2));
  }
  cv.addEventListener('mousemove', function (e) { moveTo(e.clientX); });
  cv.addEventListener('touchmove', function (e) { e.preventDefault(); moveTo(e.touches[0].clientX); }, { passive: false });
  cv.addEventListener('touchstart', function (e) { moveTo(e.touches[0].clientX); }, { passive: true });
  cv.addEventListener('click', launch);
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft' || e.key === 'a') { keysDown.left = true; e.preventDefault(); }
    else if (e.key === 'ArrowRight' || e.key === 'd') { keysDown.right = true; e.preventDefault(); }
    else if (e.key === ' ') { e.preventDefault(); launch(); }
  });
  document.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'a') keysDown.left = false; if (e.key === 'ArrowRight' || e.key === 'd') keysDown.right = false; });
  $('#go').addEventListener('click', newGame);
  newGame();
})();
