/* Sliding number puzzle: put the tiles in order. */
(function () {
  var root = T.root, $ = T.$;
  var size = 4, tiles, moves, seconds, timer, started, over;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Size <select class="tinput" id="sz"><option value="3">3 × 3</option><option value="4" selected>4 × 4</option><option value="5">5 × 5</option></select></label>' +
    '<span>Moves <b id="mv">0</b></span><span>Time <b id="time">0:00</b></span><span>Best <b id="best">–</b></span></div>' +
    '<div class="sl g-board" id="board" role="grid" aria-label="Sliding puzzle"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">Shuffle</button><p class="thint">Click a tile next to the gap, or use the arrow keys.</p></div>';

  function solved() { return tiles.every(function (v, i) { return v === (i + 1) % (size * size); }); }
  function start() {
    var n = size * size, i, last = -1, gap, opts;
    tiles = []; for (i = 1; i < n; i++) tiles.push(i); tiles.push(0);
    gap = n - 1;
    for (i = 0; i < n * 60 || solved(); i++) {       /* random legal moves, so every puzzle can be solved */
      opts = neighbours(gap).filter(function (x) { return x !== last; });
      var pick = opts[T.rnd(opts.length)];
      tiles[gap] = tiles[pick]; tiles[pick] = 0; last = gap; gap = pick;
    }
    moves = 0; seconds = 0; started = false; over = false; clearInterval(timer);
    $('#mv').textContent = 0; $('#time').textContent = '0:00'; $('#msg').textContent = '';
    var b = G.getBest('slide-' + size); $('#best').textContent = b === null ? '–' : b + ' moves';
    draw();
  }
  function neighbours(i) {
    var r = (i / size) | 0, c = i % size, out = [];
    if (r > 0) out.push(i - size); if (r < size - 1) out.push(i + size); if (c > 0) out.push(i - 1); if (c < size - 1) out.push(i + 1);
    return out;
  }
  function tap(i) {
    if (over) return;
    var gap = tiles.indexOf(0), n = neighbours(gap);
    if (n.indexOf(i) === -1) return;
    if (!started) { started = true; timer = setInterval(function () { seconds++; $('#time').textContent = G.fmtTime(seconds); }, 1000); }
    tiles[gap] = tiles[i]; tiles[i] = 0; moves++; $('#mv').textContent = moves; G.beep(420, 40, 'triangle', 0.03);
    if (solved()) {
      over = true; clearInterval(timer);
      var fresh = G.record('slide-' + size, moves, true);
      $('#msg').textContent = '🎉 Solved in ' + moves + ' moves and ' + G.fmtTime(seconds) + (fresh ? ' – a new best!' : '.');
      $('#best').textContent = G.getBest('slide-' + size) + ' moves';
    }
    draw();
  }
  function draw() {
    var html = '';
    tiles.forEach(function (v, i) { html += '<button type="button" class="sl-t' + (v ? '' : ' gap') + (v && v === i + 1 ? ' ok' : '') + '" data-i="' + i + '"' + (v ? '' : ' tabindex="-1" aria-hidden="true"') + '>' + (v || '') + '</button>'; });
    $('#board').style.setProperty('--cols', size); $('#board').innerHTML = html;
  }
  G.arrows(function (d) {       /* the tile moves in the direction of the key */
    var gap = tiles.indexOf(0), r = (gap / size) | 0, c = gap % size, from = d === 'left' ? (c < size - 1 ? gap + 1 : -1) : d === 'right' ? (c > 0 ? gap - 1 : -1) : d === 'up' ? (r < size - 1 ? gap + size : -1) : (r > 0 ? gap - size : -1);
    if (from >= 0) tap(from);
  });
  G.swipe($('#board'), function (d) { var gap = tiles.indexOf(0), r = (gap / size) | 0, c = gap % size, from = d === 'left' ? (c < size - 1 ? gap + 1 : -1) : d === 'right' ? (c > 0 ? gap - 1 : -1) : d === 'up' ? (r < size - 1 ? gap + size : -1) : (r > 0 ? gap - size : -1); if (from >= 0) tap(from); });
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.sl-t'); if (t) tap(+t.dataset.i); });
  $('#sz').addEventListener('change', function () { size = +this.value; start(); });
  $('#new').addEventListener('click', start);
  start();
})();
