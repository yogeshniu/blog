/* Pipe Flow: turn the pipe pieces until water from the tap reaches every cell. */
(function () {
  var root = T.root, $ = T.$, size = T.store.get('pipes-size', 5), m, src, moves, won, CELL = 60, cv, cx, ratio = window.devicePixelRatio || 1;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Turns <b id="m">0</b></span><span>Best <b id="b">–</b></span>' +
    '<label class="thint" style="margin:0">Size <select id="sz" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"><option value="4">4 × 4</option><option value="5">5 × 5</option><option value="6">6 × 6</option><option value="7">7 × 7</option></select></label>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New puzzle</button></div><canvas class="g-canvas" id="cv" tabindex="0" aria-label="Pipe puzzle: tap a piece to turn it"></canvas>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a piece to turn it a quarter turn. Connect the pipes so that water from the tap (the gold circle) fills every cell. Every puzzle has a solution.</p></div>';
  $('#sz').value = String(size);
  var DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];          // bit 0 north, 1 east, 2 south, 3 west
  function rot(v) { return ((v << 1) & 15) | ((v >> 3) & 1); }
  function build() {
    var n = size, seen = Array.from({ length: n }, function () { return Array(n).fill(false); }); m = Array.from({ length: n }, function () { return Array(n).fill(0); });
    src = [Math.floor(n / 2), Math.floor(n / 2)];
    var stack = [src.slice()]; seen[src[0]][src[1]] = true;
    while (stack.length) {                              // random depth-first walk: a spanning tree of the whole grid
      var cur = stack[stack.length - 1], opts = [], d;
      for (d = 0; d < 4; d++) { var y = cur[0] + DY[d], x = cur[1] + DX[d]; if (y >= 0 && y < n && x >= 0 && x < n && !seen[y][x]) opts.push(d); }
      if (!opts.length) { stack.pop(); continue; }
      d = opts[T.rnd(opts.length)]; var ny = cur[0] + DY[d], nx = cur[1] + DX[d];
      m[cur[0]][cur[1]] |= 1 << d; m[ny][nx] |= 1 << ((d + 2) % 4); seen[ny][nx] = true; stack.push([ny, nx]);
    }
    var r, c, k;
    do { for (r = 0; r < n; r++) for (c = 0; c < n; c++) for (k = T.rnd(4); k > 0; k--) m[r][c] = rot(m[r][c]); } while (wet().count === n * n);
  }
  function wet() {
    var n = size, w = Array.from({ length: n }, function () { return Array(n).fill(false); }), q = [src.slice()], count = 1;
    w[src[0]][src[1]] = true;
    while (q.length) {
      var p = q.pop(), d;
      for (d = 0; d < 4; d++) {
        if (!(m[p[0]][p[1]] >> d & 1)) continue;
        var y = p[0] + DY[d], x = p[1] + DX[d];
        if (y < 0 || y >= n || x < 0 || x >= n || w[y][x] || !(m[y][x] >> ((d + 2) % 4) & 1)) continue;
        w[y][x] = true; count++; q.push([y, x]);
      }
    }
    return { w: w, count: count };
  }
  function draw() {
    var n = size, S = n * CELL, st = wet(), r, c, d;
    cv.width = S * ratio; cv.height = S * ratio; cv.style.width = S + 'px'; cv.style.aspectRatio = '1 / 1'; cv.style.height = 'auto'; cv.style.maxWidth = '100%'; cx.setTransform(ratio, 0, 0, ratio, 0, 0);
    cx.fillStyle = '#0f172a'; cx.fillRect(0, 0, S, S);
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
      var x0 = c * CELL, y0 = r * CELL, mid = [x0 + CELL / 2, y0 + CELL / 2], on = st.w[r][c];
      cx.fillStyle = '#1e293b'; cx.fillRect(x0 + 2, y0 + 2, CELL - 4, CELL - 4);
      cx.strokeStyle = on ? '#38bdf8' : '#94a3b8'; cx.lineWidth = 12; cx.lineCap = 'round';
      cx.beginPath();
      for (d = 0; d < 4; d++) if (m[r][c] >> d & 1) { cx.moveTo(mid[0], mid[1]); cx.lineTo(mid[0] + DX[d] * CELL / 2, mid[1] + DY[d] * CELL / 2); }
      cx.stroke();
      cx.fillStyle = on ? '#38bdf8' : '#94a3b8'; cx.beginPath(); cx.arc(mid[0], mid[1], 8, 0, 7); cx.fill();
      if (r === src[0] && c === src[1]) { cx.fillStyle = '#fbbf24'; cx.beginPath(); cx.arc(mid[0], mid[1], 15, 0, 7); cx.fill(); cx.fillStyle = '#78350f'; cx.font = '700 15px system-ui'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('💧', mid[0], mid[1] + 1); }
    }
    $('#m').textContent = moves; var b = G.getBest('pipes-' + n); $('#b').textContent = b === null ? '–' : b;
    return st.count === n * n;
  }
  function start() {
    size = +$('#sz').value; T.store.set('pipes-size', size); build(); moves = 0; won = false; $('#msg').textContent = ''; draw();
  }
  cv = $('#cv'); cx = cv.getContext('2d');
  cv.addEventListener('pointerdown', function (e) {
    e.preventDefault(); if (won) return;
    var rect = cv.getBoundingClientRect(), k = (size * CELL) / rect.width, c = Math.floor((e.clientX - rect.left) * k / CELL), r = Math.floor((e.clientY - rect.top) * k / CELL);
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    m[r][c] = rot(m[r][c]); moves++; G.beep(330, 40);
    if (draw()) { won = true; var nb = G.record('pipes-' + size, moves, true); $('#msg').textContent = 'Water reaches every cell in ' + moves + ' turns' + (nb ? ' – your best!' : '.'); G.beep(720, 220); draw(); }
  });
  $('#new').addEventListener('click', start); $('#sz').addEventListener('change', start);
  start();
})();
