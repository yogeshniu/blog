/* Image shrinker: make photos smaller and change their format, right in the browser. Nothing is uploaded. */
(function () {
  var root = T.root, $ = T.$, esc = T.esc, items = [];
  root.innerHTML = '<div class="tcard"><label class="tfield">Choose photos (JPG, PNG, WebP, GIF)<input class="tinput" id="files" type="file" accept="image/*" multiple></label>' +
    '<div class="tgrid tgrid--wide"><label class="tfield">Save as<select class="tinput" id="fmt"><option value="image/jpeg">JPG (smallest for photos)</option><option value="image/webp">WebP (small, modern)</option><option value="image/png">PNG (no loss, large)</option></select></label>' +
    '<label class="tfield">Quality: <b id="qv">80</b> %<input class="tinput" id="q" type="range" min="10" max="100" value="80"></label>' +
    '<label class="tfield">Longest side (pixels, 0 = keep)<input class="tinput" id="max" type="number" min="0" max="12000" value="1600"></label></div>' +
    '<p class="thint">Smaller photos upload faster and fit form limits. PNG ignores the quality slider.</p></div><div id="out"></div><p><button type="button" class="tbtn tbtn--primary" id="all" hidden>Download all</button></p>';
  function fmtSize(b) { return b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(1) + ' KB' : (b / 1048576).toFixed(2) + ' MB'; }
  function ext(m) { return m === 'image/png' ? 'png' : m === 'image/webp' ? 'webp' : 'jpg'; }
  function load(file) { return new Promise(function (res, rej) { var img = new Image(), u = URL.createObjectURL(file); img.onload = function () { res({ img: img, url: u }); }; img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('Could not read ' + file.name)); }; img.src = u; }); }
  function convert(it) {
    var m = $('#fmt').value, q = +$('#q').value / 100, mx = +$('#max').value || 0, w = it.img.naturalWidth, h = it.img.naturalHeight, sc = mx && Math.max(w, h) > mx ? mx / Math.max(w, h) : 1, cw = Math.round(w * sc), ch = Math.round(h * sc);
    var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; var cx = cv.getContext('2d'); if (m === 'image/jpeg') { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cw, ch); } cx.imageSmoothingQuality = 'high'; cx.drawImage(it.img, 0, 0, cw, ch);
    return new Promise(function (res) { cv.toBlob(function (b) { res({ blob: b, w: cw, h: ch, mime: m }); }, m, q); });
  }
  function save(name, blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); }
  var seq = 0;
  function redo() {
    var my = ++seq, mine = items;
    if (!items.length) { $('#out').innerHTML = ''; $('#all').hidden = true; return; }
    Promise.all(mine.map(function (it) { return convert(it).then(function (r) { it.res = r; }); })).then(function () {
      if (my !== seq || mine !== items) return;   // a newer change replaced this one
      $('#out').innerHTML = items.map(function (it, i) {
        var r = it.res, saved = Math.round((1 - r.blob.size / it.file.size) * 100);
        return '<div class="tcard" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><img src="' + it.url + '" alt="" style="width:90px;height:70px;object-fit:cover;border-radius:8px"><div style="flex:1;min-width:180px"><b>' + esc(it.file.name) + '</b><br><span class="thint">' + it.img.naturalWidth + '×' + it.img.naturalHeight + ' → ' + r.w + '×' + r.h + ' · ' + fmtSize(it.file.size) + ' → <b>' + fmtSize(r.blob.size) + '</b> (' + (saved >= 0 ? saved + ' % smaller' : Math.abs(saved) + ' % bigger') + ')</span></div><button type="button" class="tbtn" data-d="' + i + '">Download</button></div>';
      }).join(''); $('#all').hidden = items.length < 2;
    });
  }
  $('#files').addEventListener('change', function () {
    var fs = [].slice.call(this.files).filter(function (f) { return /^image\//.test(f.type); }).slice(0, 30);
    seq++; items.forEach(function (it) { URL.revokeObjectURL(it.url); }); items = [];
    Promise.all(fs.map(function (f) { return load(f).then(function (r) { return { file: f, img: r.img, url: r.url }; }, function () { return null; }); })).then(function (list) { items = list.filter(Boolean); if (!items.length && fs.length) $('#out').innerHTML = '<div class="tcard"><p>⚠ Those files could not be opened as pictures.</p></div>'; else redo(); });
  });
  ['#fmt', '#max'].forEach(function (s) { $(s).addEventListener('change', redo); }); $('#q').addEventListener('input', function () { $('#qv').textContent = this.value; clearTimeout(this._t); this._t = setTimeout(redo, 200); });
  $('#out').addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; var it = items[+b.dataset.d]; save(it.file.name.replace(/\.[^.]+$/, '') + '-small.' + ext(it.res.mime), it.res.blob); });
  $('#all').addEventListener('click', function () { items.forEach(function (it, i) { setTimeout(function () { save(it.file.name.replace(/\.[^.]+$/, '') + '-small.' + ext(it.res.mime), it.res.blob); }, i * 400); }); });
})();
