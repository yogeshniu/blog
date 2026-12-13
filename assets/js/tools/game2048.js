/* 2048: slide and join equal tiles. */
(function () {
  var root = T.root, $ = T.$, N = 4, grid, score, won, over, prev, fresh, high = G.getBest('2048') || 0;

  root.innerHTML = '<div class="g-wrap">' +
    '<div class="g-hud"><span>Score <b id="s">0</b></span><span>Best <b id="b">0</b></span>' +
    '<button type="button" class="tbtn" id="undo">Undo</button><button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div class="t48 g-board" id="board" role="grid" aria-label="2048 board"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<p class="thint">Swipe, or use the arrow keys or W A S D. Join equal tiles to make 2048.</p></div>';

  function empty() { var out = [], r, c; for (r = 0; r < N; r++) for (c = 0; c < N; c++) if (!grid[r][c]) out.push([r, c]); return out; }
  function addTile() {
    var spots = empty(), s;
    if (!spots.length) return;
    s = spots[T.rnd(spots.length)];
    grid[s[0]][s[1]] = Math.random() < 0.9 ? 2 : 4;
    fresh = s[0] * N + s[1];
  }
  function start() {
    var r;
    grid = []; for (r = 0; r < N; r++) grid.push([0, 0, 0, 0]);
    score = 0; won = false; over = false; prev = null; fresh = -1;
    addTile(); addTile(); draw(); $('#msg').textContent = '';
  }
  function slide(line) {
    var a = line.filter(Boolean), out = [], gain = 0, i;
    for (i = 0; i < a.length; i++) {
      if (a[i] === a[i + 1]) { out.push(a[i] * 2); gain += a[i] * 2; i++; } else out.push(a[i]);
    }
    while (out.length < N) out.push(0);
    return { line: out, gain: gain };
  }
  function lines(dir) {
    var all = [], i, j, l;
    for (i = 0; i < N; i++) {
      l = [];
      for (j = 0; j < N; j++) l.push(dir === 'left' ? [i, j] : dir === 'right' ? [i, N - 1 - j] : dir === 'up' ? [j, i] : [N - 1 - j, i]);
      all.push(l);
    }
    return all;
  }
  function canMove() {
    var r, c;
    if (empty().length) return true;
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) if ((c + 1 < N && grid[r][c] === grid[r][c + 1]) || (r + 1 < N && grid[r][c] === grid[r + 1][c])) return true;
    return false;
  }
  function move(dir) {
    if (over) return;
    var changed = false, gain = 0, snap = { grid: grid.map(function (r) { return r.slice(); }), score: score };
    lines(dir).forEach(function (coords) {
      var r = slide(coords.map(function (p) { return grid[p[0]][p[1]]; }));
      gain += r.gain;
      coords.forEach(function (p, k) { if (grid[p[0]][p[1]] !== r.line[k]) changed = true; grid[p[0]][p[1]] = r.line[k]; });
    });
    if (!changed) return;
    prev = snap; score += gain; addTile();
    if (!won && grid.some(function (r) { return r.indexOf(2048) !== -1; })) { won = true; $('#msg').textContent = '🎉 You made 2048! Keep going for a higher score.'; }
    if (!canMove()) { over = true; $('#msg').textContent = 'No moves left. Final score ' + score + '.'; }
    if (score > high) { high = score; G.record('2048', score); }
    draw();
  }
  function draw() {
    var html = '', r, c, v;
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      v = grid[r][c];
      html += '<i role="gridcell"' + (v ? ' data-v="' + v + '"' : '') + (r * N + c === fresh ? ' class="pop"' : '') + '>' + (v || '') + '</i>';
    }
    $('#board').innerHTML = html;
    $('#s').textContent = score; $('#b').textContent = high;
    $('#undo').disabled = !prev;
  }
  G.arrows(move);
  G.swipe($('#board'), move);
  $('#new').addEventListener('click', start);
  $('#undo').addEventListener('click', function () { if (prev) { grid = prev.grid; score = prev.score; prev = null; over = false; fresh = -1; $('#msg').textContent = ''; draw(); } });
  start();
})();
