/* Mancala (Kalah): sow stones round the board, win extra turns and captures, and collect the most in your store. */
(function () {
  var root = T.root, $ = T.$, b, turn, busy, wins = G.getBest('mancala') || 0, DEPTH = { 1: 2, 2: 4, 3: 6 };
  /* pits 0 to 5 are yours (left to right), 6 is your store; 7 to 12 are the computer's pits (right to left on screen), 13 is its store */
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>You <b id="p">0</b></span><span>Computer <b id="q">0</b></span><span>Games won <b id="b">0</b></span><label class="thint" style="margin:0">Level <select id="lv" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"><option value="1">Easy</option><option value="2">Medium</option><option value="3">Hard</option></select></label><button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div id="board" style="display:grid;grid-template-columns:auto 1fr auto;gap:8px;width:min(100%,520px);background:#7c4a1e;padding:10px;border-radius:18px;margin:0 auto;align-items:stretch"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap one of your pits (bottom row) to pick up its stones and drop one in each pit, anticlockwise. Land the last stone in your store for another turn. Land it in an empty pit of yours to capture the stones opposite.</p></div>';
  function sideRange(who) { return who === 1 ? [0, 5] : [7, 12]; }
  function store(who) { return who === 1 ? 6 : 13; }
  function sow(bd, i, who) {
    bd = bd.slice(); var stones = bd[i], pos = i, skip = store(3 - who); bd[i] = 0;
    while (stones > 0) { pos = (pos + 1) % 14; if (pos === skip) continue; bd[pos]++; stones--; }
    var r = sideRange(who), mine = pos >= r[0] && pos <= r[1], extra = pos === store(who);
    if (mine && bd[pos] === 1 && bd[12 - pos] > 0) { bd[store(who)] += bd[pos] + bd[12 - pos]; bd[pos] = 0; bd[12 - pos] = 0; }
    var s1 = bd.slice(0, 6).every(function (v) { return !v; }), s2 = bd.slice(7, 13).every(function (v) { return !v; }), done = s1 || s2;
    if (done) { for (var k = 0; k < 6; k++) { bd[6] += bd[k]; bd[k] = 0; bd[13] += bd[7 + k]; bd[7 + k] = 0; } }
    return { b: bd, extra: extra && !done, done: done };
  }
  function legal(bd, who) { var r = sideRange(who), out = []; for (var i = r[0]; i <= r[1]; i++) if (bd[i]) out.push(i); return out; }
  function negamax(bd, who, depth, a, z) {
    if (depth === 0) return (who === 2 ? 1 : -1) * (bd[13] - bd[6]) + 0 * a;
    var mv = legal(bd, who); if (!mv.length) return (who === 2 ? 1 : -1) * (bd[13] - bd[6]);
    var best = -1e9;
    for (var i = 0; i < mv.length; i++) {
      var r = sow(bd, mv[i], who), v;
      if (r.done) v = (who === 2 ? 1 : -1) * (r.b[13] - r.b[6]) * 10;
      else v = r.extra ? negamaxSame(r.b, who, depth - 1, a, z) : -negamax(r.b, 3 - who, depth - 1, -z, -a);
      if (v > best) best = v; if (v > a) a = v; if (a >= z) break;
    }
    return best;
  }
  function negamaxSame(bd, who, depth, a, z) { return negamax(bd, who, depth, a, z); }
  function draw() {
    var ok = {}; if (turn === 1 && !busy) legal(b, 1).forEach(function (i) { ok[i] = 1; });
    function pit(i, mine) {
      var live = ok[i];
      return '<button type="button" ' + (live ? 'data-i="' + i + '"' : 'disabled') + ' aria-label="' + (mine ? 'your pit ' + (i + 1) : 'computer pit') + ', ' + b[i] + ' stones" style="aspect-ratio:1;border-radius:50%;border:0;background:' + (live ? '#fde68a' : '#d6a15a') + ';color:#3b1d06;font:700 1.15rem system-ui;box-shadow:inset 0 3px 6px rgba(0,0,0,.4);cursor:' + (live ? 'pointer' : 'default') + '">' + b[i] + '</button>';
    }
    var top = '', bottom = '', i;
    for (i = 12; i >= 7; i--) top += pit(i, false);
    for (i = 0; i <= 5; i++) bottom += pit(i, true);
    $('#board').innerHTML = '<div style="display:flex;align-items:center;justify-content:center;width:60px;border-radius:30px;background:#5c3412;color:#fff;font:700 1.3rem system-ui;flex-direction:column"><small style="font-size:.6rem;opacity:.8">CPU</small>' + b[13] + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px">' + top + bottom + '</div>' +
      '<div style="display:flex;align-items:center;justify-content:center;width:60px;border-radius:30px;background:#5c3412;color:#fff;font:700 1.3rem system-ui;flex-direction:column"><small style="font-size:.6rem;opacity:.8">YOU</small>' + b[6] + '</div>';
    $('#p').textContent = b[6]; $('#q').textContent = b[13]; $('#b').textContent = wins;
  }
  function finish() {
    var p = b[6], q = b[13]; turn = 0; busy = false;
    if (p > q) { wins++; T.store.set('best-mancala', wins); }
    $('#msg').textContent = p > q ? 'You win, ' + p + ' to ' + q + '!' : p < q ? 'The computer wins, ' + q + ' to ' + p + '.' : 'A draw, ' + p + ' each.'; G.beep(p > q ? 760 : 240, 220); draw();
  }
  function play(i, who) {
    var r = sow(b, i, who); b = r.b; G.beep(who === 1 ? 480 : 340, 70);
    if (r.done) { finish(); return; }
    if (r.extra) { $('#msg').textContent = who === 1 ? 'Last stone in your store: go again!' : 'The computer goes again.'; turn = who; } else { $('#msg').textContent = ''; turn = 3 - who; }
    if (!legal(b, turn).length) { finish(); return; }
    busy = turn === 2; draw(); if (turn === 2) setTimeout(computer, 700);
  }
  function computer() {
    if (turn !== 2) return;
    var mv = legal(b, 2), best = mv[0], bv = -1e9, lv = +$('#lv').value, depth = DEPTH[lv];
    if (lv === 1 && Math.random() < 0.3) { play(mv[T.rnd(mv.length)], 2); return; }
    mv.forEach(function (m) {
      var r = sow(b, m, 2), v = r.done ? (r.b[13] - r.b[6]) * 10 : r.extra ? negamax(r.b, 2, depth, -1e9, 1e9) : -negamax(r.b, 1, depth, -1e9, 1e9);
      v += r.extra ? 0.5 : 0; v += Math.random() * 0.01;
      if (v > bv) { bv = v; best = m; }
    });
    play(best, 2);
  }
  function start() { b = [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 0]; turn = 1; busy = false; $('#msg').textContent = ''; draw(); }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t || !t.dataset.i || turn !== 1 || busy) return; play(+t.dataset.i, 1); });
  $('#lv').value = String(T.store.get('mancala-level', 2)); $('#lv').addEventListener('change', function () { T.store.set('mancala-level', +$('#lv').value); start(); });
  $('#new').addEventListener('click', start);
  start();
})();
