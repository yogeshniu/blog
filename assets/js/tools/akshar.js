/* Akshar (अक्षर): learn the Nepali letters. A web version of the author's Android app (letters from Data.kt).
 * See a letter, hear it (when the device has a Nepali or Hindi voice), trace it with a mouse or finger, or play "find the letter".
 * Needs common.js.
 */
(function () {
  var T = window.T, root = T.root;
  /* letter|sound|word|word sound|meaning */
  function list(rows) { return rows.map(function (r) { var p = r.split('|'); return { ch: p[0], roman: p[1], word: p[2], say: p[3], en: p[4] }; }); }
  var SETS = {
    vowels: list(['अ|a|अनार|anaar|pomegranate', 'आ|aa|आमा|aama|mother', 'इ|i|इनार|inaar|well', 'ई|ee|ईश्वर|ishwar|god', 'उ|u|उखु|ukhu|sugarcane', 'ऊ|oo|ऊन|oon|wool',
      'ऋ|ri|ऋषि|rishi|sage', 'ए|e|एक|ek|one', 'ऐ|ai|ऐना|aina|mirror', 'ओ|o|ओखर|okhar|walnut', 'औ|au|औषधि|aushadhi|medicine', 'अं|am|अंगुर|angur|grapes', 'अः|aha|दुःख|dukha|sorrow']),
    consonants: list(['क|ka|कलम|kalam|pen', 'ख|kha|खरायो|kharayo|rabbit', 'ग|ga|गाई|gaai|cow', 'घ|gha|घर|ghar|house', 'ङ|nga|रङ|rang|colour', 'च|cha|चरा|chara|bird',
      'छ|chha|छाता|chhata|umbrella', 'ज|ja|जुत्ता|jutta|shoes', 'झ|jha|झोला|jhola|bag', 'ञ|nya|चञ्चल|chanchal|playful', 'ट|ta|टोपी|topi|cap', 'ठ|tha|ठेला|thela|cart',
      'ड|da|डमरु|damaru|small drum', 'ढ|dha|ढोका|dhoka|door', 'ण|na|बाण|baan|arrow', 'त|ta|तरकारी|tarkari|vegetables', 'थ|tha|थाल|thaal|plate', 'द|da|दाँत|daant|tooth',
      'ध|dha|धान|dhaan|rice plant', 'न|na|नदी|nadi|river', 'प|pa|पानी|paani|water', 'फ|pha|फूल|phool|flower', 'ब|ba|बाख्रा|bakhra|goat', 'भ|bha|भालु|bhalu|bear',
      'म|ma|माछा|machha|fish', 'य|ya|यात्रा|yatra|journey', 'र|ra|रुख|rukh|tree', 'ल|la|लौका|lauka|bottle gourd', 'व|wa|वन|wan|forest', 'श|sha|शंख|shankha|conch',
      'ष|sha|षट्कोण|shatkon|hexagon', 'स|sa|सूर्य|surya|sun', 'ह|ha|हात्ती|hatti|elephant', 'क्ष|kshya|क्षेत्र|kshetra|area', 'त्र|tra|त्रिशूल|trishul|trident', 'ज्ञ|gya|ज्ञान|gyan|knowledge']),
    numbers: list(['०|0|शून्य|shunya|zero', '१|1|एक|ek|one', '२|2|दुई|dui|two', '३|3|तीन|teen|three', '४|4|चार|chaar|four', '५|5|पाँच|paanch|five', '६|6|छ|chha|six',
      '७|7|सात|saat|seven', '८|8|आठ|aath|eight', '९|9|नौ|nau|nine', '१०|10|दश|dash|ten'])
  };
  var set = 'vowels', index = 0, game = null, score = 0, tries = 0;
  var synth = window.speechSynthesis;

  function voice() {
    var all = synth ? synth.getVoices() : [];
    return all.filter(function (v) { return /^ne/i.test(v.lang); })[0] || all.filter(function (v) { return /^hi/i.test(v.lang); })[0];
  }
  function speak(a) {
    var v = voice(), note = document.getElementById('ak-note');
    if (!v) { if (note) note.textContent = 'This device has no Nepali voice. It sounds like "' + a.roman + '".'; return; }
    synth.cancel();
    var u = new SpeechSynthesisUtterance(a.ch + '। ' + a.word);
    u.voice = v; u.lang = v.lang; u.rate = 0.8;
    synth.speak(u);
  }
  if (synth) synth.getVoices();

  function tabs() {
    return '<div class="ak-tabs">' + [['vowels', 'स्वर (Vowels)'], ['consonants', 'व्यञ्जन (Consonants)'], ['numbers', 'अंक (Numbers)']].map(function (t) {
      return '<button class="tbtn" type="button" data-set="' + t[0] + '" aria-pressed="' + (set === t[0]) + '">' + t[1] + '</button>';
    }).join('') + '<button class="tbtn" type="button" id="ak-game" aria-pressed="' + !!game + '">🎯 Find the letter</button></div>';
  }

  function learn() {
    var a = SETS[set][index];
    root.innerHTML = tabs() +
      '<div class="tcard ak-main"><div class="ak-letter" lang="ne">' + a.ch + '</div><p class="ak-word" lang="ne">' + a.word + '</p><p>' + a.say + ' · ' + a.en + '</p>' +
      '<div class="ak-row"><button class="tbtn" type="button" id="ak-prev" aria-label="Previous letter">←</button><button class="tbtn tbtn--primary" type="button" id="ak-say">🔊 Hear</button>' +
      '<button class="tbtn" type="button" id="ak-next" aria-label="Next letter">→</button></div><p class="thint" id="ak-note" aria-live="polite"></p></div>' +
      '<div class="tcard ak-main"><canvas id="ak-pad" width="600" height="600" aria-label="Trace the letter here"></canvas><button class="tbtn" type="button" id="ak-erase">Erase</button></div>' +
      '<div class="ak-grid">' + SETS[set].map(function (x, i) {
        return '<button type="button" data-i="' + i + '" lang="ne"' + (i === index ? ' aria-current="true"' : '') + '>' + x.ch + '</button>';
      }).join('') + '</div>';
    pad(a.ch);
  }

  /* a faint letter to trace over */
  function pad(ch) {
    var c = document.getElementById('ak-pad'), g = c.getContext('2d'), down = false;
    function clear() {
      g.clearRect(0, 0, 600, 600);
      g.fillStyle = 'rgba(128,128,128,.28)'; g.font = '380px "Noto Sans Devanagari", "Nirmala UI", Mangal, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 300, 320);
    }
    function point(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.height]; }
    c.addEventListener('pointerdown', function (e) {
      down = true; c.setPointerCapture(e.pointerId);
      var p = point(e);
      g.strokeStyle = '#d1213f'; g.lineWidth = 22; g.lineCap = g.lineJoin = 'round';
      g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] + 0.1, p[1]); g.stroke();
    });
    c.addEventListener('pointermove', function (e) { if (!down) return; var p = point(e); g.lineTo(p[0], p[1]); g.stroke(); });
    c.addEventListener('pointerup', function () { down = false; });
    c.addEventListener('pointercancel', function () { down = false; });
    document.getElementById('ak-erase').addEventListener('click', clear);
    clear();
  }

  function question() {
    var all = SETS[set], choices = [], i;
    while (choices.length < 4) { i = T.rnd(all.length); if (!choices.some(function (c) { return c.roman === all[i].roman; })) choices.push(all[i]); }
    game = { answer: choices[T.rnd(4)], choices: choices, done: false };
    quiz();
    speak(game.answer);
  }
  function quiz(message) {
    root.innerHTML = tabs() +
      '<div class="tcard ak-main"><p>Find the letter for</p><p class="ak-word">"' + game.answer.roman + '" · ' + game.answer.en + '</p>' +
      '<div class="ak-choices">' + game.choices.map(function (c, i) { return '<button type="button" class="tbtn" data-choice="' + i + '" lang="ne">' + c.ch + '</button>'; }).join('') + '</div>' +
      '<p class="ak-word" aria-live="polite">' + (message || '') + '</p><p class="thint" id="ak-note"></p><p>Score ' + score + ' / ' + tries + '</p>' +
      '<div class="ak-row"><button class="tbtn" type="button" id="ak-say">🔊 Hear</button><button class="tbtn tbtn--primary" type="button" id="ak-more">Next</button></div></div>';
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var n = SETS[set].length;
    if (b.hasAttribute('data-set')) { set = b.getAttribute('data-set'); index = 0; if (game) { score = tries = 0; question(); } else learn(); }
    else if (b.id === 'ak-game') { if (game) { game = null; learn(); } else { score = tries = 0; question(); } }
    else if (b.hasAttribute('data-i')) { index = +b.getAttribute('data-i'); learn(); speak(SETS[set][index]); }
    else if (b.id === 'ak-prev' || b.id === 'ak-next') { index = (index + (b.id === 'ak-next' ? 1 : n - 1)) % n; learn(); }
    else if (b.id === 'ak-say') speak(game ? game.answer : SETS[set][index]);
    else if (b.id === 'ak-more') question();
    else if (b.hasAttribute('data-choice') && !game.done) {
      var right = game.choices[+b.getAttribute('data-choice')] === game.answer;
      tries++; if (right) score++;
      game.done = true;
      quiz(right ? '✅ Correct!' : '❌ It is ' + game.answer.ch);
    }
  });
  learn();
})();
