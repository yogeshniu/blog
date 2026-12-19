/* Radio: Nepali, Indian and English stations from the open Radio Browser directory (radio-browser.info), with a light player.
 * Nothing is hosted or proxied here: the page reads the public station list and plays each station straight from its own server. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  var HOSTS = ['https://de1.api.radio-browser.info', 'https://de2.api.radio-browser.info', 'https://fi1.api.radio-browser.info'], host = null;
  var SRC = [['np', '/json/stations/bycountrycodeexact/NP?hidebroken=true&order=clickcount&reverse=true', 0], ['nep', '/json/stations/bylanguageexact/nepali?hidebroken=true&order=clickcount&reverse=true&limit=200', 0],
    ['hin', '/json/stations/bylanguageexact/hindi?hidebroken=true&order=clickcount&reverse=true&limit=300', 1], ['in', '/json/stations/bycountrycodeexact/IN?hidebroken=true&order=clickcount&reverse=true&limit=300', 1],
    ['eng', '/json/stations/bylanguageexact/english?hidebroken=true&order=clickcount&reverse=true&limit=400', 2]];
  var LANGNAME = { np: 'Nepal', nep: 'Nepali', hin: 'Hindi', 'in': 'India', eng: 'English' };
  var st = {}, order = [], loaded = {}, shown = 0, PAGE = 100, cur = null, view = [], curIdx = -1, hls = null, tries = 0, watchdog = null, hlsReady = null, sleepAt = 0, sleepTimer = null;
  var prefs = T.store.get('radio-prefs', { lang: 'prio', country: '', tag: '', secure: true, fav: false, hidebad: true });
  var favs = T.store.get('radio-favs', []), health = T.store.get('radio-health', {}), last = T.store.get('radio-last', null);
  var names = (typeof Intl !== 'undefined' && Intl.DisplayNames) ? new Intl.DisplayNames(['en'], { type: 'region' }) : null;
  function country(cc) { if (!cc) return 'Unknown'; try { return (names && names.of(cc.toUpperCase())) || cc.toUpperCase(); } catch (e) { return cc.toUpperCase(); } }
  root.innerHTML = '<div class="lt"><div class="lt-left"><div class="rd-stage" id="stage"><span class="lt-live" id="live" hidden><i></i>ON AIR</span><div class="rd-badge" id="bd">📻</div><div class="rd-name" id="rname">Pick a station</div><div class="rd-sub" id="rsub">Nepal, India and English stations</div><div class="rd-eq" id="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="lt-msg rd-msg" id="vmsg" style="display:none"></div></div>' +
    '<audio id="a" controls preload="none"></audio>' +
    '<div class="lt-now"><span class="lt-nowtxt"><small>NOW PLAYING</small><b id="now">No station yet</b></span><span class="lt-btns"><button type="button" class="tbtn" id="prev" aria-label="Previous station">▲ Prev</button><button type="button" class="tbtn" id="next" aria-label="Next station">▼ Next</button><button type="button" class="tbtn" id="back" aria-label="Last station">↺ Last</button><button type="button" class="tbtn" id="star" aria-label="Favourite" aria-pressed="false">☆</button></span></div>' +
    '<div class="lt-opts"><label>Sleep timer <select class="tinput rd-sleep" id="sleep" aria-label="Sleep timer"><option value="0">Off</option><option value="15">15 min</option><option value="30">30 min</option><option value="45">45 min</option><option value="60">1 hour</option><option value="90">1.5 hours</option></select></label><span class="thint" id="sleeplbl"></span></div>' +
    '</div><div class="lt-right"><div class="lt-filters"><input class="tinput" id="q" type="search" placeholder="Search stations" aria-label="Search stations" autocomplete="off">' +
    '<select class="tinput" id="lang" aria-label="Language"><option value="prio">Nepal, India, English first</option><option value="nep">Nepali</option><option value="hin">Hindi and India</option><option value="eng">English</option><option value="all">All</option></select>' +
    '<select class="tinput" id="cc" aria-label="Country"></select><select class="tinput" id="tag" aria-label="Type"></select></div>' +
    '<div class="lt-opts"><label><input type="checkbox" id="sec"> Only links that can play here</label><label><input type="checkbox" id="hidebad"> Hide stations that did not work</label><label><input type="checkbox" id="fav"> ★ Favourites only</label><span id="count" class="thint"></span></div>' +
    '<div class="lt-list" id="list" role="list"></div><p><button type="button" class="tbtn" id="more" hidden>Show more stations</button></p><p class="thint"><a href="/liveTV/">📺 Looking for TV? Open Live TV</a></p></div>' +
    '<div class="lt-disc"><b>Disclaimer</b><p>The stations listed here come from the open <a href="https://www.radio-browser.info/" rel="noopener">Radio Browser</a> directory, which anyone can add to. This site does not host, copy, change or control any stream, and cannot promise that a station is working, legal in your country, or still on air. What you choose to listen to is your own responsibility.</p><p class="thint">Some stations may not play in a browser (they may be offline, blocked in your area, or plain “http” links that a secure page cannot open).</p></div></div>';
  var a = $('#a');

  /* ---------- the station list ---------- */
  function api(path) {
    var list = host ? [host].concat(HOSTS.filter(function (h) { return h !== host; })) : HOSTS.slice();
    return (function tryNext(i) {
      if (i >= list.length) return Promise.reject(new Error('no server'));
      var ac = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = ac && setTimeout(function () { ac.abort(); }, 15000);
      return fetch(list[i] + path, { signal: ac ? ac.signal : undefined }).then(function (r) { clearTimeout(tm); if (!r.ok) throw new Error(r.status); host = list[i]; return r.json(); }, function () { clearTimeout(tm); return tryNext(i + 1); });
    })(0);
  }
  function add(rows, src, pri) {
    rows.forEach(function (r) {
      var u = (r.url_resolved || r.url || '').trim(); if (!u || !r.name) return;
      var s = st[r.stationuuid];
      if (!s) { s = st[r.stationuuid] = { id: r.stationuuid, name: r.name.replace(/\s+/g, ' ').trim(), cc: (r.countrycode || '').toLowerCase(), url: u, url0: (r.url || '').trim(), tags: (r.tags || '').toLowerCase().split(',').map(function (x) { return x.trim(); }).filter(Boolean), codec: r.codec || '', br: r.bitrate || 0, hls: !!r.hls, pri: pri, clicks: r.clickcount || 0, srcs: {} }; order.push(s); }
      s.srcs[src] = 1; if (pri < s.pri) s.pri = pri;
    });
  }
  function loadSrc(x) {
    if (loaded[x[0]]) return Promise.resolve(); loaded[x[0]] = 'loading';
    return api(x[1]).then(function (rows) { add(rows, x[0], x[2]); loaded[x[0]] = true; }).catch(function () { loaded[x[0]] = false; status('Could not load the ' + LANGNAME[x[0]] + ' stations. Check your connection and reload.'); });
  }
  function status(t) { $('#count').textContent = t; }
  function secureOk(s) { return !prefs.secure || location.protocol !== 'https:' || /^https:/i.test(s.url) || /^https:/i.test(s.url0); }
  function bad(s) { var t = health[s.id]; return t > 0 && Date.now() - t < 3 * 864e5; }
  function filtered() {
    var q = $('#q').value.trim().toLowerCase();
    return order.filter(function (s) {
      if (!secureOk(s)) return false;
      if (prefs.hidebad && bad(s) && !(cur && cur.id === s.id)) return false;
      if (prefs.fav && favs.indexOf(s.id) < 0) return false;
      if (prefs.lang === 'prio') { if (s.pri > 2) return false; } else if (prefs.lang === 'nep') { if (!(s.srcs.np || s.srcs.nep)) return false; } else if (prefs.lang === 'hin') { if (!(s.srcs.hin || s.srcs['in'])) return false; } else if (prefs.lang === 'eng') { if (!s.srcs.eng) return false; }
      if (prefs.country && s.cc !== prefs.country) return false;
      if (prefs.tag && s.tags.indexOf(prefs.tag) < 0) return false;
      if (q && (s.name + ' ' + s.tags.join(' ') + ' ' + country(s.cc)).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (x, y) { return (x.pri - y.pri) || (y.cc === 'np' ? 1 : 0) - (x.cc === 'np' ? 1 : 0) || (y.clicks - x.clicks); });
  }
  var JUNK = { nepal: 1, np: 1, india: 1, 'in': 1, 'rest-asia': 1, radio: 1, fm: 1, online: 1, 'live': 1, 'internet radio': 1 };
  function fillSelects() {
    var cc = {}, tg = {};
    order.forEach(function (s) { if (!secureOk(s)) return; cc[s.cc] = (cc[s.cc] || 0) + 1; s.tags.forEach(function (t) { if (!JUNK[t] && t.length > 2 && t.length < 24) tg[t] = (tg[t] || 0) + 1; }); });
    var ccs = Object.keys(cc).sort(function (x, y) { var px = x === 'np' ? 0 : x === 'in' ? 1 : 2, py = y === 'np' ? 0 : y === 'in' ? 1 : 2; return px - py || country(x).localeCompare(country(y)); });
    $('#cc').innerHTML = '<option value="">All countries</option>' + ccs.map(function (k) { return '<option value="' + esc(k) + '">' + esc(country(k)) + ' (' + cc[k] + ')</option>'; }).join('');
    var tags = Object.keys(tg).sort(function (x, y) { return tg[y] - tg[x]; }).slice(0, 40).sort();
    $('#tag').innerHTML = '<option value="">All types</option>' + tags.map(function (k) { return '<option value="' + esc(k) + '">' + esc(k.charAt(0).toUpperCase() + k.slice(1)) + ' (' + tg[k] + ')</option>'; }).join('');
    $('#cc').value = prefs.country; $('#tag').value = prefs.tag; $('#lang').value = prefs.lang; $('#sec').checked = prefs.secure; $('#fav').checked = prefs.fav; $('#hidebad').checked = prefs.hidebad;
    if ($('#cc').value !== prefs.country) prefs.country = ''; if ($('#tag').value !== prefs.tag) prefs.tag = '';
  }
  function row(s, i) {
    var mark = bad(s) ? '<i class="lt-bad" title="Did not play for you recently">⚠</i>' : health[s.id] === -1 ? '<i class="lt-ok" title="Played for you before">●</i>' : '';
    var on = cur && cur.id === s.id, eq = on && !$('#live').hidden ? '<span class="lt-eq" aria-hidden="true"><i></i><i></i><i></i></span>' : '';
    return '<div class="lt-row' + (on ? ' is-on' : '') + '" role="listitem"><button type="button" class="lt-play" data-i="' + i + '"><span class="lt-badge">' + esc(s.name.charAt(0).toUpperCase()) + '</span><span class="lt-nm">' + esc(s.name) + mark + '<small>' + esc(country(s.cc)) + (s.tags[0] && !JUNK[s.tags[0]] ? ' · ' + esc(s.tags[0]) : '') + (s.br ? ' · ' + s.br + ' kbps' : '') + '</small></span>' + eq + '</button><button type="button" class="lt-fav" data-id="' + esc(s.id) + '" aria-label="Favourite" aria-pressed="' + (favs.indexOf(s.id) >= 0) + '">' + (favs.indexOf(s.id) >= 0 ? '★' : '☆') + '</button></div>';
  }
  function render(keep) {
    view = filtered(); if (!keep) shown = PAGE;
    $('#list').innerHTML = view.slice(0, shown).map(row).join('') || '<p class="thint">No stations match. Try another language, country or type, or clear the search.</p>';
    $('#more').hidden = shown >= view.length;
    var pend = SRC.filter(function (x) { return loaded[x[0]] === 'loading'; }).length;
    status(view.length + ' stations' + (pend ? ' (more loading…)' : '')); curIdx = cur ? view.findIndex(function (s) { return s.id === cur.id; }) : -1;
  }
  function saveP() { T.store.set('radio-prefs', prefs); }

  /* ---------- the player ---------- */
  function msg(t) { var m = $('#vmsg'); m.textContent = t; m.style.display = t ? 'flex' : 'none'; }
  function loadHls() { if (window.Hls) return Promise.resolve(); if (hlsReady) return hlsReady; hlsReady = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '/vendor/hls.light.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); return hlsReady; }
  function stopAudio() { clearTimeout(watchdog); if (hls) { try { hls.destroy(); } catch (e) { /* ignore */ } hls = null; } a.removeAttribute('src'); a.load(); $('#live').hidden = true; $('#eq').classList.remove('on'); }
  function mark(id, ok) { if (ok) health[id] = -1; else health[id] = Date.now(); var ks = Object.keys(health); if (ks.length > 500) delete health[ks[0]]; T.store.set('radio-health', health); }
  function attempt(list, k, token) {
    if (token !== tries) return;
    if (k >= list.length) { mark(cur.id, false); stopAudio(); msg('“' + cur.name + '” cannot be played in the browser (it may be off the air, blocked in your area, or a plain “http” link). Try the next station.'); render(true); return; }
    var u = list[k]; stopAudio(); msg(k ? 'Trying another link…' : 'Connecting to ' + cur.name + '…');
    function fail() { if (token !== tries) return; clearTimeout(watchdog); attempt(list, k + 1, token); }
    function ok() { if (token !== tries) return; clearTimeout(watchdog); mark(cur.id, true); msg(''); $('#live').hidden = false; $('#eq').classList.add('on'); render(true); }
    watchdog = setTimeout(fail, 14000); a.onplaying = ok; a.onerror = function () { if (!hls) fail(); };
    if (cur.hls || /\.m3u8?(\?|$)/i.test(u)) {
      loadHls().then(function () { if (token !== tries) return; if (!window.Hls || !Hls.isSupported()) { a.src = u; a.play().catch(function () { /* tap */ }); return; } hls = new Hls({ enableWorker: true }); hls.on(Hls.Events.ERROR, function (e, d) { if (d.fatal) fail(); }); hls.on(Hls.Events.MANIFEST_PARSED, function () { a.play().catch(function () { msg('Tap play to start.'); }); }); hls.loadSource(u); hls.attachMedia(a); }, fail);
    } else { a.src = u; var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') msg('Tap the play button to start.'); }); }
  }
  function links(s) { var out = []; [s.url, s.url0].forEach(function (u) { if (u && out.indexOf(u) < 0 && !(location.protocol === 'https:' && /^http:/i.test(u))) out.push(u); }); return out; }
  function play(s) {
    if (cur && cur.id !== s.id) T.store.set('radio-prev', cur.id);
    cur = s; tries++; T.store.set('radio-last', s.id);
    $('#now').textContent = s.name; $('#rname').textContent = s.name; $('#bd').textContent = s.name.charAt(0).toUpperCase(); $('#rsub').textContent = country(s.cc) + (s.tags[0] && !JUNK[s.tags[0]] ? ' · ' + s.tags[0] : '') + (s.br ? ' · ' + s.br + ' kbps ' + s.codec : '');
    $('#star').textContent = favs.indexOf(s.id) >= 0 ? '★' : '☆'; $('#star').setAttribute('aria-pressed', String(favs.indexOf(s.id) >= 0));
    curIdx = view.findIndex(function (x) { return x.id === s.id; }); render(true);
    var l = links(s); if (!l.length) { attempt([], 0, tries); return; } attempt(l, 0, tries);
    if (host) fetch(host + '/json/url/' + encodeURIComponent(s.id)).catch(function () { /* the directory asks apps to count a play; fine if it fails */ });
    if ('mediaSession' in navigator) { try { navigator.mediaSession.metadata = new MediaMetadata({ title: s.name, artist: country(s.cc) + ' · Radio' }); navigator.mediaSession.setActionHandler('nexttrack', function () { step(1); }); navigator.mediaSession.setActionHandler('previoustrack', function () { step(-1); }); } catch (e) { /* ignore */ } }
  }
  function step(d) { if (!view.length) return; var i = curIdx < 0 ? (d > 0 ? 0 : view.length - 1) : (curIdx + d + view.length) % view.length; if (i >= shown) shown = i + 1; play(view[i]); }

  /* ---------- events ---------- */
  $('#list').addEventListener('click', function (e) {
    var p = e.target.closest('.lt-play'), f = e.target.closest('.lt-fav');
    if (p) play(view[+p.dataset.i]);
    else if (f) { var id = f.dataset.id, i = favs.indexOf(id); if (i >= 0) favs.splice(i, 1); else favs.push(id); T.store.set('radio-favs', favs); render(true); if (cur && cur.id === id) $('#star').textContent = favs.indexOf(id) >= 0 ? '★' : '☆'; }
  });
  $('#star').addEventListener('click', function () { if (!cur) return; var i = favs.indexOf(cur.id); if (i >= 0) favs.splice(i, 1); else favs.push(cur.id); T.store.set('radio-favs', favs); this.textContent = i >= 0 ? '☆' : '★'; this.setAttribute('aria-pressed', String(i < 0)); render(true); });
  $('#prev').addEventListener('click', function () { step(-1); }); $('#next').addEventListener('click', function () { step(1); });
  $('#back').addEventListener('click', function () { var id = T.store.get('radio-prev', null), s = id && st[id]; if (s) play(s); });
  $('#more').addEventListener('click', function () { shown += PAGE; render(true); });
  var tm; $('#q').addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { render(); }, 120); });
  function pick(id, key) { $(id).addEventListener('change', function () { prefs[key] = this.value; saveP(); render(); }); }
  pick('#lang', 'lang'); pick('#cc', 'country'); pick('#tag', 'tag');
  $('#sec').addEventListener('change', function () { prefs.secure = this.checked; saveP(); fillSelects(); render(); });
  $('#hidebad').addEventListener('change', function () { prefs.hidebad = this.checked; saveP(); render(); });
  $('#fav').addEventListener('change', function () { prefs.fav = this.checked; saveP(); render(); });
  a.addEventListener('pause', function () { $('#eq').classList.remove('on'); }); a.addEventListener('playing', function () { $('#eq').classList.add('on'); });
  $('#sleep').addEventListener('change', function () {
    clearInterval(sleepTimer); var mins = +this.value; if (!mins) { $('#sleeplbl').textContent = ''; return; }
    sleepAt = Date.now() + mins * 60000;
    sleepTimer = setInterval(function () { var left = sleepAt - Date.now(); if (left <= 0) { clearInterval(sleepTimer); a.pause(); $('#sleep').value = '0'; $('#sleeplbl').textContent = 'Stopped by the sleep timer.'; return; } $('#sleeplbl').textContent = 'Stops in ' + Math.floor(left / 60000) + ':' + ('0' + Math.floor(left / 1000) % 60).slice(-2); }, 1000);
  });
  document.addEventListener('keydown', function (e) {
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'PageDown' || e.key === 'MediaTrackNext') { e.preventDefault(); step(1); } else if (e.key === 'PageUp' || e.key === 'MediaTrackPrevious') { e.preventDefault(); step(-1); }
  });
  function pin() { var h = document.querySelector('.header'), pos = h ? getComputedStyle(h).position : ''; $('.lt-left').style.top = (pos === 'sticky' || pos === 'fixed' ? h.offsetHeight : 0) + 'px'; }
  pin(); window.addEventListener('resize', pin);

  /* ---------- start ---------- */
  function afterLoad() { fillSelects(); render(); }
  render(); status('Loading Nepali and Indian stations…');
  Promise.all([loadSrc(SRC[0]), loadSrc(SRC[1])]).then(function () {
    afterLoad();
    var s = last && st[last]; if (s) { cur = s; $('#now').textContent = s.name; $('#rname').textContent = s.name; $('#bd').textContent = s.name.charAt(0).toUpperCase(); $('#rsub').textContent = country(s.cc) + ' · press play, or pick a station'; render(true); }
    return Promise.all([loadSrc(SRC[2]), loadSrc(SRC[3])]);
  }).then(function () { afterLoad(); return loadSrc(SRC[4]); }).then(afterLoad);
})();
