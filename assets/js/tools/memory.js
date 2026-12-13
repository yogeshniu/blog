/* Memory match: flip two cards, find the pairs. */
(function () {
  var root = T.root, $ = T.$;
  var FACES = ['🐯', '🐘', '🦌', '🦏', '🦅', '🐼', '🏔️', '🌸', '🪁', '🛕', '🥟', '☕', '🌾', '🚣', '⚡', '💧', '🌧️', '❄️'];
  var LEVELS = { easy: [4, 3, 'Easy (12 cards)'], medium: [4, 4, 'Medium (16 cards)'], hard: [6, 6, 'Hard (36 cards)'] };
  var level = 'easy', deck, flipped, matched, moves, locked, seconds, timer, started;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Level <select class="tinput" id="lv"></select></label>' +
    '<span>Moves <b id="mv">0</b></span><span>Time <b id="time">0:00</b></span><span>Best <b id="best">–</b></span></div>' +
    '<div class="mm g-board" id="board" role="grid" aria-label="Memory cards"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>';
  $('#lv').innerHTML = Object.keys(LEVELS).map(function (k) { return '<option value="' + k + '">' + LEVELS[k][2] + '</option>'; }).join('');

  function start() {
    var l = LEVELS[level], pairs = l[0] * l[1] / 2, faces = G.shuffle(FACES.slice()).slice(0, pairs);
    deck = G.shuffle(faces.concat(faces)); flipped = []; matched = {}; moves = 0; locked = false; started = false; seconds = 0;
    clearInterval(timer); $('#msg').textContent = ''; $('#time').textContent = '0:00'; $('#mv').textContent = 0;
    var b = G.getBest('memory-' + level); $('#best').textContent = b === null ? '–' : b + ' moves';
    draw();
  }
  function draw() {
    var l = LEVELS[level], html = '';
    deck.forEach(function (f, i) {
      var open = flipped.indexOf(i) !== -1 || matched[i];
      html += '<button type="button" class="mm-c' + (open ? ' open' : '') + (matched[i] ? ' done' : '') + '" data-i="' + i + '" aria-label="' + (open ? f : 'hidden card') + '">' + (open ? f : '') + '</button>';
    });
    $('#board').style.setProperty('--cols', l[0]); $('#board').innerHTML = html;
  }
  function flip(i) {
    if (locked || matched[i] || flipped.indexOf(i) !== -1) return;
    if (!started) { started = true; timer = setInterval(function () { seconds++; $('#time').textContent = G.fmtTime(seconds); }, 1000); }
    flipped.push(i); G.beep(500 + flipped.length * 80, 60, 'triangle', 0.04); draw();
    if (flipped.length < 2) return;
    moves++; $('#mv').textContent = moves; locked = true;
    var a = flipped[0], b = flipped[1];
    if (deck[a] === deck[b]) { matched[a] = matched[b] = true; flipped = []; locked = false; draw(); check(); }
    else setTimeout(function () { flipped = []; locked = false; draw(); }, 750);
  }
  function check() {
    if (Object.keys(matched).length < deck.length) return;
    clearInterval(timer);
    var fresh = G.record('memory-' + level, moves, true);
    $('#msg').textContent = '🎉 All pairs found in ' + moves + ' moves and ' + G.fmtTime(seconds) + (fresh ? ' – a new best!' : '.');
    $('#best').textContent = G.getBest('memory-' + level) + ' moves';
    G.beep(880, 250, 'triangle', 0.06);
  }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.mm-c'); if (t) flip(+t.dataset.i); });
  $('#lv').addEventListener('change', function () { level = this.value; start(); });
  $('#new').addEventListener('click', start);
  start();
})();
