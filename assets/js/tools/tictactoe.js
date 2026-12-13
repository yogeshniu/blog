/* Tic-tac-toe against the computer (easy, or a hard one that never loses) or a friend. */
(function () {
  var root = T.root, $ = T.$;
  var LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var b, turn, over, mode = 'hard', first = 'you', tally = T.store.get('ttt', { you: 0, cpu: 0, draw: 0 }), winLine = null;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Play <select class="tinput" id="mode"><option value="hard">Computer: hard</option><option value="easy">Computer: easy</option><option value="two">Two players</option></select></label>' +
    '<label>First <select class="tinput" id="first"><option value="you">X goes first</option><option value="cpu">O goes first</option></select></label></div>' +
    '<div class="ttt g-board" id="board" role="grid" aria-label="Tic-tac-toe board"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="g-hud"><span>X wins <b id="wx">0</b></span><span>O wins <b id="wo">0</b></span><span>Draws <b id="wd">0</b></span></div>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New round</button></div>';

  function winner(g) {
    var i;
    for (i = 0; i < LINES.length; i++) { var l = LINES[i]; if (g[l[0]] && g[l[0]] === g[l[1]] && g[l[0]] === g[l[2]]) return { who: g[l[0]], line: l }; }
    return g.every(Boolean) ? { who: 'draw' } : null;
  }
  function minimax(g, who, me) {
    var w = winner(g);
    if (w) return w.who === me ? 10 : w.who === 'draw' ? 0 : -10;
    var best = who === me ? -Infinity : Infinity, i, s;
    for (i = 0; i < 9; i++) if (!g[i]) {
      g[i] = who; s = minimax(g, who === 'X' ? 'O' : 'X', me); g[i] = null;
      if (who === me ? s > best : s < best) best = s;
    }
    return best;
  }
  function cpuMove() {
    var open = [], i;
    for (i = 0; i < 9; i++) if (!b[i]) open.push(i);
    if (mode === 'easy' && Math.random() < 0.7) return open[T.rnd(open.length)];
    var me = turn, best = -Infinity, picks = [];
    open.forEach(function (k) {
      b[k] = me;
      var s = minimax(b, me === 'X' ? 'O' : 'X', me);
      b[k] = null;
      if (s > best) { best = s; picks = [k]; } else if (s === best) picks.push(k);
    });
    return picks[T.rnd(picks.length)];
  }
  function cpuTurn() { return mode !== 'two' && ((first === 'you') ? turn === 'O' : turn === 'X'); }
  function newRound() {
    b = new Array(9).fill(null); over = false; winLine = null; turn = 'X';
    $('#msg').textContent = ''; draw();
    if (cpuTurn()) setTimeout(function () { play(cpuMove()); }, 350);
  }
  function play(i) {
    if (over || b[i]) return;
    b[i] = turn; G.beep(turn === 'X' ? 520 : 390, 70, 'triangle', 0.05);
    var w = winner(b);
    if (w) {
      over = true; winLine = w.line || null;
      if (w.who === 'draw') { tally.draw++; $('#msg').textContent = 'It is a draw.'; }
      else { tally[w.who === 'X' ? 'you' : 'cpu']++; $('#msg').textContent = (mode === 'two' ? 'Player ' + w.who : (w.who === 'X') === (first === 'you') ? 'You' : 'The computer') + ' won!'; }
      T.store.set('ttt', tally);
    } else {
      turn = turn === 'X' ? 'O' : 'X';
      if (cpuTurn()) setTimeout(function () { if (!over) play(cpuMove()); }, 350);
    }
    draw();
  }
  function draw() {
    var html = '';
    b.forEach(function (v, i) {
      html += '<button type="button" class="ttt-c' + (v ? ' ' + v : '') + (winLine && winLine.indexOf(i) !== -1 ? ' win' : '') + '" data-i="' + i + '" role="gridcell" aria-label="' + (v || 'empty') + '">' + (v || '') + '</button>';
    });
    $('#board').innerHTML = html;
    $('#wx').textContent = tally.you; $('#wo').textContent = tally.cpu; $('#wd').textContent = tally.draw;
    if (!over) $('#msg').textContent = (mode === 'two' ? 'Player ' + turn : cpuTurn() ? 'Computer is thinking' : 'Your move') + ' (' + turn + ')';
  }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.ttt-c'); if (t && !cpuTurn()) play(+t.dataset.i); });
  $('#mode').addEventListener('change', function () { mode = this.value; newRound(); });
  $('#first').addEventListener('change', function () { first = this.value; newRound(); });
  $('#new').addEventListener('click', newRound);
  newRound();
})();
