/* Lights Out: a tap flips a bulb and its four neighbours. Switch every bulb off. */
(function () {
  var root = T.root, $ = T.$, N = 5, g, moves, won, level = T.store.get('lights-level', 6), hintCell = -1;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Moves <b id="m">0</b></span><span>Best <b id="b">–</b></span>' +
    '<label class="thint" style="margin:0">Puzzle <select id="lv" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"><option value="3">Easy</option><option value="6">Medium</option><option value="10">Hard</option></select></label>' +
    '<button type="button" class="tbtn" id="hint">Hint</button><button type="button" class="tbtn tbtn--primary" id="new">New puzzle</button></div>' +
    '<div id="board" role="grid" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:min(100%,340px);background:#0f172a;padding:12px;border-radius:14px;margin:0 auto"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a bulb to flip it and the bulbs beside it. Turn all the lights off. Every puzzle can be solved. The hint shows a cell that belongs to a shortest solution.</p></div>';
  $('#lv').value = String(level);
  function press(a, i) {
    var r = Math.floor(i / N), c = i % N;
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var y = r + d[0], x = c + d[1]; if (y >= 0 && y < N && x >= 0 && x < N) a[y * N + x] ^= 1; });
  }
  /* shortest solution: choose the first row (32 ways), the rest is forced */
  function solve(a) {
    var best = null;
    for (var mask = 0; mask < 32; mask++) {
      var b = a.slice(), pr = [], c, r;
      for (c = 0; c < N; c++) if (mask >> c & 1) { press(b, c); pr.push(c); }
      for (r = 1; r < N; r++) for (c = 0; c < N; c++) if (b[(r - 1) * N + c]) { press(b, r * N + c); pr.push(r * N + c); }
      if (b.every(function (v) { return !v; }) && (!best || pr.length < best.length)) best = pr;
    }
    return best;
  }
  function draw() {
    $('#board').innerHTML = g.map(function (v, i) {
      return '<button type="button" data-i="' + i + '" aria-label="bulb ' + (i + 1) + (v ? ' on' : ' off') + '" style="aspect-ratio:1;border:0;border-radius:50%;cursor:pointer;background:' + (v ? 'radial-gradient(circle at 35% 30%,#fff7c2,#fbbf24 60%,#d97706)' : '#334155') + ';box-shadow:' + (v ? '0 0 16px #fbbf24' : 'inset 0 0 0 2px #1e293b') + ';' + (i === hintCell ? 'outline:3px solid #38bdf8;outline-offset:2px;' : '') + '"></button>';
    }).join('');
    $('#m').textContent = moves; var b = G.getBest('lights-' + level); $('#b').textContent = b === null ? '–' : b;
  }
  function start() {
    level = +$('#lv').value; T.store.set('lights-level', level);
    do {
      g = Array(N * N).fill(0); var used = {}, k = 0;
      while (k < level) { var i = T.rnd(N * N); if (!used[i]) { used[i] = 1; press(g, i); k++; } }
    } while (g.every(function (v) { return !v; }));
    moves = 0; won = false; hintCell = -1; $('#msg').textContent = ''; draw();
  }
  $('#board').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || won) return;
    press(g, +t.dataset.i); moves++; hintCell = -1; G.beep(420, 50);
    if (g.every(function (v) { return !v; })) {
      won = true; var nb = G.record('lights-' + level, moves, true);
      $('#msg').textContent = 'All lights are off in ' + moves + ' moves' + (nb ? ' – your best!' : '.'); G.beep(760, 200);
    }
    draw();
  });
  $('#hint').addEventListener('click', function () { if (won) return; var s = solve(g); if (s && s.length) { hintCell = s[0]; draw(); } });
  $('#new').addEventListener('click', start); $('#lv').addEventListener('change', start);
  start();
})();
