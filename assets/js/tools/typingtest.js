/* Typing speed test: type the text as fast and as correctly as you can. Words per minute, accuracy and a best score kept in your browser. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  var TEXTS = [
    'Water flows from the mountains to the sea, and on its way it can turn a wheel, light a village and feed a field. A good engineer learns to read the river before building anything on it.',
    'The settling basin slows the water so that sand can sink to the bottom. Without it the sand would wear out the turbine in a few monsoons, and the plant would stop long before its time.',
    'Kathmandu wakes early. The tea shops open, the buses start, and the mountains appear for a short while before the haze comes back. Every day in the valley begins with a small kind of magic.',
    'A bridge does not stand because of one strong beam. It stands because many small parts share the load, and because someone checked every one of them twice before the first truck rolled across.',
    'Good notes are short and clear. Write the question, write the steps, write the answer, and write one line about what you would check next time. Your future self will be very thankful.',
    'In a pressure tunnel the rock helps to carry the water. If the rock is strong and the cover above is thick, the lining can be thin, but if there is a weak zone the design must change at once.',
    'Practice makes the fingers quick. Keep your eyes on the screen, sit up straight, and let your hands rest lightly on the keys. Speed will come on its own once the mistakes are gone.',
    'A flood is a story told by the whole catchment. The rain falls on the hills, the soil takes some of it, the slopes send the rest down, and the river carries the answer to the people below.'
  ];
  var dur = T.store.get('typing-dur', 60), target = '', typed = '', started = 0, over = false, timer = null, left = 0, idx = 0;
  root.innerHTML = '<div class="tcard"><div class="g-hud"><span>Time <b id="t">60</b></span><span>Speed <b id="wpm">0</b> wpm</span><span>Accuracy <b id="acc">100</b>%</span><span>Best <b id="best">–</b> wpm</span>' +
    '<label class="thint" style="margin:0">Length <select id="dur" class="tinput" style="width:auto;display:inline-block;padding:4px 8px"><option value="30">30 s</option><option value="60">1 minute</option><option value="120">2 minutes</option></select></label><button type="button" class="tbtn tbtn--primary" id="new">New text</button></div>' +
    '<div id="text" class="ty-text" tabindex="0" aria-label="Typing text. Click here and start typing."></div><textarea id="inp" class="ty-inp" aria-label="Type here" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>' +
    '<p class="thint" id="msg" aria-live="polite">Click the text and start typing. The clock starts with your first key. Backspace fixes mistakes.</p></div>';
  $('#dur').value = String(dur);
  function pick() { var a = TEXTS[idx % TEXTS.length]; idx++; return a; }
  function draw() {
    var h = '', i; for (i = 0; i < target.length; i++) { var c = target[i], cls = i < typed.length ? (typed[i] === c ? 'ok' : 'bad') : i === typed.length ? 'cur' : ''; h += '<span class="' + cls + '">' + (c === ' ' && cls === 'bad' ? '␣' : esc(c)) + '</span>'; }
    $('#text').innerHTML = h;
    var cur = $('#text .cur'); if (cur && cur.offsetTop > 60) $('#text').scrollTop = cur.offsetTop - 40;
  }
  function stats() {
    var mins = Math.max((Date.now() - started) / 60000, 1 / 600), correct = 0, i; for (i = 0; i < typed.length; i++) if (typed[i] === target[i]) correct++;
    return { wpm: Math.round(correct / 5 / mins), acc: typed.length ? Math.round(correct / typed.length * 100) : 100, errors: typed.length - correct, chars: typed.length };
  }
  function finish() {
    over = true; clearInterval(timer); $('#inp').blur(); var s = stats(); $('#wpm').textContent = s.wpm; $('#acc').textContent = s.acc;
    var nb = G.record('typing-' + dur, s.wpm); $('#best').textContent = G.getBest('typing-' + dur) === null ? '–' : G.getBest('typing-' + dur);
    $('#msg').innerHTML = '<b>Done.</b> ' + s.wpm + ' words per minute, ' + s.acc + ' % correct, ' + s.errors + ' mistakes in ' + s.chars + ' characters' + (nb && s.wpm > 0 ? ' – a new best!' : '.') + ' Press “New text” to try again.';
  }
  function tick() { left = Math.max(0, dur - Math.floor((Date.now() - started) / 1000)); $('#t').textContent = left; var s = stats(); $('#wpm').textContent = s.wpm; $('#acc').textContent = s.acc; if (left <= 0) finish(); }
  function reset() { clearInterval(timer); target = pick(); typed = ''; started = 0; over = false; $('#inp').value = ''; $('#t').textContent = dur; $('#wpm').textContent = 0; $('#acc').textContent = 100; var b = G.getBest('typing-' + dur); $('#best').textContent = b === null ? '–' : b; $('#msg').textContent = 'Click the text and start typing. The clock starts with your first key. Backspace fixes mistakes.'; draw(); }
  $('#inp').addEventListener('input', function () {
    if (over) { this.value = typed; return; }
    typed = this.value; if (!started) { started = Date.now(); timer = setInterval(tick, 250); }
    if (typed.length >= target.length) { target += ' ' + pick(); }
    draw(); tick();
  });
  $('#text').addEventListener('click', function () { $('#inp').focus(); }); $('#text').addEventListener('focus', function () { $('#inp').focus(); });
  $('#new').addEventListener('click', function () { reset(); $('#inp').focus(); });
  $('#dur').addEventListener('change', function () { dur = +this.value; T.store.set('typing-dur', dur); reset(); });
  idx = T.rnd(TEXTS.length); reset();
})();
