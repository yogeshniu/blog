/* Cloud Hop: bounce from ledge to ledge, as high as you can. */
(function () {
  var W = 360, H = 520, c = GC.make(W, H, 'Cloud Hop', 'Move with the arrow keys or A and D, or hold the left or right half of the picture.'), cx = c.cx;
  var p, ledges, climbed, state, dir = 0, high = G.getBest('hop') || 0, $ = T.$;
  function ledge(y) { var moving = Math.random() < Math.min(0.35, climbed / 8000); return { x: Math.random() * (W - 70), y: y, d: moving ? (Math.random() < 0.5 ? -60 : 60) : 0 }; }
  function start() {
    p = { x: W / 2, y: H - 60, v: -520 }; climbed = 0; ledges = [{ x: W / 2 - 35, y: H - 40, d: 0 }];
    for (var y = H - 110; y > -20; y -= 70) ledges.push(ledge(y));
    state = 'ready'; dir = 0; $('#msg').textContent = 'Tap or press an arrow key to start'; hud();
  }
  function hud() { $('#s').textContent = Math.floor(climbed / 10); $('#b').textContent = high; }
  function step(dt) {
    if (state === 'play') {
      p.x = (p.x + dir * 260 * dt + W) % W;
      var before = p.y; p.v += 900 * dt; p.y += p.v * dt;
      ledges.forEach(function (l) {
        if (l.d) { l.x += l.d * dt; if (l.x < 0 || l.x > W - 70) l.d = -l.d; }
        if (p.v > 0 && before + 14 <= l.y && p.y + 14 >= l.y && p.x > l.x - 10 && p.x < l.x + 80) { p.y = l.y - 14; p.v = -520; G.beep(600, 50); }
      });
      if (p.y < H * 0.45) {
        var s = H * 0.45 - p.y; p.y += s; climbed += s;
        ledges.forEach(function (l) { l.y += s; });
        ledges = ledges.filter(function (l) { return l.y < H + 20; });
        var top = Math.min.apply(null, ledges.map(function (l) { return l.y; }));
        while (top > -20) { top -= 70 + Math.min(45, climbed / 200); ledges.push(ledge(top)); }
        hud();
      }
      if (p.y > H + 20) { state = 'over'; var m = Math.floor(climbed / 10); if (m > high) { high = m; G.record('hop', m); } $('#msg').textContent = 'You climbed ' + m + ' m. Press New game.'; G.beep(130, 250, 'sawtooth'); hud(); }
    }
    var g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#31245c'); g.addColorStop(1, '#8fc3e8');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    ledges.forEach(function (l) { cx.fillStyle = l.d ? '#ffd1a8' : '#fff'; cx.beginPath(); cx.arc(l.x + 16, l.y + 8, 12, 0, 7); cx.arc(l.x + 36, l.y + 4, 16, 0, 7); cx.arc(l.x + 56, l.y + 9, 11, 0, 7); cx.fill(); });
    cx.fillStyle = '#ffb020'; cx.beginPath(); cx.arc(p.x, p.y, 14, 0, 7); cx.fill();
    cx.fillStyle = '#222'; cx.beginPath(); cx.arc(p.x - 5 + dir * 2, p.y - 3, 2.5, 0, 7); cx.arc(p.x + 5 + dir * 2, p.y - 3, 2.5, 0, 7); cx.fill();
    GC.text(cx, Math.floor(climbed / 10) + ' m', W / 2, 32, 24);
  }
  function go() { if (state === 'ready') { state = 'play'; $('#msg').textContent = ''; } }
  function key(v) { return function (e) { if (v && /^(ArrowLeft|ArrowRight|a|A|d|D| )$/.test(e.key)) go(); if (/^(ArrowLeft|a|A)$/.test(e.key)) { dir = v ? -1 : (dir < 0 ? 0 : dir); e.preventDefault(); } if (/^(ArrowRight|d|D)$/.test(e.key)) { dir = v ? 1 : (dir > 0 ? 0 : dir); e.preventDefault(); } }; }
  document.addEventListener('keydown', key(true)); document.addEventListener('keyup', key(false));
  c.cv.addEventListener('pointerdown', function (e) { e.preventDefault(); if (state === 'over') { start(); return; } go(); dir = GC.at(c.cv, e, W).x < W / 2 ? -1 : 1; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { c.cv.addEventListener(n, function () { dir = 0; }); });
  $('#new').addEventListener('click', start);
  start(); GC.loop(step);
})();
