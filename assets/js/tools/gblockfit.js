/* Block Fit: drag pieces onto an 8 by 8 board and complete rows or columns to clear them. */
(function () {
  var root = T.root, $ = T.$, N = 8, grid, pieces, score, over, best = G.getBest('blockfit') || 0, drag = null, cell = 40;
  var COLORS = ['', '#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#14b8a6'];
  var BASE = [[[0, 0]], [[0, 0], [0, 1]], [[0, 0], [0, 1], [0, 2]], [[0, 0], [0, 1], [0, 2], [0, 3]], [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]],
    [[0, 0], [0, 1], [1, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]],
    [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[0, 1], [0, 2], [1, 0], [1, 1]], [[0, 0], [0, 1], [0, 2], [1, 1]]];
  var SHAPES = [];
  function norm(cs) { var r = Math.min.apply(null, cs.map(function (c) { return c[0]; })), c0 = Math.min.apply(null, cs.map(function (c) { return c[1]; })); return cs.map(function (c) { return [c[0] - r, c[1] - c0]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); }
  BASE.forEach(function (b) {
    var cur = b, seen = {};
    for (var k = 0; k < 4; k++) {
      var n = norm(cur), key = JSON.stringify(n);
      if (!seen[key]) { seen[key] = 1; SHAPES.push(n); }
      cur = cur.map(function (c) { return [c[1], -c[0]]; });
    }
  });
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Score <b id="s">0</b></span><span>Best <b id="b">0</b></span><button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div id="board" style="display:grid;grid-template-columns:repeat(8,1fr);gap:2px;width:min(100%,360px);background:#1e293b;padding:4px;border-radius:10px;touch-action:none;margin:0 auto"></div>' +
    '<div id="tray" style="display:flex;justify-content:space-around;align-items:center;gap:8px;width:min(100%,360px);min-height:110px;margin:14px auto 0"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Drag a piece onto the board. Fill a whole row or column to clear it. The game ends when no piece fits.</p></div>';
  function fits(shape, r, c) { return shape.every(function (p) { var y = r + p[0], x = c + p[1]; return y >= 0 && y < N && x >= 0 && x < N && !grid[y][x]; }); }
  function canPlaceAnywhere(shape) { for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (fits(shape, r, c)) return true; return false; }
  function deal() {
    for (var t = 0; t < 30; t++) {
      pieces = [0, 0, 0].map(function () { return { s: SHAPES[T.rnd(SHAPES.length)], c: 1 + T.rnd(6) }; });
      if (pieces.some(function (p) { return canPlaceAnywhere(p.s); })) break;
    }
  }
  function drawBoard(preview) {
    var h = '', r, c, pv = {};
    if (preview) preview.cells.forEach(function (p) { pv[p[0] + ',' + p[1]] = preview.ok; });
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      var v = grid[r][c], k = r + ',' + c, bg = v ? COLORS[v] : '#334155', ring = '';
      if (pv[k] !== undefined) { bg = pv[k] ? COLORS[preview.color] : '#7f1d1d'; ring = 'opacity:.65;'; }
      h += '<div style="aspect-ratio:1;border-radius:4px;background:' + bg + ';' + ring + '"></div>';
    }
    $('#board').innerHTML = h;
  }
  function drawTray() {
    $('#tray').innerHTML = pieces.map(function (p, i) {
      if (!p) return '<div style="width:90px"></div>';
      var mr = Math.max.apply(null, p.s.map(function (q) { return q[0]; })) + 1, mc = Math.max.apply(null, p.s.map(function (q) { return q[1]; })) + 1, u = Math.min(18, 80 / Math.max(mr, mc)), on = {};
      p.s.forEach(function (q) { on[q[0] + ',' + q[1]] = 1; });
      var inner = '';
      for (var y = 0; y < mr; y++) for (var x = 0; x < mc; x++) inner += '<div style="width:' + u + 'px;height:' + u + 'px;border-radius:3px;background:' + (on[y + ',' + x] ? COLORS[p.c] : 'transparent') + '"></div>';
      return '<div class="bf-piece" data-i="' + i + '" style="touch-action:none;cursor:grab;padding:8px;display:grid;grid-template-columns:repeat(' + mc + ',' + u + 'px);gap:2px" aria-label="piece ' + (i + 1) + '">' + inner + '</div>';
    }).join('');
    $('#s').textContent = score; $('#b').textContent = best;
  }
  function draw() { drawBoard(); drawTray(); }
  function place(p, r, c) {
    p.s.forEach(function (q) { grid[r + q[0]][c + q[1]] = p.c; });
    var rows = [], cols = [], i, j;
    for (i = 0; i < N; i++) { if (grid[i].every(Boolean)) rows.push(i); if (grid.every(function (row) { return row[i]; })) cols.push(i); }
    rows.forEach(function (y) { for (j = 0; j < N; j++) grid[y][j] = 0; });
    cols.forEach(function (x) { for (j = 0; j < N; j++) grid[j][x] = 0; });
    var lines = rows.length + cols.length;
    score += p.s.length + (lines ? 10 * lines * lines : 0);
    G.beep(lines ? 700 : 380, lines ? 160 : 70);
  }
  function check() {
    if (pieces.every(function (p) { return !p; })) deal();
    if (pieces.every(function (p) { return !p || !canPlaceAnywhere(p.s); })) {
      over = true; var nb = G.record('blockfit', score); if (nb) best = score;
      $('#msg').textContent = 'No piece fits. Final score ' + score + (nb ? ' – a new best!' : '.');
    }
  }
  function target(e, p) {
    var b = $('#board').getBoundingClientRect(), u = (b.width - 8) / N, mr = Math.max.apply(null, p.s.map(function (q) { return q[0]; })) + 1, mc = Math.max.apply(null, p.s.map(function (q) { return q[1]; })) + 1,
        lift = e.pointerType === 'touch' ? mr * u / 2 + 36 : 0, x = e.clientX - mc * u / 2, y = e.clientY - mr * u / 2 - lift;
    return { r: Math.round((y - b.top - 4) / u), c: Math.round((x - b.left - 4) / u) };
  }
  $('#tray').addEventListener('pointerdown', function (e) {
    var t = e.target.closest('.bf-piece'); if (!t || over) return;
    e.preventDefault(); drag = { i: +t.dataset.i, el: t }; t.style.opacity = '.4'; try { t.setPointerCapture(e.pointerId); } catch (x) { /* ok */ }
  });
  $('#tray').addEventListener('pointermove', function (e) {
    if (!drag) return; var p = pieces[drag.i], tg = target(e, p), ok = fits(p.s, tg.r, tg.c);
    drawBoard({ cells: p.s.map(function (q) { return [tg.r + q[0], tg.c + q[1]]; }).filter(function (q) { return q[0] >= 0 && q[0] < N && q[1] >= 0 && q[1] < N; }), ok: ok, color: p.c });
  });
  function drop(e) {
    if (!drag) return; var p = pieces[drag.i], tg = target(e, p), i = drag.i; drag = null;
    if (p && fits(p.s, tg.r, tg.c)) { place(p, tg.r, tg.c); pieces[i] = null; check(); }
    draw();
  }
  $('#tray').addEventListener('pointerup', drop);
  $('#tray').addEventListener('pointercancel', function () { drag = null; draw(); });
  function start() { grid = Array.from({ length: N }, function () { return Array(N).fill(0); }); score = 0; over = false; drag = null; $('#msg').textContent = ''; deal(); draw(); }
  $('#new').addEventListener('click', start);
  start();
})();
