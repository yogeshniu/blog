/* Tower of Hanoi: move the whole stack to another peg, one disc at a time, never a big disc on a small one. */
(function () {
  var root = T.root, $ = T.$, n = T.store.get('hanoi-n', 4), pegs, picked = -1, moves, won, hist, timer = null, watching = false;
  var COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#ec4899'];
  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Moves <b id="m">0</b></span><span>Fewest possible <b id="min">0</b></span><span>Best <b id="b">–</b></span>' +
    '<label class="thint" style="margin:0">Discs <select id="n" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"></select></label>' +
    '<button type="button" class="tbtn" id="undo">Undo</button><button type="button" class="tbtn" id="watch">Watch the solution</button><button type="button" class="tbtn tbtn--primary" id="new">Restart</button></div>' +
    '<div id="pegs" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:min(100%,480px);margin:0 auto"></div>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">Tap a peg to lift its top disc, then tap the peg where it should go. A disc may only sit on a bigger disc or on an empty peg. The tower must end up on another peg.</p></div>';
  $('#n').innerHTML = [3, 4, 5, 6, 7].map(function (k) { return '<option value="' + k + '">' + k + '</option>'; }).join(''); $('#n').value = String(n);
  function draw() {
    $('#pegs').innerHTML = pegs.map(function (p, i) {
      var discs = p.slice().reverse().map(function (d, j, a) {
        var top = j === 0 && i === picked;
        return '<div style="height:22px;width:' + (22 + d * 78 / n) + '%;margin:2px auto;border-radius:11px;background:' + COLORS[d - 1] + ';' + (top ? 'transform:translateY(-10px);box-shadow:0 0 0 3px #fff;' : '') + '"></div>';
      }).join('');
      return '<button type="button" data-p="' + i + '" aria-label="peg ' + (i + 1) + ', ' + p.length + ' discs" style="height:' + (n * 26 + 52) + 'px;border:0;border-radius:12px;background:' + (i === picked ? '#334155' : '#1e293b') + ';cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;padding-bottom:8px;position:relative"><span style="position:absolute;left:50%;bottom:8px;top:14px;width:8px;margin-left:-4px;border-radius:4px;background:#475569"></span><span style="position:relative">' + discs + '</span></button>';
    }).join('');
    $('#m').textContent = moves; $('#min').textContent = Math.pow(2, n) - 1; var b = G.getBest('hanoi-' + n); $('#b').textContent = b === null ? '–' : b;
  }
  function reset() { clearInterval(timer); watching = false; pegs = [[], [], []]; for (var d = n; d >= 1; d--) pegs[0].push(d); picked = -1; moves = 0; won = false; hist = []; $('#msg').textContent = ''; draw(); }
  function legal(a, b) { var da = pegs[a][pegs[a].length - 1]; return da && (!pegs[b].length || pegs[b][pegs[b].length - 1] > da); }
  function doMove(a, b) {
    hist.push([a, b]); pegs[b].push(pegs[a].pop()); moves++; G.beep(300 + 40 * pegs[b].length, 50);
    if (pegs[1].length === n || pegs[2].length === n) {
      won = true; var nb = G.record('hanoi-' + n, moves, true);
      $('#msg').textContent = (moves === Math.pow(2, n) - 1 ? 'Perfect! ' : '') + 'Done in ' + moves + ' moves' + (nb ? ' – your best!' : '.') + ' The fewest possible is ' + (Math.pow(2, n) - 1) + '.'; G.beep(740, 220);
    }
  }
  $('#pegs').addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t || won || watching) return;
    var i = +t.dataset.p;
    if (picked < 0) { if (pegs[i].length) { picked = i; G.beep(500, 30); } }
    else if (picked === i) picked = -1;
    else if (legal(picked, i)) { doMove(picked, i); picked = -1; }
    else { $('#msg').textContent = 'A disc cannot go on a smaller disc.'; setTimeout(function () { if (!won) $('#msg').textContent = ''; }, 1500); picked = -1; }
    draw();
  });
  $('#undo').addEventListener('click', function () { if (won || watching || !hist.length) return; var h = hist.pop(); pegs[h[0]].push(pegs[h[1]].pop()); moves--; picked = -1; draw(); });
  $('#new').addEventListener('click', reset);
  $('#n').addEventListener('change', function () { n = +$('#n').value; T.store.set('hanoi-n', n); reset(); });
  $('#watch').addEventListener('click', function () {
    reset(); watching = true; var list = [];
    (function solve(k, a, c, b) { if (!k) return; solve(k - 1, a, b, c); list.push([a, c]); solve(k - 1, b, c, a); })(n, 0, 2, 1);
    var i = 0; $('#msg').textContent = 'Watching the shortest solution…';
    timer = setInterval(function () {
      if (i >= list.length) { clearInterval(timer); watching = false; won = true; $('#msg').textContent = 'That took ' + list.length + ' moves, the fewest possible. Tap Restart to try it yourself.'; return; }
      var m = list[i++]; pegs[m[1]].push(pegs[m[0]].pop()); moves++; draw();
    }, 500);
  });
  reset();
})();
