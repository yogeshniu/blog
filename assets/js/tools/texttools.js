/* Text toolkit: count, change case, tidy lines, find and replace, clean up and pull out emails, links and numbers. Everything stays in your browser. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, mode = 'count';
  var TABS = [['count', 'Count'], ['case', 'Case'], ['lines', 'Lines'], ['find', 'Find and replace'], ['clean', 'Clean up'], ['extract', 'Pull out']];
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" class="tg-chip" role="tab" data-m="' + t[0] + '" aria-pressed="' + (t[0] === 'count') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<label class="tfield">Your text<textarea class="tinput" id="in" rows="9" spellcheck="false" placeholder="Paste or type here"></textarea></label><div id="opts" class="tx-opts"></div>' +
    '<div id="out"></div></div>';
  var OPTS = {
    count: '', case: '<div class="tx-row"><button type="button" class="tbtn" data-c="upper">UPPER CASE</button><button type="button" class="tbtn" data-c="lower">lower case</button><button type="button" class="tbtn" data-c="title">Title Case</button><button type="button" class="tbtn" data-c="sentence">Sentence case</button><button type="button" class="tbtn" data-c="camel">camelCase</button><button type="button" class="tbtn" data-c="snake">snake_case</button><button type="button" class="tbtn" data-c="kebab">kebab-case</button><button type="button" class="tbtn" data-c="slug">url-slug</button></div>',
    lines: '<div class="tx-row"><button type="button" class="tbtn" data-l="sortaz">Sort A to Z</button><button type="button" class="tbtn" data-l="sortza">Sort Z to A</button><button type="button" class="tbtn" data-l="num">Sort by number</button><button type="button" class="tbtn" data-l="dedupe">Remove duplicates</button><button type="button" class="tbtn" data-l="reverse">Reverse order</button><button type="button" class="tbtn" data-l="shuffle">Shuffle</button><button type="button" class="tbtn" data-l="number">Number the lines</button><button type="button" class="tbtn" data-l="blank">Remove blank lines</button></div>',
    find: '<div class="tx-row"><input class="tinput" id="f1" placeholder="Find" aria-label="Find"><input class="tinput" id="f2" placeholder="Replace with" aria-label="Replace with"></div><div class="tx-row"><label><input type="checkbox" id="fre"> Use a pattern (regular expression)</label><label><input type="checkbox" id="fcase"> Match capitals</label><button type="button" class="tbtn tbtn--primary" id="fgo">Replace all</button></div>',
    clean: '<div class="tx-row"><button type="button" class="tbtn" data-k="spaces">Squeeze extra spaces</button><button type="button" class="tbtn" data-k="trim">Trim each line</button><button type="button" class="tbtn" data-k="breaks">Join broken lines into paragraphs</button><button type="button" class="tbtn" data-k="quotes">Straight quotes and dashes</button><button type="button" class="tbtn" data-k="html">Strip HTML tags</button><button type="button" class="tbtn" data-k="all">Do all of these</button></div>',
    extract: '<div class="tx-row"><button type="button" class="tbtn" data-x="email">Email addresses</button><button type="button" class="tbtn" data-x="link">Links</button><button type="button" class="tbtn" data-x="number">Numbers</button><button type="button" class="tbtn" data-x="hash">#Hashtags</button></div>'
  };
  function words(s) { var m = s.trim().match(/\S+/g); return m ? m.length : 0; }
  function showCount() {
    var s = $('#in').value, w = words(s), sent = (s.match(/[^.!?\n]+[.!?]+(\s|$)/g) || []).length || (s.trim() ? 1 : 0), paras = s.split(/\n\s*\n/).filter(function (x) { return x.trim(); }).length, lines = s ? s.split('\n').length : 0;
    var freq = {}; (s.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []).forEach(function (x) { if (x.length > 2) freq[x] = (freq[x] || 0) + 1; });
    var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 8).map(function (k) { return esc(k) + ' (' + freq[k] + ')'; }).join(', ');
    $('#out').innerHTML = '<div class="hl-tiles"><div><span>Words</span><b>' + w + '</b></div><div><span>Characters</span><b>' + s.length + '</b></div><div><span>Without spaces</span><b>' + s.replace(/\s/g, '').length + '</b></div><div><span>Sentences</span><b>' + sent + '</b></div><div><span>Paragraphs</span><b>' + paras + '</b></div><div><span>Lines</span><b>' + lines + '</b></div><div><span>Reading time</span><b>' + (w ? Math.max(1, Math.round(w / 220)) + ' min' : '0') + '</b></div><div><span>Speaking time</span><b>' + (w ? Math.max(1, Math.round(w / 140)) + ' min' : '0') + '</b></div></div>' + (top ? '<p class="thint">Most used words: ' + top + '</p>' : '');
  }
  function result(text, note) {
    $('#out').innerHTML = '<label class="tfield">Result<textarea class="tinput" id="res" rows="8" spellcheck="false" readonly></textarea></label><div class="tx-row"><button type="button" class="tbtn tbtn--primary" id="copy">Copy</button><button type="button" class="tbtn" id="use">Use as the new text</button><button type="button" class="tbtn" id="dl">Download .txt</button><span class="thint" id="rn">' + (note || '') + '</span></div>';
    $('#res').value = text;
    $('#copy').onclick = function () { navigator.clipboard ? navigator.clipboard.writeText(text).then(function () { $('#rn').textContent = 'Copied.'; }) : ($('#res').select(), document.execCommand('copy')); };
    $('#use').onclick = function () { $('#in').value = text; $('#out').innerHTML = ''; };
    $('#dl').onclick = function () { F2.download('text.txt', text, 'text/plain;charset=utf-8'); };
  }
  var F2 = { download: function (name, text, type) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); } };
  function wordsOf(s) { return s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/[_\-]+/g, ' ').trim().split(/\s+/).filter(Boolean).map(function (x) { return x.toLowerCase(); }); }
  var CASE = {
    upper: function (s) { return s.toUpperCase(); }, lower: function (s) { return s.toLowerCase(); },
    title: function (s) { return s.toLowerCase().replace(/(^|[\s(\[“"'-])(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); },
    sentence: function (s) { return s.toLowerCase().replace(/(^\s*|[.!?]\s+|\n\s*)(\p{L})/gu, function (m, a, b) { return a + b.toUpperCase(); }); },
    camel: function (s) { var w = wordsOf(s); return w.map(function (x, i) { return i ? x.charAt(0).toUpperCase() + x.slice(1) : x; }).join(''); },
    snake: function (s) { return wordsOf(s).join('_'); }, kebab: function (s) { return wordsOf(s).join('-'); },
    slug: function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  };
  var LINES = {
    sortaz: function (a) { return a.slice().sort(function (x, y) { return x.localeCompare(y, undefined, { numeric: true, sensitivity: 'base' }); }); },
    sortza: function (a) { return LINES.sortaz(a).reverse(); },
    num: function (a) { return a.slice().sort(function (x, y) { return (parseFloat(x) || 0) - (parseFloat(y) || 0); }); },
    dedupe: function (a) { var seen = {}; return a.filter(function (x) { var k = x.trim(); if (seen[k]) return false; seen[k] = 1; return true; }); },
    reverse: function (a) { return a.slice().reverse(); }, shuffle: function (a) { return G_shuffle(a.slice()); },
    number: function (a) { return a.map(function (x, i) { return (i + 1) + '. ' + x; }); }, blank: function (a) { return a.filter(function (x) { return x.trim(); }); }
  };
  function G_shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var CLEAN = {
    spaces: function (s) { return s.replace(/[ \t\u00a0]+/g, ' ').replace(/ +\n/g, '\n'); }, trim: function (s) { return s.split('\n').map(function (x) { return x.trim(); }).join('\n'); },
    breaks: function (s) { return s.replace(/\r/g, '').split(/\n\s*\n/).map(function (p) { return p.replace(/\s*\n\s*/g, ' ').trim(); }).filter(Boolean).join('\n\n'); },
    quotes: function (s) { return s.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/[\u2013\u2014]/g, '-').replace(/\u2026/g, '...'); },
    html: function (s) { var d = document.createElement('div'); d.innerHTML = s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ''); return d.textContent || ''; }
  };
  var EXTRACT = { email: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, link: /https?:\/\/[^\s<>"')]+/g, number: /-?\d+(?:,\d{3})*(?:\.\d+)?/g, hash: /#[\p{L}\p{M}\p{N}_]+/gu };
  function setMode(m) { mode = m; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); }); $('#opts').innerHTML = OPTS[m]; if (m === 'count') showCount(); else $('#out').innerHTML = ''; }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('#in').addEventListener('input', function () { if (mode === 'count') showCount(); });
  $('#opts').addEventListener('click', function (e) {
    var b = e.target.closest('button'), s = $('#in').value; if (!b) return;
    if (b.dataset.c) result(CASE[b.dataset.c](s));
    else if (b.dataset.l) result(LINES[b.dataset.l](s.split('\n')).join('\n'));
    else if (b.dataset.k) { var t = s; (b.dataset.k === 'all' ? ['html', 'quotes', 'spaces', 'trim', 'breaks'] : [b.dataset.k]).forEach(function (k) { t = CLEAN[k](t); }); result(t); }
    else if (b.dataset.x) { var found = (s.match(EXTRACT[b.dataset.x]) || []).map(function (x) { return b.dataset.x === 'link' ? x.replace(/[.,;:!?]+$/, '') : x; }), uniq = found.filter(function (x, i) { return found.indexOf(x) === i; }); result(uniq.join('\n'), uniq.length + ' found' + (found.length !== uniq.length ? ' (' + found.length + ' with repeats)' : '') + '.'); }
    else if (b.id === 'fgo') {
      var f = $('#f1').value; if (!f) { result(s, 'Type what to find.'); return; }
      try { var re = $('#fre').checked ? new RegExp(f, $('#fcase').checked ? 'g' : 'gi') : new RegExp(f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $('#fcase').checked ? 'g' : 'gi'), count = (s.match(re) || []).length; result(s.replace(re, $('#f2').value), count + ' replaced.'); } catch (x) { result(s, 'That pattern is not valid: ' + x.message); }
    }
  });
  setMode('count');
})();
