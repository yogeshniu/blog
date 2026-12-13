/* Sudoku: every puzzle has exactly one solution. Notes, hints, error check. */
(function () {
  var root = T.root, $ = T.$;
  var GIVENS = { easy: 40, medium: 33, hard: 28 };
  var level = 'easy', puzzle, solution, cur, notes, given, sel = -1, pencil = false, seconds, timer, done;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Level <select class="tinput" id="lv"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>' +
    '<span>Time <b id="time">0:00</b></span><span>Best <b id="best">–</b></span></div>' +
    '<div class="sd g-board" id="board" role="grid" aria-label="Sudoku board"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="sd-pad" id="pad"></div>' +
    '<div class="g-row"><button type="button" class="tbtn" id="pen" aria-pressed="false">✏️ Notes: off</button><button type="button" class="tbtn" id="erase">Erase</button><button type="button" class="tbtn" id="hint">Hint</button><button type="button" class="tbtn" id="check">Check</button><button type="button" class="tbtn tbtn--primary" id="new">New puzzle</button></div>' +
    '<p class="thint">Pick a cell, then a number. Arrow keys move, 1–9 fill, Backspace erases.</p></div>';

  function ones(m) { var n = 0; while (m) { n += m & 1; m >>= 1; } return n; }
  /* counts solutions up to limit; when shuffle is true the digit order is random (used to make a full grid) */
  function solve(g, limit, shuffle) {
    var rows = [], cols = [], boxes = [], i, count = 0, first = null;
    for (i = 0; i < 9; i++) { rows.push(0); cols.push(0); boxes.push(0); }
    for (i = 0; i < 81; i++) if (g[i]) { var b = 1 << g[i]; rows[(i / 9) | 0] |= b; cols[i % 9] |= b; boxes[((((i / 9) | 0) / 3) | 0) * 3 + (((i % 9) / 3) | 0)] |= b; }
    function rec() {
      if (count >= limit) return;
      var bi = -1, bn = 10, bm = 0, k, r, c, bx, m, n;
      for (k = 0; k < 81; k++) {
        if (g[k]) continue;
        r = (k / 9) | 0; c = k % 9; bx = ((r / 3) | 0) * 3 + ((c / 3) | 0);
        m = ~(rows[r] | cols[c] | boxes[bx]) & 0x3fe; n = ones(m);
        if (n < bn) { bn = n; bi = k; bm = m; if (n < 2) break; }
      }
      if (bi < 0) { count++; if (!first) first = g.slice(); return; }
      if (bn === 0) return;
      r = (bi / 9) | 0; c = bi % 9; bx = ((r / 3) | 0) * 3 + ((c / 3) | 0);
      var digits = [], d;
      for (d = 1; d <= 9; d++) if (bm & (1 << d)) digits.push(d);
      if (shuffle) G.shuffle(digits);
      for (k = 0; k < digits.length && count < limit; k++) {
        d = digits[k]; g[bi] = d; rows[r] |= 1 << d; cols[c] |= 1 << d; boxes[bx] |= 1 << d;
        rec();
        g[bi] = 0; rows[r] &= ~(1 << d); cols[c] &= ~(1 << d); boxes[bx] &= ~(1 << d);
      }
    }
    rec();
    return { count: count, first: first };
  }
  function make() {
    var full = solve(new Array(81).fill(0), 1, true).first, p = full.slice(), order = G.shuffle(Array.apply(null, { length: 81 }).map(function (v, i) { return i; })), left = 81, t0 = Date.now(), k, keep;
    for (k = 0; k < 81 && left > GIVENS[level] && Date.now() - t0 < 2500; k++) {
      keep = p[order[k]]; p[order[k]] = 0;
      if (solve(p.slice(), 2).count !== 1) p[order[k]] = keep; else left--;
    }
    return { puzzle: p, solution: full };
  }
  function start() {
    var m = make();
    puzzle = m.puzzle; solution = m.solution; cur = puzzle.slice(); given = puzzle.map(Boolean); notes = puzzle.map(function () { return {}; });
    sel = -1; seconds = 0; done = false; $('#msg').textContent = ''; $('#time').textContent = '0:00';
    var b = G.getBest('sudoku-' + level); $('#best').textContent = b === null ? '–' : G.fmtTime(b);
    clearInterval(timer); timer = setInterval(function () { if (!done && !document.hidden) { seconds++; $('#time').textContent = G.fmtTime(seconds); } }, 1000);
    draw();
  }
  function peers(a, b) {
    var ra = (a / 9) | 0, ca = a % 9, rb = (b / 9) | 0, cb = b % 9;
    return ra === rb || ca === cb || (((ra / 3) | 0) === ((rb / 3) | 0) && ((ca / 3) | 0) === ((cb / 3) | 0));
  }
  function conflict(i) {
    if (!cur[i]) return false;
    var k;
    for (k = 0; k < 81; k++) if (k !== i && cur[k] === cur[i] && peers(i, k)) return true;
    return false;
  }
  function draw(wrong) {
    var html = '', i, d, n;
    for (i = 0; i < 81; i++) {
      var cls = 'sd-c' + (given[i] ? ' given' : '') + (i === sel ? ' sel' : sel >= 0 && peers(i, sel) ? ' peer' : '') + (sel >= 0 && cur[sel] && cur[i] === cur[sel] && i !== sel ? ' same' : '') +
        (conflict(i) || (wrong && wrong.indexOf(i) !== -1) ? ' bad' : '') + (i % 9 === 2 || i % 9 === 5 ? ' rb' : '') + (((i / 9) | 0) === 2 || ((i / 9) | 0) === 5 ? ' bb' : '');
      var inner = cur[i] ? cur[i] : Object.keys(notes[i]).length ? '<span class="sd-n">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (x) { return '<i>' + (notes[i][x] ? x : '') + '</i>'; }).join('') + '</span>' : '';
      html += '<button type="button" class="' + cls + '" data-i="' + i + '" role="gridcell" aria-label="row ' + (((i / 9) | 0) + 1) + ' column ' + (i % 9 + 1) + (cur[i] ? ', ' + cur[i] : ', empty') + '">' + inner + '</button>';
    }
    $('#board').innerHTML = html;
    var pad = '';
    for (d = 1; d <= 9; d++) {
      n = cur.filter(function (v) { return v === d; }).length;
      pad += '<button type="button" class="tbtn" data-n="' + d + '"' + (n >= 9 ? ' disabled' : '') + '>' + d + '<small>' + (9 - n) + '</small></button>';
    }
    $('#pad').innerHTML = pad;
  }
  function put(d) {
    if (sel < 0 || given[sel] || done) return;
    if (pencil && d) { if (cur[sel]) return; if (notes[sel][d]) delete notes[sel][d]; else notes[sel][d] = 1; }
    else {
      cur[sel] = d; notes[sel] = {};
      if (d) peersOf(sel).forEach(function (k) { delete notes[k][d]; });
    }
    draw(); finish();
  }
  function peersOf(i) { var out = [], k; for (k = 0; k < 81; k++) if (k !== i && peers(i, k)) out.push(k); return out; }
  function finish() {
    if (cur.every(function (v, i) { return v === solution[i]; })) {
      done = true; clearInterval(timer);
      var fresh = G.record('sudoku-' + level, seconds, true);
      $('#msg').textContent = '🎉 Solved in ' + G.fmtTime(seconds) + (fresh ? ' – a new best!' : '.');
      $('#best').textContent = G.fmtTime(G.getBest('sudoku-' + level));
    }
  }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.sd-c'); if (t) { sel = +t.dataset.i; draw(); } });
  $('#pad').addEventListener('click', function (e) { var t = e.target.closest('[data-n]'); if (t) put(+t.dataset.n); });
  $('#erase').addEventListener('click', function () { put(0); });
  $('#pen').addEventListener('click', function () { pencil = !pencil; this.textContent = '✏️ Notes: ' + (pencil ? 'on' : 'off'); this.setAttribute('aria-pressed', String(pencil)); });
  $('#hint').addEventListener('click', function () {
    if (done) return;
    if (sel < 0 || given[sel] || cur[sel] === solution[sel]) { var open = cur.map(function (v, i) { return v === solution[i] ? -1 : i; }).filter(function (i) { return i >= 0 && !given[i]; }); if (!open.length) return; sel = open[T.rnd(open.length)]; }
    cur[sel] = solution[sel]; notes[sel] = {}; draw(); finish();
    if (!done) $('#msg').textContent = 'A hint was used.';
  });
  $('#check').addEventListener('click', function () {
    var wrong = [], i;
    for (i = 0; i < 81; i++) if (cur[i] && cur[i] !== solution[i]) wrong.push(i);
    $('#msg').textContent = wrong.length ? wrong.length + ' cell' + (wrong.length > 1 ? 's are' : ' is') + ' wrong (shown in red).' : cur.every(Boolean) ? '' : 'So far so good.';
    draw(wrong);
  });
  $('#new').addEventListener('click', start);
  $('#lv').addEventListener('change', function () { level = this.value; start(); });
  G.arrows(function (d) {
    if (sel < 0) sel = 40; else {
      var r = (sel / 9) | 0, c = sel % 9;
      if (d === 'up') r = Math.max(0, r - 1); else if (d === 'down') r = Math.min(8, r + 1); else if (d === 'left') c = Math.max(0, c - 1); else c = Math.min(8, c + 1);
      sel = r * 9 + c;
    }
    draw();
  });
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return;
    if (/^[1-9]$/.test(e.key)) put(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') put(0);
  });
  start();
})();
