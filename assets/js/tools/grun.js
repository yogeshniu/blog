/* Yak Run: jump the rocks and streams on a mountain trail. */
(function () {
  var W = 560, H = 260, GY = 210, c = GC.make(W, H, 'Yak Run', 'Tap, click or press Space to jump. Hold nothing, just time it.'), cx = c.cx;
  var y, v, obs, dist, speed, gap, state, high = G.getBest('yak') || 0, $ = T.$;
  function start() { y = 0; v = 0; obs = []; dist = 0; speed = 230; gap = 320; state = 'ready'; $('#msg').textContent = 'Tap to start'; hud(); }
  function hud() { $('#s').textContent = Math.floor(dist / 10); $('#b').textContent = high; }
  function jump() {
    if (state === 'over') { start(); return; }
    if (state === 'ready') { state = 'play'; $('#msg').textContent = ''; }
    if (y === 0) { v = 520; G.beep(500, 80); }
  }
  function step(dt) {
    if (state === 'play') {
      dist += speed * dt; speed = Math.min(520, speed + 7 * dt);
      v -= 1500 * dt; y += v * dt; if (y <= 0) { y = 0; v = 0; }
      gap -= speed * dt;
      if (gap <= 0) { var water = Math.random() < 0.3; obs.push({ x: W, w: water ? 46 : 18 + Math.random() * 16, h: water ? 6 : 22 + Math.random() * 22, water: water }); gap = speed * (0.85 + Math.random() * 0.8); }
      obs.forEach(function (o) {
        o.x -= speed * dt;
        if (o.x < 92 && o.x + o.w > 58 && y < o.h) { state = 'over'; var s = Math.floor(dist / 10); if (s > high) { high = s; G.record('yak', s); } $('#msg').textContent = 'Ran ' + s + ' m. Tap to run again.'; G.beep(120, 260, 'sawtooth'); }
      });
      obs = obs.filter(function (o) { return o.x > -60; });
      hud();
    }
    draw();
  }
  function draw() {
    cx.fillStyle = '#cfe6f7'; cx.fillRect(0, 0, W, H);
    cx.fillStyle = '#9db8d4'; cx.beginPath(); cx.moveTo(0, GY);
    for (var i = -1; i < 6; i++) { var bx = i * 130 - (dist * 0.15) % 130; cx.lineTo(bx + 65, 70 + (i % 2) * 30); cx.lineTo(bx + 130, GY); }
    cx.fill();
    cx.fillStyle = '#8a6a48'; cx.fillRect(0, GY, W, H - GY);
    obs.forEach(function (o) {
      if (o.water) { cx.fillStyle = '#2f8fd0'; cx.fillRect(o.x, GY, o.w, 16); }
      else { cx.fillStyle = '#5d6470'; cx.beginPath(); cx.moveTo(o.x, GY); cx.lineTo(o.x + o.w * 0.4, GY - o.h); cx.lineTo(o.x + o.w, GY); cx.fill(); }
    });
    var yy = GY - y, leg = y > 0 ? 0 : Math.sin(dist / 12) * 6;
    cx.fillStyle = '#3b2a20';
    cx.fillRect(56, yy - 34, 34, 22); cx.fillRect(84, yy - 42, 16, 18);
    cx.fillRect(60, yy - 13, 5, 13 + leg * 0.4); cx.fillRect(70, yy - 13, 5, 13 - leg * 0.4); cx.fillRect(80, yy - 13, 5, 13 + leg * 0.4);
    cx.strokeStyle = '#eee4d4'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(88, yy - 42); cx.quadraticCurveTo(84, yy - 52, 92, yy - 52); cx.stroke();
    cx.beginPath(); cx.moveTo(98, yy - 42); cx.quadraticCurveTo(106, yy - 46, 102, yy - 54); cx.stroke();
    cx.fillStyle = '#c0392b'; cx.fillRect(62, yy - 34, 14, 6);
    GC.text(cx, Math.floor(dist / 10) + ' m', W - 60, 24, 18, '#123');
  }
  GC.press(c.cv, jump);
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
