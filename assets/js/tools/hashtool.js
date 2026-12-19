/* Hash and checksum maker: MD5, SHA-1, SHA-256, SHA-384 and SHA-512 for text or a file. Everything runs in your browser. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, busy = 0;
  /* ---- MD5 (the browser has no built-in MD5) ---- */
  var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21], K = [];
  for (var i0 = 0; i0 < 64; i0++) K[i0] = Math.floor(Math.abs(Math.sin(i0 + 1)) * 4294967296) >>> 0;
  function md5(bytes) {
    var len = bytes.length, padLen = (((len + 8) >> 6) + 1) << 6, buf = new Uint8Array(padLen), dv, a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476, off, j;
    buf.set(bytes); buf[len] = 0x80; dv = new DataView(buf.buffer); dv.setUint32(padLen - 8, (len * 8) >>> 0, true); dv.setUint32(padLen - 4, Math.floor(len / 536870912), true);
    for (off = 0; off < padLen; off += 64) {
      var M = [], A = a0, B = b0, C = c0, D = d0; for (j = 0; j < 16; j++) M[j] = dv.getUint32(off + j * 4, true);
      for (j = 0; j < 64; j++) {
        var f, g; if (j < 16) { f = (B & C) | (~B & D); g = j; } else if (j < 32) { f = (D & B) | (~D & C); g = (5 * j + 1) % 16; } else if (j < 48) { f = B ^ C ^ D; g = (3 * j + 5) % 16; } else { f = C ^ (B | ~D); g = (7 * j) % 16; }
        f = (f + A + K[j] + M[g]) >>> 0; A = D; D = C; C = B; B = (B + ((f << S[j]) | (f >>> (32 - S[j])))) >>> 0;
      }
      a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }
    var out = new DataView(new ArrayBuffer(16)); out.setUint32(0, a0, true); out.setUint32(4, b0, true); out.setUint32(8, c0, true); out.setUint32(12, d0, true);
    return hex(new Uint8Array(out.buffer));
  }
  function hex(u8) { var s = '', i; for (i = 0; i < u8.length; i++) s += (u8[i] < 16 ? '0' : '') + u8[i].toString(16); return s; }
  var ALGS = [['MD5', null], ['SHA-1', 'SHA-1'], ['SHA-256', 'SHA-256'], ['SHA-384', 'SHA-384'], ['SHA-512', 'SHA-512']];
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs"><button type="button" class="tg-chip" data-m="text" aria-pressed="true">Text</button><button type="button" class="tg-chip" data-m="file" aria-pressed="false">A file</button></div>' +
    '<div id="src"></div><div class="tx-row"><label><input type="checkbox" id="up"> Capital letters</label><label><input type="checkbox" id="sp"> Group in 8s</label></div></div>' +
    '<div id="out"></div><div class="tcard"><label class="tfield">Compare with a hash you were given<input class="tinput" id="cmp" placeholder="Paste the expected hash here" spellcheck="false" autocomplete="off"></label><p id="cmpr" class="thint" aria-live="polite"></p></div>' +
    '<p class="thint">A hash is a short fingerprint: if even one letter of the text or one bit of the file changes, the fingerprint changes completely. Use it to check that a download is not damaged or altered. MD5 and SHA-1 are fine for that but are not safe for passwords or signatures. Files are not uploaded.</p>';
  var mode = 'text', hashes = {}, fileInfo = '';
  function show() {
    var up = $('#up').checked, sp = $('#sp').checked;
    $('#out').innerHTML = ALGS.map(function (a) {
      var h = hashes[a[0]] || ''; if (!h) return ''; var shown = up ? h.toUpperCase() : h; if (sp) shown = shown.replace(/(.{8})/g, '$1 ').trim();
      return '<div class="tcard" style="padding:12px 14px"><b>' + a[0] + '</b> <span class="thint">' + (h.length * 4) + ' bits</span> <button type="button" class="tbtn" data-c="' + a[0] + '" style="float:right">Copy</button><div style="font:500 .92rem/1.5 ui-monospace,Consolas,monospace;word-break:break-all;margin-top:6px" data-h="' + a[0] + '">' + esc(shown) + '</div></div>';
    }).join('') + (fileInfo ? '<p class="thint">' + esc(fileInfo) + '</p>' : '');
    compare();
  }
  function compare() {
    var q = $('#cmp').value.replace(/[\s:-]/g, '').toLowerCase(), r = $('#cmpr');
    if (!q) { r.textContent = ''; return; }
    var hit = ALGS.filter(function (a) { return hashes[a[0]] === q; });
    r.innerHTML = hit.length ? '✓ <b>Match</b>: it is the ' + hit.map(function (a) { return a[0]; }).join(' / ') + ' of this ' + (mode === 'text' ? 'text' : 'file') + '.' : (/^[0-9a-f]+$/.test(q) ? '✗ <b>No match</b> with any hash above. The ' + (mode === 'text' ? 'text' : 'file') + ' is different from the original.' : '⚠ That is not a hash (it should only have the letters a–f and numbers).');
  }
  function digest(bytes) {
    var my = ++busy; hashes = {};
    var jobs = ALGS.map(function (a) { return a[1] ? crypto.subtle.digest(a[1], bytes).then(function (b) { return [a[0], hex(new Uint8Array(b))]; }) : Promise.resolve([a[0], md5(new Uint8Array(bytes))]); });
    return Promise.all(jobs).then(function (r) { if (my !== busy) return; r.forEach(function (p) { hashes[p[0]] = p[1]; }); show(); }, function () { if (my === busy) $('#out').innerHTML = '<div class="tcard"><p>⚠ This browser cannot make hashes here (it needs a secure https page).</p></div>'; });
  }
  function textHash() { fileInfo = ''; var v = $('#txt').value; digest(new TextEncoder().encode(v)); }
  function setMode(m) {
    mode = m; hashes = {}; fileInfo = ''; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); });
    $('#src').innerHTML = m === 'text' ? '<label class="tfield">Your text<textarea class="tinput" id="txt" rows="5" spellcheck="false" placeholder="Type or paste text"></textarea></label>' : '<label class="tfield">Choose a file (up to about 500 MB)<input class="tinput" id="file" type="file"></label>';
    $('#out').innerHTML = ''; $('#cmpr').textContent = '';
    if (m === 'text') { $('#txt').addEventListener('input', textHash); textHash(); } else $('#file').addEventListener('change', function () {
      var f = this.files[0]; if (!f) return; if (f.size > 524288000) { $('#out').innerHTML = '<div class="tcard"><p>⚠ That file is over 500 MB. Use a command-line tool for files this big.</p></div>'; return; }
      $('#out').innerHTML = '<div class="tcard"><p>Reading ' + esc(f.name) + '…</p></div>';
      f.arrayBuffer().then(function (buf) { fileInfo = f.name + ' · ' + (f.size < 1048576 ? (f.size / 1024).toFixed(1) + ' KB' : (f.size / 1048576).toFixed(2) + ' MB') + ' · ' + f.size.toLocaleString('en-US') + ' bytes'; return digest(buf); });
    });
  }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('#up').addEventListener('change', show); $('#sp').addEventListener('change', show); $('#cmp').addEventListener('input', compare);
  $('#out').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b) return; var t = $('#out [data-h="' + b.dataset.c + '"]').textContent.replace(/\s/g, ''); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1200); }, function () { b.textContent = 'Select it'; }); });
  setMode('text');
})();
