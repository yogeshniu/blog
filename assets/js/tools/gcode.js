/* Code Breaker (Mastermind): find the hidden row of four colours in ten tries. */
(function () {
  var root = T.root, $ = T.$, COLS = ['#ef4444', '#f59e0b', '#facc15', '#22c55e', '#3b82f6', '#a855f7'], NAMES = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'], MAX = 10, secret, rows, cur, over;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Try <b id="t">1</b> of ' + MAX + '</span><span>Best <b id="b">–</b></span><button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
    '<div id="rows" style="display:grid;gap:6px;width:min(100%,340px);margin:0 auto"></div>' +
    '<div id="pal" style="display:flex;justify-content:center;gap:10px;margin:16px auto 8px;flex-wrap:wrap"></div>' +
    '<div style="display:flex;justify-content:center;gap:8px"><button type="button" class="tbtn" id="back">Remove last</button><button type="button" class="tbtn tbtn--primary" id="go">Check</button></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Pick four colours (a colour may repeat). A <b>black</b> dot means a right colour in the right place. A <b>white</b> dot means a right colour in the wrong place.</p></div>';
  $('#pal').innerHTML = COLS.map(function (c, i) { return '<button type="button" data-c="' + i + '" aria-label="' + NAMES[i] + '" style="width:44px;height:44px;border-radius:50%;border:3px solid rgba(255,255,255,.5);background:' + c + ';cursor:pointer"></button>'; }).join('');
  function score(sec, gu) {
    var black = 0, white = 0, a = [], b = [], i;
    for (i = 0; i < 4; i++) { if (sec[i] === gu[i]) black++; else { a.push(sec[i]); b.push(gu[i]); } }
    b.forEach(function (g) { var j = a.indexOf(g); if (j >= 0) { white++; a.splice(j, 1); } });
    return { black: black, white: white };
  }
  function dot(c) { return '<span style="width:34px;height:34px;border-radius:50%;display:inline-block;background:' + (c === null || c === undefined ? '#334155' : COLS[c]) + ';box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)"></span>'; }
  function draw() {
    var h = rows.map(function (r) {
      var peg = '';
      for (var i = 0; i < r.f.black; i++) peg += '<i style="width:11px;height:11px;border-radius:50%;background:#111;box-shadow:0 0 0 1px #fff"></i>';
      for (i = 0; i < r.f.white; i++) peg += '<i style="width:11px;height:11px;border-radius:50%;background:#fff"></i>';
      return '<div style="display:flex;align-items:center;gap:8px;justify-content:space-between;background:#1e293b;padding:6px 10px;border-radius:10px"><span style="display:flex;gap:8px">' + r.g.map(dot).join('') + '</span><span style="display:grid;grid-template-columns:repeat(2,11px);gap:4px">' + peg + '</span></div>';
    }).join('');
    if (!over) h += '<div style="display:flex;align-items:center;gap:8px;background:#0f172a;padding:6px 10px;border-radius:10px;outline:2px solid #38bdf8"><span style="display:flex;gap:8px">' + [0, 1, 2, 3].map(function (i) { return dot(cur[i]); }).join('') + '</span></div>';
    else h += '<div style="display:flex;align-items:center;gap:8px;background:#14532d;padding:6px 10px;border-radius:10px"><b style="color:#fff;font-size:.85rem">Secret</b><span style="display:flex;gap:8px">' + secret.map(dot).join('') + '</span></div>';
    $('#rows').innerHTML = h; $('#t').textContent = Math.min(rows.length + 1, MAX); var b = G.getBest('code'); $('#b').textContent = b === null ? '–' : b;
  }
  function start() { secret = [0, 0, 0, 0].map(function () { return T.rnd(6); }); rows = []; cur = []; over = false; $('#msg').textContent = ''; draw(); }
  $('#pal').addEventListener('click', function (e) { var t = e.target.closest('button'); if (!t || over || cur.length >= 4) return; cur.push(+t.dataset.c); G.beep(400, 40); draw(); });
  $('#back').addEventListener('click', function () { if (!over) { cur.pop(); draw(); } });
  $('#go').addEventListener('click', function () {
    if (over) return;
    if (cur.length < 4) { $('#msg').textContent = 'Choose four colours first.'; return; }
    var f = score(secret, cur); rows.push({ g: cur.slice(), f: f }); cur = [];
    if (f.black === 4) { over = true; var nb = G.record('code', rows.length, true); $('#msg').textContent = 'Cracked it in ' + rows.length + (rows.length === 1 ? ' try' : ' tries') + (nb ? ' – your best!' : '.'); G.beep(760, 220); }
    else if (rows.length >= MAX) { over = true; $('#msg').textContent = 'Out of tries. The secret is shown below.'; }
    else $('#msg').textContent = '';
    draw();
  });
  $('#new').addEventListener('click', start);
  start();
})();
