/* Simon: watch the pattern, repeat it. */
(function () {
  var root = T.root, $ = T.$;
  var PADS = [['green', 415, 'Q'], ['red', 310, 'W'], ['yellow', 252, 'A'], ['blue', 209, 'S']];
  var seq = [], pos = 0, accepting = false, playing = false, run = 0;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Round <b id="rd">0</b></span><span>Best <b id="b">0</b></span>' +
    '<button type="button" class="tbtn" id="snd" aria-pressed="true">🔊 Sound on</button></div>' +
    '<div class="sm g-board" id="board" role="group" aria-label="Simon pads"></div><div class="g-msg" id="msg" aria-live="polite">Press Start.</div>' +
    '<button type="button" class="tbtn tbtn--primary" id="go">Start</button><p class="thint">Click the pads, or press Q W A S.</p></div>';
  $('#board').innerHTML = PADS.map(function (p, i) { return '<button type="button" class="sm-p ' + p[0] + '" data-i="' + i + '" aria-label="' + p[0] + ' pad"></button>'; }).join('');
  $('#b').textContent = G.getBest('simon') || 0;
  function sync() { $('#snd').textContent = G.isMuted() ? '🔇 Sound off' : '🔊 Sound on'; $('#snd').setAttribute('aria-pressed', String(!G.isMuted())); }
  sync();

  function light(i, ms) {
    var el = T.$$('.sm-p', root)[i];
    el.classList.add('lit'); G.beep(PADS[i][1], ms, 'sine', 0.12);
    return new Promise(function (ok) { setTimeout(function () { el.classList.remove('lit'); setTimeout(ok, 90); }, ms); });
  }
  function show() {
    playing = true; accepting = false; $('#msg').textContent = 'Watch…';
    var ms = Math.max(220, 520 - seq.length * 18), chain = Promise.resolve();
    seq.forEach(function (i) { chain = chain.then(function () { return light(i, ms); }); });
    var mine = run;
    chain.then(function () { if (mine !== run) return; playing = false; accepting = true; pos = 0; $('#msg').textContent = 'Your turn'; });
  }
  function next() { seq.push(T.rnd(4)); $('#rd').textContent = seq.length; setTimeout(show, 450); }
  function start() { run++; seq = []; pos = 0; $('#go').textContent = 'Restart'; next(); }
  function press(i) {
    if (!accepting) return;
    light(i, 180);
    if (i !== seq[pos]) {
      accepting = false; G.beep(130, 500, 'sawtooth', 0.07);
      var score = seq.length - 1, fresh = G.record('simon', score);
      $('#msg').textContent = 'Wrong pad. You reached round ' + Math.max(score, 0) + (fresh && score > 0 ? ' – a new best!' : '.');
      $('#b').textContent = G.getBest('simon') || 0;
      return;
    }
    pos++;
    if (pos === seq.length) { accepting = false; $('#msg').textContent = 'Good!'; next(); }
  }
  $('#board').addEventListener('click', function (e) { var t = e.target.closest('.sm-p'); if (t) press(+t.dataset.i); });
  var map = {}; PADS.forEach(function (p, i) { map[p[2].toLowerCase()] = function () { press(i); }; map[p[2]] = map[p[2].toLowerCase()]; });
  G.keys(map);
  $('#go').addEventListener('click', start);
  $('#snd').addEventListener('click', function () { G.setMuted(!G.isMuted()); sync(); });
})();
