/* Himal Flight: keep a little bird flying between the cliffs. */
(function () {
  var W = 360, H = 520, c = GC.make(W, H, 'Himal Flight', 'Tap, click or press Space to flap. Fly through the gaps.'), cx = c.cx;
  var bird, pipes, score, state, high = G.getBest('flap') || 0, $ = T.$;
  function start() { bird = { y: H / 2, v: 0 }; pipes = []; score = 0; state = 'ready'; $('#msg').textContent = 'Tap to fly'; hud(); }
  function hud() { $('#s').textContent = score; $('#b').textContent = high; }
  function flap() {
    if (state === 'over') { start(); return; }
    if (state === 'ready') { state = 'play'; $('#msg').textContent = ''; }
    bird.v = -290; G.beep(520, 60);
  }
  function end() { state = 'over'; if (score > high) { high = score; G.record('flap', score); } $('#msg').textContent = 'You flew through ' + score + '. Tap to try again.'; G.beep(130, 250, 'sawtooth'); hud(); }
  function step(dt) {
    if (state === 'play') {
      bird.v += 900 * dt; bird.y += bird.v * dt;
      if (!pipes.length || pipes[pipes.length - 1].x < W - 200) pipes.push({ x: W, gap: 90 + Math.random() * (H - 260), done: false });
      pipes.forEach(function (p) {
        p.x -= (130 + Math.min(score, 30) * 2) * dt;
        if (!p.done && p.x + 56 < 80) { p.done = true; score++; G.beep(880, 80); hud(); }
        if (p.x < 92 && p.x + 56 > 68 && (bird.y - 11 < p.gap - 68 || bird.y + 11 > p.gap + 68)) end();
      });
      pipes = pipes.filter(function (p) { return p.x > -60; });
      if (bird.y > H - 30 || bird.y < 0) end();
    }
    draw();
  }
  function draw() {
    var g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b5b9b'); g.addColorStop(1, '#bfe0f5');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#e9f2fb'; cx.beginPath(); cx.moveTo(0, H - 30);
    [[60, 340], [120, 420], [210, 300], [290, 410], [360, 350]].forEach(function (p) { cx.lineTo(p[0], p[1]); });
    cx.lineTo(W, H - 30); cx.fill();
    pipes.forEach(function (p) {
      cx.fillStyle = '#6b4f3a'; cx.fillRect(p.x, 0, 56, p.gap - 68); cx.fillRect(p.x, p.gap + 68, 56, H - p.gap - 68);
      cx.fillStyle = '#4f8a3c'; cx.fillRect(p.x - 3, p.gap - 76, 62, 8); cx.fillRect(p.x - 3, p.gap + 68, 62, 8);
    });
    cx.fillStyle = '#3f7d34'; cx.fillRect(0, H - 30, W, 30);
    cx.save(); cx.translate(80, bird.y); cx.rotate(Math.max(-0.4, Math.min(0.9, bird.v / 600)));
    cx.fillStyle = '#e2533b'; cx.beginPath(); cx.ellipse(0, 0, 15, 11, 0, 0, 7); cx.fill();
    cx.fillStyle = '#ffd25a'; cx.beginPath(); cx.moveTo(12, -2); cx.lineTo(22, 1); cx.lineTo(12, 5); cx.fill();
    cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(6, -4, 4, 0, 7); cx.fill();
    cx.fillStyle = '#123'; cx.beginPath(); cx.arc(7, -4, 2, 0, 7); cx.fill();
    cx.fillStyle = '#a93a28'; cx.beginPath(); cx.ellipse(-5, 3 - Math.sin(Date.now() / 70) * 4, 8, 4, 0, 0, 7); cx.fill();
    cx.restore();
    GC.text(cx, String(score), W / 2, 40, 34);
  }
  GC.press(c.cv, flap);
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
