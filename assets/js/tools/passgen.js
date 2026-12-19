/* Password maker: random characters, easy-to-say syllable passwords, and PINs. Made in your browser with the secure random generator; nothing is sent anywhere. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  var LOW = 'abcdefghijklmnopqrstuvwxyz', UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', DIG = '0123456789', SYM = '!@#$%^&*()-_=+[]{};:,.?/~', LOOK = 'Il1O0o|`\'"';
  function rnd(max) {                                           // unbiased random whole number in [0, max)
    var lim = Math.floor(4294967296 / max) * max, a = new Uint32Array(1);
    do { crypto.getRandomValues(a); } while (a[0] >= lim);
    return a[0] % max;
  }
  function pick(s) { return s[rnd(s.length)]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var CONS = 'bdfgklmnprstvz', VOW = 'aeiou';
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs"><button type="button" class="tg-chip" data-m="chars" aria-pressed="true">Random characters</button><button type="button" class="tg-chip" data-m="say" aria-pressed="false">Easy to say</button><button type="button" class="tg-chip" data-m="pin" aria-pressed="false">PIN</button></div>' +
    '<div id="opts"></div><div class="tgrid tgrid--wide"><label class="tfield">How many<input class="tinput" id="count" type="number" min="1" max="20" value="5"></label></div>' +
    '<p><button type="button" class="tbtn tbtn--primary" id="go">Make passwords</button></p></div><div id="out"></div>' +
    '<p class="thint">Nothing here leaves your device, and nothing is saved. Use a different password for every account, keep them in a password manager, and turn on two-step login where you can.</p>';
  var mode = 'chars';
  var OPTS = {
    chars: '<div class="tgrid tgrid--wide"><label class="tfield">Length: <b id="lv">16</b><input class="tinput" id="len" type="range" min="8" max="64" value="16"></label></div><div class="tx-row"><label><input type="checkbox" id="u" checked> A–Z</label><label><input type="checkbox" id="l" checked> a–z</label><label><input type="checkbox" id="d" checked> 0–9</label><label><input type="checkbox" id="s" checked> Symbols</label><label><input type="checkbox" id="x" checked> Skip look-alikes (I l 1 O 0)</label></div>',
    say: '<div class="tgrid tgrid--wide"><label class="tfield">Syllables: <b id="lv">8</b><input class="tinput" id="len" type="range" min="4" max="16" value="8"></label></div><div class="tx-row"><label><input type="checkbox" id="u" checked> Capital letters at word starts</label><label><input type="checkbox" id="d" checked> Add a number</label></div><p class="thint">Made of short syllables such as “kobi-ludo-ranem”, which are easier to remember and type on a phone.</p>',
    pin: '<div class="tgrid tgrid--wide"><label class="tfield">Digits: <b id="lv">6</b><input class="tinput" id="len" type="range" min="4" max="12" value="6"></label></div><div class="tx-row"><label><input type="checkbox" id="nr" checked> Avoid easy ones (1234, 0000, 1111…)</label></div>'
  };
  function setMode(m) { mode = m; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); }); $('#opts').innerHTML = OPTS[m]; $('#len').addEventListener('input', function () { $('#lv').textContent = this.value; }); $('#out').innerHTML = ''; }
  function easyPin(p) { return /^(\d)\1+$/.test(p) || '01234567890123456789'.indexOf(p) >= 0 || '98765432109876543210'.indexOf(p) >= 0 || /^(\d\d)\1+$/.test(p) || /^(\d\d\d)\1+$/.test(p); }
  function make() {
    var len = +$('#len').value, out, bits;
    if (mode === 'chars') {
      var sets = [], skip = $('#x').checked;
      [['u', UP], ['l', LOW], ['d', DIG], ['s', SYM]].forEach(function (p) { if ($('#' + p[0]).checked) sets.push(skip ? p[1].split('').filter(function (c) { return LOOK.indexOf(c) < 0; }).join('') : p[1]); });
      if (!sets.length) return null;
      var all = sets.join(''), chars = sets.map(pick); while (chars.length < len) chars.push(pick(all));
      out = shuffle(chars).join(''); bits = len * Math.log2(all.length);
    } else if (mode === 'say') {
      var syl = [], k, up = $('#u').checked;
      for (k = 0; k < len; k++) { syl.push(pick(CONS) + pick(VOW)); }
      var words = [], i = 0; while (i < syl.length) { var take = Math.min(syl.length - i, 2 + rnd(2)); if (syl.length - i - take === 1) take++; words.push(syl.slice(i, i + take).join('')); i += take; }
      if (up) words = words.map(function (w) { return w[0].toUpperCase() + w.slice(1); });
      bits = len * Math.log2(CONS.length * VOW.length);
      if ($('#d').checked) { words.push(String(10 + rnd(90))); bits += Math.log2(90); }
      out = words.join('-');
    } else {
      do { var p = ''; for (var q = 0; q < len; q++) p += rnd(10); out = p; } while ($('#nr').checked && easyPin(out));
      bits = len * Math.log2(10);
    }
    return { pw: out, bits: bits };
  }
  function speed(bits) {                                          // time to guess, if an attacker tries ten billion a second
    var s = Math.pow(2, bits - 1) / 1e10; if (s < 1) return 'instantly'; if (s < 60) return Math.round(s) + ' seconds'; if (s < 3600) return Math.round(s / 60) + ' minutes'; if (s < 86400) return Math.round(s / 3600) + ' hours';
    if (s < 31557600) return Math.round(s / 86400) + ' days'; var y = s / 31557600; if (y < 1e3) return Math.round(y) + ' years'; if (y < 1e6) return Math.round(y / 1e3) + ' thousand years'; if (y < 1e9) return Math.round(y / 1e6) + ' million years'; return 'longer than the age of the universe';
  }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('#go').addEventListener('click', function () {
    var c = Math.max(1, Math.min(20, Math.round(+$('#count').value) || 1)), rows = [], r, i;
    for (i = 0; i < c; i++) { r = make(); if (!r) { $('#out').innerHTML = '<div class="tcard"><p>⚠ Tick at least one kind of character.</p></div>'; return; } rows.push(r); }
    $('#out').innerHTML = '<div class="tcard">' + rows.map(function (r, k) { return '<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:7px 0;border-top:' + (k ? '1px solid var(--border)' : '0') + '"><code style="font:600 1.05rem/1.4 ui-monospace,Consolas,monospace;word-break:break-all;flex:1;min-width:180px" data-p>' + esc(r.pw) + '</code><button type="button" class="tbtn" data-k="' + k + '">Copy</button></div>'; }).join('') +
      '<p class="thint">Strength: about <b>' + Math.round(rows[0].bits) + ' bits</b>. A fast attacker trying ten billion guesses a second would need ' + speed(rows[0].bits) + ' on average. ' + (rows[0].bits < 50 ? 'That is weak: make it longer.' : rows[0].bits < 70 ? 'That is fair for a PIN or a low-value account.' : 'That is strong.') + '</p></div>';
  });
  $('#out').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; var t = document.querySelectorAll('#out [data-p]')[+b.dataset.k].textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1200); }, function () { b.textContent = 'Select it'; }); });
  setMode('chars');
})();
