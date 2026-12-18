/* Photo for forms: crop and shrink a photo to a required size in pixels and kilobytes. Nothing is uploaded. */
(function () {
  var root = T.root, esc = T.esc;
  var PRESETS = [['pass', 'Passport photo 35 × 45 mm (413 × 531 px)', 413, 531], ['pass2', 'Passport photo 2 × 2 inch (600 × 600 px)', 600, 600], ['form', 'Online form photo 200 × 230 px', 200, 230], ['sig', 'Signature 140 × 60 px', 140, 60], ['custom', 'Other size: I will type it', 0, 0], ['keep', 'Keep the shape, only make it smaller', 0, 0]];
  var saved = T.store.get('photoform', null) || {};
  var v = { preset: saved.preset || 'pass', cw: saved.cw || 300, ch: saved.ch || 400, kb: saved.kb || 100, fit: saved.fit || 'fill', bg: saved.bg || '#ffffff', side: saved.side || 1600 };
  root.innerHTML = '<div class="tcard"><label class="tfield" style="display:block">1. Choose a photo from your phone or computer<input type="file" id="pf-file" accept="image/*" class="tinput" style="width:100%"></label>' +
    '<p class="thint" style="margin:8px 0 0">The photo stays on your device: it is processed inside this page and never uploaded.</p></div>' +
    '<div class="tcard" id="pf-ctl" hidden><div class="tgrid">' +
    '<label class="tfield">2. Size needed<select data-k="preset">' + PRESETS.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('') + '</select></label>' +
    '<label class="tfield" data-for="custom">Width (pixels)<input class="tinput" data-k="cw" inputmode="numeric"></label><label class="tfield" data-for="custom">Height (pixels)<input class="tinput" data-k="ch" inputmode="numeric"></label>' +
    '<label class="tfield" data-for="keep">Longest side (pixels)<input class="tinput" data-k="side" inputmode="numeric"></label>' +
    '<label class="tfield">3. Largest file size (KB)<input class="tinput" data-k="kb" inputmode="numeric"></label>' +
    '<label class="tfield" data-for="frame">Photo in the frame<select data-k="fit"><option value="fill">Fill the frame (crop the edges)</option><option value="fit">Fit inside (add a background)</option></select></label>' +
    '<label class="tfield" data-for="frame">Background colour<input type="color" class="tinput" data-k="bg" style="padding:2px;height:44px"></label></div>' +
    '<div data-for="frame" style="margin-top:12px"><label class="tfield" style="display:block">Zoom<input type="range" id="pf-zoom" min="1" max="4" step="0.01" value="1" style="width:100%"></label><p class="thint" style="margin:4px 0 0">Drag the picture to move it inside the frame.</p></div></div>' +
    '<div class="tcard" id="pf-out" hidden><canvas id="pf-cv" style="max-width:100%;height:auto;border:1px solid var(--border);border-radius:8px;touch-action:none;cursor:grab;background:#eee" aria-label="Preview of the finished photo"></canvas><div id="pf-info" class="hl-tiles" style="margin-top:12px" aria-live="polite"></div><p style="display:flex;gap:8px;flex-wrap:wrap;margin:0"><button type="button" class="tbtn tbtn--primary" id="pf-dl" disabled>Download the photo (JPEG)</button></p><div id="pf-msg" class="thint" aria-live="polite"></div></div>';
  var img = null, name = 'photo', zoom = 1, ox = 0, oy = 0, blob = null, token = 0, url = null, cv = root.querySelector('#pf-cv'), cx = cv.getContext('2d');
  function el(k) { return root.querySelector('[data-k="' + k + '"]'); }
  Object.keys(v).forEach(function (k) { var e = el(k); if (e) e.value = v[k]; });
  function dims() {
    var p = PRESETS.filter(function (q) { return q[0] === v.preset; })[0];
    if (v.preset === 'keep') { var s = Math.min(Math.max(32, Number(v.side) || 1600), 8000), r = Math.min(1, s / Math.max(img.naturalWidth, img.naturalHeight)); return [Math.round(img.naturalWidth * r), Math.round(img.naturalHeight * r)]; }
    if (v.preset === 'custom') return [Math.min(4000, Math.max(16, Math.round(Number(v.cw)) || 300)), Math.min(4000, Math.max(16, Math.round(Number(v.ch)) || 400))];
    return [p[2], p[3]];
  }
  function layout() { var keep = v.preset === 'keep', cust = v.preset === 'custom'; root.querySelectorAll('[data-for]').forEach(function (e) { var f = e.getAttribute('data-for'); e.hidden = f === 'custom' ? !cust : f === 'keep' ? !keep : keep; }); }
  function render(w, h, q) {
    cv.width = w; cv.height = h; cx.fillStyle = v.fit === 'fit' || v.preset === 'keep' ? v.bg : '#ffffff'; cx.fillRect(0, 0, w, h);
    var iw = img.naturalWidth, ih = img.naturalHeight, base = v.preset === 'keep' ? w / iw : (v.fit === 'fit' ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih)), k = base * (v.preset === 'keep' ? 1 : zoom), dw = iw * k, dh = ih * k;
    var mx = Math.max(0, (dw - w) / 2), my = Math.max(0, (dh - h) / 2);
    cx.imageSmoothingQuality = 'high'; cx.drawImage(img, (w - dw) / 2 + ox * mx, (h - dh) / 2 + oy * my, dw, dh);
  }
  function encode(q) { return new Promise(function (res) { cv.toBlob(res, 'image/jpeg', q); }); }
  async function make() {
    if (!img) return; var mine = ++token, d = dims(), w = d[0], h = d[1], limit = Math.max(5, Number(v.kb) || 100) * 1024, msg = root.querySelector('#pf-msg'), info = root.querySelector('#pf-info'), dl = root.querySelector('#pf-dl');
    msg.textContent = 'Working…'; dl.disabled = true;
    var lo = 0.3, hi = 0.95, best = null, tries = 0;
    for (;;) {
      render(w, h);
      var top = await encode(hi); if (mine !== token) return;
      if (top.size <= limit) { best = { b: top, q: hi }; break; }
      var low = await encode(lo); if (mine !== token) return;
      if (low.size > limit) { if (v.preset === 'keep' || tries > 0) { /* shrink further for a flexible size */ } if (v.preset === 'keep' && w > 64 && tries < 12) { w = Math.round(w * 0.88); h = Math.round(h * 0.88); tries++; continue; } best = { b: low, q: lo, over: true }; break; }
      var a = lo, b = hi, ok = low, i; for (i = 0; i < 7; i++) { var m = (a + b) / 2, t = await encode(m); if (mine !== token) return; if (t.size <= limit) { a = m; ok = t; } else b = m; }
      best = { b: ok, q: a }; break;
    }
    if (mine !== token) return;
    blob = best.b; dl.disabled = false;
    info.innerHTML = [['Picture size', w + ' × ' + h + ' px'], ['File size', (blob.size / 1024).toFixed(1) + ' KB'], ['Limit', Math.round(limit / 1024) + ' KB'], ['JPEG quality', Math.round(best.q * 100) + ' %']].map(function (t) { return '<div><span>' + esc(t[0]) + '</span><b>' + esc(t[1]) + '</b></div>'; }).join('');
    msg.textContent = best.over ? '⚠ Even at low quality this picture is above the limit. Try a smaller size, or choose a plainer photo.' : (blob.size <= limit ? '✅ Ready. The file is within your limit.' : '');
  }
  var timer = null; function later() { clearTimeout(timer); timer = setTimeout(make, 120); }
  root.querySelector('#pf-file').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0]; if (!f) return;
    if (!/^image\//.test(f.type)) { root.querySelector('#pf-msg').textContent = 'That file is not a picture.'; return; }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(f); name = f.name.replace(/\.[^.]+$/, '').replace(/[^\w\-]+/g, '-') || 'photo';
    var im = new Image(); im.onload = function () { img = im; zoom = 1; ox = 0; oy = 0; root.querySelector('#pf-zoom').value = 1; root.querySelector('#pf-ctl').hidden = false; root.querySelector('#pf-out').hidden = false; layout(); make(); };
    im.onerror = function () { root.querySelector('#pf-out').hidden = false; root.querySelector('#pf-msg').textContent = 'This picture could not be opened. Try a JPEG or PNG.'; };
    im.src = url;
  });
  root.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (k) { v[k] = e.target.value; T.store.set('photoform', v); if (k === 'preset') layout(); later(); } if (e.target.id === 'pf-zoom') { zoom = Number(e.target.value); later(); } });
  var drag = null;
  cv.addEventListener('pointerdown', function (e) { if (!img || v.preset === 'keep') return; cv.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, ox: ox, oy: oy }; cv.style.cursor = 'grabbing'; });
  cv.addEventListener('pointermove', function (e) {
    if (!drag) return; var r = cv.getBoundingClientRect(), d = dims(), k = (v.fit === 'fit' ? Math.min(d[0] / img.naturalWidth, d[1] / img.naturalHeight) : Math.max(d[0] / img.naturalWidth, d[1] / img.naturalHeight)) * zoom, mx = Math.max(1, (img.naturalWidth * k - d[0]) / 2), my = Math.max(1, (img.naturalHeight * k - d[1]) / 2), s = d[0] / r.width;
    ox = Math.max(-1, Math.min(1, drag.ox + (e.clientX - drag.x) * s / mx)); oy = Math.max(-1, Math.min(1, drag.oy + (e.clientY - drag.y) * s / my)); render(d[0], d[1]); later();
  });
  function up() { drag = null; cv.style.cursor = 'grab'; } cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  root.querySelector('#pf-dl').addEventListener('click', function () { if (!blob) return; var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name + '-' + v.preset + '.jpg'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000); });
  window.__pf = function () { return blob; };
  layout();
})();
