/* Coordinate converter: a quick tab for one point (two values in, every system out) and a file tab for Civil 3D, GIS and Google Earth. */
(function () {
  var root = T.root, esc = T.esc;
  var SYS = [['ll', 'Latitude and longitude (WGS84)'], ['u44', 'UTM zone 44N'], ['u45', 'UTM zone 45N'], ['m81', 'Nepal MUTM 81°'], ['m84', 'Nepal MUTM 84°'], ['m87', 'Nepal MUTM 87°']];
  var saved = T.store.get('coordconv', null) || {};
  var v = { sys: saved.sys || 'm84', a: saved.a === undefined ? '629500' : saved.a, b: saved.b === undefined ? '3064200' : saved.b, ord: saved.ord || 'auto', tab: saved.tab || 'quick' };
  function keep() { T.store.set('coordconv', v); }

  root.innerHTML = '<div class="g-row" role="tablist" aria-label="Converter" style="justify-content:flex-start;margin-bottom:14px">' +
    '<button type="button" class="tbtn" role="tab" data-tab="quick">Quick convert: one point</button>' +
    '<button type="button" class="tbtn" role="tab" data-tab="files">Files: Civil 3D, GIS, Google Earth</button></div>' +
    '<div id="cc-quick"></div><div id="cc-files" hidden></div>';
  var quick = root.querySelector('#cc-quick'), files = root.querySelector('#cc-files');
  window.COORD_FILES(files);

  /* a latitude or longitude written as 27.69, 27°41'24"N or 27 41 24 N */
  function angle(text) {
    var s = String(text).trim().toUpperCase(), sign = /[SW]/.test(s) || /^-/.test(s) ? -1 : 1, p = s.replace(/[NSEW]/g, ' ').replace(/[°'"′″:]/g, ' ').replace(/^-/, '').trim().split(/\s+/).map(Number);
    if (!s || p.length > 3 || !p.every(isFinite)) return NaN;
    return sign * (p[0] + (p[1] || 0) / 60 + (p[2] || 0) / 3600);
  }
  function grid(sys, lat, lon) { return sys.charAt(0) === 'u' ? GEO.utm(lat, lon, +sys.slice(1)) : GEO.mutm(lat, lon, +sys.slice(1)); }
  function toLatLon(sys, e, n) {
    var lon0 = sys.charAt(0) === 'u' ? +sys.slice(1) * 6 - 183 : +sys.slice(1), lat = n / 110700, lon = lon0, i, p;
    for (i = 0; i < 40; i++) {
      p = grid(sys, lat, lon); if (!p) throw new Error('This point is outside Nepal for MUTM. Check the system, and that East and North are not swapped.');
      var de = e - p.e, dn = n - p.n;
      if (Math.abs(de) < 0.0005 && Math.abs(dn) < 0.0005) return [lat, lon];
      lat += dn / 110900; lon += de / (111320 * Math.cos(lat * Math.PI / 180));
    }
    throw new Error('This point could not be converted. Check the values and the system.');
  }
  function f(x, d) { return Number(x).toFixed(d); }
  function show() {
    var out = quick.querySelector('#cc-out'), a = v.a, b = v.b, msg = [];
    try {
      var A, B, lat, lon, first = '', second = '';
      if (v.sys === 'll') {
        A = angle(a); B = angle(b);
        if (!isFinite(A) || !isFinite(B)) throw new Error('Write each value as a number such as 27.69, or as degrees like 27°41\'24"N.');
        var swap = v.ord === 'ne' ? false : v.ord === 'en' ? true : (Math.abs(A) > 60 && Math.abs(B) < 40) || /[EW]\s*$/i.test(String(a).trim()) && /[NS]\s*$/i.test(String(b).trim());
        lat = swap ? B : A; lon = swap ? A : B;
        if (Math.abs(lat) > 90 || Math.abs(lon) > 180) throw new Error('Latitude must be within 90 and longitude within 180. The values may be the wrong way round.');
        if (swap) msg.push('Read as longitude first, then latitude.');
      } else {
        A = Number(String(a).replace(/,/g, '')); B = Number(String(b).replace(/,/g, ''));
        if (!isFinite(A) || !isFinite(B) || String(a).trim() === '' || String(b).trim() === '') throw new Error('Enter two numbers: the easting and the northing, in metres.');
        var north_first = v.ord === 'ne' ? true : v.ord === 'en' ? false : A > B && A > 1000000;
        var e = north_first ? B : A, n = north_first ? A : B;
        if (north_first) msg.push('Read as North first, then East.');
        var p = toLatLon(v.sys, e, n); lat = p[0]; lon = p[1];
        if (Math.abs(e - 500000) > 400000 || n < 0 || n > 1.1e7) msg.push('These values look unusual for this system: check them.');
      }
      var rows = [['Latitude, longitude', f(lat, 7) + ', ' + f(lon, 7), '' + f(lat, 7) + ', ' + f(lon, 7)]], more = GEO.formats(lat, lon);
      more.forEach(function (r) { if (/Degrees minutes seconds|Degrees decimal minutes/.test(r[0])) rows.push([r[0], r[1], r[1]]); });
      [['u44', 'UTM zone 44N'], ['u45', 'UTM zone 45N']].forEach(function (z) { var g = grid(z[0], lat, lon); if (g) rows.push([z[1] + (Math.abs(lon - (+z[0].slice(1) * 6 - 183)) <= 3 ? ' (its own zone)' : ''), f(g.e, 3) + ' E, ' + f(g.n, 3) + ' N', f(g.e, 3) + ', ' + f(g.n, 3)]); });
      [81, 84, 87].forEach(function (c) { var g = GEO.mutm(lat, lon, c); if (g) rows.push(['Nepal MUTM ' + c + '°' + (Math.abs(lon - c) <= 1.5 ? ' (its own zone)' : ''), f(g.e, 3) + ' E, ' + f(g.n, 3) + ' N', f(g.e, 3) + ', ' + f(g.n, 3)]); });
      more.forEach(function (r) { if (/MGRS|Plus code|Web Mercator/.test(r[0])) rows.push([r[0], r[1], r[1]]); });
      if (lat < 26 || lat > 31 || lon < 79.5 || lon > 88.5) msg.push('This point is outside Nepal, so MUTM is not shown.');
      out.innerHTML = (msg.length ? '<div class="tcard">' + msg.map(function (m) { return '<p style="margin:0 0 4px">ℹ ' + esc(m) + '</p>'; }).join('') + '</div>' : '') +
        '<div class="tcard"><h2>Same point in every system</h2><table style="width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums">' + rows.map(function (r, i) {
          return '<tr><th scope="row" style="text-align:left;padding:7px 8px 7px 0;border-bottom:1px solid var(--border);font-weight:600;vertical-align:top">' + esc(r[0]) + '</th><td style="padding:7px 8px;border-bottom:1px solid var(--border);overflow-wrap:anywhere">' + esc(r[1]) + '</td><td style="padding:7px 0;border-bottom:1px solid var(--border);text-align:right"><button type="button" class="tbtn tbtn--small" data-copy="' + esc(r[2]) + '">Copy</button></td></tr>';
        }).join('') + '</table><p style="margin:12px 0 0"><a class="tbtn" href="https://www.google.com/maps?q=' + f(lat, 6) + ',' + f(lon, 6) + '" target="_blank" rel="noopener">Open this point in Google Maps</a></p></div>' +
        '<p class="thint">MUTM uses the Everest 1830 ellipsoid with the published WGS84 shift: right for planning and mapping, but use the Survey Department’s own parameters for cadastral or control work.</p>';
    } catch (err) { out.innerHTML = '<div class="tcard"><p>⚠ ' + esc(err.message) + '</p></div>'; }
  }
  function build() {
    var ll = v.sys === 'll';
    quick.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide">' +
      '<label class="tfield">Your point is in<select data-q="sys">' + SYS.map(function (s) { return '<option value="' + s[0] + '"' + (s[0] === v.sys ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></label>' +
      '<label class="tfield">' + (ll ? 'First value (latitude)' : 'First value (easting)') + '<input class="tinput" data-q="a" inputmode="text" value="' + esc(v.a) + '" autocomplete="off"></label>' +
      '<label class="tfield">' + (ll ? 'Second value (longitude)' : 'Second value (northing)') + '<input class="tinput" data-q="b" inputmode="text" value="' + esc(v.b) + '" autocomplete="off"></label>' +
      '<label class="tfield">Order of the two values<select data-q="ord"><option value="auto"' + (v.ord === 'auto' ? ' selected' : '') + '>Work it out for me</option><option value="en"' + (v.ord === 'en' ? ' selected' : '') + '>' + (ll ? 'Longitude, then latitude' : 'East, then North') + '</option><option value="ne"' + (v.ord === 'ne' ? ' selected' : '') + '>' + (ll ? 'Latitude, then longitude' : 'North, then East') + '</option></select></label></div>' +
      '<p class="thint" style="margin-bottom:0">Latitude and longitude can be decimal (27.69) or degrees (27°41\'24"N). For a grid give easting and northing in metres.</p></div><div id="cc-out" aria-live="polite"></div>';
    show();
  }
  quick.addEventListener('input', function (e) { var k = e.target.getAttribute('data-q'); if (!k || k === 'sys') return; v[k] = e.target.value; keep(); show(); });
  quick.addEventListener('change', function (e) {
    var k = e.target.getAttribute('data-q'); if (!k) return;
    v[k] = e.target.value;
    if (k === 'sys') { if (v.sys === 'll') { v.a = '27.690067'; v.b = '85.310718'; } else { var g = grid(v.sys, 27.690067, 85.310718); v.a = f(g.e, 3); v.b = f(g.n, 3); } }
    keep(); if (k === 'sys' || k === 'ord') build(); else show();
  });
  quick.addEventListener('click', function (e) {
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var t = b.getAttribute('data-copy');
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied'; }, function () { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); b.textContent = 'Copied'; } catch (x) { b.textContent = 'Press Ctrl+C'; } ta.remove(); });
    setTimeout(function () { b.textContent = 'Copy'; }, 1400);
  });
  function tab(name) {
    v.tab = name; keep();
    root.querySelectorAll('[data-tab]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-tab') === name)); b.setAttribute('aria-selected', String(b.getAttribute('data-tab') === name)); b.classList.toggle('tbtn--primary', b.getAttribute('data-tab') === name); });
    quick.hidden = name !== 'quick'; files.hidden = name !== 'files';
  }
  root.querySelectorAll('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { tab(b.getAttribute('data-tab')); }); });
  build(); tab(v.tab);
})();
