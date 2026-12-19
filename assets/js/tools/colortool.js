/* Colour tools: convert between HEX, RGB, HSL, HSV, CMYK and OKLCH, check text contrast (WCAG), and make shade scales and matching colours. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc;
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function toHex(c) { return '#' + c.map(function (v) { var h = Math.round(clamp(v, 0, 255)).toString(16); return h.length < 2 ? '0' + h : h; }).join(''); }
  function parse(s) {
    s = String(s).trim().toLowerCase(); if (!s) return null;
    var m = /^#?([0-9a-f]{3,8})$/.exec(s);
    if (m && /^(3|4|6|8)$/.test(String(m[1].length))) { var h = m[1]; if (h.length <= 4) h = h.split('').map(function (c) { return c + c; }).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
    m = /^rgba?\(\s*([\d.]+)(%?)[\s,]+([\d.]+)(%?)[\s,]+([\d.]+)(%?)/.exec(s);
    if (m) { var f = function (v, pc) { return pc ? parseFloat(v) * 2.55 : parseFloat(v); }; var r = [f(m[1], m[2]), f(m[3], m[4]), f(m[5], m[6])]; return r.every(function (x) { return x >= 0 && x <= 255.5; }) ? r.map(Math.round) : null; }
    m = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/.exec(s);
    if (m) return hsl2rgb(parseFloat(m[1]), parseFloat(m[2]) / 100, parseFloat(m[3]) / 100);
    var cx = document.createElement('canvas').getContext('2d'); cx.fillStyle = '#010203'; cx.fillStyle = s; var got = cx.fillStyle;     // CSS colour names
    if (got !== '#010203' || s === '#010203') { var mm = /^#([0-9a-f]{6})$/.exec(got); if (mm) return [parseInt(mm[1].slice(0, 2), 16), parseInt(mm[1].slice(2, 4), 16), parseInt(mm[1].slice(4), 16)]; }
    return null;
  }
  function rgb2hsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return [h, s, l];
  }
  function hsl2rgb(h, s, l) { h = ((h % 360) + 360) % 360; var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, r = 0, g = 0, b = 0; if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; } return [(r + m) * 255, (g + m) * 255, (b + m) * 255].map(Math.round); }
  function rgb2hsv(c) { var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = rgb2hsl(c)[0]; return [h, mx ? d / mx : 0, mx]; }
  function rgb2cmyk(c) { var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, k = 1 - Math.max(r, g, b); return k >= 1 ? [0, 0, 0, 1] : [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k]; }
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function gam(v) { v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return v * 255; }
  function rgb2oklab(c) {
    var r = lin(c[0]), g = lin(c[1]), b = lin(c[2]), l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
  }
  function oklab2lin(L, a, b) { var l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(L - 0.0894841775 * a - 1.2914855480 * b, 3); return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s]; }
  function rgb2oklch(c) { var o = rgb2oklab(c), C = Math.hypot(o[1], o[2]), h = C < 1e-4 ? 0 : (Math.atan2(o[2], o[1]) * 180 / Math.PI + 360) % 360; return [o[0], C, h]; }
  function oklch2rgb(L, C, h) {                                      // reduce the chroma until the colour fits on a screen
    var lo = 0, hi = C, rgb, i; function conv(cc) { var a = cc * Math.cos(h * Math.PI / 180), b = cc * Math.sin(h * Math.PI / 180); return oklab2lin(L, a, b); }
    function ok(l) { return l.every(function (v) { return v >= -1e-4 && v <= 1.0001; }); }
    if (ok(conv(C))) rgb = conv(C); else { for (i = 0; i < 30; i++) { var mid = (lo + hi) / 2; if (ok(conv(mid))) lo = mid; else hi = mid; } rgb = conv(lo); }
    return rgb.map(function (v) { return clamp(gam(clamp(v, 0, 1)), 0, 255); }).map(Math.round);
  }
  function lum(c) { return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function contrast(a, b) { var x = lum(a), y = lum(b), hi = Math.max(x, y), lo = Math.min(x, y); return (hi + 0.05) / (lo + 0.05); }
  function f(v, d) { return String(Math.round(v * Math.pow(10, d)) / Math.pow(10, d)); }
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Colour (HEX, rgb(), hsl() or a name like teal)<span style="display:flex;gap:8px"><input class="tinput" id="c1" value="#1d4ed8" spellcheck="false" autocomplete="off"><input type="color" id="p1" value="#1d4ed8" aria-label="Pick a colour" style="width:48px;height:42px;padding:2px;border-radius:8px"></span></label>' +
    '<label class="tfield">Compare with (text or background)<span style="display:flex;gap:8px"><input class="tinput" id="c2" value="#ffffff" spellcheck="false" autocomplete="off"><input type="color" id="p2" value="#ffffff" aria-label="Pick the second colour" style="width:48px;height:42px;padding:2px;border-radius:8px"></span></label></div><p id="err" class="thint" aria-live="polite"></p></div><div id="out"></div>';
  function row(label, val) { return '<div><span>' + label + '</span><b data-copy="' + esc(val) + '" title="Click to copy" style="cursor:pointer;font-size:.98rem;word-break:break-word">' + esc(val) + '</b></div>'; }
  function draw() {
    var a = parse($('#c1').value), b = parse($('#c2').value), err = $('#err');
    if (!a) { err.textContent = '⚠ I could not read the first colour. Try #1d4ed8, rgb(29, 78, 216) or a name like teal.'; $('#out').innerHTML = ''; return; }
    if (!b) { err.textContent = '⚠ I could not read the second colour.'; $('#out').innerHTML = ''; return; } err.textContent = '';
    $('#p1').value = toHex(a); $('#p2').value = toHex(b);
    var hsl = rgb2hsl(a), hsv = rgb2hsv(a), cmyk = rgb2cmyk(a), lch = rgb2oklch(a), lab = rgb2oklab(a), cr = contrast(a, b);
    function verdict(min) { return cr >= min ? '<b style="color:#15803d">pass</b>' : '<b style="color:#b91c1c">fail</b>'; }
    var html = '<div class="tcard"><div style="display:flex;gap:12px;align-items:stretch;flex-wrap:wrap"><div style="flex:0 0 120px;min-height:90px;border-radius:12px;border:1px solid var(--border);background:' + toHex(a) + '"></div><div class="hl-tiles" style="flex:1;min-width:240px">' +
      row('HEX', toHex(a)) + row('RGB', 'rgb(' + a.join(', ') + ')') + row('HSL', 'hsl(' + f(hsl[0], 0) + ', ' + f(hsl[1] * 100, 0) + '%, ' + f(hsl[2] * 100, 0) + '%)') + row('HSV', f(hsv[0], 0) + '°, ' + f(hsv[1] * 100, 0) + '%, ' + f(hsv[2] * 100, 0) + '%') +
      row('CMYK (simple)', f(cmyk[0] * 100, 0) + '%, ' + f(cmyk[1] * 100, 0) + '%, ' + f(cmyk[2] * 100, 0) + '%, ' + f(cmyk[3] * 100, 0) + '%') + row('OKLCH', 'oklch(' + f(lch[0], 3) + ' ' + f(lch[1], 3) + ' ' + f(lch[2], 1) + ')') + row('OKLab', 'oklab(' + f(lab[0], 3) + ' ' + f(lab[1], 3) + ' ' + f(lab[2], 3) + ')') + '</div></div><p class="thint">Click any value to copy it.</p></div>';
    html += '<div class="tcard"><h2 style="margin-top:0">Contrast for text</h2><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="padding:14px 20px;border-radius:12px;background:' + toHex(b) + ';color:' + toHex(a) + ';border:1px solid var(--border)"><b style="font-size:1.6rem">Aa</b> <span style="font-size:1rem">Sample text to read</span></div><div><div style="font-size:1.7rem;font-weight:700">' + f(cr, 2) + ' : 1</div><div class="thint">contrast ratio</div></div></div>' +
      '<table class="hl-table" style="margin-top:12px"><thead><tr><th>Where the text is used</th><th>Needs</th><th>Result</th></tr></thead><tbody><tr><td>Normal text (AA)</td><td>4.5</td><td>' + verdict(4.5) + '</td></tr><tr><td>Large text, 18 pt or bold 14 pt (AA)</td><td>3</td><td>' + verdict(3) + '</td></tr><tr><td>Normal text, best (AAA)</td><td>7</td><td>' + verdict(7) + '</td></tr><tr><td>Large text, best (AAA)</td><td>4.5</td><td>' + verdict(4.5) + '</td></tr><tr><td>Icons and buttons</td><td>3</td><td>' + verdict(3) + '</td></tr></tbody></table></div>';
    var steps = [0.97, 0.93, 0.86, 0.78, 0.70, 0.62, 0.54, 0.46, 0.38, 0.30, 0.22], labels = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
    html += '<div class="tcard"><h2 style="margin-top:0">Shade scale</h2><div style="display:flex;flex-wrap:wrap;gap:6px">' + steps.map(function (L, i) { var c = oklch2rgb(L, lch[1], lch[2]); return '<div data-copy="' + toHex(c) + '" title="Click to copy" style="cursor:pointer;flex:1;min-width:64px;text-align:center"><div style="height:54px;border-radius:8px;border:1px solid var(--border);background:' + toHex(c) + '"></div><div class="thint" style="font-size:.75rem">' + labels[i] + '<br>' + toHex(c) + '</div></div>'; }).join('') + '</div></div>';
    var H = [['Opposite', 180], ['Neighbour left', -30], ['Neighbour right', 30], ['Triad 1', 120], ['Triad 2', 240], ['Split 1', 150], ['Split 2', 210]];
    html += '<div class="tcard"><h2 style="margin-top:0">Colours that go with it</h2><div style="display:flex;flex-wrap:wrap;gap:6px">' + H.map(function (p) { var c = hsl2rgb(hsl[0] + p[1], hsl[1], hsl[2]); return '<div data-copy="' + toHex(c) + '" title="Click to copy" style="cursor:pointer;flex:1;min-width:80px;text-align:center"><div style="height:46px;border-radius:8px;border:1px solid var(--border);background:' + toHex(c) + '"></div><div class="thint" style="font-size:.75rem">' + p[0] + '<br>' + toHex(c) + '</div></div>'; }).join('') + '</div></div>';
    $('#out').innerHTML = html;
  }
  root.addEventListener('input', function (e) { if (e.target.id === 'p1') $('#c1').value = e.target.value; else if (e.target.id === 'p2') $('#c2').value = e.target.value; draw(); });
  root.addEventListener('click', function (e) { var c = e.target.closest('[data-copy]'); if (!c) return; var t = c.getAttribute('data-copy'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { var old = c.style.outline; c.style.outline = '2px solid var(--accent2)'; setTimeout(function () { c.style.outline = old; }, 700); }, function () {}); });
  draw();
})();
