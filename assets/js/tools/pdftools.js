/* PDF tools: join, split, pick, reorder, rotate and delete pages. Your files stay in your browser; nothing is uploaded. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, mode = 'merge', files = [], lib = null, busy = false;
  var TABS = [['merge', 'Join PDFs'], ['split', 'Split'], ['pick', 'Pick or reorder pages'], ['rotate', 'Rotate pages'], ['remove', 'Delete pages']];
  root.innerHTML = '<div class="tcard"><div class="tg-chips" id="tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" class="tg-chip" data-m="' + t[0] + '" aria-pressed="' + (t[0] === 'merge') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
    '<label class="tfield"><span id="fl">PDF files (choose two or more, in the order you want)</span><input class="tinput" id="files" type="file" accept="application/pdf,.pdf" multiple></label><div id="list"></div><div id="opts"></div>' +
    '<p><button type="button" class="tbtn tbtn--primary" id="go">Create PDF</button> <span class="thint" id="msg" aria-live="polite"></span></p></div><div id="out"></div>' +
    '<p class="thint">Works on your own computer or phone: the files are never sent to any server. Large files (over about 100 MB) may be slow. Password-protected files cannot be changed.</p>';
  var OPTS = {
    merge: '', split: '<div class="tgrid tgrid--wide"><label class="tfield">Split into<select class="tinput" id="how"><option value="each">One file for every page</option><option value="n">Files of N pages</option><option value="ranges">Page ranges I type</option></select></label><label class="tfield">N pages, or ranges like 1-3, 4-6, 7-<input class="tinput" id="arg" value="2"></label></div>',
    pick: '<label class="tfield">Pages to keep, in the order you want them (for example 3, 1-2, 5-)<input class="tinput" id="arg" placeholder="1-3, 5, 8-"></label>',
    rotate: '<div class="tgrid tgrid--wide"><label class="tfield">Turn by<select class="tinput" id="deg"><option value="90">90° clockwise</option><option value="180">180°</option><option value="270">90° anticlockwise</option></select></label><label class="tfield">Pages (leave empty for all)<input class="tinput" id="arg" placeholder="all pages"></label></div>',
    remove: '<label class="tfield">Pages to delete (for example 2, 5-7)<input class="tinput" id="arg" placeholder="2, 5-7"></label>'
  };
  function size(b) { return b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(2) + ' MB'; }
  function say(t) { $('#msg').textContent = t || ''; }
  function loadLib() { if (window.PDFLib) return Promise.resolve(); if (lib) return lib; lib = new Promise(function (res, rej) { var s = document.createElement('script'); s.src = '/vendor/pdf-lib.min.js'; s.onload = res; s.onerror = function () { lib = null; rej(new Error('The PDF library could not load. Check your connection and try again.')); }; document.head.appendChild(s); }); return lib; }
  function setMode(m) {
    mode = m; [].forEach.call(document.querySelectorAll('#tabs .tg-chip'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); });
    $('#files').multiple = m === 'merge'; $('#fl').textContent = m === 'merge' ? 'PDF files (choose two or more, in the order you want)' : 'One PDF file'; $('#opts').innerHTML = OPTS[m]; $('#go').textContent = m === 'merge' ? 'Join into one PDF' : m === 'split' ? 'Split' : m === 'pick' ? 'Make the new PDF' : m === 'rotate' ? 'Rotate' : 'Delete the pages'; $('#out').innerHTML = ''; say('');
    if (m !== 'merge' && files.length > 1) { files = files.slice(0, 1); } drawList();
  }
  function drawList() {
    $('#list').innerHTML = files.length ? '<ul class="pt-files">' + files.map(function (f, i) { return '<li><b>' + esc(f.name) + '</b> <span class="thint">' + (f.pages === null ? 'could not be read' : f.pages + ' pages') + ' · ' + size(f.size) + '</span>' + (mode === 'merge' ? ' <button type="button" class="tbtn" data-u="' + i + '" aria-label="Move up">▲</button><button type="button" class="tbtn" data-d="' + i + '" aria-label="Move down">▼</button><button type="button" class="tbtn" data-x="' + i + '" aria-label="Remove">✕</button>' : '') + '</li>'; }).join('') + '</ul>' : '';
  }
  /* "1-3, 5, 8-" to a list of zero-based page numbers (a range keeps its order; "5-3" counts down) */
  function ranges(text, total) {
    var out = [], parts = String(text).split(/[,\s;]+/).filter(Boolean);
    parts.forEach(function (p) {
      var m = p.match(/^(\d*)-(\d*)$/), a, b, i;
      if (m) { a = m[1] === '' ? 1 : +m[1]; b = m[2] === '' ? total : +m[2]; if (a < 1 || b < 1 || a > total || b > total) throw new Error('Page ' + (a > total || a < 1 ? a : b) + ' does not exist: the PDF has ' + total + ' pages.'); if (a <= b) for (i = a; i <= b; i++) out.push(i - 1); else for (i = a; i >= b; i--) out.push(i - 1); }
      else if (/^\d+$/.test(p)) { a = +p; if (a < 1 || a > total) throw new Error('Page ' + a + ' does not exist: the PDF has ' + total + ' pages.'); out.push(a - 1); }
      else throw new Error('Could not read “' + p + '”. Write pages like 1-3, 5, 8-');
    });
    return out;
  }
  function read(file) { return file.arrayBuffer().then(function (buf) { return PDFLib.PDFDocument.load(buf, { ignoreEncryption: true }).then(function (d) { return { name: file.name, size: file.size, buf: buf, pages: d.getPageCount(), doc: d }; }, function () { return { name: file.name, size: file.size, buf: buf, pages: null, doc: null }; }); }); }
  function save(name, bytes) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 3000); }
  function result(list) {
    $('#out').innerHTML = '<div class="tcard"><h2>Your file' + (list.length > 1 ? 's' : '') + '</h2><ul class="pt-files">' + list.map(function (r, i) { return '<li><b>' + esc(r.name) + '</b> <span class="thint">' + r.pages + ' pages · ' + size(r.bytes.length) + '</span> <button type="button" class="tbtn tbtn--primary" data-s="' + i + '">Download</button></li>'; }).join('') + '</ul>' + (list.length > 1 ? '<p><button type="button" class="tbtn" id="saveall">Download all ' + list.length + '</button></p>' : '') + '</div>';
    $('#out').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b) save(list[+b.dataset.s].name, list[+b.dataset.s].bytes); if (e.target.id === 'saveall') list.forEach(function (r, i) { setTimeout(function () { save(r.name, r.bytes); }, i * 450); }); };
  }
  function work() {
    var D = PDFLib.PDFDocument, base = (files[0] && files[0].name.replace(/\.pdf$/i, '')) || 'file';
    if (!files.length) throw new Error('Choose a PDF file first.');
    if (files.some(function (f) { return !f.doc; })) throw new Error('One of the files could not be read. It may be damaged or protected with a password.');
    function build(src, idxs) { return D.create().then(function (out) { return out.copyPages(src, idxs).then(function (ps) { ps.forEach(function (p) { out.addPage(p); }); return out.save(); }); }); }
    if (mode === 'merge') {
      if (files.length < 2) throw new Error('Choose at least two PDF files to join.');
      return D.create().then(function (out) { var chain = Promise.resolve(); files.forEach(function (f) { chain = chain.then(function () { return out.copyPages(f.doc, f.doc.getPageIndices()).then(function (ps) { ps.forEach(function (p) { out.addPage(p); }); }); }); }); return chain.then(function () { return out.save(); }); }).then(function (bytes) { return [{ name: 'joined.pdf', bytes: bytes, pages: files.reduce(function (s, f) { return s + f.pages; }, 0) }]; });
    }
    var f = files[0], total = f.pages, arg = ($('#arg') && $('#arg').value || '').trim();
    if (mode === 'split') {
      var how = $('#how').value, groups = [], i;
      if (how === 'each') for (i = 0; i < total; i++) groups.push([i]);
      else if (how === 'n') { var k = Math.round(+arg); if (!(k >= 1)) throw new Error('Type how many pages go in each file, for example 2.'); for (i = 0; i < total; i += k) { var g = []; for (var j = i; j < Math.min(total, i + k); j++) g.push(j); groups.push(g); } }
      else { var raw = arg.split(/\s*,\s*/).filter(Boolean); if (!raw.length) throw new Error('Type the ranges, for example 1-3, 4-6, 7-'); groups = raw.map(function (r) { return ranges(r, total); }); }
      if (groups.length > 60) throw new Error('That would make ' + groups.length + ' files. Use larger parts.');
      return Promise.all(groups.map(function (g, gi) { return build(f.doc, g).then(function (bytes) { return { name: base + '-part' + (gi + 1) + '.pdf', bytes: bytes, pages: g.length }; }); }));
    }
    if (mode === 'pick') { var keep = ranges(arg, total); if (!keep.length) throw new Error('Type the pages to keep, for example 1-3, 5'); return build(f.doc, keep).then(function (bytes) { return [{ name: base + '-pages.pdf', bytes: bytes, pages: keep.length }]; }); }
    if (mode === 'remove') {
      var del = ranges(arg, total); if (!del.length) throw new Error('Type the pages to delete, for example 2, 5-7'); var keepIdx = []; for (var q = 0; q < total; q++) if (del.indexOf(q) < 0) keepIdx.push(q); if (!keepIdx.length) throw new Error('That would delete every page.');
      return build(f.doc, keepIdx).then(function (bytes) { return [{ name: base + '-edited.pdf', bytes: bytes, pages: keepIdx.length }]; });
    }
    var deg = +$('#deg').value, which = arg ? ranges(arg, total) : null;
    return D.load(f.buf, { ignoreEncryption: true }).then(function (doc) { doc.getPages().forEach(function (p, pi) { if (!which || which.indexOf(pi) >= 0) p.setRotation(PDFLib.degrees((p.getRotation().angle + deg) % 360)); }); return doc.save(); }).then(function (bytes) { return [{ name: base + '-rotated.pdf', bytes: bytes, pages: total }]; });
  }
  $('#tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  $('#files').addEventListener('change', function () {
    var fs = [].slice.call(this.files).slice(0, mode === 'merge' ? 30 : 1); say('Reading…'); $('#out').innerHTML = '';
    loadLib().then(function () { return Promise.all(fs.map(read)); }).then(function (r) { files = r; say(''); drawList(); }, function (e) { say('⚠ ' + e.message); });
  });
  $('#list').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; var i;
    if (b.dataset.u !== undefined) { i = +b.dataset.u; if (i > 0) { files.splice(i - 1, 0, files.splice(i, 1)[0]); } }
    else if (b.dataset.d !== undefined) { i = +b.dataset.d; if (i < files.length - 1) { files.splice(i + 1, 0, files.splice(i, 1)[0]); } }
    else if (b.dataset.x !== undefined) files.splice(+b.dataset.x, 1);
    drawList();
  });
  $('#go').addEventListener('click', function () {
    if (busy) return; busy = true; say('Working…'); $('#out').innerHTML = '';
    loadLib().then(function () { return work(); }).then(function (res) { say('Done.'); result(res); }).catch(function (e) { say('⚠ ' + e.message); }).then(function () { busy = false; });
  });
  setMode('merge');
})();
