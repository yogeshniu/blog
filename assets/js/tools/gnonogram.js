/* Nonogram (picross): the numbers say how many filled cells in a row or column, in order. Rebuild the hidden picture. */
(function () {
  var root = T.root, $ = T.$, n = T.store.get('nono-n', 5), sol, cells, rowClues, colClues, mode = 'fill', t0 = 0, won, hints;
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Time <b id="t">0:00</b></span><span>Best <b id="b">–</b></span>' +
    '<label class="thint" style="margin:0">Size <select id="n" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"><option value="5">5 × 5</option><option value="8">8 × 8</option><option value="10">10 × 10</option></select></label>' +
    '<button type="button" class="tbtn" id="mode">Mode: fill</button><button type="button" class="tbtn" id="hint">Hint</button><button type="button" class="tbtn tbtn--primary" id="new">New puzzle</button></div>' +
    '<div id="wrap" style="overflow-x:auto;text-align:center"><div id="grid" style="display:inline-grid;gap:0;margin:0;text-align:left;user-select:none"></div></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Each number is a run of filled cells in that row or column; several numbers mean several runs, in order, with gaps between. Tap to fill. Use “Mode: mark” (or a right click) to put a cross where you know a cell is empty. A hint fills one right cell and adds 15 seconds.</p></div>';
  $('#n').value = String(n);
  function runs(line) { var out = [], k = 0; line.forEach(function (v) { if (v) k++; else if (k) { out.push(k); k = 0; } }); if (k) out.push(k); return out.length ? out : [0]; }
  function same(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }
  function make() {
    var tries = 0;
    do {
      sol = Array.from({ length: n }, function () { return Array.from({ length: n }, function () { return Math.random() < 0.58 ? 1 : 0; }); });
      rowClues = sol.map(runs); colClues = sol[0].map(function (_, c) { return runs(sol.map(function (r) { return r[c]; })); });
    } while (tries++ < 200 && (rowClues.some(function (r) { return r[0] === 0; }) || colClues.some(function (r) { return r[0] === 0; })));
    cells = Array.from({ length: n }, function () { return Array(n).fill(0); });   // 0 empty, 1 filled, 2 crossed
  }
  function solved() {
    for (var r = 0; r < n; r++) {
      if (!same(runs(cells[r].map(function (v) { return v === 1 ? 1 : 0; })), rowClues[r])) return false;
      if (!same(runs(cells.map(function (row) { return row[r] === 1 ? 1 : 0; })), colClues[r])) return false;
    }
    return true;
  }
  function draw() {
    var avail = ($('#wrap').clientWidth || 340) - 14, cs0 = 0, clueW = Math.max.apply(null, rowClues.map(function (r) { return r.length; })), clueH = Math.max.apply(null, colClues.map(function (c) { return c.length; })), h = '', cs = Math.max(17, Math.min(34, Math.floor((avail - (clueW * 14 + 8)) / n)));
    var g = $('#grid'); g.style.gridTemplateColumns = (clueW * 14 + 8) + 'px repeat(' + n + ',' + cs + 'px)';
    h += '<div></div>';
    colClues.forEach(function (c) { h += '<div style="display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:12px;font-weight:700;line-height:1.15;padding-bottom:4px;color:var(--primary)">' + c.map(function (v) { return '<span>' + v + '</span>'; }).join('') + '</div>'; });
    for (var r = 0; r < n; r++) {
      h += '<div style="display:flex;justify-content:flex-end;align-items:center;gap:4px;padding-right:6px;font-size:12px;font-weight:700;color:var(--primary)">' + rowClues[r].map(function (v) { return '<span>' + v + '</span>'; }).join('') + '</div>';
      for (var c = 0; c < n; c++) {
        var v = cells[r][c], bg = v === 1 ? '#0b3a75' : 'var(--entry)', thick = (c % 5 === 4 && c < n - 1 ? 'border-right:2px solid var(--secondary);' : '') + (r % 5 === 4 && r < n - 1 ? 'border-bottom:2px solid var(--secondary);' : '');
        h += '<button type="button" data-r="' + r + '" data-c="' + c + '" aria-label="row ' + (r + 1) + ' column ' + (c + 1) + (v === 1 ? ' filled' : v === 2 ? ' crossed' : '') + '" style="width:' + cs + 'px;height:' + cs + 'px;padding:0;border:1px solid var(--tertiary);' + thick + 'background:' + bg + ';color:#94a3b8;font-size:' + Math.round(cs * 0.6) + 'px;line-height:1;cursor:pointer">' + (v === 2 ? '×' : '') + '</button>';
      }
    }
    g.innerHTML = h; var b = G.getBest('nono-' + n); $('#b').textContent = b === null ? '–' : G.fmtTime(b);
  }
  function clock() { if (t0 && !won) { $('#t').textContent = G.fmtTime(Math.floor((Date.now() - t0) / 1000) + hints * 15); } }
  setInterval(clock, 500);
  function tap(r, c, alt) {
    if (won) return; if (!t0) t0 = Date.now();
    var m = alt ? (mode === 'fill' ? 'mark' : 'fill') : mode, v = cells[r][c];
    cells[r][c] = m === 'fill' ? (v === 1 ? 0 : 1) : (v === 2 ? 0 : 2); G.beep(m === 'fill' ? 420 : 300, 30);
    if (solved()) {
      won = true; var secs = Math.floor((Date.now() - t0) / 1000) + hints * 15, nb = G.record('nono-' + n, secs, true);
      $('#t').textContent = G.fmtTime(secs); $('#msg').textContent = 'Solved in ' + G.fmtTime(secs) + (nb ? ' – your best!' : '.'); G.beep(760, 220);
    }
    draw();
  }
  $('#grid').addEventListener('click', function (e) { var t = e.target.closest('button'); if (t) tap(+t.dataset.r, +t.dataset.c, false); });
  $('#grid').addEventListener('contextmenu', function (e) { var t = e.target.closest('button'); if (t) { e.preventDefault(); tap(+t.dataset.r, +t.dataset.c, true); } });
  $('#mode').addEventListener('click', function () { mode = mode === 'fill' ? 'mark' : 'fill'; this.textContent = 'Mode: ' + mode; });
  $('#hint').addEventListener('click', function () {
    if (won) return; var wrong = [], r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (sol[r][c] && cells[r][c] !== 1) wrong.push([r, c]);
    if (!wrong.length) return; if (!t0) t0 = Date.now(); var w = wrong[T.rnd(wrong.length)]; cells[w[0]][w[1]] = 1; hints++;
    if (solved()) { won = true; var secs = Math.floor((Date.now() - t0) / 1000) + hints * 15; $('#msg').textContent = 'Solved in ' + G.fmtTime(secs) + ' (with hints).'; }
    draw();
  });
  function start() { n = +$('#n').value; T.store.set('nono-n', n); make(); t0 = 0; won = false; hints = 0; $('#t').textContent = '0:00'; $('#msg').textContent = ''; draw(); }
  $('#new').addEventListener('click', start); $('#n').addEventListener('change', start);
  start();
})();
