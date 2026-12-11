/* Bagh-Chal (बाघ चाल): a web port of the author's Android game (Game.kt). Needs common.js.
 * 5 x 5 points. Lines join neighbours across and down, and diagonally from points whose row + column is even.
 * Tigers win by capturing 5 goats; goats win when no tiger can move.
 */
(function () {
  var T = window.T, root = T.root;
  var EMPTY = 0, GOAT = 1, TIGER = 2;

  var ADJ = [], JUMPS = [];
  (function () {
    var p, r, c, dirs;
    for (p = 0; p < 25; p++) {
      r = Math.floor(p / 5); c = p % 5;
      dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      if ((r + c) % 2 === 0) dirs = dirs.concat([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
      ADJ[p] = dirs.map(function (d) { var y = r + d[0], x = c + d[1]; return y >= 0 && y < 5 && x >= 0 && x < 5 ? y * 5 + x : -1; })
        .filter(function (q) { return q >= 0; });
    }
    for (p = 0; p < 25; p++) {
      JUMPS[p] = [];
      ADJ[p].forEach(function (q) {
        var y = 2 * Math.floor(q / 5) - Math.floor(p / 5), x = 2 * (q % 5) - p % 5;
        if (y >= 0 && y < 5 && x >= 0 && x < 5 && ADJ[q].indexOf(y * 5 + x) !== -1) JUMPS[p].push([q, y * 5 + x]);
      });
    }
  })();

  function fresh() {
    var cells = [], i;
    for (i = 0; i < 25; i++) cells.push(0);
    [0, 4, 20, 24].forEach(function (p) { cells[p] = TIGER; });
    return { cells: cells, left: 20, captured: 0, turn: GOAT, moves: 0 };
  }
  function copy(b) { return { cells: b.cells.slice(), left: b.left, captured: b.captured, turn: b.turn, moves: b.moves }; }
  function legal(b) {
    var out = [], p;
    for (p = 0; p < 25; p++) {
      if (b.turn === GOAT) {
        if (b.left > 0) { if (b.cells[p] === EMPTY) out.push({ from: -1, to: p, over: -1 }); }
        else if (b.cells[p] === GOAT) ADJ[p].forEach(function (q) { if (b.cells[q] === EMPTY) out.push({ from: p, to: q, over: -1 }); });
      } else if (b.cells[p] === TIGER) {
        JUMPS[p].forEach(function (j) { if (b.cells[j[0]] === GOAT && b.cells[j[1]] === EMPTY) out.push({ from: p, to: j[1], over: j[0] }); });
        ADJ[p].forEach(function (q) { if (b.cells[q] === EMPTY) out.push({ from: p, to: q, over: -1 }); });
      }
    }
    return out;
  }
  function play(b, m) {
    if (m.from < 0) { b.cells[m.to] = GOAT; b.left--; }
    else {
      b.cells[m.to] = b.cells[m.from]; b.cells[m.from] = EMPTY;
      if (m.over >= 0) { b.cells[m.over] = EMPTY; b.captured++; }
    }
    b.turn = b.turn === GOAT ? TIGER : GOAT;
    b.moves++;
  }
  function winner(b) {
    if (b.captured >= 5) return TIGER;
    if (!legal(b).length) return b.turn === TIGER ? GOAT : TIGER;
    return EMPTY;
  }

  /* the computer: minimax with alpha-beta, scored from the tigers' side */
  function score(b, won) {
    if (won === TIGER) return 100000 - b.moves;
    if (won === GOAT) return -100000 + b.moves;
    var mobility = 0, threats = 0, trapped = 0, p;
    for (p = 0; p < 25; p++) if (b.cells[p] === TIGER) {
      var free = 0, jumps = 0, i;
      for (i = 0; i < ADJ[p].length; i++) if (b.cells[ADJ[p][i]] === EMPTY) free++;
      for (i = 0; i < JUMPS[p].length; i++) if (b.cells[JUMPS[p][i][0]] === GOAT && b.cells[JUMPS[p][i][1]] === EMPTY) jumps++;
      mobility += free; threats += jumps;
      if (!free && !jumps) trapped++;
    }
    return b.captured * 700 + threats * 120 + mobility * 18 - trapped * 260;
  }
  function ordered(b) { return legal(b).sort(function (a, c) { return (c.over >= 0) - (a.over >= 0); }); }
  function search(b, depth, alpha, beta) {
    var won = winner(b);
    if (depth === 0 || won !== EMPTY) return score(b, won);
    var max = b.turn === TIGER, best = max ? -Infinity : Infinity, moves = ordered(b), i, n, s;
    for (i = 0; i < moves.length; i++) {
      n = copy(b); play(n, moves[i]);
      s = search(n, depth - 1, alpha, beta);
      if (max) { best = Math.max(best, s); alpha = Math.max(alpha, best); }
      else { best = Math.min(best, s); beta = Math.min(beta, best); }
      if (alpha >= beta) break;
    }
    return best;
  }
  function think(b, level) {
    var moves = legal(b);
    if (level === 0 && Math.random() < 0.35) return moves[T.rnd(moves.length)];
    var depth = level === 0 ? 1 : level === 1 ? 3 : b.left > 12 ? 4 : 5;
    var max = b.turn === TIGER, bestScore = max ? -Infinity : Infinity, best = [];
    ordered(b).forEach(function (m) {
      var n = copy(b); play(n, m);
      var s = search(n, depth - 1, -Infinity, Infinity);
      if (max ? s > bestScore : s < bestScore) { bestScore = s; best = [m]; }
      else if (s === bestScore) best.push(m);
    });
    return best[T.rnd(best.length)];
  }

  /* ---- screen ---- */
  var opt = T.store.get('baghchal', { side: 'goat', level: 1 });
  var board, history, picked, busy, timer;

  root.innerHTML =
    '<div class="bc-bar"><label>You play <select class="tinput" id="b-side"><option value="goat">Goats 🐐</option><option value="tiger">Tigers 🐯</option><option value="two">Two players</option></select></label>' +
    '<label>Computer <select class="tinput" id="b-level"><option value="0">Easy</option><option value="1">Medium</option><option value="2">Hard</option></select></label>' +
    '<button class="tbtn tbtn--primary" type="button" id="b-new">New game</button><button class="tbtn" type="button" id="b-undo">Undo</button></div>' +
    '<p class="bc-status" id="b-status" aria-live="polite"></p>' +
    '<div class="bc-board" id="b-board"></div>' +
    '<p class="bc-count" id="b-count"></p>';
  function $(id) { return document.getElementById(id); }
  $('b-side').value = opt.side; $('b-level').value = opt.level;

  function xy(p) { return [10 + (p % 5) * 20, 10 + Math.floor(p / 5) * 20]; }
  var lines = '';
  for (var a = 0; a < 25; a++) ADJ[a].forEach(function (q) {
    if (q > a) lines += '<line x1="' + xy(a)[0] + '" y1="' + xy(a)[1] + '" x2="' + xy(q)[0] + '" y2="' + xy(q)[1] + '"/>';
  });

  function computerSide() { return opt.side === 'goat' ? TIGER : opt.side === 'tiger' ? GOAT : EMPTY; }
  function targets() {
    if (winner(board) !== EMPTY || busy) return [];
    return legal(board).filter(function (m) { return board.turn === GOAT && board.left > 0 ? true : m.from === picked; });
  }

  function draw() {
    var won = winner(board), open = targets(), html = '<svg viewBox="0 0 100 100" aria-hidden="true">' + lines + '</svg>', p;
    for (p = 0; p < 25; p++) {
      var c = board.cells[p], can = open.some(function (m) { return m.to === p; });
      html += '<button type="button" class="bc-point' + (c === TIGER ? ' is-tiger' : c === GOAT ? ' is-goat' : '') + (p === picked ? ' is-picked' : '') + (can && picked >= 0 ? ' is-target' : '') +
        '" style="left:' + xy(p)[0] + '%;top:' + xy(p)[1] + '%" data-p="' + p + '" aria-label="Row ' + (Math.floor(p / 5) + 1) + ', column ' + (p % 5 + 1) + ': ' +
        (c === TIGER ? 'tiger' : c === GOAT ? 'goat' : 'empty') + '">' + (c === TIGER ? '🐯' : c === GOAT ? '🐐' : '') + '</button>';
    }
    $('b-board').innerHTML = html;
    $('b-status').textContent = won === TIGER ? '🐯 Tigers win!' : won === GOAT ? '🐐 Goats win!' : busy ? 'Computer is thinking…' :
      board.turn === TIGER ? 'Tigers: tap a tiger, then where it should go.' : board.left > 0 ? 'Goats: tap an empty point to place a goat.' : 'Goats: tap a goat, then where it should go.';
    $('b-count').textContent = 'Goats to place: ' + board.left + ' · Captured: ' + board.captured + ' of 5';
  }

  function move(m) {
    history.push(copy(board));
    play(board, m);
    picked = -1;
    computer();
  }
  function computer() {
    clearTimeout(timer);
    busy = winner(board) === EMPTY && board.turn === computerSide();
    draw();
    if (busy) timer = setTimeout(function () { var m = think(board, +opt.level); busy = false; move(m); }, 350);
  }
  function reset() { clearTimeout(timer); board = fresh(); history = []; picked = -1; busy = false; computer(); }

  $('b-board').addEventListener('click', function (e) {
    var b = e.target.closest('[data-p]');
    if (!b || busy || winner(board) !== EMPTY) return;
    var p = +b.getAttribute('data-p');
    var m = targets().filter(function (x) { return x.to === p; })[0];
    if (m) { move(m); return; }
    if (board.cells[p] === board.turn && !(board.turn === GOAT && board.left > 0)) { picked = p === picked ? -1 : p; draw(); }
  });
  $('b-new').addEventListener('click', reset);
  $('b-undo').addEventListener('click', function () {
    if (!history.length) return;
    clearTimeout(timer); busy = false; picked = -1;
    do { board = history.pop(); } while (history.length && board.turn === computerSide());
    computer();
  });
  $('b-side').addEventListener('change', function (e) { opt.side = e.target.value; T.store.set('baghchal', opt); reset(); });
  $('b-level').addEventListener('change', function (e) { opt.level = +e.target.value; T.store.set('baghchal', opt); });
  reset();
})();
