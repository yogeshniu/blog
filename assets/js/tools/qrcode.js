/* QR code maker: web links, plain text, Wi-Fi, phone, email, SMS and contact cards. Made in your browser; nothing is uploaded. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, lib = null, qr = null, kind = 'text';
  var KINDS = { text: 'Text or link', wifi: 'Wi-Fi', tel: 'Phone number', mail: 'Email', sms: 'SMS', card: 'Contact card' };
  var FIELDS = {
    text: [['t', 'Text or web link', 'https://yogeshsn.com.np', 'textarea']],
    wifi: [['ssid', 'Network name (SSID)', 'MyWiFi'], ['pw', 'Password', ''], ['sec', 'Security', 'WPA', 'select', [['WPA', 'WPA or WPA2'], ['WEP', 'WEP'], ['nopass', 'No password']]]],
    tel: [['n', 'Phone number, with country code', '+977 9800000000']],
    mail: [['to', 'To', 'name@example.com'], ['sub', 'Subject', ''], ['body', 'Message', '', 'textarea']],
    sms: [['n', 'Phone number', '+977 9800000000'], ['m', 'Message', '', 'textarea']],
    card: [['fn', 'Full name', 'Yogesh Sharma Neupane'], ['org', 'Organisation', ''], ['title', 'Job title', ''], ['tel', 'Phone', ''], ['email', 'Email', ''], ['url', 'Website', '']]
  };
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="kinds">' + Object.keys(KINDS).map(function (k) { return '<button type="button" class="tg-chip" data-k="' + k + '" aria-pressed="' + (k === 'text') + '">' + KINDS[k] + '</button>'; }).join('') + '</div>' +
    '<div id="fields"></div><div class="tgrid tgrid--wide"><label class="tfield">Size (pixels)<input class="tinput" id="size" type="number" min="120" max="1200" value="320"></label><label class="tfield">Error correction<select class="tinput" id="ecc"><option value="L">Low (smallest code)</option><option value="M" selected>Medium</option><option value="Q">Quartile</option><option value="H">High (still reads if damaged)</option></select></label>' +
    '<label class="tfield">Dark colour<input class="tinput" id="fg" type="color" value="#000000"></label><label class="tfield">Light colour<input class="tinput" id="bg" type="color" value="#ffffff"></label></div></div>' +
    '<div class="tcard" style="text-align:center"><canvas id="cv" style="max-width:100%;height:auto;border-radius:8px;background:#fff"></canvas><p id="note" class="thint" aria-live="polite"></p><p><button type="button" class="tbtn tbtn--primary" id="png">Download PNG</button> <button type="button" class="tbtn" id="svg">Download SVG</button></p></div>';
  function draw() {
    var f = {}; [].forEach.call(document.querySelectorAll('#fields [data-f]'), function (e) { f[e.dataset.f] = e.value; });
    function wesc(s) { return String(s).replace(/([\\;,:"])/g, '\\$1'); }
    var text = '';
    if (kind === 'text') text = f.t; else if (kind === 'wifi') text = 'WIFI:T:' + f.sec + ';S:' + wesc(f.ssid) + ';' + (f.sec === 'nopass' ? '' : 'P:' + wesc(f.pw) + ';') + ';';
    else if (kind === 'tel') text = 'tel:' + f.n.replace(/[^\d+]/g, ''); else if (kind === 'sms') text = 'SMSTO:' + f.n.replace(/[^\d+]/g, '') + ':' + f.m;
    else if (kind === 'mail') text = 'mailto:' + f.to + '?subject=' + encodeURIComponent(f.sub) + '&body=' + encodeURIComponent(f.body);
    else text = ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + f.fn, f.org ? 'ORG:' + f.org : '', f.title ? 'TITLE:' + f.title : '', f.tel ? 'TEL:' + f.tel : '', f.email ? 'EMAIL:' + f.email : '', f.url ? 'URL:' + f.url : '', 'END:VCARD'].filter(Boolean).join('\n');
    var cv = $('#cv'), cx = cv.getContext('2d'), size = Math.max(120, Math.min(1200, +$('#size').value || 320));
    if (!String(text).trim()) { cx.clearRect(0, 0, cv.width, cv.height); $('#note').textContent = 'Type something to make a code.'; qr = null; return; }
    try { qr = lib(0, $('#ecc').value); qr.addData(text, 'Byte'); qr.make(); } catch (e) { qr = null; $('#note').textContent = 'That is too much text for one QR code. Shorten it or lower the error correction.'; return; }
    var cnt = qr.getModuleCount(), margin = 4, cell = Math.max(1, Math.floor(size / (cnt + margin * 2))), px = cell * (cnt + margin * 2);
    cv.width = px; cv.height = px; cv.style.width = Math.min(px, 360) + 'px';
    cx.fillStyle = $('#bg').value; cx.fillRect(0, 0, px, px); cx.fillStyle = $('#fg').value;
    for (var r = 0; r < cnt; r++) for (var c = 0; c < cnt; c++) if (qr.isDark(r, c)) cx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
    $('#note').textContent = cnt + ' × ' + cnt + ' squares, ' + px + ' × ' + px + ' pixels. Test it with a phone before you print it.';
  }
  function fields() {
    $('#fields').innerHTML = '<div class="tgrid tgrid--wide">' + FIELDS[kind].map(function (f) { return '<label class="tfield"' + (f[3] === 'textarea' ? ' style="grid-column:1/-1"' : '') + '>' + esc(f[1]) + (f[3] === 'textarea' ? '<textarea class="tinput" data-f="' + f[0] + '" rows="3">' + esc(f[2]) + '</textarea>' : f[3] === 'select' ? '<select class="tinput" data-f="' + f[0] + '">' + f[4].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === f[2] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>' : '<input class="tinput" data-f="' + f[0] + '" value="' + esc(f[2]) + '">') + '</label>'; }).join('') + '</div>';
  }
  function save(name, blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); }
  $('#kinds').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; kind = b.dataset.k; [].forEach.call(document.querySelectorAll('#kinds .tg-chip'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); fields(); draw(); });
  root.addEventListener('input', function () { if (lib) draw(); });
  $('#png').addEventListener('click', function () { if (qr) $('#cv').toBlob(function (b) { save('qr-code.png', b); }); });
  $('#svg').addEventListener('click', function () {
    if (!qr) return; var cnt = qr.getModuleCount(), m = 4, d = '', r, c; for (r = 0; r < cnt; r++) for (c = 0; c < cnt; c++) if (qr.isDark(r, c)) d += 'M' + (c + m) + ' ' + (r + m) + 'h1v1h-1z';
    var s = cnt + m * 2; save('qr-code.svg', new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" shape-rendering="crispEdges"><rect width="' + s + '" height="' + s + '" fill="' + $('#bg').value + '"/><path d="' + d + '" fill="' + $('#fg').value + '"/></svg>'], { type: 'image/svg+xml' }));
  });
  fields(); $('#note').textContent = 'Loading…';
  var s = document.createElement('script'); s.src = '/vendor/qrcode.min.js'; s.onload = function () { lib = window.qrcode; if (lib.stringToBytesFuncs && lib.stringToBytesFuncs['UTF-8']) lib.stringToBytes = lib.stringToBytesFuncs['UTF-8']; draw(); }; s.onerror = function () { $('#note').textContent = 'The code maker could not load. Check your connection and reload.'; }; document.head.appendChild(s);
})();
