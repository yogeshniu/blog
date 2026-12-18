/* Boulder Push: a Sokoban puzzle. Push every boulder onto a marked spot. Levels are made by playing a solved puzzle backwards, so each one can be solved. */
(function () {
  var root = T.root, $ = T.$, level = Math.max(1, G.getBest('boulder') || 1), W, H, walls, boxes, goals, player, hist, start0, won;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Level <b id="lv">1</b></span><span>Moves <b id="m">0</b></span><button type="button" class="tbtn" id="undo">Undo</button><button type="button" class="tbtn" id="redo">Restart</button><button type="button" class="tbtn tbtn--primary" id="next">New level</button></div>' +
    '<div id="board" style="display:grid;gap:2px;width:min(100%,420px);background:#292524;padding:6px;border-radius:10px;margin:0 auto;touch-action:none"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Move with the arrow keys, W A S D or by swiping. Push every boulder onto a blue mark. You can push, never pull. Stuck? Undo or restart.</p></div>';
  function key(r, c) { return r * W + c; }
  /* length of the shortest solution (pushes and walks), or -1 when the search gives up */
  function shortest(limit) {
    var D = [[-1, 0], [1, 0], [0, -1], [0, 1]], seen = {}, q = [[player, boxes.slice(), 0]], head = 0, k0;
    function sk(p, b) { return p + '|' + b.slice().sort(function (x, y) { return x - y; }).join(','); }
    seen[sk(player, boxes)] = 1;
    while (head < q.length && head < limit) {
      var cur = q[head++], p = cur[0], b = cur[1];
      if (b.every(function (x) { return goals.indexOf(x) >= 0; })) return cur[2];
      for (var i = 0; i < 4; i++) {
        var nr = Math.floor(p / W) + D[i][0], nc = p % W + D[i][1], k = key(nr, nc), nb = b, bi;
        if (walls[k]) continue;
        bi = b.indexOf(k);
        if (bi >= 0) { var k2 = key(nr + D[i][0], nc + D[i][1]); if (walls[k2] || b.indexOf(k2) >= 0) continue; nb = b.slice(); nb[bi] = k2; }
        k0 = sk(k, nb); if (seen[k0]) continue; seen[k0] = 1; q.push([k, nb, cur[2] + 1]);
      }
    }
    return -1;
  }
  function make(L) {
    var size = Math.min(10, 6 + Math.floor((L - 1) / 2)), nb = Math.min(6, 1 + Math.floor((L + 1) / 2)), tries = 0, DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]], ok = false, want = Math.min(8 + 3 * L, 40), bestLen = -1, bestPuz = null;
    W = size; H = size;
    var t0 = Date.now();
    while (!ok && tries++ < 150 && (Date.now() - t0 < 450 || !bestPuz)) {
      walls = {}; var r, c, free = [];
      for (r = 0; r < H; r++) for (c = 0; c < W; c++) if (r === 0 || c === 0 || r === H - 1 || c === W - 1) walls[key(r, c)] = 1;
      var extra = Math.floor(size * size * 0.1);
      while (extra-- > 0) walls[key(1 + T.rnd(H - 2), 1 + T.rnd(W - 2))] = 1;
      for (r = 1; r < H - 1; r++) for (c = 1; c < W - 1; c++) if (!walls[key(r, c)]) free.push([r, c]);
      if (free.length < nb + 6) continue;
      G.shuffle(free);
      goals = free.slice(0, nb).map(function (p) { return key(p[0], p[1]); });
      var bx = goals.slice(), pr = free[nb][0], pc = free[nb][1], steps = 150 + L * 40, s, moved = {};
      /* play backwards: the player steps away and may pull the boulder behind into the cell it just left */
      for (s = 0; s < steps; s++) {
        var d = DIRS[T.rnd(4)], nr = pr + d[0], nc = pc + d[1];
        if (walls[key(nr, nc)] || bx.indexOf(key(nr, nc)) >= 0) continue;
        var bi = bx.indexOf(key(pr - d[0], pc - d[1]));
        if (bi >= 0 && Math.random() < 0.7) { bx[bi] = key(pr, pc); moved[bi] = 1; }
        pr = nr; pc = nc;
      }
      player = key(pr, pc); boxes = bx;
      var off = boxes.filter(function (q) { return goals.indexOf(q) < 0; }).length;
      ok = off >= Math.ceil(nb / 2) && boxes.indexOf(player) < 0;
      if (ok) {                                         // keep trying until the shortest solution is long enough for this level
        var len = shortest(12000);
        if (len > bestLen && len <= 140) { bestLen = len; bestPuz = { walls: walls, goals: goals.slice(), boxes: boxes.slice(), player: player }; }
        ok = len >= want;
      }
    }
    if (!ok && bestPuz) { walls = bestPuz.walls; goals = bestPuz.goals; boxes = bestPuz.boxes; player = bestPuz.player; }
    start0 = { boxes: boxes.slice(), player: player };
  }
  function draw() {
    var h = '', r, c;
    $('#board').style.gridTemplateColumns = 'repeat(' + W + ',1fr)';
    for (r = 0; r < H; r++) for (c = 0; c < W; c++) {
      var k = key(r, c), isG = goals.indexOf(k) >= 0, isB = boxes.indexOf(k) >= 0, bg = walls[k] ? '#78716c' : '#d6d3d1', inner = '';
      if (isG) inner += '<span style="position:absolute;inset:22%;border-radius:50%;border:3px solid #0284c7"></span>';
      if (isB) inner += '<span style="position:absolute;inset:10%;border-radius:30%;background:' + (isG ? '#16a34a' : '#92400e') + ';box-shadow:inset 0 -4px 0 rgba(0,0,0,.25)"></span>';
      if (k === player) inner += '<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:min(7vw,26px)">👷</span>';
      h += '<div style="position:relative;aspect-ratio:1;background:' + bg + ';border-radius:4px">' + inner + '</div>';
    }
    $('#board').innerHTML = h; $('#lv').textContent = level; $('#m').textContent = hist.length;
  }
  function move(d) {
    if (won) return;
    var D = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[d], pr = Math.floor(player / W), pc = player % W, nr = pr + D[0], nc = pc + D[1], k = key(nr, nc);
    if (walls[k]) return;
    var bi = boxes.indexOf(k), snap = { player: player, boxes: boxes.slice() };
    if (bi >= 0) {
      var k2 = key(nr + D[0], nc + D[1]);
      if (walls[k2] || boxes.indexOf(k2) >= 0) return;
      boxes[bi] = k2; G.beep(240, 60, 'square', 0.05);
    }
    hist.push(snap); player = k; draw();
    if (boxes.every(function (b) { return goals.indexOf(b) >= 0; })) {
      won = true; G.record('boulder', level + 1); G.beep(700, 200);
      $('#msg').textContent = 'Level ' + level + ' done in ' + hist.length + ' moves! Tap “New level” for the next one.';
    }
  }
  function begin(L) { make(L); player = start0.player; boxes = start0.boxes.slice(); hist = []; won = false; $('#msg').textContent = ''; draw(); }
  G.arrows(function (d) { move(d); }); G.swipe($('#board'), move);
  $('#undo').addEventListener('click', function () { if (won || !hist.length) return; var s = hist.pop(); player = s.player; boxes = s.boxes; draw(); });
  $('#redo').addEventListener('click', function () { player = start0.player; boxes = start0.boxes.slice(); hist = []; won = false; $('#msg').textContent = ''; draw(); });
  $('#next').addEventListener('click', function () { if (won) level++; begin(level); });
  begin(level);
})();
