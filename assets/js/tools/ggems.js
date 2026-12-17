/* Gem Swap: swap neighbours to line up three or more. */
(function () {
  var root = T.root, $ = T.$, N = 8, K = 6, g, sel, score, moves, busy, high = G.getBest('gems') || 0;
  var SH = ['●', '◆', '▲', '■', '★', '✚'], COL = ['#e2533b', '#3b82e2', '#33b36b', '#f0b429', '#a35bd6', '#18a9b8'];
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Score <b id="s">0</b></span><span>Best <b id="b">0</b></span><span>Moves left <b id="m">30</b></span>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div class="g-board" id="board" role="grid" aria-label="Gem board" style="display:grid;grid-template-columns:repeat(8,1fr);gap:4px;width:min(100%,400px)"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a gem, then a neighbour, or swipe. A swap must make a line of three.</p></div>';
  function matches() {
    var hit = {}, r, c, n;
    for (r = 0; r < N; r++) for (c = 0; c < N; c += n) { n = 1; while (c + n < N && g[r][c + n] === g[r][c]) n++; if (n >= 3) for (var i = 0; i < n; i++) hit[r + ',' + (c + i)] = 1; }
    for (c = 0; c < N; c++) for (r = 0; r < N; r += n) { n = 1; while (r + n < N && g[r + n][c] === g[r][c]) n++; if (n >= 3) for (var j = 0; j < n; j++) hit[(r + j) + ',' + c] = 1; }
    return Object.keys(hit).map(function (s) { return s.split(',').map(Number); });
  }
  function swap(a, b) { var t = g[a[0]][a[1]]; g[a[0]][a[1]] = g[b[0]][b[1]]; g[b[0]][b[1]] = t; }
  function hasMove() {
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var list = [[r, c + 1], [r + 1, c]];
      for (var i = 0; i < 2; i++) { var q = list[i]; if (q[0] >= N || q[1] >= N) continue; swap([r, c], q); var ok = matches().length; swap([r, c], q); if (ok) return true; }
    }
    return false;
  }
  function fresh() { do { g = Array.from({ length: N }, function () { return Array.from({ length: N }, function () { return T.rnd(K); }); }); } while (matches().length || !hasMove()); }
  function start() { fresh(); sel = null; score = 0; moves = 30; busy = false; $('#msg').textContent = ''; draw(); }
  function draw(pop) {
    $('#board').innerHTML = g.map(function (row, r) { return row.map(function (v, c) {
      var chosen = sel && sel[0] === r && sel[1] === c, gone = pop && pop[r + ',' + c];
      return '<button type="button" data-r="' + r + '" data-c="' + c + '" aria-label="gem ' + SH[v] + '" style="aspect-ratio:1;border:2px solid ' + (chosen ? 'var(--primary)' : 'transparent') + ';border-radius:10px;background:var(--entry);color:' + COL[v] + ';font-size:clamp(18px,6vw,30px);line-height:1;cursor:pointer;transform:scale(' + (gone ? 0.3 : 1) + ');transition:transform .18s">' + SH[v] + '</button>';
    }).join(''); }).join('');
    $('#s').textContent = score; $('#b').textContent = high; $('#m').textContent = moves;
  }
  function settle(chain) {
    var hit = matches();
    if (!hit.length) {
      busy = false;
      if (!moves) { if (score > high) { high = score; G.record('gems', score); } $('#msg').textContent = 'Out of moves. You scored ' + score + '.'; }
      else if (!hasMove()) { fresh(); $('#msg').textContent = 'No moves possible: new gems.'; }
      draw(); return;
    }
    var pop = {}; hit.forEach(function (q) { pop[q.join()] = 1; });
    score += hit.length * 10 * chain; G.beep(440 + chain * 120, 110); draw(pop);
    setTimeout(function () {
      for (var c = 0; c < N; c++) {
        var keep = []; for (var r = N - 1; r >= 0; r--) if (!pop[r + ',' + c]) keep.push(g[r][c]);
        for (var i = 0; i < N; i++) g[N - 1 - i][c] = i < keep.length ? keep[i] : T.rnd(K);
      }
      draw(); setTimeout(function () { settle(chain + 1); }, 160);
    }, 200);
  }
  function tryswap(a, b) {
    if (busy || !moves || b[0] < 0 || b[0] >= N || b[1] < 0 || b[1] >= N) return;
    sel = null; swap(a, b);
    if (!matches().length) { swap(a, b); G.beep(160, 100); draw(); return; }
    moves--; busy = true; $('#msg').textContent = ''; settle(1);
  }
  var down = null;
  $('#board').addEventListener('pointerdown', function (e) { var t = e.target.closest('button'); if (t) down = { q: [+t.dataset.r, +t.dataset.c], x: e.clientX, y: e.clientY }; });
  $('#board').addEventListener('pointerup', function (e) {
    if (!down || busy) return;
    var dx = e.clientX - down.x, dy = e.clientY - down.y, a = down.q; down = null;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 20) { tryswap(a, Math.abs(dx) > Math.abs(dy) ? [a[0], a[1] + Math.sign(dx)] : [a[0] + Math.sign(dy), a[1]]); return; }
    if (sel && Math.abs(sel[0] - a[0]) + Math.abs(sel[1] - a[1]) === 1) tryswap(sel, a); else { sel = a; draw(); }
  });
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t || e.detail !== 0 || busy) return; var a = [+t.dataset.r, +t.dataset.c]; if (sel && Math.abs(sel[0] - a[0]) + Math.abs(sel[1] - a[1]) === 1) tryswap(sel, a); else { sel = a; draw(); } });
  $('#new').addEventListener('click', start);
  start();
})();
