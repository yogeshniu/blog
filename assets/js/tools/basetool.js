/* Number bases and floating point: whole numbers in any base (with two's complement), and how a decimal number is stored as 32-bit and 64-bit floating point. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, mode = 'int';
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs"><button type="button" class="tg-chip" data-m="int" aria-pressed="true">Whole numbers</button><button type="button" class="tg-chip" data-m="float" aria-pressed="false">Decimals as bits (floating point)</button></div><div id="inp"></div></div><div id="out"></div>';
  var INP = {
    int: '<div class="tgrid tgrid--wide"><label class="tfield">Number<input class="tinput" id="v" value="2026" spellcheck="false" autocomplete="off"></label><label class="tfield">It is written in base<select class="tinput" id="b"><option value="10">10 (decimal)</option><option value="2">2 (binary)</option><option value="8">8 (octal)</option><option value="16">16 (hexadecimal)</option><option value="32">32</option><option value="36">36</option></select></label></div><p class="thint">You can also start with 0x, 0b or 0o, use a minus sign, and use spaces or underscores to group digits. Big numbers are exact.</p>',
    float: '<div class="tgrid tgrid--wide"><label class="tfield">Decimal number<input class="tinput" id="v" value="0.1" spellcheck="false" autocomplete="off"></label></div><p class="thint">Try 0.1, 0.5, 1/3 written as 0.3333333333, 1e308, 1e-320, Infinity or NaN. Computers store most decimals only approximately: that is why 0.1 + 0.2 is not exactly 0.3.</p>'
  };
  var DIG = '0123456789abcdefghijklmnopqrstuvwxyz';
  function parseInt2(s, base) {
    s = String(s).trim().replace(/[\s_,]/g, '').toLowerCase(); var neg = false;
    if (s[0] === '-') { neg = true; s = s.slice(1); } else if (s[0] === '+') s = s.slice(1);
    var m = /^0([xbo])/.exec(s); if (m) { base = m[1] === 'x' ? 16 : m[1] === 'b' ? 2 : 8; s = s.slice(2); }
    if (!s) return null; var v = 0n, B = BigInt(base), i;
    for (i = 0; i < s.length; i++) { var d = DIG.indexOf(s[i]); if (d < 0 || d >= base) return { bad: s[i], base: base }; v = v * B + BigInt(d); }
    return { v: neg ? -v : v };
  }
  function toBase(v, base) { if (v === 0n) return '0'; var neg = v < 0n, x = neg ? -v : v, s = '', B = BigInt(base); while (x > 0n) { s = DIG[Number(x % B)] + s; x /= B; } return (neg ? '-' : '') + s; }
  function group(s, n) { var neg = s[0] === '-'; if (neg) s = s.slice(1); var out = [], i; for (i = s.length; i > 0; i -= n) out.unshift(s.slice(Math.max(0, i - n), i)); return (neg ? '-' : '') + out.join(' '); }
  function pad(s, n) { while (s.length < n) s = '0' + s; return s; }
  function cell(label, val) { return '<div><span>' + label + '</span><b style="font-size:.95rem;word-break:break-all;font-family:ui-monospace,Consolas,monospace">' + esc(val) + '</b></div>'; }
  function doInt() {
    var base = +$('#b').value, r = parseInt2($('#v').value, base);
    if (r === null) { $('#out').innerHTML = ''; return; }
    if (r.bad) { $('#out').innerHTML = '<div class="tcard"><p>⚠ “' + esc(r.bad) + '” is not a digit in base ' + r.base + '.</p></div>'; return; }
    var v = r.v, html = '<div class="tcard"><div class="hl-tiles">' + cell('Decimal', group(toBase(v, 10), 3)) + cell('Binary', group(toBase(v, 2), 4)) + cell('Octal', toBase(v, 8)) + cell('Hexadecimal', group(toBase(v, 16).toUpperCase(), 4)) + cell('Base 32', toBase(v, 32).toUpperCase()) + cell('Base 36', toBase(v, 36).toUpperCase()) + cell('Bits needed', String((v < 0n ? -v : v).toString(2).length) + (v === 0n ? '' : '')) + '</div></div>';
    html += '<div class="tcard"><h2 style="margin-top:0">Two’s complement (how computers store whole numbers)</h2><table class="hl-table"><thead><tr><th>Width</th><th>Signed range</th><th>Stored as</th><th>Hex</th></tr></thead><tbody>' + [8, 16, 32, 64].map(function (w) {
      var W = BigInt(w), lo = -(1n << (W - 1n)), hi = (1n << (W - 1n)) - 1n, fits = v >= lo && v <= hi, u = fits ? (v < 0n ? v + (1n << W) : v) : null;
      return '<tr><td>' + w + ' bit</td><td>' + lo.toString() + ' to ' + hi.toString() + '</td><td style="font-family:ui-monospace,Consolas,monospace;word-break:break-all">' + (fits ? group(pad(u.toString(2), w), 4) : '<span class="thint">does not fit (unsigned: ' + (v >= 0n && v < (1n << W) ? 'fits' : 'no') + ')</span>') + '</td><td style="font-family:ui-monospace,Consolas,monospace">' + (fits ? pad(u.toString(16).toUpperCase(), w / 4) : '–') + '</td></tr>';
    }).join('') + '</tbody></table><p class="thint">For a negative number the stored bits are the positive pattern flipped, plus one.</p></div>';
    $('#out').innerHTML = html;
  }
  function exact(sign, mant, e2) {                              // the exact decimal value of  mant × 2^e2
    var s;
    if (mant === 0n) return (sign ? '-' : '') + '0';
    if (e2 >= 0) s = (mant << BigInt(e2)).toString();
    else { var k = -e2, d = (mant * (5n ** BigInt(k))).toString(); while (d.length <= k) d = '0' + d; s = d.slice(0, d.length - k) + '.' + d.slice(d.length - k); s = s.replace(/0+$/, '').replace(/\.$/, ''); }
    return (sign ? '-' : '') + s;
  }
  function describe(x, bitsTotal) {
    var eb = bitsTotal === 64 ? 11 : 8, mb = bitsTotal === 64 ? 52 : 23, dv = new DataView(new ArrayBuffer(8)), hexs, bin;
    if (bitsTotal === 64) { dv.setFloat64(0, x); bin = ''; for (var i = 0; i < 8; i++) bin += pad(dv.getUint8(i).toString(2), 8); }
    else { dv.setFloat32(0, x); bin = ''; for (var j = 0; j < 4; j++) bin += pad(dv.getUint8(j).toString(2), 8); }
    var sign = bin[0] === '1', ex = bin.slice(1, 1 + eb), ma = bin.slice(1 + eb), E = parseInt(ex, 2), bias = (1 << (eb - 1)) - 1, M = BigInt('0b' + ma), kind, val;
    hexs = pad(BigInt('0b' + bin).toString(16).toUpperCase(), bitsTotal / 4);
    if (E === (1 << eb) - 1) { kind = M === 0n ? 'Infinity' : 'Not a number (NaN)'; val = M === 0n ? (sign ? '-Infinity' : 'Infinity') : 'NaN'; }
    else if (E === 0) { kind = M === 0n ? 'Zero' : 'Subnormal (very small, less precision)'; val = exact(sign, M, 1 - bias - mb); }
    else { kind = 'Normal'; val = exact(sign, M + (1n << BigInt(mb)), E - bias - mb); }
    return { sign: sign, ex: ex, ma: ma, E: E, bias: bias, kind: kind, val: val, hex: hexs, mb: mb };
  }
  function doFloat() {
    var raw = $('#v').value.trim(); if (!raw) { $('#out').innerHTML = ''; return; }
    var x = /^[-+]?inf(inity)?$/i.test(raw) ? (raw[0] === '-' ? -Infinity : Infinity) : /^nan$/i.test(raw) ? NaN : Number(raw.replace(/_/g, ''));
    if (raw.indexOf('/') >= 0) { var q = raw.split('/'); x = Number(q[0]) / Number(q[1]); }
    if (isNaN(x) && !/^nan$/i.test(raw) && raw.indexOf('/') < 0) { $('#out').innerHTML = '<div class="tcard"><p>⚠ I could not read that number.</p></div>'; return; }
    var html = '', ws = [[64, 'Double (64 bit), what JavaScript and Python use'], [32, 'Single (32 bit), used in graphics and sensors']];
    ws.forEach(function (w) {
      var d = describe(x, w[0]), stored = w[0] === 32 ? Math.fround(x) : x, err = isFinite(x) && isFinite(stored) ? stored - x : 0;
      html += '<div class="tcard"><h2 style="margin-top:0">' + w[1] + '</h2><p style="font:600 1.02rem/1.7 ui-monospace,Consolas,monospace;word-break:break-all;margin:6px 0"><span style="color:#b91c1c" title="sign">' + (d.sign ? 1 : 0) + '</span> <span style="color:#1d4ed8" title="exponent">' + d.ex + '</span> <span style="color:#15803d" title="mantissa">' + group(d.ma, 4) + '</span></p>' +
        '<p class="thint"><span style="color:#b91c1c">sign</span> · <span style="color:#1d4ed8">exponent (' + d.ex.length + ' bits)</span> · <span style="color:#15803d">fraction (' + d.mb + ' bits)</span></p><div class="hl-tiles">' + cell('Kind', d.kind) + cell('Hex', '0x' + d.hex) + cell('Exponent', d.E + (d.E ? ' − ' + d.bias + ' = ' + (d.E - d.bias) : ' (subnormal)')) + cell('Exactly stored', d.val.length > 60 ? d.val.slice(0, 60) + '…' : d.val) + cell('Rounding error', isFinite(err) && err !== 0 ? (err > 0 ? '+' : '') + err.toExponential(3) : '0') + '</div></div>';
    });
    if (isFinite(x) && x !== 0) { var s = 0.1 + 0.2; html += '<p class="thint">Whole numbers are exact up to 2<sup>53</sup> in a double. Decimals like 0.1 are stored as a nearby binary fraction, so tiny errors appear: 0.1 + 0.2 = ' + s.toPrecision(17) + ' in a double.</p>'; }
    $('#out').innerHTML = html;
  }
  function setMode(m) { mode = m; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); }); $('#inp').innerHTML = INP[m]; run(); }
  function run() { try { mode === 'int' ? doInt() : doFloat(); } catch (e) { $('#out').innerHTML = '<div class="tcard"><p>⚠ ' + esc(e.message) + '</p></div>'; } }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  root.addEventListener('input', run); root.addEventListener('change', run);
  setMode('int');
})();
