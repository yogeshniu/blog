/* Word guess: find the five-letter word in six tries. A new word every day, or practice. */
(function () {
  var root = T.root, $ = T.$;
  var WORDS = ('about above actor adapt admit adopt adult after again agent agree ahead alarm album alert alike alive allow alone along alter among anger angle angry apart apple apply arena argue arise armor array aside asset audio avoid awake award aware badly baker basic basin basis beach began begin being below bench birth black blame blank blast blind block blood board boost booth bound brain brand bread break brick brief bring broad brown build built buyer cable carry catch cause chain chair chart chase cheap check chest chief child civil claim class clean clear climb clock close cloud coach coast count court cover craft crash cream crime cross crowd crown curve cycle daily dance death delay depth dirty doubt draft drain drama dream dress drift drink drive early earth eight elect empty enemy enjoy enter entry equal error event every exact exist extra faith false fault field fifth fifty fight final first fixed flame flash fleet floor flood fluid focus force forth forty forum frame fresh front fruit fully giant given glass globe going grace grade grain grand grant grass great green gross group grown guard guess guest guide happy heart heavy hence horse hotel house human ideal image index inner input issue joint judge knife known label large laser later laugh layer learn least leave legal level light limit local logic loose lower lucky lunch magic major maker march match maybe mayor meant media metal might minor model money month moral motor mount mouse mouth movie music needs never newly night noise north novel nurse ocean offer often order other ought paint panel paper party peace phase phone photo piece pilot pitch place plain plane plant plate point pound power press price pride prime print prior prize proof proud prove queen quick quiet quite radio raise range rapid ratio reach ready refer relax reply right river rough round route royal rural scale scene scope score sense serve seven shall shape share sharp sheet shelf shell shift shirt shock shoot short shown sight since sixth sixty sized skill sleep slide small smart smile smoke solid solve sorry sound south space spare speak speed spend split sport staff stage stand start state steam steel stick still stock stone store storm story strip study stuff style sugar suite super sweet table taken taste teach thank theme there thick thing think third those three throw tight title today topic total touch tough tower track trade train treat trend trial tribe truck truly trust truth twice under union unity until upper urban usage usual valid value video virus visit vital voice waste watch water wheel where which while white whole whose woman world worry worse worst worth would write wrong young youth').split(' ');
  var ROWS = 6, mode = 'daily', answer, guesses, current, done, keyState;
  var stats = T.store.get('wordguess', { played: 0, won: 0, streak: 0, best: 0, last: '' });

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><label>Play <select class="tinput" id="mode"><option value="daily">Word of the day</option><option value="free">Practice (random word)</option></select></label>' +
    '<span>Won <b id="w">0</b></span><span>Streak <b id="st">0</b></span></div>' +
    '<div class="wg g-board" id="board" role="grid" aria-label="Guesses"></div><div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="wg-keys" id="keys"></div>' +
    '<div class="g-row"><button type="button" class="tbtn" id="share" hidden>Copy result</button><button type="button" class="tbtn tbtn--primary" id="new" hidden>New word</button></div>' +
    '<p class="thint">Green: right letter, right place. Yellow: right letter, wrong place. Grey: not in the word. Any five letters are accepted.</p></div>';

  function dayNumber() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function dailyWord() { var n = dayNumber(); return WORDS[(n * 7919 + 13) % WORDS.length]; }
  function mark(guess, ans) {
    var res = [], left = {}, i;
    for (i = 0; i < 5; i++) res.push('x');
    for (i = 0; i < 5; i++) { if (guess[i] === ans[i]) res[i] = 'g'; else left[ans[i]] = (left[ans[i]] || 0) + 1; }
    for (i = 0; i < 5; i++) if (res[i] === 'x' && left[guess[i]]) { res[i] = 'y'; left[guess[i]]--; }
    return res;
  }
  function saveDay() { if (mode === 'daily') T.store.set('wg-day', { day: dayNumber(), guesses: guesses, done: done }); }
  function start() {
    guesses = []; current = ''; done = false; keyState = {}; $('#msg').textContent = '';
    if (mode === 'daily') {
      answer = dailyWord();
      var saved = T.store.get('wg-day', null);
      if (saved && saved.day === dayNumber()) { guesses = saved.guesses; done = saved.done; guesses.forEach(learn); if (done) $('#msg').textContent = result(); }
    } else answer = WORDS[T.rnd(WORDS.length)];
    draw();
  }
  function learn(g) {
    var m = mark(g, answer);
    g.split('').forEach(function (ch, i) { var rank = { x: 1, y: 2, g: 3 }; if (!keyState[ch] || rank[m[i]] > rank[keyState[ch]]) keyState[ch] = m[i]; });
  }
  function result() {
    var won = guesses.length && guesses[guesses.length - 1] === answer;
    return won ? '🎉 Found it in ' + guesses.length + '!' : 'The word was “' + answer.toUpperCase() + '”.';
  }
  function draw() {
    var html = '', r, c;
    for (r = 0; r < ROWS; r++) {
      var g = guesses[r], m = g ? mark(g, answer) : null, text = g || (r === guesses.length ? current : '');
      html += '<div class="wg-row" role="row">';
      for (c = 0; c < 5; c++) html += '<i role="gridcell" class="' + (m ? m[c] : text[c] ? 'typed' : '') + '">' + (text[c] || '').toUpperCase() + '</i>';
      html += '</div>';
    }
    $('#board').innerHTML = html;
    var rows = ['qwertyuiop', 'asdfghjkl', '+zxcvbnm-'], kh = '';
    rows.forEach(function (row) {
      kh += '<div>' + row.split('').map(function (k) {
        if (k === '+') return '<button type="button" class="tbtn wide" data-k="Enter">Enter</button>';
        if (k === '-') return '<button type="button" class="tbtn wide" data-k="Backspace" aria-label="Backspace">⌫</button>';
        return '<button type="button" class="tbtn ' + (keyState[k] || '') + '" data-k="' + k + '">' + k + '</button>';
      }).join('') + '</div>';
    });
    $('#keys').innerHTML = kh;
    $('#w').textContent = stats.won; $('#st').textContent = stats.streak;
    $('#share').hidden = !done; $('#new').hidden = !(done && mode === 'free');
  }
  function press(k) {
    if (done) return;
    if (k === 'Backspace') current = current.slice(0, -1);
    else if (k === 'Enter') {
      if (current.length < 5) { $('#msg').textContent = 'Five letters, please.'; return; }
      guesses.push(current); learn(current);
      var won = current === answer;
      current = ''; $('#msg').textContent = '';
      if (won || guesses.length === ROWS) {
        done = true; $('#msg').textContent = result();
        if (mode === 'daily' && stats.last !== String(dayNumber())) {
          stats.played++; stats.last = String(dayNumber());
          if (won) { stats.won++; stats.streak++; stats.best = Math.max(stats.best, stats.streak); } else stats.streak = 0;
          T.store.set('wordguess', stats);
        }
      }
      saveDay();
    } else if (/^[a-z]$/.test(k) && current.length < 5) current += k;
    draw();
  }
  function shareText() {
    var rows = guesses.map(function (g) { return mark(g, answer).map(function (x) { return x === 'g' ? '🟩' : x === 'y' ? '🟨' : '⬛'; }).join(''); }).join('\n');
    var won = guesses[guesses.length - 1] === answer;
    return 'Word guess ' + (mode === 'daily' ? '#' + dayNumber() : '(practice)') + ' ' + (won ? guesses.length : 'X') + '/' + ROWS + '\n' + rows + '\n' + location.origin + location.pathname;
  }
  $('#keys').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter' || e.key === 'Backspace') { if (e.target.tagName === 'BUTTON' && e.key === 'Enter') return; e.preventDefault(); press(e.key); }
    else if (/^[a-zA-Z]$/.test(e.key)) press(e.key.toLowerCase());
  });
  $('#mode').addEventListener('change', function () { mode = this.value; start(); });
  $('#new').addEventListener('click', start);
  $('#share').addEventListener('click', function () {
    var t = shareText();
    navigator.clipboard.writeText(t).then(function () { $('#msg').textContent = 'Result copied. Paste it to a friend!'; }, function () { $('#msg').textContent = t; });
  });
  start();
})();
