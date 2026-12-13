/* Minesweeper: three sizes, safe first click, flags, chording and best times. */
(function () {
  var root = T.root, $ = T.$;
  var LEVELS = { easy: [8, 8, 10, 'Easy 8×8'], medium: [10, 10, 18, 'Medium 10×10'], hard: [12, 12, 30, 'Hard 12×12'] };
  var level = 'easy', R, C, M, cells, started, over, flagMode, flags, opened, seconds, timer;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Size <select class="tinput" id="lv"></select></label>' +
    '<span>Mines left <b id="left">0</b></span><span>Time <b id="time">0:00</b></span><span>Best <b id="best">–</b></span></div>' +
    '<div class="g-row"><button type="button" class="tbtn tbtn--primary" id="new">New game</button>' +
    '<button type="button" class="tbtn" id="mode" aria-pressed="false">⛏ Dig</button></div>' +
    '<div class="ms g-board" id="board" role="grid" aria-label="Minesweeper board"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<p class="thint">Click to dig. Right-click or press and hold to flag (or switch to Flag mode). Click a number to open around it once you have flagged that many mines.</p></div>';
  $('#lv').innerHTML = Object.keys(LEVELS).map(function (k) { return '<option value="' + k + '">' + LEVELS[k][3] + '</option>'; }).join('');

  function around(i) {
    var r = (i / C) | 0, c = i % C, out = [], a, b;
    for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) if ((a || b) && r + a >= 0 && r + a < R && c + b >= 0 && c + b < C) out.push((r + a) * C + c + b);
    return out;
  }
  function start() {
    var l = LEVELS[level], i;
    R = l[0]; C = l[1]; M = l[2]; cells = []; started = false; over = false; flags = 0; opened = 0; seconds = 0;
    clearInterval(timer); timer = null;
    for (i = 0; i < R * C; i++) cells.push({ mine: false, open: false, flag: false, n: 0 });
    $('#msg').textContent = ''; $('#time').textContent = '0:00';
    var b = G.getBest('mines-' + level); $('#best').textContent = b === null ? '–' : G.fmtTime(b);
    draw();
  }
  function plant(safe) {
    var banned = around(safe).concat([safe]), pool = [], i, k;
    for (i = 0; i < R * C; i++) if (banned.indexOf(i) === -1) pool.push(i);
    G.shuffle(pool);
    for (k = 0; k < M; k++) cells[pool[k]].mine = true;
    cells.forEach(function (cell, j) { cell.n = around(j).filter(function (x) { return cells[x].mine; }).length; });
    started = true;
    timer = setInterval(function () { seconds++; $('#time').textContent = G.fmtTime(seconds); }, 1000);
  }
  function flood(i) {
    var stack = [i], k, cur;
    while (stack.length) {
      cur = stack.pop();
      if (cells[cur].open || cells[cur].flag) continue;
      cells[cur].open = true; opened++;
      if (cells[cur].n === 0) { around(cur).forEach(function (x) { if (!cells[x].open) stack.push(x); }); }
    }
  }
  function lose() {
    over = true; clearInterval(timer);
    cells.forEach(function (c) { if (c.mine) c.open = true; });
    $('#msg').textContent = '💥 Boom. Try again.';
  }
  function win() {
    over = true; clearInterval(timer);
    var fresh = G.record('mines-' + level, seconds, true);
    $('#msg').textContent = '🎉 Cleared in ' + G.fmtTime(seconds) + (fresh ? ' – a new best!' : '.');
    $('#best').textContent = G.fmtTime(G.getBest('mines-' + level));
  }
  function dig(i) {
    if (over || cells[i].flag) return;
    if (!started) plant(i);
    var cell = cells[i];
    if (cell.open) {                         /* chord: open the neighbours when enough flags are around */
      if (cell.n && around(i).filter(function (x) { return cells[x].flag; }).length === cell.n) {
        around(i).forEach(function (x) { if (!cells[x].flag && !cells[x].open) { if (cells[x].mine) lose(); else flood(x); } });
      }
    } else if (cell.mine) { lose(); }
    else flood(i);
    if (!over && opened === R * C - M) win();
    draw();
  }
  function flag(i) {
    if (over || cells[i].open) return;
    cells[i].flag = !cells[i].flag; flags += cells[i].flag ? 1 : -1; draw();
  }
  function draw() {
    var html = '';
    cells.forEach(function (c, i) {
      var cls = 'ms-c' + (c.open ? ' open' : '') + (c.open && c.mine ? ' mine' : '') + (c.open && c.n ? ' n' + c.n : '');
      html += '<button type="button" class="' + cls + '" data-i="' + i + '" role="gridcell" aria-label="' + (c.open ? (c.mine ? 'mine' : c.n + ' mines near') : c.flag ? 'flagged' : 'hidden') + '">' +
        (c.open ? (c.mine ? '💣' : c.n || '') : c.flag ? '🚩' : '') + '</button>';
    });
    var b = $('#board');
    b.style.setProperty('--cols', C);
    b.innerHTML = html;
    $('#left').textContent = M - flags;
  }
  var board = $('#board'), pressTimer = null, longPress = false;
  board.addEventListener('click', function (e) {
    var t = e.target.closest('.ms-c');
    if (!t) return;
    if (longPress) { longPress = false; return; }
    if (flagMode) flag(+t.dataset.i); else dig(+t.dataset.i);
  });
  board.addEventListener('contextmenu', function (e) { var t = e.target.closest('.ms-c'); if (t) { e.preventDefault(); flag(+t.dataset.i); } });
  board.addEventListener('touchstart', function (e) {
    var t = e.target.closest('.ms-c');
    if (!t) return;
    pressTimer = setTimeout(function () { longPress = true; flag(+t.dataset.i); if (navigator.vibrate) navigator.vibrate(30); }, 450);
  }, { passive: true });
  ['touchend', 'touchmove', 'touchcancel'].forEach(function (n) { board.addEventListener(n, function () { clearTimeout(pressTimer); }, { passive: true }); });
  $('#mode').addEventListener('click', function () { flagMode = !flagMode; this.textContent = flagMode ? '🚩 Flag' : '⛏ Dig'; this.setAttribute('aria-pressed', String(flagMode)); });
  $('#lv').addEventListener('change', function () { level = this.value; start(); });
  $('#new').addEventListener('click', start);
  start();
})();
