/* Connect Four against the computer (three strengths) or a friend. */
(function () {
  var root = T.root, $ = T.$, COLS = 7, ROWS = 6;
  var grid, turn, over, mode = 'medium', winCells = [], tally = T.store.get('c4', { you: 0, cpu: 0, draw: 0 }), thinking = false;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Play <select class="tinput" id="mode"><option value="easy">Computer: easy</option><option value="medium">Computer: medium</option><option value="hard">Computer: hard</option><option value="two">Two players</option></select></label>' +
    '<label>Start <select class="tinput" id="first"><option value="you">You first</option><option value="cpu">Computer first</option></select></label></div>' +
    '<div class="c4 g-board" id="board" role="grid" aria-label="Connect Four board"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="g-hud"><span>Red wins <b id="wy">0</b></span><span>Yellow wins <b id="wc">0</b></span><span>Draws <b id="wd">0</b></span></div>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>';
  var first = 'you';

  function fresh() { var g = [], r; for (r = 0; r < ROWS; r++) g.push(new Array(COLS).fill(0)); return g; }
  function drop(g, c, who) { var r; for (r = ROWS - 1; r >= 0; r--) if (!g[r][c]) { g[r][c] = who; return r; } return -1; }
  function undo(g, c) { var r; for (r = 0; r < ROWS; r++) if (g[r][c]) { g[r][c] = 0; return; } }
  function four(g, who) {
    var r, c, k, D = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (r = 0; r < ROWS; r++) for (c = 0; c < COLS; c++) {
      if (g[r][c] !== who) continue;
      for (k = 0; k < 4; k++) {
        var cells = [[r, c]], i;
        for (i = 1; i < 4; i++) { var rr = r + D[k][0] * i, cc = c + D[k][1] * i; if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS || g[rr][cc] !== who) break; cells.push([rr, cc]); }
        if (cells.length === 4) return cells;
      }
    }
    return null;
  }
  function moves(g) { var out = [], c; for (c = 0; c < COLS; c++) if (!g[0][c]) out.push(c); return out.sort(function (a, b) { return Math.abs(a - 3) - Math.abs(b - 3); }); }
  /* how good the position looks for player `me`: centre column and open runs of two or three */
  function score(g, me) {
    var s = 0, r, c, k, D = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (r = 0; r < ROWS; r++) { if (g[r][3] === me) s += 3; else if (g[r][3]) s -= 3; }
    for (r = 0; r < ROWS; r++) for (c = 0; c < COLS; c++) for (k = 0; k < 4; k++) {
      var mine = 0, theirs = 0, i, inside = true;
      for (i = 0; i < 4; i++) {
        var rr = r + D[k][0] * i, cc = c + D[k][1] * i;
        if (rr < 0 || rr >= ROWS || cc < 0 || cc >= COLS) { inside = false; break; }
        if (g[rr][cc] === me) mine++; else if (g[rr][cc]) theirs++;
      }
      if (!inside) continue;
      if (mine && !theirs) s += mine === 3 ? 6 : mine === 2 ? 2 : 0;
      else if (theirs && !mine) s -= theirs === 3 ? 7 : theirs === 2 ? 2 : 0;
    }
    return s;
  }
  /* value of the position for the player `who` to move (alpha-beta search) */
  function negamax(g, depth, a, b, who) {
    var opp = who === 1 ? 2 : 1;
    if (four(g, opp)) return -(1000 + depth);          /* the player before us has just won */
    var ms = moves(g);
    if (!ms.length) return 0;
    if (!depth) return score(g, who);
    var best = -Infinity, i, v;
    for (i = 0; i < ms.length; i++) {
      drop(g, ms[i], who);
      v = -negamax(g, depth - 1, -b, -a, opp);
      undo(g, ms[i]);
      if (v > best) best = v;
      if (best > a) a = best;
      if (a >= b) break;
    }
    return best;
  }
  function choose() {
    var ms = moves(grid), me = turn, depth = mode === 'easy' ? 1 : mode === 'medium' ? 4 : 6, best = -Infinity, picks = [];
    if (mode === 'easy' && Math.random() < 0.35) return ms[T.rnd(ms.length)];
    ms.forEach(function (c) {
      drop(grid, c, me);
      var v = -negamax(grid, depth - 1, -Infinity, Infinity, me === 1 ? 2 : 1);
      undo(grid, c);
      if (v > best) { best = v; picks = [c]; } else if (v === best) picks.push(c);
    });
    return picks[T.rnd(picks.length)];
  }
  function cpuTurn() { return mode !== 'two' && (first === 'you' ? turn === 2 : turn === 1); }
  function newGame() { grid = fresh(); turn = 1; over = false; winCells = []; thinking = false; $('#msg').textContent = ''; draw(); maybeCpu(); }
  function maybeCpu() {
    if (over || !cpuTurn()) return;
    thinking = true; draw();
    setTimeout(function () { thinking = false; if (!over) play(choose()); }, 300);
  }
  function play(c) {
    if (over || thinking || grid[0][c]) return;
    var who = turn, r = drop(grid, c, who);
    G.beep(who === 1 ? 440 : 330, 80, 'triangle', 0.05);
    var w = four(grid, who);
    if (w) {
      over = true; winCells = w; tally[who === 1 ? 'you' : 'cpu']++;
      $('#msg').textContent = (mode === 'two' ? (who === 1 ? 'Red' : 'Yellow') : (who === 1) === (first === 'you') ? 'You' : 'The computer') + ' won! 🎉';
    } else if (!moves(grid).length) { over = true; tally.draw++; $('#msg').textContent = 'A draw.'; }
    else { turn = who === 1 ? 2 : 1; }
    if (over) T.store.set('c4', tally);
    draw(); maybeCpu();
  }
  function draw() {
    var html = '', c, r;
    for (c = 0; c < COLS; c++) {
      html += '<button type="button" class="c4-col" data-c="' + c + '" aria-label="Drop in column ' + (c + 1) + '"' + (over || grid[0][c] ? ' disabled' : '') + '>';
      for (r = 0; r < ROWS; r++) {
        var v = grid[r][c], hit = winCells.some(function (p) { return p[0] === r && p[1] === c; });
        html += '<i class="c4-d' + (v ? ' p' + v : '') + (hit ? ' win' : '') + '"></i>';
      }
      html += '</button>';
    }
    $('#board').innerHTML = html;
    $('#wy').textContent = tally.you; $('#wc').textContent = tally.cpu; $('#wd').textContent = tally.draw;
    if (!over) $('#msg').textContent = thinking ? 'Computer is thinking…' : (mode === 'two' ? (turn === 1 ? 'Red' : 'Yellow') + ' to play' : 'Your turn');
  }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.c4-col'); if (t && !cpuTurn()) play(+t.dataset.c); });
  $('#mode').value = 'medium';
  $('#mode').addEventListener('change', function () { mode = this.value; newGame(); });
  $('#first').addEventListener('change', function () { first = this.value; newGame(); });
  $('#new').addEventListener('click', newGame);
  newGame();
})();
