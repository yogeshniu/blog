/* Live TV: the open iptv-org playlists (and your own playlists, kept in this browser) with a light player.
 * Nothing is hosted or proxied here: the page only reads public playlists and plays each channel straight from its own server. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, BASE = 'https://iptv-org.github.io/iptv/';
  var OPEN = [['np', 'countries/np.m3u', 0], ['nep', 'languages/nep.m3u', 0], ['hin', 'languages/hin.m3u', 1], ['eng', 'languages/eng.m3u', 2]];   // source, file, priority
  var LANG = { np: 'Nepali', nep: 'Nepali', hin: 'Hindi', eng: 'English' };
  var meta = {}, why = {}, chans = {}, order = [], loaded = {}, shown = 0, PAGE = 120, cur = null, curIdx = -1, hls = null, tries = 0, watchdog = null, hlsReady = null;
  var prefs = T.store.get('live-prefs', { lang: 'prio', country: '', cat: '', pl: '', secure: true, fav: false, hidebad: true });
  var favs = T.store.get('live-favs', []), health = T.store.get('live-health', {}), mine = T.store.get('live-mine', []), last = T.store.get('live-last', null);
  var names = (typeof Intl !== 'undefined' && Intl.DisplayNames) ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
  function country(cc) { if (!cc) return 'Unknown'; try { return (names && names.of(cc.toUpperCase())) || cc.toUpperCase(); } catch (e) { return cc.toUpperCase(); } }
  root.innerHTML = '<div class="lt"><div class="lt-stage" id="stage"><video id="v" controls playsinline preload="none"></video><span class="lt-live" id="live" hidden><i></i>LIVE</span><div class="lt-msg" id="vmsg">Pick a channel below to start watching.</div></div>' +
    '<div class="lt-now"><span class="lt-nowtxt"><small>NOW PLAYING</small><b id="now">No channel yet</b></span><span class="lt-btns"><button type="button" class="tbtn" id="prev" aria-label="Previous channel">▲ Prev</button><button type="button" class="tbtn" id="next" aria-label="Next channel">▼ Next</button><button type="button" class="tbtn" id="back" aria-label="Last channel">↺ Last</button><button type="button" class="tbtn" id="copy" hidden>Copy link</button><button type="button" class="tbtn" id="star" aria-label="Favourite" aria-pressed="false">☆</button></span></div>' +
    '<div class="lt-filters"><input class="tinput" id="q" type="search" placeholder="Search channels" aria-label="Search channels" autocomplete="off">' +
    '<select class="tinput" id="lang" aria-label="Language"><option value="prio">Nepali, Hindi, English first</option><option value="nep">Nepali</option><option value="hin">Hindi</option><option value="eng">English</option><option value="all">All languages</option></select>' +
    '<select class="tinput" id="cc" aria-label="Country"></select><select class="tinput" id="cat" aria-label="Type"></select><select class="tinput" id="pl" aria-label="Playlist"></select></div>' +
    '<div class="lt-opts"><label><input type="checkbox" id="sec"> Only links that can play here</label><label><input type="checkbox" id="hidebad"> Hide channels that did not work</label><label><input type="checkbox" id="fav"> ★ Favourites only</label><button type="button" class="tbtn" id="check">Check which channels work</button><span id="count" class="thint"></span></div>' +
    '<div class="lt-list" id="list" role="list"></div><p><button type="button" class="tbtn" id="more" hidden>Show more channels</button></p>' +
    '<details class="lt-my"><summary>Add my own playlist (.m3u)</summary><p class="thint">Paste a playlist link, choose a file, or paste the text. It is saved only in this browser. Add only playlists you are allowed to watch.</p>' +
    '<div class="lt-add"><input class="tinput" id="pname" placeholder="Name (optional)" aria-label="Playlist name"><input class="tinput" id="purl" placeholder="https://…/playlist.m3u" aria-label="Playlist link"><button type="button" class="tbtn" id="gourl">Load link</button></div>' +
    '<div class="lt-add"><input type="file" id="pfile" accept=".m3u,.m3u8,.txt,audio/x-mpegurl,application/vnd.apple.mpegurl" aria-label="Playlist file"></div>' +
    '<textarea class="tinput" id="ptext" rows="4" placeholder="#EXTM3U&#10;#EXTINF:-1,Channel name&#10;https://example.com/stream.m3u8" aria-label="Playlist text"></textarea><p><button type="button" class="tbtn" id="gotext">Add pasted text</button></p>' +
    '<div id="mine"></div><div class="thint" id="pmsg" aria-live="polite"></div></details>' +
    '<div class="lt-disc"><b>Disclaimer</b><p>The channels listed here come from the open-source <a href="https://github.com/iptv-org/iptv" rel="noopener">iptv-org playlists on GitHub</a>. This site does not host, copy, change or control any stream, and cannot promise that a channel is working, legal in your country, or still available. Playlists that you add yourself are your own choice and are not our concern: you are fully responsible for the playlists you add and for what you watch. They are kept only in your browser and are never sent to this site.</p><p class="thint">Some channels will not play in a browser (they may be offline, blocked in your area, app-only, or plain “http” links that a secure page cannot open).</p></div></div>';

  /* ---------- reading a playlist ---------- */
  function parse(text, src, pri) {
    var lines = String(text).split(/\r?\n/), info = null, out = [], i, needHdr = false;
    for (i = 0; i < lines.length; i++) {
      var l = lines[i].trim(); if (!l) continue;
      if (/^#EXTVLCOPT:http-(referrer|referer|user-agent)/i.test(l)) needHdr = true;
      else if (l.indexOf('#EXTINF') === 0) {
        var attrs = {}, m, re = /([\w-]+)="([^"]*)"/g; while ((m = re.exec(l))) attrs[m[1].toLowerCase()] = m[2];
        info = { id: attrs['tvg-id'] || '', cat: (attrs['group-title'] || '').split(';')[0].trim(), name: l.slice(l.lastIndexOf(',') + 1).trim() };
      } else if (l.charAt(0) !== '#' && /^(https?:)?\/\//i.test(l)) {
        var inf = info || { id: '', cat: '', name: l.replace(/^https?:\/\//, '').split('/')[0] }; info = null;
        if (needHdr) meta[l] = 1; needHdr = false;
        var geo = /geo-?blocked/i.test(inf.name), base = inf.id ? inf.id.split('@')[0] : '', cc = (base.match(/\.([a-z]{2})$/i) || [])[1] || '';
        var nm = inf.name; for (var k = 0; k < 3; k++) nm = nm.replace(/\s*[\(\[][^\)\]]*[\)\]]\s*$/, '');
        out.push({ id: base || ('u:' + src + ':' + nm.toLowerCase().replace(/[^a-z0-9]+/g, '')), name: nm || inf.name, cc: cc.toLowerCase(), cat: inf.cat || 'Other', url: l, src: src, pri: pri, geo: geo });
      }
    }
    return out;
  }
  function add(list) {
    list.forEach(function (e) {
      var c = chans[e.id];
      if (!c) { c = chans[e.id] = { id: e.id, name: e.name, cc: e.cc, cat: e.cat, urls: [], srcs: {}, pri: e.pri, lang: e.src, geo: !!e.geo }; order.push(c); } else if (!e.geo) c.geo = false;
      if (c.urls.indexOf(e.url) < 0) c.urls.push(e.url);
      c.srcs[e.src] = 1; if (e.pri < c.pri) { c.pri = e.pri; c.lang = e.src; }
      if (!c.cc && e.cc) c.cc = e.cc;
    });
  }
  function status(t) { $('#count').textContent = t; }
  function loadOpen(src, file, pri) {
    if (loaded[src]) return Promise.resolve();
    loaded[src] = 'loading';
    return fetch(BASE + file).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { add(parse(t, src, pri)); loaded[src] = true; })
      .catch(function () { loaded[src] = false; status('Could not load the ' + (LANG[src] || src) + ' list. Check your connection and reload.'); });
  }
  function loadMine() { mine.forEach(function (p) { add(p.items.map(function (x) { return { id: x.i || ('u:' + p.id + ':' + x.n.toLowerCase().replace(/[^a-z0-9]+/g, '')), name: x.n, cc: x.c || '', cat: x.g || 'Other', url: x.u, src: p.id, pri: 3 }; })); }); }

  /* ---------- the list ---------- */
  function playable(c) { return !prefs.secure || location.protocol !== 'https:' || c.urls.some(function (u) { return u.indexOf('http:') !== 0; }); }
  function bad(u) { var t = health[u]; return t && t > 0 && Date.now() - t < 3 * 864e5; }
  function filtered() {
    var q = $('#q').value.trim().toLowerCase(), userPl = prefs.pl && prefs.pl !== 'open';
    return order.filter(function (c) {
      if (!playable(c)) return false;
      if (prefs.hidebad && c.urls.every(bad) && !(cur && cur.id === c.id)) return false;
      if (prefs.fav && favs.indexOf(c.id) < 0) return false;
      if (userPl) { /* showing one of your own playlists: no language filter */ } else if (prefs.lang === 'prio') { if (c.pri > 2) return false; } else if (prefs.lang !== 'all') { var want = prefs.lang === 'nep' ? ['np', 'nep'] : [prefs.lang]; if (!want.some(function (s) { return c.srcs[s]; })) return false; }
      if (prefs.country && c.cc !== prefs.country) return false;
      if (prefs.cat && c.cat !== prefs.cat) return false;
      if (prefs.pl) { if (prefs.pl === 'open') { if (!OPEN.some(function (o) { return c.srcs[o[0]]; })) return false; } else if (!c.srcs[prefs.pl]) return false; }
      if (q && (c.name + ' ' + c.cat + ' ' + country(c.cc)).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) {
      var ba = a.urls.every(bad) ? 1 : 0, bb = b.urls.every(bad) ? 1 : 0;
      return (a.pri - b.pri) || (ba - bb) || (a.cc === 'np' ? 0 : 1) - (b.cc === 'np' ? 0 : 1) || a.name.localeCompare(b.name);
    });
  }
  var view = [];
  function fillSelects() {
    var cc = {}, cat = {}, o;
    order.forEach(function (c) { if (!playable(c)) return; cc[c.cc] = (cc[c.cc] || 0) + 1; cat[c.cat] = (cat[c.cat] || 0) + 1; });
    var ccs = Object.keys(cc).sort(function (a, b) { var pa = a === 'np' ? 0 : a === 'in' ? 1 : 2, pb = b === 'np' ? 0 : b === 'in' ? 1 : 2; return pa - pb || country(a).localeCompare(country(b)); });
    $('#cc').innerHTML = '<option value="">All countries</option>' + ccs.map(function (k) { return '<option value="' + esc(k) + '">' + esc(country(k)) + ' (' + cc[k] + ')</option>'; }).join('');
    $('#cat').innerHTML = '<option value="">All types</option>' + Object.keys(cat).sort().map(function (k) { return '<option value="' + esc(k) + '">' + esc(k) + ' (' + cat[k] + ')</option>'; }).join('');
    o = '<option value="">All playlists</option><option value="open">Open playlist (iptv-org)</option>' + mine.map(function (p) { return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>'; }).join('');
    $('#pl').innerHTML = o;
    $('#cc').value = prefs.country; $('#cat').value = prefs.cat; $('#pl').value = prefs.pl; $('#lang').value = prefs.lang; $('#sec').checked = prefs.secure; $('#fav').checked = prefs.fav; $('#hidebad').checked = prefs.hidebad;
    if ($('#cc').value !== prefs.country) prefs.country = ''; if ($('#cat').value !== prefs.cat) prefs.cat = ''; if ($('#pl').value !== prefs.pl) prefs.pl = '';
  }
  function row(c, i) {
    var st = c.urls.every(bad) ? '<i class="lt-bad" title="Did not play for you recently">⚠</i>' : c.urls.some(function (u) { return health[u] === -1; }) ? '<i class="lt-ok" title="Played for you before">●</i>' : c.urls.some(function (u) { return health[u] === -2; }) ? '<i class="lt-ok" title="The channel answered when checked: it should play">✓</i>' : '';
    return '<div class="lt-row' + (cur && cur.id === c.id ? ' is-on' : '') + '" role="listitem"><button type="button" class="lt-play" data-i="' + i + '"><span class="lt-badge">' + esc(c.name.charAt(0).toUpperCase()) + '</span><span class="lt-nm">' + esc(c.name) + st + '<small>' + esc(country(c.cc)) + ' · ' + esc(c.cat) + (c.geo ? ' · geo-blocked' : '') + '</small></span>' + (cur && cur.id === c.id && !$('#live').hidden ? '<span class="lt-eq" aria-hidden="true"><i></i><i></i><i></i></span>' : '') + '</button><button type="button" class="lt-fav" data-id="' + esc(c.id) + '" aria-label="Favourite" aria-pressed="' + (favs.indexOf(c.id) >= 0) + '">' + (favs.indexOf(c.id) >= 0 ? '★' : '☆') + '</button></div>';
  }
  function render(keep) {
    view = filtered(); if (!keep) shown = PAGE;
    $('#list').innerHTML = view.slice(0, shown).map(row).join('') || '<p class="thint">No channels match. Try another language, country or type, or clear the search.</p>';
    $('#more').hidden = shown >= view.length;
    var pend = OPEN.filter(function (o) { return loaded[o[0]] === 'loading'; }).length;
    status(view.length + ' channels' + (pend ? ' (more loading…)' : ''));
    curIdx = cur ? view.findIndex(function (c) { return c.id === cur.id; }) : -1;
  }
  function saveP() { T.store.set('live-prefs', prefs); }

  /* ---------- the player ---------- */
  var v = $('#v');
  function msg(t) { $('#vmsg').textContent = t; $('#vmsg').style.display = t ? 'flex' : 'none'; }
  function loadHls() {
    if (window.Hls) return Promise.resolve();
    if (hlsReady) return hlsReady;
    hlsReady = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '/vendor/hls.light.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
    return hlsReady;
  }
  function stop() { $('#live').hidden = true; clearTimeout(watchdog); if (hls) { try { hls.destroy(); } catch (e) { /* ignore */ } hls = null; } v.removeAttribute('src'); v.load(); }
  function mark(u, ok) { if (ok) health[u] = -1; else health[u] = Date.now(); var ks = Object.keys(health); if (ks.length > 600) delete health[ks[0]]; T.store.set('live-health', health); }
  function ordered(c) { return c.urls.slice().sort(function (a, b) { return ((health[a] === -1) ? 0 : 1) - ((health[b] === -1) ? 0 : 1) || (a.indexOf('http:') === 0 ? 1 : 0) - (b.indexOf('http:') === 0 ? 1 : 0) || (bad(a) ? 1 : 0) - (bad(b) ? 1 : 0); }); }
  function reasonFor(d) {
    var code = d.response && d.response.code, det = d.details || '';
    if (/manifestLoadError|levelLoadError/.test(det)) {
      if (code === 0 || code === undefined) return 'blocked: the channel’s server does not allow websites to play it';
      if (code === 404 || code === 410) return 'the stream address no longer exists (the channel is offline, or only works inside its home country)';
      if (code === 401 || code === 403) return 'the server refused access (it may only allow its home country, or apps)';
      if (code >= 500) return 'the channel’s server has an error';
    }
    if (/Timeout/i.test(det)) return 'the server did not answer in time';
    if (/frag|buffer|media/i.test(det)) return 'the stream starts but cannot be played here';
    return 'it could not be played';
  }
  function fin(list) {
    var rs = [], k; list.forEach(function (u) { if (why[u] && rs.indexOf(why[u]) < 0) rs.push(why[u]); });
    msg('“' + cur.name + '” cannot be played in the browser: ' + (rs[0] || 'it could not be played') + '. You can copy the link and open it in VLC or the Yogi TV app, or try the next channel.');
    $('#copy').hidden = false; $('#copy').dataset.link = list[0];
  }
  function attempt(list, k, token) {
    if (token !== tries) return;
    if (k >= list.length) { fin(list); return; }
    var u = list[k]; msg(k ? 'Trying another link…' : 'Loading ' + cur.name + '…'); stop();
    if (location.protocol === 'https:' && u.indexOf('http:') === 0) { why[u] = 'it is a plain “http” link, which a secure page is not allowed to open'; mark(u, false); return attempt(list, k + 1, token); }
    if (/youtube\.com|youtu\.be/i.test(u)) { msg('This channel is a YouTube link. Open it on YouTube: ' + u); return; }
    if (/\.mpd(\?|$)/i.test(u)) { why[u] = 'it is a DASH stream, which this simple player cannot open yet'; mark(u, false); return attempt(list, k + 1, token); }
    function failUrl(r) { if (token !== tries) return; clearTimeout(watchdog); why[u] = r + (meta[u] ? ' (it also asks for a header that only apps can send)' : ''); mark(u, false); attempt(list, k + 1, token); }
    function ok() { if (token !== tries) return; clearTimeout(watchdog); mark(u, true); msg(''); $('#copy').hidden = true; $('#live').hidden = false; render(true); }
    function useNative(prev) {
      if (token !== tries) return; var done = false; if (hls) { try { hls.destroy(); } catch (e) { /* ignore */ } hls = null; }
      clearTimeout(watchdog); watchdog = setTimeout(function () { if (!done) { done = true; failUrl(prev || 'it did not start in time'); } }, 10000);
      v.onplaying = function () { done = true; ok(); }; v.onerror = function () { if (!done) { done = true; failUrl(prev || 'the browser could not decode it'); } };
      v.src = u; v.play().catch(function () { /* waits for a tap */ });
    }
    var nativeOk = !!v.canPlayType('application/vnd.apple.mpegurl');
    if (/\.(mp4|webm|ogg|mp3|aac)(\?|$)/i.test(u)) return useNative(null);
    loadHls().then(function () {
      if (token !== tries) return;
      if (!window.Hls || !Hls.isSupported()) return useNative(null);
      var gone = false; v.onplaying = ok; v.onerror = null;
      hls = new Hls({ maxBufferLength: 20, enableWorker: true });
      watchdog = setTimeout(function () { if (gone || token !== tries) return; gone = true; if (nativeOk) useNative('the server did not answer in time'); else failUrl('the server did not answer in time'); }, 14000);
      hls.on(Hls.Events.ERROR, function (e, d) { if (!d.fatal || gone || token !== tries) return; gone = true; var r = reasonFor(d); if (nativeOk) useNative(r); else failUrl(r); });
      hls.on(Hls.Events.MANIFEST_PARSED, function () { v.play().catch(function () { msg('Tap the play button to start.'); }); });
      hls.loadSource(u); hls.attachMedia(v);
    }, function () { useNative('the video library could not be loaded'); });
  }
  function play(c) {
    if (cur && cur.id !== c.id) { T.store.set('live-prev', cur.id); }
    cur = c; tries++; T.store.set('live-last', c.id); $('#copy').hidden = true;
    $('#now').textContent = c.name; $('#star').textContent = favs.indexOf(c.id) >= 0 ? '★' : '☆'; $('#star').setAttribute('aria-pressed', String(favs.indexOf(c.id) >= 0));
    curIdx = view.findIndex(function (x) { return x.id === c.id; }); render(true); attempt(ordered(c), 0, tries);
    var stage = $('#stage'); if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start' });
  }
  function step(d) { if (!view.length) return; var i = curIdx < 0 ? (d > 0 ? 0 : view.length - 1) : (curIdx + d + view.length) % view.length; if (i >= shown) { shown = i + 1; } play(view[i]); }

  /* ask each listed channel once whether it answers; a channel that is blocked or gone is hidden or sent to the bottom */
  var checking = false;
  function check(limit, quiet) {
    if (checking) return; checking = true;
    var targets = view.slice(0, limit || 250), queue = targets.slice(), total = queue.length, done = 0, good = 0, badc = 0, running = 0, btn = $('#check');
    if (!total) { checking = false; return; }
    function fetchOk(u) { var ac = typeof AbortController !== 'undefined' ? new AbortController() : null, tm2 = ac && setTimeout(function () { ac.abort(); }, 7000); return fetch(u, { mode: 'cors', cache: 'no-store', signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(tm2); return r.ok; }, function () { clearTimeout(tm2); return false; }); }
    function next() {
      var c = queue.shift();
      if (!c) { if (--running === 0) finish(); return; }
      var us = ordered(c).filter(function (x) { return !(location.protocol === 'https:' && x.indexOf('http:') === 0) && !/\.mpd(\?|$)/i.test(x) && !/youtube|youtu\.be/i.test(x); }).slice(0, 3);
      function tick() { done++; if (!quiet) btn.textContent = 'Checking… ' + done + '/' + total; next(); }
      if (!us.length || us.some(function (x) { return health[x] === -1; })) { done++; if (!quiet) btn.textContent = 'Checking… ' + done + '/' + total; return next(); }
      (function one(i) {            // try the channel's links one by one; one answering link is enough
        if (i >= us.length) { us.forEach(function (x) { health[x] = Date.now(); }); badc++; return tick(); }
        fetchOk(us[i]).then(function (okk) { if (okk) { health[us[i]] = -2; good++; tick(); } else { health[us[i]] = Date.now(); one(i + 1); } });
      })(0);
    }
    function finish() { T.store.set('live-health', health); checking = false; btn.disabled = false; btn.textContent = 'Check which channels work'; render(true); if (quiet) return; status('Checked ' + total + ' channels: ' + good + ' should play, ' + badc + ' are blocked or offline' + (prefs.hidebad ? ' (now hidden).' : '.')); }
    if (!quiet) { btn.disabled = true; btn.textContent = 'Checking… 0/' + total; } for (var w = 0; w < 6; w++) { running++; next(); }
  }

  /* ---------- events ---------- */
  $('#list').addEventListener('click', function (e) {
    var p = e.target.closest('.lt-play'), f = e.target.closest('.lt-fav');
    if (p) play(view[+p.dataset.i]);
    else if (f) { var id = f.dataset.id, i = favs.indexOf(id); if (i >= 0) favs.splice(i, 1); else favs.push(id); T.store.set('live-favs', favs); render(true); if (cur && cur.id === id) $('#star').textContent = favs.indexOf(id) >= 0 ? '★' : '☆'; }
  });
  $('#star').addEventListener('click', function () { if (!cur) return; var i = favs.indexOf(cur.id); if (i >= 0) favs.splice(i, 1); else favs.push(cur.id); T.store.set('live-favs', favs); this.textContent = i >= 0 ? '☆' : '★'; this.setAttribute('aria-pressed', String(i < 0)); render(true); });
  $('#copy').addEventListener('click', function () { var l = this.dataset.link || ''; if (navigator.clipboard) navigator.clipboard.writeText(l).then(function () { $('#copy').textContent = 'Copied'; setTimeout(function () { $('#copy').textContent = 'Copy link'; }, 1500); }); else window.prompt('Copy this link', l); });
  $('#check').addEventListener('click', function () { check(250, false); });
  $('#prev').addEventListener('click', function () { step(-1); }); $('#next').addEventListener('click', function () { step(1); });
  $('#back').addEventListener('click', function () { var id = T.store.get('live-prev', null), c = id && chans[id]; if (c) play(c); });
  $('#more').addEventListener('click', function () { shown += PAGE; render(true); });
  var tm; $('#q').addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { render(); }, 120); });
  function pick(id, key) { $(id).addEventListener('change', function () { prefs[key] = this.value; saveP(); if (key === 'lang') ensureFor(prefs.lang).then(afterLoad); else render(); }); }
  pick('#lang', 'lang'); pick('#cc', 'country'); pick('#cat', 'cat'); pick('#pl', 'pl');
  $('#sec').addEventListener('change', function () { prefs.secure = this.checked; saveP(); fillSelects(); render(); });
  $('#fav').addEventListener('change', function () { prefs.fav = this.checked; saveP(); render(); });
  $('#hidebad').addEventListener('change', function () { prefs.hidebad = this.checked; saveP(); render(); });
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'PageDown' || e.key === 'ChannelDown' || ((e.key === 'ArrowDown') && e.target === v)) { e.preventDefault(); step(1); }
    else if (e.key === 'PageUp' || e.key === 'ChannelUp' || ((e.key === 'ArrowUp') && e.target === v)) { e.preventDefault(); step(-1); }
  });

  /* ---------- my playlists ---------- */
  function drawMine() {
    $('#mine').innerHTML = mine.length ? '<ul class="lt-mine">' + mine.map(function (p) { return '<li><b>' + esc(p.name) + '</b> · ' + p.items.length + ' channels <button type="button" class="tbtn" data-rm="' + esc(p.id) + '">Remove</button></li>'; }).join('') + '</ul>' : '';
  }
  function addPlaylist(text, name) {
    var items = parse(text, 'tmp', 3);
    if (!items.length) { $('#pmsg').textContent = 'No channels found. A playlist is a text file that starts with #EXTM3U and has links to streams.'; return; }
    if (items.length > 6000) { items = items.slice(0, 6000); }
    var p = { id: 'my' + T.uid(), name: (name || 'My playlist ' + (mine.length + 1)).slice(0, 40), items: items.map(function (e) { return { n: e.name, u: e.url, c: e.cc, g: e.cat, i: e.id.indexOf('u:') === 0 ? '' : e.id }; }) };
    mine.push(p); var s = JSON.stringify(mine);
    if (s.length > 4000000) { mine.pop(); $('#pmsg').textContent = 'That playlist is too big to keep in the browser. Try a smaller one.'; return; }
    T.store.set('live-mine', mine); add(items.map(function (e) { return { id: e.id.indexOf('u:tmp:') === 0 ? 'u:' + p.id + ':' + e.name.toLowerCase().replace(/[^a-z0-9]+/g, '') : e.id, name: e.name, cc: e.cc, cat: e.cat, url: e.url, src: p.id, pri: 3 }; }));
    $('#pmsg').textContent = 'Added “' + p.name + '” with ' + items.length + ' channels. Choose it under “Playlist”.'; drawMine(); fillSelects(); prefs.pl = p.id; prefs.lang = 'all'; $('#pl').value = p.id; $('#lang').value = 'all'; saveP(); render();
  }
  $('#gotext').addEventListener('click', function () { addPlaylist($('#ptext').value, $('#pname').value.trim()); });
  $('#pfile').addEventListener('change', function () { var f = this.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { addPlaylist(String(r.result), $('#pname').value.trim() || f.name.replace(/\.[^.]+$/, '')); }; r.readAsText(f); });
  $('#gourl').addEventListener('click', function () {
    var u = $('#purl').value.trim(); if (!/^https?:\/\//i.test(u)) { $('#pmsg').textContent = 'Paste a link that starts with https://'; return; }
    $('#pmsg').textContent = 'Loading…';
    fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { addPlaylist(t, $('#pname').value.trim() || u.replace(/^https?:\/\//, '').split('/')[0]); })
      .catch(function () { $('#pmsg').textContent = 'The site that holds this playlist does not let other websites read it. Download the file and use “choose a file” instead, or paste its text.'; });
  });
  $('#mine').addEventListener('click', function (e) {
    var b = e.target.closest('[data-rm]'); if (!b) return; var id = b.dataset.rm;
    mine = mine.filter(function (p) { return p.id !== id; }); T.store.set('live-mine', mine);
    order = order.filter(function (c) { if (c.srcs[id]) { delete c.srcs[id]; if (!Object.keys(c.srcs).length) { delete chans[c.id]; return false; } } return true; });
    if (prefs.pl === id) prefs.pl = ''; saveP(); drawMine(); fillSelects(); render();
  });

  /* keep the picture under the page header while the list scrolls */
  function pin() { var h = document.querySelector('.header'), pos = h ? getComputedStyle(h).position : ''; $('#stage').style.top = (pos === 'sticky' || pos === 'fixed' ? h.offsetHeight : 0) + 'px'; }
  pin(); window.addEventListener('resize', pin);

  /* ---------- start ---------- */
  function ensureFor(l) {
    var want = l === 'eng' || l === 'all' || l === 'prio' ? OPEN : OPEN.filter(function (o) { return (l === 'nep' && (o[0] === 'np' || o[0] === 'nep')) || o[0] === l; });
    return Promise.all(want.map(function (o) { return loadOpen(o[0], o[1], o[2]); }));
  }
  function afterLoad() { fillSelects(); render(); }
  drawMine(); loadMine();
  var first = OPEN.slice(0, 3).map(function (o) { return loadOpen(o[0], o[1], o[2]); });
  render(); status('Loading Nepali and Hindi channels…');
  Promise.all(first).then(function () {
    afterLoad();
    var c = last && chans[last]; if (c) { cur = c; $('#now').textContent = c.name; msg('Press play, or pick a channel, to continue with ' + c.name + '.'); $('#star').textContent = favs.indexOf(c.id) >= 0 ? '★' : '☆'; render(true); }
    if (T.store.get('live-auto', '') !== T.key()) { T.store.set('live-auto', T.key()); setTimeout(function () { check(60, true); }, 800); }   // once a day, quietly test the top of the list
    return loadOpen('eng', OPEN[3][1], 2);
  }).then(afterLoad);
})();
