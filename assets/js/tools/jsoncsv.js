/* JSON and CSV toolkit: check, tidy and convert. Everything stays in your browser. */
(function () {
  var root = T.root, $ = T.$;
  root.innerHTML = '<div class="tcard"><label class="tfield">Paste JSON or CSV here<textarea class="tinput" id="in" rows="10" spellcheck="false" placeholder=\'{"name": "Yogesh", "tools": [1, 2, 3]}   or   name,age\nAsha,30\'></textarea></label>' +
    '<div class="tx-row"><button type="button" class="tbtn tbtn--primary" data-a="format">Format JSON</button><button type="button" class="tbtn" data-a="minify">Minify</button><button type="button" class="tbtn" data-a="sort">Sort keys</button><button type="button" class="tbtn" data-a="check">Check only</button><button type="button" class="tbtn" data-a="tocsv">JSON → CSV</button><button type="button" class="tbtn" data-a="tojson">CSV → JSON</button><button type="button" class="tbtn" data-a="flat">Flatten JSON</button></div>' +
    '<div id="msg" class="thint" aria-live="polite"></div><label class="tfield">Result<textarea class="tinput" id="out" rows="10" spellcheck="false" readonly></textarea></label>' +
    '<div class="tx-row"><button type="button" class="tbtn" id="copy">Copy</button><button type="button" class="tbtn" id="use">Use as input</button><button type="button" class="tbtn" id="dl">Download</button><span class="thint" id="stat"></span></div></div>';
  var lastType = 'text/plain', lastName = 'result.txt';
  var bigNote = '';
  function parseJson(s) {
    bigNote = /(^|[\s:,\[])-?\d{16,}(?=[\s,\]}]|$)/.test(s) ? ' Careful: numbers with more than 15 digits are rounded by the browser. Keep long IDs as text in quotes.' : '';
    try { return JSON.parse(s); } catch (e) {
      var m = /position (\d+)/.exec(e.message), where = '';
      if (m) { var p = +m[1], before = s.slice(0, p), line = before.split('\n').length, col = p - before.lastIndexOf('\n'); where = ' (line ' + line + ', column ' + col + ')'; }
      throw new Error('This is not valid JSON' + where + ': ' + e.message.replace(/ in JSON at position \d+.*/, ''));
    }
  }
  function sortKeys(o) { if (Array.isArray(o)) return o.map(sortKeys); if (o && typeof o === 'object') { var r = {}; Object.keys(o).sort().forEach(function (k) { r[k] = sortKeys(o[k]); }); return r; } return o; }
  function flatten(o, pre, out) { out = out || {}; if (o && typeof o === 'object') { var ks = Object.keys(o); if (!ks.length && pre) out[pre] = Array.isArray(o) ? [] : {}; ks.forEach(function (k) { flatten(o[k], pre ? pre + (Array.isArray(o) ? '[' + k + ']' : '.' + k) : k, out); }); } else out[pre] = o; return out; }
  function cell(v) { if (v === null || v === undefined) return ''; var s = typeof v === 'object' ? JSON.stringify(v) : String(v); if (/^[=+\-@]/.test(s) && isNaN(Number(s))) s = "'" + s; return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; }
  function toCsv(data) {
    var rows = Array.isArray(data) ? data : [data]; if (!rows.length) throw new Error('The list is empty.');
    var flat = rows.map(function (r) { return r && typeof r === 'object' && !Array.isArray(r) ? flatten(r, '') : { value: r }; }), keys = []; flat.forEach(function (r) { Object.keys(r).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); });
    return [keys.map(cell).join(',')].concat(flat.map(function (r) { return keys.map(function (k) { return cell(r[k]); }).join(','); })).join('\n');
  }
  function parseCsv(s) {
    var first = s.split('\n')[0], delim = [',', ';', '\t', '|'].reduce(function (b, d) { return first.split(d).length > first.split(b).length ? d : b; }, ','), rows = [], row = [], cur = '', q = false, i, c;
    for (i = 0; i < s.length; i++) {
      c = s[i];
      if (q) { if (c === '"') { if (s[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true; else if (c === delim) { row.push(cur); cur = ''; } else if (c === '\n') { row.push(cur.replace(/\r$/, '')); rows.push(row); row = []; cur = ''; } else cur += c;
    }
    if (cur !== '' || row.length) { row.push(cur.replace(/\r$/, '')); rows.push(row); }
    rows = rows.filter(function (r) { return r.length > 1 || (r[0] || '').trim() !== ''; });
    if (rows.length < 2) throw new Error('Need a header row and at least one data row.');
    var head = rows[0].map(function (h) { return h.trim(); });
    return { delim: delim === '\t' ? 'tab' : delim, data: rows.slice(1).map(function (r) { var o = {}; head.forEach(function (h, k) { var v = r[k] === undefined ? '' : r[k]; o[h] = v !== '' && !isNaN(Number(v)) && /^-?\d+(\.\d+)?$/.test(v.trim()) ? Number(v) : v; }); return o; }) };
  }
  function show(text, type, name, msg) { $('#out').value = text; $('#msg').textContent = msg ? msg + bigNote : ''; $('#stat').textContent = text.length.toLocaleString('en-US') + ' characters'; lastType = type; lastName = name; }
  $('#in').closest('.tcard').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var s = $('#in').value;
    if (b.id === 'copy') { var t = $('#out').value; navigator.clipboard ? navigator.clipboard.writeText(t) : ($('#out').select(), document.execCommand('copy')); return; }
    if (b.id === 'use') { $('#in').value = $('#out').value; return; }
    if (b.id === 'dl') { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([$('#out').value], { type: lastType + ';charset=utf-8' })); a.download = lastName; document.body.appendChild(a); a.click(); a.remove(); return; }
    if (!b.dataset.a) return;
    try {
      if (!s.trim()) throw new Error('Paste something first.');
      var act = b.dataset.a, d;
      if (act === 'format') show(JSON.stringify(parseJson(s), null, 2), 'application/json', 'formatted.json', 'Valid JSON, formatted.');
      else if (act === 'minify') show(JSON.stringify(parseJson(s)), 'application/json', 'minified.json', 'Valid JSON, minified.');
      else if (act === 'sort') show(JSON.stringify(sortKeys(parseJson(s)), null, 2), 'application/json', 'sorted.json', 'Keys sorted A to Z.');
      else if (act === 'check') { d = parseJson(s); show('', 'text/plain', 'x.txt', '✓ Valid JSON: ' + (Array.isArray(d) ? 'a list of ' + d.length + ' items' : typeof d === 'object' && d ? 'an object with ' + Object.keys(d).length + ' keys' : 'a single ' + typeof d) + '.'); }
      else if (act === 'flat') show(JSON.stringify(flatten(parseJson(s), ''), null, 2), 'application/json', 'flat.json', 'Nested values written as a.b[0].c keys.');
      else if (act === 'tocsv') show(toCsv(parseJson(s)), 'text/csv', 'data.csv', 'Converted to CSV. Nested values are written as a.b columns.');
      else if (act === 'tojson') { var r = parseCsv(s); show(JSON.stringify(r.data, null, 2), 'application/json', 'data.json', 'Converted ' + r.data.length + ' rows (separator: ' + r.delim + ').'); }
    } catch (x) { show('', 'text/plain', 'x.txt', '⚠ ' + x.message); }
  });
})();
