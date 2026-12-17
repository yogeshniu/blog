/* Reversi: trap the computer's discs between yours. */
(function () {
  var root = T.root, $ = T.$, b, turn, busy, wins = G.getBest('reversi') || 0;
  var DIR = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var W = [[120, -20, 20, 5, 5, 20, -20, 120], [-20, -40, -5, -5, -5, -5, -40, -20], [20, -5, 15, 3, 3, 15, -5, 20], [5, -5, 3, 3, 3, 3, -5, 5]];
  W = W.concat(W.slice().reverse());
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>You ● <b id="p">2</b></span><span>Computer ○ <b id="q">2</b></span><span>Games won <b id="b">0</b></span>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div class="g-board" id="board" role="grid" style="display:grid;grid-template-columns:repeat(8,1fr);gap:2px;width:min(100%,400px);background:#14532d;padding:4px;border-radius:10px"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">You are black and move first. Small dots show where you may play. Corners are precious.</p></div>';
  function flips(bd, r, c, who) {
    if (bd[r][c]) return [];
    var out = [];
    DIR.forEach(function (d) {
      var y = r + d[0], x = c + d[1], line = [];
      while (y >= 0 && y < 8 && x >= 0 && x < 8 && bd[y][x] === 3 - who) { line.push([y, x]); y += d[0]; x += d[1]; }
      if (line.length && y >= 0 && y < 8 && x >= 0 && x < 8 && bd[y][x] === who) out = out.concat(line);
    });
    return out;
  }
  function movesFor(bd, who) { var out = [], r, c; for (r = 0; r < 8; r++) for (c = 0; c < 8; c++) { var f = flips(bd, r, c, who); if (f.length) out.push({ r: r, c: c, f: f }); } return out; }
  function apply(bd, m, who) { var n = bd.map(function (x) { return x.slice(); }); n[m.r][m.c] = who; m.f.forEach(function (q) { n[q[0]][q[1]] = who; }); return n; }
  function value(bd) { var v = 0, r, c; for (r = 0; r < 8; r++) for (c = 0; c < 8; c++) if (bd[r][c]) v += bd[r][c] === 2 ? W[r][c] : -W[r][c]; return v + 8 * (movesFor(bd, 2).length - movesFor(bd, 1).length); }
  function search(bd, who, depth, a, z) {
    var ms = movesFor(bd, who);
    if (!depth) return value(bd);
    if (!ms.length) return movesFor(bd, 3 - who).length ? search(bd, 3 - who, depth - 1, a, z) : (count(bd, 2) - count(bd, 1)) * 1000;
    var best = who === 2 ? -1e9 : 1e9;
    for (var i = 0; i < ms.length; i++) {
      var v = search(apply(bd, ms[i], who), 3 - who, depth - 1, a, z);
      if (who === 2) { best = Math.max(best, v); a = Math.max(a, v); } else { best = Math.min(best, v); z = Math.min(z, v); }
      if (a >= z) break;
    }
    return best;
  }
  function count(bd, who) { return bd.reduce(function (s, row) { return s + row.filter(function (v) { return v === who; }).length; }, 0); }
  function draw() {
    var ok = {}; if (turn === 1 && !busy) movesFor(b, 1).forEach(function (m) { ok[m.r + ',' + m.c] = 1; });
    $('#board').innerHTML = b.map(function (row, r) { return row.map(function (v, c) {
      var disc = v ? '<span style="display:block;width:82%;height:82%;margin:9%;border-radius:50%;background:' + (v === 1 ? '#111' : '#f4f4f4') + '"></span>' : ok[r + ',' + c] ? '<span style="display:block;width:22%;height:22%;margin:39%;border-radius:50%;background:#ffffff88"></span>' : '';
      return '<button type="button" data-r="' + r + '" data-c="' + c + '" aria-label="row ' + (r + 1) + ' column ' + (c + 1) + (v ? (v === 1 ? ' black' : ' white') : ok[r + ',' + c] ? ' playable' : '') + '" style="aspect-ratio:1;border:0;padding:0;background:#1f7a3f;border-radius:4px;cursor:pointer">' + disc + '</button>';
    }).join(''); }).join('');
    $('#p').textContent = count(b, 1); $('#q').textContent = count(b, 2); $('#b').textContent = wins;
  }
  function finish() {
    var p = count(b, 1), q = count(b, 2);
    if (p > q) { wins++; T.store.set('best-reversi', wins); }
    turn = 0; $('#msg').textContent = p > q ? 'You win, ' + p + ' to ' + q + '!' : p < q ? 'The computer wins, ' + q + ' to ' + p + '.' : 'A draw.';
  }
  function next(who) {
    if (movesFor(b, who).length) turn = who;
    else if (movesFor(b, 3 - who).length) { turn = 3 - who; $('#msg').textContent = who === 1 ? 'No move for you: the computer plays again.' : 'The computer must pass. Your turn.'; }
    else { finish(); busy = false; draw(); return; }
    busy = turn === 2; draw();
    if (turn === 2) setTimeout(computer, 450);
  }
  function computer() {
    if (turn !== 2) return;
    var best = null, bv = -1e9;
    movesFor(b, 2).forEach(function (m) { var v = search(apply(b, m, 2), 1, 2, -1e9, 1e9) + Math.random(); if (v > bv) { bv = v; best = m; } });
    b = apply(b, best, 2); G.beep(300, 80); next(1);
  }
  function start() {
    b = Array.from({ length: 8 }, function () { return [0, 0, 0, 0, 0, 0, 0, 0]; });
    b[3][3] = 2; b[4][4] = 2; b[3][4] = 1; b[4][3] = 1; turn = 1; busy = false; $('#msg').textContent = ''; draw();
  }
  $('#board').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || turn !== 1 || busy) return;
    var r = +t.dataset.r, c = +t.dataset.c, f = flips(b, r, c, 1);
    if (!f.length) return;
    $('#msg').textContent = ''; b = apply(b, { r: r, c: c, f: f }, 1); G.beep(520, 80); next(2);
  });
  $('#new').addEventListener('click', start);
  start();
})();
