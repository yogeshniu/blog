/* Time zones and Unix time: what time is it there, a meeting time for several countries, and timestamps to dates. Runs in your browser. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  var ZONES = [['Asia/Kathmandu', 'Nepal'], ['Asia/Kolkata', 'India'], ['Asia/Dhaka', 'Bangladesh'], ['Asia/Karachi', 'Pakistan'], ['Asia/Dubai', 'UAE'], ['Asia/Qatar', 'Qatar'], ['Asia/Riyadh', 'Saudi Arabia'], ['Asia/Kuala_Lumpur', 'Malaysia'], ['Asia/Singapore', 'Singapore'], ['Asia/Hong_Kong', 'Hong Kong'], ['Asia/Shanghai', 'China'], ['Asia/Tokyo', 'Japan'], ['Asia/Seoul', 'South Korea'], ['Australia/Sydney', 'Sydney'], ['Pacific/Auckland', 'New Zealand'], ['Europe/London', 'United Kingdom'], ['Europe/Berlin', 'Germany and central Europe'], ['Europe/Moscow', 'Russia (Moscow)'], ['Africa/Cairo', 'Egypt'], ['Africa/Johannesburg', 'South Africa'], ['America/New_York', 'USA East'], ['America/Chicago', 'USA Central'], ['America/Denver', 'USA Mountain'], ['America/Los_Angeles', 'USA West'], ['America/Toronto', 'Canada East'], ['America/Sao_Paulo', 'Brazil'], ['UTC', 'UTC (universal time)']];
  var DEF = { 'Asia/Kathmandu': 1, 'Asia/Kolkata': 1, 'UTC': 1, 'Asia/Dubai': 1, 'Europe/London': 1, 'America/New_York': 1, 'Australia/Sydney': 1 };
  var fmtCache = {};
  function fmt(zone) { return fmtCache[zone] || (fmtCache[zone] = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })); }
  function parts(ms, zone) { var o = {}; fmt(zone).formatToParts(new Date(ms)).forEach(function (p) { if (p.type !== 'literal') o[p.type] = +p.value; }); return o; }
  function offsetMin(ms, zone) { var p = parts(ms, zone); return (Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000; }
  function zonedToUtc(y, mo, d, h, mi, s, zone) {
    // Try the offsets in force a day before and a day after. A time that happens twice takes the earlier moment;
    // a time that does not exist (clocks jump forward) uses the offset from before the jump, so it lands an hour later.
    var want = Date.UTC(y, mo - 1, d, h, mi, s), o1 = offsetMin(want - 86400000, zone), o2 = offsetMin(want + 86400000, zone), cands = [], offs = o1 === o2 ? [o1] : [o1, o2];
    offs.forEach(function (o) { var u = want - o * 60000; if (offsetMin(u, zone) === o) cands.push(u); });
    if (cands.length) return Math.min.apply(null, cands);
    return want - o1 * 60000;
  }
  function offStr(m) { var s = m < 0 ? '−' : '+', a = Math.abs(m); return 'UTC' + s + String(Math.floor(a / 60)).padStart(2, '0') + ':' + String(a % 60).padStart(2, '0'); }
  function p2(n) { return String(n).padStart(2, '0'); }
  function show(ms, zone) { var p = parts(ms, zone); return p.year + '-' + p2(p.month) + '-' + p2(p.day) + ' ' + p2(p.hour) + ':' + p2(p.minute) + ':' + p2(p.second); }
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  function dow(ms, zone) { var p = parts(ms, zone); return DAYS[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()]; }
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs"><button type="button" class="tg-chip" data-m="zones" aria-pressed="true">Compare places</button><button type="button" class="tg-chip" data-m="epoch" aria-pressed="false">Unix timestamp</button></div><div id="inp"></div></div><div id="out"></div>';
  var mode = 'zones';
  function zoneOpts(sel) { return ZONES.map(function (z) { return '<option value="' + z[0] + '"' + (z[0] === sel ? ' selected' : '') + '>' + z[1] + '</option>'; }).join(''); }
  function nowIn(zone) { return show(Date.now(), zone).slice(0, 16).replace(' ', 'T'); }
  var INP = {
    zones: function () { return '<div class="tgrid tgrid--wide"><label class="tfield">Date and time<input class="tinput" id="dt" type="datetime-local" step="60" value="' + nowIn('Asia/Kathmandu') + '"></label><label class="tfield">This time is in<select class="tinput" id="src">' + zoneOpts('Asia/Kathmandu') + '</select></label></div><p><button type="button" class="tbtn" id="now">Use the time now</button></p><div class="tx-row" id="tz">' + ZONES.map(function (z) { return '<label><input type="checkbox" data-z="' + z[0] + '"' + (DEF[z[0]] ? ' checked' : '') + '> ' + z[1] + '</label>'; }).join('') + '</div>'; },
    epoch: function () { return '<div class="tgrid tgrid--wide"><label class="tfield">Unix timestamp (seconds or milliseconds)<input class="tinput" id="ts" value="' + Math.floor(Date.now() / 1000) + '" spellcheck="false" autocomplete="off"></label><label class="tfield">Show it in<select class="tinput" id="src">' + zoneOpts('Asia/Kathmandu') + '</select></label></div><p><button type="button" class="tbtn" id="now">Use the time now</button></p><p class="thint">Unix time counts the seconds since 1 January 1970, 00:00 UTC. A 13-digit number is in milliseconds.</p>'; }
  };
  function doZones() {
    var v = $('#dt').value, src = $('#src').value; if (!v) { $('#out').innerHTML = '<div class="tcard"><p>Choose a date and time.</p></div>'; return; }
    var m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)(?::(\d\d))?$/.exec(v); var ms = zonedToUtc(+m[1], +m[2], +m[3], +m[4], +m[5], +(m[6] || 0), src), sp = parts(ms, src);
    var sdate = Date.UTC(sp.year, sp.month - 1, sp.day), zs = [].slice.call(document.querySelectorAll('#tz input:checked')).map(function (c) { return c.dataset.z; });
    if (src !== 'UTC' && zs.indexOf('UTC') < 0 && zs.length === 0) zs = ['UTC'];
    var rows = zs.map(function (z) { var p = parts(ms, z), dd = Math.round((Date.UTC(p.year, p.month - 1, p.day) - sdate) / 86400000), name = ZONES.filter(function (q) { return q[0] === z; })[0][1], ok = p.hour >= 9 && p.hour < 18;
      return '<tr><td><b>' + esc(name) + '</b><br><span class="thint">' + z + '</span></td><td style="font-family:ui-monospace,Consolas,monospace">' + dow(ms, z) + ' ' + show(ms, z) + '</td><td>' + offStr(offsetMin(ms, z)) + '</td><td>' + (dd === 0 ? 'same day' : dd > 0 ? '+' + dd + ' day' : dd + ' day') + '</td><td>' + (ok ? '<span style="color:#15803d">office hours</span>' : p.hour >= 22 || p.hour < 6 ? '<span style="color:#b91c1c">night</span>' : 'early or late') + '</td></tr>'; }).join('');
    $('#out').innerHTML = '<div class="tcard"><table class="hl-table"><thead><tr><th>Place</th><th>Local time</th><th>Offset</th><th>Day</th><th>Good for a call?</th></tr></thead><tbody>' + rows + '</tbody></table><p class="thint">Unix timestamp of this moment: <b>' + Math.floor(ms / 1000) + '</b> · UTC: ' + new Date(ms).toISOString().replace('T', ' ').slice(0, 19) + '. Daylight saving is handled for each place on that date. If you choose a time that does not exist (clocks jumping forward) the clock before the jump is used, and a time that happens twice (clocks going back) means the first one.</p></div>';
  }
  function doEpoch() {
    var raw = $('#ts').value.trim().replace(/[\s,_]/g, ''), src = $('#src').value;
    if (!/^-?\d+(\.\d+)?$/.test(raw)) { $('#out').innerHTML = '<div class="tcard"><p>⚠ Type a number, for example 1767225600 or 1767225600000.</p></div>'; return; }
    var num = parseFloat(raw), ms = Math.abs(num) >= 1e11 ? num : num * 1000;
    if (!isFinite(ms) || Math.abs(ms) > 8.64e15) { $('#out').innerHTML = '<div class="tcard"><p>⚠ That number is outside the dates a browser can show.</p></div>'; return; }
    $('#out').innerHTML = '<div class="tcard"><div class="hl-tiles"><div><span>Read as</span><b>' + (Math.abs(num) >= 1e11 ? 'milliseconds' : 'seconds') + '</b></div><div><span>UTC</span><b>' + new Date(ms).toISOString().replace('T', ' ').slice(0, 19) + '</b></div><div><span>' + esc(ZONES.filter(function (q) { return q[0] === src; })[0][1]) + '</span><b>' + dow(ms, src) + ' ' + show(ms, src) + '</b></div><div><span>Offset</span><b>' + offStr(offsetMin(ms, src)) + '</b></div><div><span>Seconds</span><b>' + Math.floor(ms / 1000) + '</b></div><div><span>Milliseconds</span><b>' + Math.floor(ms) + '</b></div></div></div>';
  }
  function run() { try { mode === 'zones' ? doZones() : doEpoch(); } catch (e) { $('#out').innerHTML = '<div class="tcard"><p>⚠ ' + esc(e.message) + '</p></div>'; } }
  function setMode(m) { mode = m; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); }); $('#inp').innerHTML = INP[m](); run(); }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  root.addEventListener('input', run); root.addEventListener('change', run);
  root.addEventListener('click', function (e) { if (e.target.id === 'now') { if (mode === 'zones') $('#dt').value = nowIn($('#src').value); else $('#ts').value = Math.floor(Date.now() / 1000); run(); } });
  setMode('zones');
})();
