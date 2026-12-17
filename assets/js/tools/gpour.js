/* Colour Pour: pour water between glasses until each holds one colour. */
(function () {
  var root = T.root, $ = T.$, CAP = 4, tubes, sel, moves, hist, level = T.store.get('pour-level', 1);
  var COL = ['#e2533b', '#3b82e2', '#33b36b', '#f0b429', '#a35bd6', '#18a9b8', '#e05a9b', '#8a6a48', '#9aa5b1'];
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Level <b id="l">1</b></span><span>Moves <b id="m">0</b></span>' +
    '<button type="button" class="tbtn" id="undo">Undo</button><button type="button" class="tbtn" id="redo">Restart level</button><button type="button" class="tbtn tbtn--primary" id="new">New glasses</button></div>' +
    '<div class="g-board" id="board" style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;max-width:420px"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a glass, then another. You can pour only onto the same colour or into an empty glass.</p></div>';
  function topRun(t) { if (!t.length) return 0; var n = 1; while (n < t.length && t[t.length - 1 - n] === t[t.length - 1]) n++; return n; }
  function can(a, b) { return a !== b && tubes[a].length && tubes[b].length < CAP && (!tubes[b].length || tubes[b][tubes[b].length - 1] === tubes[a][tubes[a].length - 1]); }
  function done(ts) { return ts.every(function (t) { return !t.length || (t.length === CAP && t.every(function (v) { return v === t[0]; })); }); }
  function pour(ts, a, b) { var n = Math.min(topRun(ts[a]), CAP - ts[b].length); while (n--) ts[b].push(ts[a].pop()); }
  /* a search that proves the deal can be solved before showing it */
  function solvable(start) {
    var seen = {}, budget = 20000;
    function go(ts) {
      if (done(ts)) return true;
      var key = ts.map(function (t) { return t.join(''); }).sort().join('|');
      if (seen[key] || --budget < 0) return false;
      seen[key] = 1;
      for (var a = 0; a < ts.length; a++) for (var b = 0; b < ts.length; b++) {
        var x = ts[a], y = ts[b];
        if (a === b || !x.length || y.length >= CAP || (y.length && y[y.length - 1] !== x[x.length - 1]) || (!y.length && topRun(x) === x.length)) continue;
        var nx = ts.map(function (t) { return t.slice(); }); pour(nx, a, b);
        if (go(nx)) return true;
      }
      return false;
    }
    return go(start);
  }
  var first;
  function deal() {
    var k = Math.min(9, 3 + Math.floor((level - 1) / 2)), t;
    do {
      var all = []; for (var i = 0; i < k; i++) for (var j = 0; j < CAP; j++) all.push(i);
      G.shuffle(all); t = []; for (i = 0; i < k; i++) t.push(all.slice(i * CAP, i * CAP + CAP)); t.push([], []);
    } while (done(t) || !solvable(t));
    first = JSON.stringify(t); reset();
  }
  function reset() { tubes = JSON.parse(first); sel = null; moves = 0; hist = []; $('#msg').textContent = ''; draw(); }
  function draw() {
    $('#board').innerHTML = tubes.map(function (t, i) {
      var s = ''; for (var k = CAP - 1; k >= 0; k--) s += '<span style="display:block;height:30px;background:' + (t[k] === undefined ? 'transparent' : COL[t[k]]) + '"></span>';
      return '<button type="button" data-i="' + i + '" aria-label="glass ' + (i + 1) + ', ' + t.length + ' of 4 full" style="width:46px;padding:0;overflow:hidden;cursor:pointer;background:var(--entry);border:2px solid ' + (sel === i ? 'var(--primary)' : 'var(--border)') + ';border-top:0;border-radius:0 0 22px 22px;transform:translateY(' + (sel === i ? -12 : 0) + 'px)">' + s + '</button>';
    }).join('');
    $('#l').textContent = level; $('#m').textContent = moves; $('#undo').disabled = !hist.length;
  }
  $('#board').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || done(tubes)) return;
    var i = +t.dataset.i;
    if (sel === null) { if (tubes[i].length) sel = i; }
    else if (can(sel, i)) {
      hist.push(JSON.stringify(tubes)); pour(tubes, sel, i); moves++; sel = null; G.beep(500, 90);
      if (done(tubes)) { $('#msg').textContent = 'Level ' + level + ' solved in ' + moves + ' moves. Press New glasses for the next.'; level++; T.store.set('pour-level', level); G.record('pour', level - 1); G.beep(880, 250); draw(); $('#l').textContent = level - 1; return; }
    } else sel = sel === i || !tubes[i].length ? null : i;
    draw();
  });
  $('#undo').addEventListener('click', function () { if (hist.length) { tubes = JSON.parse(hist.pop()); sel = null; moves++; $('#msg').textContent = ''; draw(); } });
  $('#redo').addEventListener('click', reset);
  $('#new').addEventListener('click', deal);
  deal();
})();
