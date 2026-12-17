/* Solitaire (Klondike), one card at a time from the stock. */
(function () {
  var root = T.root, $ = T.$, SU = ['♠', '♥', '♦', '♣'], RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  var st, sel, hist, moves, wins = G.getBest('solitaire') || 0;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Moves <b id="m">0</b></span><span>Games won <b id="b">0</b></span>' +
    '<button type="button" class="tbtn" id="undo">Undo</button><button type="button" class="tbtn" id="auto">Send to piles</button><button type="button" class="tbtn tbtn--primary" id="new">New deal</button></div>' +
    '<div class="g-board" id="board" style="width:min(100%,430px);touch-action:manipulation"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a card, then where it should go. Columns alternate colours going down; the piles build up from the ace.</p></div>';
  function red(c) { return c.s === 1 || c.s === 2; }
  function start() {
    var d = [], s, r, i, j;
    for (s = 0; s < 4; s++) for (r = 0; r < 13; r++) d.push({ s: s, r: r, up: false });
    G.shuffle(d);
    st = { t: [], f: [[], [], [], []], stock: [], waste: [] };
    for (i = 0; i < 7; i++) { st.t.push([]); for (j = 0; j <= i; j++) st.t[i].push(d.pop()); st.t[i][i].up = true; }
    st.stock = d; sel = null; hist = []; moves = 0; $('#msg').textContent = ''; draw();
  }
  function save() { hist.push(JSON.stringify(st)); if (hist.length > 200) hist.shift(); }
  function card(c, pile, col, idx, top) {
    var chosen = sel && sel.pile === pile && sel.col === col && idx >= sel.idx;
    var style = 'position:absolute;left:0;width:100%;aspect-ratio:5/7;top:' + top + 'px;border-radius:6px;border:' + (chosen ? '3px solid #f0a020' : '1px solid #8a93a0') + ';padding:1px 3px;text-align:left;font-weight:700;font-size:clamp(11px,3.3vw,16px);line-height:1.1;cursor:pointer;';
    style += c.up ? 'background:#fff;color:' + (red(c) ? '#c62828' : '#111') : 'background:repeating-linear-gradient(45deg,#1d4e89,#1d4e89 4px,#2b66ab 4px,#2b66ab 8px)';
    return '<button type="button" data-pile="' + pile + '" data-col="' + col + '" data-idx="' + idx + '" aria-label="' + (c.up ? RK[c.r] + SU[c.s] : 'face down card') + '" style="' + style + ';align-content:start;display:block">' + (c.up ? RK[c.r] + SU[c.s] : '') + '</button>';
  }
  function slot(pile, col, label) { return '<button type="button" data-pile="' + pile + '" data-col="' + col + '" data-idx="0" aria-label="empty ' + pile + '" style="position:absolute;top:0;left:0;width:100%;aspect-ratio:5/7;border-radius:6px;border:2px dashed var(--border);background:transparent;color:var(--secondary);cursor:pointer">' + label + '</button>'; }
  function cell(inner, h) { return '<div style="position:relative;min-height:' + h + 'px">' + inner + '</div>'; }
  function draw() {
    var cw = Math.min(430, $('#board').clientWidth || 360) / 7 - 4, ch = cw * 1.4, html = '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px">';
    html += cell(st.stock.length ? card({ up: false }, 'stock', 0, st.stock.length - 1, 0) : slot('stock', 0, '↻'), ch);
    html += cell(st.waste.length ? card(st.waste[st.waste.length - 1], 'waste', 0, st.waste.length - 1, 0) : slot('none', 0, ''), ch) + '<div></div>';
    st.f.forEach(function (p, i) { html += cell(p.length ? card(p[p.length - 1], 'f', i, p.length - 1, 0) : slot('f', i, SU[i]), ch); });
    html += '</div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:10px">';
    st.t.forEach(function (col, i) {
      var y = 0, s = col.length ? '' : slot('t', i, 'K');
      col.forEach(function (c, k) { s += card(c, 't', i, k, y); y += c.up ? 22 : 10; });
      html += cell(s, y + ch);
    });
    $('#board').innerHTML = html + '</div>';
    $('#m').textContent = moves; $('#b').textContent = wins; $('#undo').disabled = !hist.length;
  }
  function source() { return sel.pile === 'waste' ? st.waste : sel.pile === 'f' ? st.f[sel.col] : st.t[sel.col]; }
  function fitsFoundation(c, i) { var p = st.f[i]; return c.s === i && c.r === p.length; }
  function fitsColumn(c, i) { var col = st.t[i], top = col[col.length - 1]; return top ? top.up && red(top) !== red(c) && top.r === c.r + 1 : c.r === 12; }
  function after(from) {
    var top = from[from.length - 1]; if (top && !top.up) top.up = true;
    moves++; sel = null; G.beep(520, 50);
    if (st.f.every(function (p) { return p.length === 13; })) { wins++; T.store.set('best-solitaire', wins); $('#msg').textContent = 'You won! ' + moves + ' moves.'; G.beep(880, 300); }
  }
  function moveTo(pile, col) {
    var from = source(), cards = from.slice(sel.idx), c = cards[0];
    if (pile === 'f' && cards.length === 1 && fitsFoundation(c, col)) { save(); st.f[col].push(from.pop()); after(sel.pile === 'waste' ? st.waste : from); return true; }
    if (pile === 't' && !(sel.pile === 't' && sel.col === col) && fitsColumn(c, col)) { save(); from = source(); st.t[col] = st.t[col].concat(from.splice(sel.idx)); after(from); return true; }
    return false;
  }
  $('#board').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var pile = b.dataset.pile, col = +b.dataset.col, idx = +b.dataset.idx;
    if (pile === 'stock') { if (!st.stock.length && !st.waste.length) return; save(); if (st.stock.length) { var x = st.stock.pop(); x.up = true; st.waste.push(x); } else { st.stock = st.waste.reverse(); st.stock.forEach(function (k) { k.up = false; }); st.waste = []; } sel = null; moves++; draw(); return; }
    if (sel && (pile === 't' || pile === 'f') && moveTo(pile, col)) { draw(); return; }
    var list = pile === 'waste' ? st.waste : pile === 'f' ? st.f[col] : pile === 't' ? st.t[col] : null;
    if (list && list[idx] && list[idx].up) {
      if (sel && sel.pile === pile && sel.col === col && sel.idx === idx) {
        /* second tap on the same card: send it to its pile */
        if (idx === list.length - 1 && pile !== 'f') moveTo('f', list[idx].s);
        sel = null;
      } else sel = { pile: pile, col: col, idx: idx };
    } else sel = null;
    draw();
  });
  $('#auto').addEventListener('click', function () {
    var moved = true;
    while (moved) {
      moved = false;
      var piles = [['waste', 0, st.waste]].concat(st.t.map(function (p, i) { return ['t', i, p]; }));
      piles.forEach(function (q) { var list = q[0] === 'waste' ? st.waste : st.t[q[1]], c = list[list.length - 1]; if (c && c.up && fitsFoundation(c, c.s)) { sel = { pile: q[0], col: q[1], idx: list.length - 1 }; if (moveTo('f', c.s)) moved = true; } });
    }
    sel = null; draw();
  });
  $('#undo').addEventListener('click', function () { if (hist.length) { st = JSON.parse(hist.pop()); sel = null; $('#msg').textContent = ''; draw(); } });
  $('#new').addEventListener('click', start);
  start(); draw();
})();
