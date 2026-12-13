/* Tetris: seven shapes, ghost piece, levels. */
(function () {
  var root = T.root, $ = T.$, W = 10, H = 20, S = 28;
  var SHAPES = {
    I: [[1, 1, 1, 1]], O: [[1, 1], [1, 1]], T: [[0, 1, 0], [1, 1, 1]], S: [[0, 1, 1], [1, 1, 0]],
    Z: [[1, 1, 0], [0, 1, 1]], J: [[1, 0, 0], [1, 1, 1]], L: [[0, 0, 1], [1, 1, 1]]
  };
  var COLORS = { I: '#38bdf8', O: '#facc15', T: '#c084fc', S: '#4ade80', Z: '#f87171', J: '#60a5fa', L: '#fb923c' };
  var board, piece, bag, nextType, score, lines, level, over, paused, started, timer;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Score <b id="s">0</b></span><span>Lines <b id="l">0</b></span><span>Level <b id="v">1</b></span><span>Best <b id="b">0</b></span></div>' +
    '<div class="tt"><canvas class="g-canvas tt-main" id="cv" width="' + W * S + '" height="' + H * S + '" role="img" aria-label="Tetris board"></canvas>' +
    '<div class="tt-side"><span class="thint">Next</span><canvas class="g-canvas" id="nx" width="112" height="112" role="img" aria-label="Next piece"></canvas></div></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="g-row"><button type="button" class="tbtn" data-a="left" aria-label="Left">◀</button><button type="button" class="tbtn" data-a="rotate" aria-label="Rotate">⟳</button>' +
    '<button type="button" class="tbtn" data-a="right" aria-label="Right">▶</button><button type="button" class="tbtn" data-a="down" aria-label="Down">▼</button><button type="button" class="tbtn" data-a="drop" aria-label="Drop">⤓</button></div>' +
    '<div class="g-row"><button type="button" class="tbtn tbtn--primary" id="go">Start</button><button type="button" class="tbtn" id="pause">Pause</button></div>' +
    '<p class="thint">← → move, ↑ rotate, ↓ soft drop, Space drops, P pauses.</p></div>';
  var cv = $('#cv'), ctx = cv.getContext('2d'), nx = $('#nx'), nctx = nx.getContext('2d');

  function take() {
    if (!bag || !bag.length) bag = G.shuffle(Object.keys(SHAPES));
    return bag.pop();
  }
  function spawn() {
    var type = nextType || take();
    nextType = take();
    var m = SHAPES[type].map(function (r) { return r.slice(); });
    piece = { type: type, m: m, x: ((W - m[0].length) / 2) | 0, y: 0 };
    if (collides(piece.m, piece.x, piece.y)) end();
    drawNext();
  }
  function collides(m, x, y) {
    var r, c;
    for (r = 0; r < m.length; r++) for (c = 0; c < m[r].length; c++) {
      if (!m[r][c]) continue;
      if (x + c < 0 || x + c >= W || y + r >= H) return true;
      if (y + r >= 0 && board[y + r][x + c]) return true;
    }
    return false;
  }
  function rotated(m) {
    var out = [], r, c;
    for (c = 0; c < m[0].length; c++) { out.push([]); for (r = m.length - 1; r >= 0; r--) out[c].push(m[r][c]); }
    return out;
  }
  function reset() {
    var r;
    board = []; for (r = 0; r < H; r++) board.push(new Array(W).fill(null));
    bag = null; nextType = null; score = 0; lines = 0; level = 1; over = false; paused = false; started = false;
    clearTimeout(timer); $('#msg').textContent = 'Press Start.'; $('#go').textContent = 'Start'; $('#pause').textContent = 'Pause';
    stats(); piece = null; draw();
  }
  function run() { reset(); started = true; $('#msg').textContent = ''; $('#go').textContent = 'Restart'; spawn(); draw(); schedule(); }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!paused && !over) { if (!shift(0, 1)) lock(); draw(); } schedule(); }, Math.max(90, 800 - (level - 1) * 70)); }
  function shift(dx, dy) {
    if (!piece || collides(piece.m, piece.x + dx, piece.y + dy)) return false;
    piece.x += dx; piece.y += dy; return true;
  }
  function rotate() {
    if (!piece) return;
    var m = rotated(piece.m), k, kicks = [0, -1, 1, -2, 2];
    for (k = 0; k < kicks.length; k++) if (!collides(m, piece.x + kicks[k], piece.y)) { piece.m = m; piece.x += kicks[k]; return; }
  }
  function lock() {
    piece.m.forEach(function (row, r) { row.forEach(function (v, c) { if (v && piece.y + r >= 0) board[piece.y + r][piece.x + c] = piece.type; }); });
    var cleared = 0, r;
    for (r = H - 1; r >= 0; r--) if (board[r].every(Boolean)) { board.splice(r, 1); board.unshift(new Array(W).fill(null)); cleared++; r++; }
    if (cleared) {
      score += [0, 100, 300, 500, 800][cleared] * level; lines += cleared; level = 1 + Math.floor(lines / 10);
      G.beep(520 + cleared * 120, 120, 'triangle', 0.05);
    }
    stats(); spawn();
  }
  function drop() {
    if (!piece || over || paused) return;
    var n = 0; while (shift(0, 1)) n++;
    score += n * 2; lock(); draw();
  }
  function end() {
    over = true; clearTimeout(timer); piece = null;
    var fresh = G.record('tetris', score);
    $('#msg').textContent = 'Game over. Score ' + score + (fresh ? ' – a new best!' : '.'); $('#b').textContent = G.getBest('tetris');
    G.beep(160, 300, 'sawtooth', 0.05);
  }
  function stats() { $('#s').textContent = score; $('#l').textContent = lines; $('#v').textContent = level; $('#b').textContent = Math.max(G.getBest('tetris') || 0, score); }
  function cell(c, x, y, color, size, alpha) {
    c.globalAlpha = alpha || 1; c.fillStyle = color; c.fillRect(x * size + 1, y * size + 1, size - 2, size - 2); c.globalAlpha = 1;
  }
  function draw() {
    ctx.fillStyle = G.color('--entry'); ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = G.color('--border'); ctx.lineWidth = 1;
    var r, c;
    for (r = 0; r <= H; r++) { ctx.beginPath(); ctx.moveTo(0, r * S + .5); ctx.lineTo(cv.width, r * S + .5); ctx.stroke(); }
    for (c = 0; c <= W; c++) { ctx.beginPath(); ctx.moveTo(c * S + .5, 0); ctx.lineTo(c * S + .5, cv.height); ctx.stroke(); }
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) if (board[r][c]) cell(ctx, c, r, COLORS[board[r][c]], S);
    if (piece) {
      var gy = piece.y; while (!collides(piece.m, piece.x, gy + 1)) gy++;
      piece.m.forEach(function (row, rr) { row.forEach(function (v, cc) { if (v) cell(ctx, piece.x + cc, gy + rr, COLORS[piece.type], S, 0.22); }); });
      piece.m.forEach(function (row, rr) { row.forEach(function (v, cc) { if (v) cell(ctx, piece.x + cc, piece.y + rr, COLORS[piece.type], S); }); });
    }
  }
  function drawNext() {
    nctx.fillStyle = G.color('--entry'); nctx.fillRect(0, 0, nx.width, nx.height);
    if (!nextType) return;
    var m = SHAPES[nextType], size = 24, ox = (nx.width - m[0].length * size) / 2 / size, oy = (nx.height - m.length * size) / 2 / size;
    m.forEach(function (row, r) { row.forEach(function (v, c) { if (v) cell(nctx, ox + c, oy + r, COLORS[nextType], size); }); });
  }
  function act(a) {
    if (!started || over || paused) return;
    if (a === 'left') shift(-1, 0); else if (a === 'right') shift(1, 0); else if (a === 'rotate') rotate();
    else if (a === 'down') { if (shift(0, 1)) score += 1; else lock(); stats(); } else if (a === 'drop') return drop();
    draw();
  }
  function togglePause() { if (!started || over) return; paused = !paused; $('#pause').textContent = paused ? 'Resume' : 'Pause'; $('#msg').textContent = paused ? 'Paused' : ''; }
  G.arrows(function (d) { act(d === 'up' ? 'rotate' : d); });
  G.keys({ ' ': function () { act('drop'); }, p: togglePause, P: togglePause });
  T.$$('[data-a]', root).forEach(function (b) { b.addEventListener('click', function () { act(b.dataset.a); }); });
  G.swipe(cv, function (d) { act(d === 'up' ? 'rotate' : d === 'down' ? 'drop' : d); }, 28);
  cv.addEventListener('click', function () { act('rotate'); });
  $('#go').addEventListener('click', run);
  $('#pause').addEventListener('click', togglePause);
  document.addEventListener('visibilitychange', function () { if (document.hidden && started && !over && !paused) togglePause(); });
  reset();
})();
