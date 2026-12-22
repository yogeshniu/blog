/* Markdown Reader: open or drop .md files (or a whole folder) and read them in a clean page. Nothing is uploaded.
 * Uses MD from mdlib.js. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  document.body.classList.add('tool-compact');
  var DEF = { fs: 18, font: 'serif', width: 760, toc: true, side: true, remote: true };
  var S = Object.assign({}, DEF, T.store.get('mdv', {}));
  var MD_RE = /\.(md|markdown|mdown|mkd|mdx|txt)$/i, IMG_RE = /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i;
  var docs = [], cur = -1, imgs = {}, imgByName = {}, blobUrls = {}, texts = new Map(), query = '', headEls = [];

  root.innerHTML =
    '<div class="mdv" id="mdv">' +
    '<div class="mdv-bar" role="toolbar" aria-label="Reader controls">' +
    '<button type="button" class="tbtn tbtn--small tbtn--primary" id="mdv-open">📂 Open files</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-folder">📁 Open folder</button>' +
    '<span class="mdv-gap"></span>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-side" title="Show or hide the file list (S)" aria-pressed="true">☰ Files</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-toc" title="Show or hide the contents (T)" aria-pressed="true">≡ Contents</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-sm" title="Smaller text (−)">A−</button><button type="button" class="tbtn tbtn--small" id="mdv-lg" title="Larger text (+)">A+</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-font" title="Serif or sans-serif">Aa</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-w" title="Page width">↔</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-img" title="Load pictures from the internet" aria-pressed="true">🌐 Online pictures</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-print" title="Print or save as PDF">🖨</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-focus" title="Hide everything but the text (F). Esc to leave">⛶ Focus</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdv-install" title="Install as an app and use it without internet">⬇ Install app</button>' +
    '</div><p class="mdv-offline" id="mdv-offline" role="status"></p>' +
    '<div class="mdv-body">' +
    '<aside class="mdv-side" id="mdv-sidebar" aria-label="Files"><input type="search" class="tinput" id="mdv-q" placeholder="Filter names. Enter searches inside the files" aria-label="Filter files" autocomplete="off"><div class="mdv-count" id="mdv-n"></div><ul class="mdv-files" id="mdv-list"></ul></aside>' +
    '<main class="mdv-main"><article class="mdv-doc" id="mdv-doc" tabindex="-1"></article></main>' +
    '<aside class="mdv-tocbox" id="mdv-tocbox" aria-label="Contents"></aside>' +
    '</div>' +
    '<div class="mdv-drop" id="mdv-drop" hidden>Drop Markdown files or a folder to read them</div>' +
    '<input type="file" id="mdv-file" accept=".md,.markdown,.mdown,.mkd,.mdx,.txt,text/markdown,text/plain,image/*" multiple hidden>' +
    '<input type="file" id="mdv-dir" webkitdirectory hidden>' +
    '</div>';

  var el = { app: $('#mdv'), doc: $('#mdv-doc'), list: $('#mdv-list'), n: $('#mdv-n'), q: $('#mdv-q'), toc: $('#mdv-tocbox'), side: $('#mdv-sidebar'), drop: $('#mdv-drop') };

  /* ---------- settings ---------- */
  var WIDTHS = [620, 760, 980, 9999];
  function applySettings() {
    el.app.style.setProperty('--mdv-fs', S.fs + 'px'); el.app.style.setProperty('--mdv-w', S.width >= 9999 ? 'none' : S.width + 'px');
    el.app.setAttribute('data-font', S.font);
    el.app.classList.toggle('mdv-no-side', !S.side || docs.length < 2); el.app.classList.toggle('mdv-no-toc', !S.toc || !headEls.length);
    $('#mdv-side').setAttribute('aria-pressed', String(S.side)); $('#mdv-toc').setAttribute('aria-pressed', String(S.toc)); $('#mdv-img').setAttribute('aria-pressed', String(S.remote));
    T.store.set('mdv', S);
  }

  /* ---------- reading files ---------- */
  function normPath(p) { var out = []; p.replace(/\\/g, '/').split('/').forEach(function (s) { if (s === '..') out.pop(); else if (s && s !== '.') out.push(s); }); return out.join('/'); }
  function dirOf(p) { var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }
  function addItems(items) {
    var md = [], k;
    revokeUrls(); imgs = {}; imgByName = {};
    items.forEach(function (it) {
      var path = normPath(it.path || it.file.name);
      if (/(^|\/)(node_modules|\.git)\//.test(path + '/')) return;
      if (MD_RE.test(path)) md.push({ name: path.split('/').pop(), path: path, file: it.file });
      else if (IMG_RE.test(path)) { imgs[path.toLowerCase()] = it.file; imgByName[path.split('/').pop().toLowerCase()] = it.file; }
    });
    if (!md.length) { if (items.length) say('No Markdown files were found there. Look for files ending in .md.'); return; }
    md.sort(function (a, b) { return a.path.localeCompare(b.path, undefined, { numeric: true, sensitivity: 'base' }); });
    docs = md; texts = new Map(); query = ''; el.q.value = '';
    renderList(); open(0);
  }
  function say(t) { el.doc.innerHTML = '<p class="mdv-empty-note">' + esc(t) + '</p>'; }
  function revokeUrls() { Object.keys(blobUrls).forEach(function (k) { URL.revokeObjectURL(blobUrls[k]); }); blobUrls = {}; }
  function resolveImage(docPath) {
    return function (src) {
      var full = normPath((src.charAt(0) === '/' ? '' : dirOf(docPath) + '/') + src).toLowerCase(), f = imgs[full] || imgByName[full.split('/').pop()];
      if (!f) return null;
      return blobUrls[full] || (blobUrls[full] = URL.createObjectURL(f));
    };
  }
  function readText(d) {
    if (texts.has(d.path)) return Promise.resolve(texts.get(d.path));
    return d.file.text().then(function (t) { texts.set(d.path, t); return t; });
  }

  /* ---------- the file list ---------- */
  function renderList(matches) {
    var shown = docs.map(function (d, i) { return { d: d, i: i }; });
    if (matches) shown = shown.filter(function (s) { return matches[s.i]; });
    else if (query) shown = shown.filter(function (s) { return s.d.path.toLowerCase().indexOf(query) >= 0; });
    el.n.textContent = docs.length ? (shown.length === docs.length ? docs.length + ' file' + (docs.length > 1 ? 's' : '') : shown.length + ' of ' + docs.length) : '';
    el.list.innerHTML = shown.map(function (s) {
      var dir = dirOf(s.d.path), m = matches && matches[s.i];
      return '<li><a href="#" data-i="' + s.i + '"' + (s.i === cur ? ' aria-current="true"' : '') + ' title="' + esc(s.d.path) + '"><b>' + esc(s.d.name.replace(MD_RE, '')) + '</b>' + (dir ? '<small>' + esc(dir) + '</small>' : '') + (m ? '<em>' + m.count + ' match' + (m.count > 1 ? 'es' : '') + ': ' + esc(m.snip) + '</em>' : '') + '</a></li>';
    }).join('');
  }
  function contentSearch(q) {
    var ql = q.toLowerCase(), found = {}, total = 0, jobs = docs.map(function (d, i) {
      return readText(d).then(function (t) {
        var low = t.toLowerCase(), pos = low.indexOf(ql), c = 0;
        if (pos < 0) return; var first = pos;
        while (pos >= 0) { c++; pos = low.indexOf(ql, pos + ql.length); }
        found[i] = { count: c, snip: t.slice(Math.max(0, first - 30), first + q.length + 50).replace(/\s+/g, ' ') }; total++;
      });
    });
    el.n.textContent = 'Searching…';
    Promise.all(jobs).then(function () { query = q.toLowerCase(); renderList(found); el.n.textContent = total + ' of ' + docs.length + ' files contain “' + q + '”'; });
  }

  /* ---------- showing one document ---------- */
  function open(i, hash) {
    var d = docs[i]; if (!d) return; cur = i; savePos();
    readText(d).then(function (text) {
      var r = MD.render(text, { resolveImage: resolveImage(d.path), remoteImages: S.remote });
      el.doc.innerHTML = (r.front ? '<details class="mdv-front"><summary>Front matter</summary><pre>' + esc(r.front) + '</pre></details>' : '') + '<div class="mdv-content">' + r.html + '</div>';
      document.title = (r.title || d.name) + ' · Markdown Reader';
      headEls = [].slice.call(el.doc.querySelectorAll('.mdv-content h1, .mdv-content h2, .mdv-content h3, .mdv-content h4'));
      el.toc.innerHTML = r.toc.length ? '<b>Contents</b><ul>' + r.toc.filter(function (h) { return h.level <= 4; }).map(function (h) { return '<li class="l' + h.level + '"><a href="#' + esc(h.id) + '">' + esc(h.text) + '</a></li>'; }).join('') + '</ul>' : '';
      [].forEach.call(el.doc.querySelectorAll('pre'), function (pre) { var b = document.createElement('button'); b.type = 'button'; b.className = 'mdv-copy'; b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy this code'); pre.appendChild(b); });
      if (query) highlight(query);
      [].forEach.call(el.list.querySelectorAll('a'), function (a) { a.removeAttribute('aria-current'); if (+a.getAttribute('data-i') === i) { a.setAttribute('aria-current', 'true'); a.scrollIntoView({ block: 'nearest' }); } });
      applySettings();
      var pos = T.store.get('mdv-pos', {})[d.path + ':' + d.file.size];
      var target = hash && document.getElementById(hash);
      if (target) target.scrollIntoView(); else window.scrollTo(0, pos ? pos * (document.documentElement.scrollHeight - innerHeight) : root.getBoundingClientRect().top + scrollY - 10);
      var first = query && el.doc.querySelector('mark.mdv-hit'); if (first) first.scrollIntoView({ block: 'center' });
      onScroll();
    });
  }
  function highlight(q) {
    var w = document.createTreeWalker(el.doc.querySelector('.mdv-content'), NodeFilter.SHOW_TEXT), nodes = [], n, ql = q.toLowerCase();
    while ((n = w.nextNode())) if (n.nodeValue.toLowerCase().indexOf(ql) >= 0 && !/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) nodes.push(n);
    nodes.forEach(function (node) {
      var t = node.nodeValue, low = t.toLowerCase(), pos = 0, at, frag = document.createDocumentFragment();
      while ((at = low.indexOf(ql, pos)) >= 0) { frag.appendChild(document.createTextNode(t.slice(pos, at))); var m = document.createElement('mark'); m.className = 'mdv-hit'; m.textContent = t.slice(at, at + q.length); frag.appendChild(m); pos = at + q.length; }
      frag.appendChild(document.createTextNode(t.slice(pos))); node.parentNode.replaceChild(frag, node);
    });
  }
  function savePos() {
    if (cur < 0 || !docs[cur] || !el.doc.firstChild) return;
    var all = T.store.get('mdv-pos', {}), key = docs[cur].path + ':' + docs[cur].file.size, h = document.documentElement.scrollHeight - innerHeight;
    all[key] = h > 0 ? Math.round(scrollY / h * 1000) / 1000 : 0;
    var keys = Object.keys(all); if (keys.length > 300) delete all[keys[0]];
    T.store.set('mdv-pos', all);
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; var cutoff = 90, active = null;
      headEls.forEach(function (h) { if (h.getBoundingClientRect().top < cutoff) active = h; });
      [].forEach.call(el.toc.querySelectorAll('a'), function (a) { var on = active && a.getAttribute('href') === '#' + active.id; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    });
  }
  var saveTimer; window.addEventListener('scroll', function () { onScroll(); clearTimeout(saveTimer); saveTimer = setTimeout(savePos, 400); }, { passive: true });
  window.addEventListener('pagehide', savePos);

  /* ---------- clicks ---------- */
  el.list.addEventListener('click', function (e) { var a = e.target.closest('a[data-i]'); if (a) { e.preventDefault(); open(+a.getAttribute('data-i')); } });
  el.doc.addEventListener('click', function (e) {
    var b = e.target.closest('.mdv-copy');
    if (b) { var code = b.parentNode.querySelector('code'); navigator.clipboard.writeText(code.textContent).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1200); }); return; }
    var a = e.target.closest('a[href]'); if (!a) return;
    var href = a.getAttribute('href');
    if (href.charAt(0) === '#') { var t = document.getElementById(decodeURIComponent(href.slice(1))); if (t) { e.preventDefault(); t.scrollIntoView(); } return; }
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.indexOf('//') === 0) return;
    var parts = href.split('#'), want = normPath(dirOf(docs[cur].path) + '/' + decodeURI(parts[0])).toLowerCase();
    for (var i = 0; i < docs.length; i++) if (docs[i].path.toLowerCase() === want || (!/\//.test(parts[0]) && docs[i].name.toLowerCase() === parts[0].toLowerCase())) { e.preventDefault(); open(i, parts[1]); return; }
    e.preventDefault();
  });
  el.toc.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a) { e.preventDefault(); var t = document.getElementById(a.getAttribute('href').slice(1)); if (t) t.scrollIntoView(); } });

  /* ---------- filter and search ---------- */
  el.q.addEventListener('input', function () { query = el.q.value.trim().toLowerCase(); renderList(); });
  el.q.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && el.q.value.trim()) contentSearch(el.q.value.trim());
    if (e.key === 'Escape') { el.q.value = ''; query = ''; renderList(); el.q.blur(); }
  });

  /* ---------- opening: buttons and dragging ---------- */
  function pick(input) { input.value = ''; input.click(); }
  $('#mdv-open').addEventListener('click', function () { pick($('#mdv-file')); });
  $('#mdv-folder').addEventListener('click', function () { pick($('#mdv-dir')); });
  $('#mdv-file').addEventListener('change', function (e) { addItems([].map.call(e.target.files, function (f) { return { file: f, path: f.name }; })); });
  $('#mdv-dir').addEventListener('change', function (e) { addItems([].map.call(e.target.files, function (f) { return { file: f, path: f.webkitRelativePath || f.name }; })); });

  function walk(entry, base, out) {
    return new Promise(function (res) {
      if (out.length > 20000) return res();
      if (entry.isFile) { entry.file(function (f) { out.push({ file: f, path: base + f.name }); res(); }, function () { res(); }); return; }
      if (/^(node_modules|\.git)$/.test(entry.name)) return res();
      var rd = entry.createReader(), all = [];
      (function more() { rd.readEntries(function (es) { if (!es.length) { Promise.all(all.map(function (c) { return walk(c, base + entry.name + '/', out); })).then(res); } else { all = all.concat([].slice.call(es)); more(); } }, function () { res(); }); })();
    });
  }
  function dropped(dt) {
    var items = dt.items, out = [];
    if (items && items.length && items[0].webkitGetAsEntry) {
      var entries = []; for (var i = 0; i < items.length; i++) { var en = items[i].webkitGetAsEntry(); if (en) entries.push(en); }
      Promise.all(entries.map(function (en) { return walk(en, '', out); })).then(function () { addItems(out); });
    } else addItems([].map.call(dt.files, function (f) { return { file: f, path: f.name }; }));
  }
  var depth = 0;
  function hasFiles(e) { return e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
  window.addEventListener('dragenter', function (e) { if (hasFiles(e)) { depth++; el.drop.hidden = false; } });
  window.addEventListener('dragleave', function (e) { if (hasFiles(e) && --depth <= 0) { depth = 0; el.drop.hidden = true; } });
  window.addEventListener('dragover', function (e) { if (hasFiles(e)) e.preventDefault(); });
  window.addEventListener('drop', function (e) { if (!hasFiles(e)) return; e.preventDefault(); depth = 0; el.drop.hidden = true; dropped(e.dataTransfer); });

  /* ---------- toolbar ---------- */
  $('#mdv-side').addEventListener('click', function () { S.side = !S.side; applySettings(); });
  $('#mdv-toc').addEventListener('click', function () { S.toc = !S.toc; applySettings(); });
  function size(d) { S.fs = Math.max(13, Math.min(30, S.fs + d)); applySettings(); }
  $('#mdv-sm').addEventListener('click', function () { size(-1); }); $('#mdv-lg').addEventListener('click', function () { size(1); });
  $('#mdv-font').addEventListener('click', function () { S.font = S.font === 'serif' ? 'sans' : 'serif'; applySettings(); });
  $('#mdv-w').addEventListener('click', function () { S.width = WIDTHS[(WIDTHS.indexOf(S.width) + 1) % WIDTHS.length] || 760; applySettings(); });
  $('#mdv-img').addEventListener('click', function () { S.remote = !S.remote; applySettings(); if (cur >= 0) open(cur); });
  $('#mdv-print').addEventListener('click', function () { window.print(); });
  function headerHeight() { var h = document.querySelector('header.header'), v = h && getComputedStyle(h).display !== 'none' ? h.offsetHeight : 0; el.app.style.setProperty('--mdv-hh', v + 'px'); }
  window.addEventListener('resize', headerHeight);
  function focusMode(on) { document.documentElement.classList.toggle('mdv-focus', on === undefined ? !document.documentElement.classList.contains('mdv-focus') : on); headerHeight(); }
  $('#mdv-focus').addEventListener('click', function () { focusMode(); });
  document.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase(); if (tag === 'input' || tag === 'textarea' || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;
    if (k === 'Escape') focusMode(false);
    else if (k === 'f' || k === 'F') focusMode();
    else if (k === 'o' || k === 'O') pick($('#mdv-file'));
    else if (k === 's' || k === 'S') { S.side = !S.side; applySettings(); }
    else if (k === 't' || k === 'T') { S.toc = !S.toc; applySettings(); }
    else if (k === '+' || k === '=') size(1); else if (k === '-') size(-1);
    else if (k === ']' && cur < docs.length - 1) open(cur + 1); else if (k === '[' && cur > 0) open(cur - 1);
    else if (k === '/') { e.preventDefault(); S.side = true; applySettings(); el.q.focus(); }
  });

  /* ---------- start ---------- */
  el.doc.innerHTML = '<div class="mdv-empty"><div class="mdv-empty-icon" aria-hidden="true">📖</div><h2>Drop a Markdown file here</h2><p>or a whole folder, or press <kbd>O</kbd>.<br>Files stay on your computer. Nothing is uploaded.</p>' +
    '<p class="mdv-keys"><kbd>F</kbd> focus · <kbd>S</kbd> files · <kbd>T</kbd> contents · <kbd>+</kbd> <kbd>−</kbd> text size · <kbd>[</kbd> <kbd>]</kbd> previous and next file · <kbd>/</kbd> search files</p></div>';
  applySettings(); headerHeight();
  MD.offline($('#mdv-install'), $('#mdv-offline'));
  /* installed app: files opened from Explorer, Finder or the file manager arrive here */
  if ('launchQueue' in window) window.launchQueue.setConsumer(function (p) {
    if (!p.files || !p.files.length) return;
    Promise.all(p.files.map(function (h) { return h.getFile(); })).then(function (fs) { addItems(fs.map(function (f) { return { file: f, path: f.name }; })); });
  });
  window.__mdv = { addItems: addItems };
})();
