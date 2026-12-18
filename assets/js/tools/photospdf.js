/* Photos to PDF: put several pictures into one PDF, for scanned documents. Nothing is uploaded. */
(function () {
  var root = T.root, esc = T.esc;
  var saved = T.store.get('photospdf', null) || {};
  var v = { page: saved.page || 'a4', margin: saved.margin === undefined ? 8 : saved.margin, q: saved.q || '0.8', side: saved.side || '1800' }, items = [], busy = false;
  root.innerHTML = '<div class="tcard"><label class="tfield" style="display:block">1. Choose pictures (hold Ctrl or Shift to pick several)<input type="file" id="pp-file" accept="image/*" multiple class="tinput" style="width:100%"></label>' +
    '<p class="thint" style="margin:8px 0 0">The pictures stay on your device and are never uploaded. Photos from a phone camera work well.</p></div>' +
    '<div class="tcard" id="pp-list-box" hidden><h2>2. Order of the pages</h2><ol id="pp-list" style="list-style:none;padding:0;margin:0"></ol></div>' +
    '<div class="tcard" id="pp-opt" hidden><div class="tgrid"><label class="tfield">Page size<select data-k="page"><option value="a4">A4</option><option value="letter">US Letter</option><option value="image">Same shape as each picture</option></select></label>' +
    '<label class="tfield">Margin (mm)<input class="tinput" data-k="margin" inputmode="decimal"></label><label class="tfield">Picture quality<select data-k="q"><option value="0.6">Smaller file</option><option value="0.8">Balanced</option><option value="0.92">Best</option></select></label>' +
    '<label class="tfield">Largest side of a picture<select data-k="side"><option value="1200">1200 px (small)</option><option value="1800">1800 px (good for reading)</option><option value="2600">2600 px (sharp)</option></select></label></div>' +
    '<p style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 0"><button type="button" class="tbtn tbtn--primary" id="pp-make" disabled>Make the PDF</button><button type="button" class="tbtn" id="pp-clear">Start again</button></p><p class="thint" id="pp-msg" aria-live="polite" style="margin:10px 0 0"></p></div>';
  var list = root.querySelector('#pp-list');
  function el(k) { return root.querySelector('[data-k="' + k + '"]'); }
  Object.keys(v).forEach(function (k) { var e = el(k); if (e) e.value = v[k]; });
  function draw() {
    root.querySelector('#pp-list-box').hidden = !items.length; root.querySelector('#pp-opt').hidden = !items.length;
    list.innerHTML = items.map(function (it, i) { return '<li style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--border)"><img src="' + it.url + '" alt="" style="width:54px;height:54px;object-fit:cover;border-radius:6px;flex:none"><span style="flex:1;min-width:0;overflow-wrap:anywhere"><b>Page ' + (i + 1) + '</b><br><small style="color:var(--secondary)">' + esc(it.name) + ' · ' + it.w + ' × ' + it.h + '</small></span><button type="button" class="tbtn tbtn--small" data-a="up" data-i="' + i + '" aria-label="Move up"' + (i ? '' : ' disabled') + '>↑</button><button type="button" class="tbtn tbtn--small" data-a="down" data-i="' + i + '" aria-label="Move down"' + (i < items.length - 1 ? '' : ' disabled') + '>↓</button><button type="button" class="tbtn tbtn--small" data-a="rm" data-i="' + i + '" aria-label="Remove">✕</button></li>'; }).join('');
    root.querySelector('#pp-make').disabled = !items.length || busy;
  }
  function loadOne(f) { return new Promise(function (res) { var u = URL.createObjectURL(f), im = new Image(); im.onload = function () { res({ img: im, url: u, name: f.name, w: im.naturalWidth, h: im.naturalHeight }); }; im.onerror = function () { res(null); }; im.src = u; }); }
  root.querySelector('#pp-file').addEventListener('change', async function (e) {
    var files = Array.prototype.slice.call(e.target.files || []), msg = root.querySelector('#pp-msg'), bad = 0;
    if (items.length + files.length > 60) { msg.textContent = 'Please use up to 60 pictures in one PDF.'; return; }
    for (var i = 0; i < files.length; i++) { var it = /^image\//.test(files[i].type) ? await loadOne(files[i]) : null; if (it) items.push(it); else bad++; }
    msg.textContent = bad ? bad + ' file(s) were skipped because they are not pictures this browser can open.' : ''; e.target.value = ''; draw();
  });
  list.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return; var i = +b.getAttribute('data-i'), a = b.getAttribute('data-a');
    if (a === 'rm') { URL.revokeObjectURL(items[i].url); items.splice(i, 1); } else { var j = a === 'up' ? i - 1 : i + 1, t = items[i]; items[i] = items[j]; items[j] = t; } draw();
  });
  root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (k) { v[k] = e.target.value; T.store.set('photospdf', v); } });
  root.querySelector('#pp-clear').addEventListener('click', function () { items.forEach(function (it) { URL.revokeObjectURL(it.url); }); items = []; root.querySelector('#pp-msg').textContent = ''; draw(); });
  /* ---- a small PDF writer: one JPEG per page ---- */
  function build(pages) {
    var chunks = [], pos = 0, offs = [], enc = new TextEncoder();
    function put(x) { var u = typeof x === 'string' ? enc.encode(x) : x; chunks.push(u); pos += u.length; }
    var N = 2 + pages.length * 3;
    put('%PDF-1.4\n'); put(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
    offs[1] = pos; put('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offs[2] = pos; put('2 0 obj\n<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.map(function (_, i) { return (3 + i * 3) + ' 0 R'; }).join(' ') + '] >>\nendobj\n');
    pages.forEach(function (p, i) {
      var pg = 3 + i * 3, ct = pg + 1, im = pg + 2, content = 'q ' + p.dw.toFixed(2) + ' 0 0 ' + p.dh.toFixed(2) + ' ' + p.x.toFixed(2) + ' ' + p.y.toFixed(2) + ' cm /Im0 Do Q';
      offs[pg] = pos; put(pg + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + p.pw.toFixed(2) + ' ' + p.ph.toFixed(2) + '] /Resources << /XObject << /Im0 ' + im + ' 0 R >> >> /Contents ' + ct + ' 0 R >>\nendobj\n');
      offs[ct] = pos; put(ct + ' 0 obj\n<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream\nendobj\n');
      offs[im] = pos; put(im + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + p.iw + ' /Height ' + p.ih + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + p.bytes.length + ' >>\nstream\n'); put(p.bytes); put('\nendstream\nendobj\n');
    });
    var xref = pos, s = 'xref\n0 ' + (N + 1) + '\n0000000000 65535 f \n', k; for (k = 1; k <= N; k++) s += String(offs[k]).padStart(10, '0') + ' 00000 n \n';
    put(s + 'trailer\n<< /Size ' + (N + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
    var out = new Uint8Array(pos), o = 0; chunks.forEach(function (c) { out.set(c, o); o += c.length; }); return out;
  }
  function jpeg(it, side, q) { var r = Math.min(1, side / Math.max(it.w, it.h)), w = Math.max(1, Math.round(it.w * r)), h = Math.max(1, Math.round(it.h * r)), c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.imageSmoothingQuality = 'high'; g.drawImage(it.img, 0, 0, w, h); return new Promise(function (res) { c.toBlob(function (b) { b.arrayBuffer().then(function (ab) { res({ bytes: new Uint8Array(ab), w: w, h: h }); }); }, 'image/jpeg', q); }); }
  root.querySelector('#pp-make').addEventListener('click', async function () {
    var msg = root.querySelector('#pp-msg'), btn = this; busy = true; btn.disabled = true; msg.textContent = 'Making the PDF…';
    try {
      var pages = [], mm = 72 / 25.4, margin = Math.max(0, Math.min(40, Number(v.margin) || 0)) * mm;
      for (var i = 0; i < items.length; i++) {
        var it = items[i], j = await jpeg(it, Number(v.side), Number(v.q)), pw, ph;
        if (v.page === 'image') { pw = j.w * 0.75; ph = j.h * 0.75; var mg = 0; pages.push({ pw: pw, ph: ph, x: 0, y: 0, dw: pw, dh: ph, iw: j.w, ih: j.h, bytes: j.bytes }); }
        else { var land = it.w > it.h; pw = v.page === 'a4' ? 595.28 : 612; ph = v.page === 'a4' ? 841.89 : 792; if (land) { var t = pw; pw = ph; ph = t; } var aw = pw - 2 * margin, ah = ph - 2 * margin, k = Math.min(aw / j.w, ah / j.h), dw = j.w * k, dh = j.h * k; pages.push({ pw: pw, ph: ph, x: (pw - dw) / 2, y: (ph - dh) / 2, dw: dw, dh: dh, iw: j.w, ih: j.h, bytes: j.bytes }); }
        msg.textContent = 'Making the PDF… ' + (i + 1) + ' of ' + items.length;
      }
      var pdf = build(pages), blob = new Blob([pdf], { type: 'application/pdf' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'photos.pdf'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
      window.__pdf = pdf;
      msg.textContent = '✅ Done: photos.pdf, ' + pages.length + ' page(s), ' + (pdf.length / 1024 / 1024 >= 1 ? (pdf.length / 1024 / 1024).toFixed(2) + ' MB' : Math.round(pdf.length / 1024) + ' KB') + '.';
    } catch (e) { msg.textContent = '⚠ The PDF could not be made: ' + e.message; }
    busy = false; btn.disabled = !items.length;
  });
  draw();
})();
