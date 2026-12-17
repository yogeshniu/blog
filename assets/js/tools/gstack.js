/* Dam Builder: drop each concrete lift on the one below. */
(function () {
  var W = 360, H = 520, LH = 26, c = GC.make(W, H, 'Dam Builder', 'Tap, click or press Space to drop the block. Overhang is cut off.'), cx = c.cx;
  var blocks, cur, score, state, high = G.getBest('stack') || 0, $ = T.$;
  function start() { blocks = [{ x: 80, w: 200 }]; score = 0; state = 'play'; next(); $('#msg').textContent = ''; hud(); }
  function hud() { $('#s').textContent = score; $('#b').textContent = high; }
  function next() { var w = blocks[blocks.length - 1].w, left = score % 2 === 0; cur = { x: left ? 0 : W - w, w: w, d: left ? 1 : -1 }; }
  function drop() {
    if (state === 'over') { start(); return; }
    var top = blocks[blocks.length - 1], lo = Math.max(cur.x, top.x), hi = Math.min(cur.x + cur.w, top.x + top.w), w = hi - lo;
    if (w <= 0) { state = 'over'; if (score > high) { high = score; G.record('stack', score); } $('#msg').textContent = 'The dam reached ' + score + ' lifts. Tap to build again.'; G.beep(130, 250, 'sawtooth'); hud(); return; }
    if (Math.abs(cur.x - top.x) < 4) { lo = top.x; w = top.w; G.beep(1040, 90); } else G.beep(440, 70);
    blocks.push({ x: lo, w: w }); score++; hud(); next();
  }
  function step(dt) {
    if (state === 'play') {
      cur.x += cur.d * (150 + Math.min(score, 40) * 5) * dt;
      if (cur.x < 0) { cur.x = 0; cur.d = 1; }
      if (cur.x > W - cur.w) { cur.x = W - cur.w; cur.d = -1; }
    }
    var g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16223f'); g.addColorStop(1, '#4a6fa5');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    var shift = Math.max(0, (blocks.length + 1) * LH - H * 0.6);
    cx.fillStyle = '#2f8fd0'; cx.fillRect(0, H - 20 + shift, W, 20);
    blocks.forEach(function (b, i) {
      var y = H - 20 - (i + 1) * LH + shift;
      cx.fillStyle = 'hsl(30, 12%, ' + (52 + (i % 2) * 8) + '%)'; cx.fillRect(b.x, y, b.w, LH - 1);
    });
    if (state === 'play') { cx.fillStyle = '#e2a33b'; cx.fillRect(cur.x, H - 20 - (blocks.length + 1) * LH + shift, cur.w, LH - 1); }
    GC.text(cx, String(score), W / 2, 40, 34);
  }
  GC.press(c.cv, drop);
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
