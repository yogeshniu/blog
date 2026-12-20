/* Picture checker: reads the hidden information inside a picture file (camera data, location, editing software, AI-tool traces and signed content credentials).
   It does not decide whether a picture is real. The file never leaves your device. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  var TAGS = { 0x010E: 'Description', 0x010F: 'Camera make', 0x0110: 'Camera model', 0x0112: 'Orientation', 0x0131: 'Software', 0x0132: 'Date saved', 0x013B: 'Artist', 0x8298: 'Copyright', 0x9003: 'Date taken', 0x9004: 'Date digitized', 0x829A: 'Exposure time (s)', 0x829D: 'Aperture (f-number)', 0x8827: 'ISO', 0x920A: 'Focal length (mm)', 0xA433: 'Lens make', 0xA434: 'Lens model', 0xA002: 'Width (EXIF)', 0xA003: 'Height (EXIF)', 0x9286: 'User comment', 0xA430: 'Owner name', 0xA431: 'Body serial number', 0xA435: 'Lens serial number', 0xC4A5: 'PrintIM' };
  var TYPES = { 1: [1, 'u8'], 2: [1, 'ascii'], 3: [2, 'u16'], 4: [4, 'u32'], 5: [8, 'rat'], 6: [1, 's8'], 7: [1, 'raw'], 8: [2, 's16'], 9: [4, 's32'], 10: [8, 'srat'], 11: [4, 'f32'], 12: [8, 'f64'] };
  /* ---------- EXIF (TIFF structure) ---------- */
  function readTiff(dv, base, len) {
    var out = { tags: {}, gps: {}, ok: false };
    if (len < 8) return out;
    var le = dv.getUint16(base) === 0x4949; if (!le && dv.getUint16(base) !== 0x4D4D) return out;
    var u16 = function (o) { return dv.getUint16(base + o, le); }, u32 = function (o) { return dv.getUint32(base + o, le); };
    if (u16(2) !== 42) return out;
    function value(type, count, valOff) {
      var t = TYPES[type]; if (!t) return null; var size = t[0] * count, off = size <= 4 ? valOff : u32(valOff), i, a = [];
      if (off + size > len || size < 0) return null; var p = base + off;
      if (t[1] === 'ascii') { var s = ''; for (i = 0; i < count; i++) { var c = dv.getUint8(p + i); if (!c) break; s += String.fromCharCode(c); } return s.trim(); }
      if (t[1] === 'raw') { var r = ''; for (i = 0; i < Math.min(count, 200); i++) { var b = dv.getUint8(p + i); r += b >= 32 && b < 127 ? String.fromCharCode(b) : ''; } return r.trim(); }
      for (i = 0; i < Math.min(count, 12); i++) {
        switch (t[1]) {
          case 'u8': a.push(dv.getUint8(p + i)); break; case 's8': a.push(dv.getInt8(p + i)); break; case 'u16': a.push(dv.getUint16(p + i * 2, le)); break; case 's16': a.push(dv.getInt16(p + i * 2, le)); break;
          case 'u32': a.push(dv.getUint32(p + i * 4, le)); break; case 's32': a.push(dv.getInt32(p + i * 4, le)); break; case 'f32': a.push(dv.getFloat32(p + i * 4, le)); break; case 'f64': a.push(dv.getFloat64(p + i * 8, le)); break;
          case 'rat': a.push(dv.getUint32(p + i * 8, le) / (dv.getUint32(p + i * 8 + 4, le) || 1)); break; case 'srat': a.push(dv.getInt32(p + i * 8, le) / (dv.getInt32(p + i * 8 + 4, le) || 1)); break;
        }
      }
      return a.length === 1 ? a[0] : a;
    }
    function ifd(off, into, depth) {
      if (off + 2 > len || depth > 4) return; var n = u16(off), i;
      for (i = 0; i < n && off + 2 + i * 12 + 12 <= len; i++) {
        var e = off + 2 + i * 12, tag = u16(e), type = u16(e + 2), count = u32(e + 4), v = value(type, count, e + 8);
        if (tag === 0x8769 && typeof v === 'number') ifd(v, into, depth + 1); else if (tag === 0x8825 && typeof v === 'number') ifd(v, out.gps, depth + 1); else if (v !== null) into[tag] = v;
      }
    }
    ifd(u32(4), out.tags, 0); out.ok = true; return out;
  }
  /* ---------- containers ---------- */
  function ascii(dv, off, n) { var s = ''; for (var i = 0; i < n && off + i < dv.byteLength; i++) s += String.fromCharCode(dv.getUint8(off + i)); return s; }
  function utf8(buf) { try { return new TextDecoder('utf-8', { fatal: false }).decode(buf); } catch (e) { return ''; } }
  async function inflate(bytes) { try { var ds = new DecompressionStream('deflate'), w = ds.writable.getWriter(); w.write(bytes); w.close(); return new Uint8Array(await new Response(ds.readable).arrayBuffer()); } catch (e) { return null; } }
  async function parse(buf) {
    var dv = new DataView(buf), info = { type: '?', width: 0, height: 0, exif: null, xmp: [], texts: [], c2pa: [], iptc: false, icc: false, notes: [] }, i;
    var b0 = dv.byteLength > 1 ? dv.getUint16(0) : 0;
    if (b0 === 0xFFD8) {                                                              // JPEG
      info.type = 'JPEG'; i = 2;
      while (i + 4 <= dv.byteLength) {
        if (dv.getUint8(i) !== 0xFF) { i++; continue; } var m = dv.getUint8(i + 1);
        if (m === 0xFF) { i++; continue; } if (m === 0xD9 || m === 0xDA) break; if (m >= 0xD0 && m <= 0xD7 || m === 0x01) { i += 2; continue; }
        var L = dv.getUint16(i + 2), s = i + 4, n = L - 2; if (L < 2 || i + 2 + L > dv.byteLength) { info.notes.push('The file ends in the middle of a data block.'); break; }
        if ((m >= 0xC0 && m <= 0xCF) && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) { info.height = dv.getUint16(s + 1); info.width = dv.getUint16(s + 3); }
        else if (m === 0xE1 && ascii(dv, s, 6) === 'Exif\0\0') info.exif = readTiff(dv, s + 6, n - 6);
        else if (m === 0xE1 && ascii(dv, s, 29) === 'http://ns.adobe.com/xap/1.0/\0') info.xmp.push(utf8(buf.slice(s + 29, s + n)));
        else if (m === 0xE1 && ascii(dv, s, 35).indexOf('http://ns.adobe.com/xmp/extension/') === 0) info.xmp.push(utf8(buf.slice(s + 75, s + n)));
        else if (m === 0xEB) { var ab = buf.slice(s, s + n); ab.jp = true; info.c2pa.push(ab); }   // JUMBF boxes live here, split over several segments
        else if (m === 0xED) info.iptc = true; else if (m === 0xE2 && ascii(dv, s, 11) === 'ICC_PROFILE') info.icc = true;
        i += 2 + L;
      }
    } else if (b0 === 0x8950) {                                                         // PNG
      info.type = 'PNG'; i = 8;
      while (i + 12 <= dv.byteLength) {
        var len = dv.getUint32(i), name = ascii(dv, i + 4, 4), d = i + 8; if (d + len > dv.byteLength) { info.notes.push('The file ends in the middle of a data block.'); break; }
        if (name === 'IHDR') { info.width = dv.getUint32(d); info.height = dv.getUint32(d + 4); }
        else if (name === 'tEXt') { var raw = new Uint8Array(buf, d, len), z = raw.indexOf(0); info.texts.push([String.fromCharCode.apply(null, raw.slice(0, z)), utf8(raw.slice(z + 1))]); }
        else if (name === 'zTXt') { var rz = new Uint8Array(buf, d, len), zz = rz.indexOf(0), un = await inflate(rz.slice(zz + 2)); info.texts.push([String.fromCharCode.apply(null, rz.slice(0, zz)), un ? utf8(un) : '(compressed text could not be read)']); }
        else if (name === 'iTXt') { var ri = new Uint8Array(buf, d, len), k = ri.indexOf(0), flag = ri[k + 1], p = k + 3, q = ri.indexOf(0, p), q2 = ri.indexOf(0, q + 1), body = ri.slice(q2 + 1); if (flag === 1) body = await inflate(body) || new Uint8Array(); var kw = String.fromCharCode.apply(null, ri.slice(0, k)), tx = utf8(body); if (kw === 'XML:com.adobe.xmp') info.xmp.push(tx); else info.texts.push([kw, tx]); }
        else if (name === 'eXIf') info.exif = readTiff(dv, d, len);
        else if (name === 'caBX') info.c2pa.push(buf.slice(d, d + len));
        else if (name === 'iCCP') info.icc = true; else if (name === 'IEND') break;
        i += 12 + len;
      }
    } else if (b0 === 0x5249 && ascii(dv, 8, 4) === 'WEBP') {                           // WebP
      info.type = 'WebP'; i = 12;
      while (i + 8 <= dv.byteLength) {
        var nm = ascii(dv, i, 4), sz = dv.getUint32(i + 4, true), dd = i + 8; if (dd + sz > dv.byteLength) { info.notes.push('The file ends in the middle of a data block.'); break; }
        if (nm === 'VP8X') { info.width = 1 + (dv.getUint8(dd + 4) | dv.getUint8(dd + 5) << 8 | dv.getUint8(dd + 6) << 16); info.height = 1 + (dv.getUint8(dd + 7) | dv.getUint8(dd + 8) << 8 | dv.getUint8(dd + 9) << 16); }
        else if (nm === 'EXIF') { var off = ascii(dv, dd, 6) === 'Exif\0\0' ? 6 : 0; info.exif = readTiff(dv, dd + off, sz - off); }
        else if (nm === 'XMP ') info.xmp.push(utf8(buf.slice(dd, dd + sz))); else if (nm === 'C2PA') info.c2pa.push(buf.slice(dd, dd + sz)); else if (nm === 'ICCP') info.icc = true;
        i += 8 + sz + (sz & 1);
      }
    } else if (b0 === 0x4749) { info.type = 'GIF'; info.width = dv.getUint16(6, true); info.height = dv.getUint16(8, true); info.notes.push('GIF files rarely carry camera or credential data, so only the size is shown.'); }
    else if ((b0 === 0x4949 || b0 === 0x4D4D) && dv.byteLength > 8) { info.type = 'TIFF'; info.exif = readTiff(dv, 0, dv.byteLength); }
    else if (ascii(dv, 4, 4) === 'ftyp') { info.type = ascii(dv, 8, 4).indexOf('avif') === 0 ? 'AVIF' : /^(heic|heix|mif1|msf1)/.test(ascii(dv, 8, 4)) ? 'HEIC' : 'MP4 or similar'; info.notes.push(info.type + ' files keep their metadata in a way this checker does not read yet. Only a rough search for content credentials is made.'); info.c2pa.push(buf.slice(0, Math.min(buf.byteLength, 4000000))); }
    return info;
  }
  /* ---------- reading the meaning ---------- */
  function strings(buf, minLen) { var u = new Uint8Array(buf), out = [], cur = '', i; for (i = 0; i < u.length; i++) { var c = u[i]; if (c >= 32 && c < 127) cur += String.fromCharCode(c); else { if (cur.length >= minLen) out.push(cur); cur = ''; } } if (cur.length >= minLen) out.push(cur); return out; }
  /* a small reader for the signed-record format (JUMBF boxes holding CBOR); it reads, it does not verify signatures */
  function cborRead(u, o, depth) {
    if (depth > 12 || o >= u.length) throw new Error('deep'); var b = u[o++], mt = b >> 5, ai = b & 31, n, v, i;
    function arg() { if (ai < 24) return ai; var sz = ai === 24 ? 1 : ai === 25 ? 2 : ai === 26 ? 4 : ai === 27 ? 8 : 0; if (!sz) throw new Error('indefinite'); var x = 0; for (var k = 0; k < sz; k++) x = x * 256 + u[o++]; return x; }
    if (mt === 7) { if (ai === 25) o += 2; else if (ai === 26) o += 4; else if (ai === 27) o += 8; else if (ai === 24) o += 1; return [ai === 20 ? false : ai === 21 ? true : null, o]; }
    n = arg();
    if (mt === 0) return [n, o]; if (mt === 1) return [-1 - n, o];
    if (mt === 2) { o += n; return [{ bytes: n }, o]; }
    if (mt === 3) { if (o + n > u.length) throw new Error('short'); v = new TextDecoder().decode(u.slice(o, o + n)); return [v, o + n]; }
    if (mt === 4) { v = []; if (n > 5000) throw new Error('big'); for (i = 0; i < n; i++) { var r = cborRead(u, o, depth + 1); v.push(r[0]); o = r[1]; } return [v, o]; }
    if (mt === 5) { v = {}; if (n > 5000) throw new Error('big'); for (i = 0; i < n; i++) { var k1 = cborRead(u, o, depth + 1); var v1 = cborRead(u, k1[1], depth + 1); v[String(k1[0])] = v1[0]; o = v1[1]; } return [v, o]; }
    if (mt === 6) return cborRead(u, o, depth + 1);
    throw new Error('type');
  }
  function jumbfBoxes(u, start, end, fn, depth) {
    var o = start; depth = depth || 0;
    while (o + 8 <= end && depth < 8) {
      var len = ((u[o] << 24) | (u[o + 1] << 16) | (u[o + 2] << 8) | u[o + 3]) >>> 0, type = String.fromCharCode(u[o + 4], u[o + 5], u[o + 6], u[o + 7]), hdr = 8;
      if (len === 1) { len = 0; for (var k = 0; k < 8; k++) len = len * 256 + u[o + 8 + k]; hdr = 16; } else if (len === 0) len = end - o;
      if (len < hdr || o + len > end) break; fn(type, o + hdr, o + len, depth); if (type === 'jumb') jumbfBoxes(u, o + hdr, o + len, fn, depth + 1); o += len;
    }
  }
  function certNames(u) {                                                         // names written inside the signer's certificate (DER)
    var out = [], i; for (i = 0; i + 8 < u.length; i++) { if (u[i] === 0x06 && u[i + 1] === 0x03 && u[i + 2] === 0x55 && u[i + 3] === 0x04 && (u[i + 4] === 0x03 || u[i + 4] === 0x0A) && (u[i + 5] === 0x0C || u[i + 5] === 0x13)) { var l = u[i + 6]; if (l < 80 && i + 7 + l <= u.length) { var s = new TextDecoder().decode(u.slice(i + 7, i + 7 + l)); if (/^[\x20-\x7e\u00c0-\u024f]+$/.test(s)) out.push(s); } } }
    return out.filter(function (v, k, a) { return a.indexOf(v) === k; }).slice(0, 6);
  }
  function joinBlocks(blocks) {                                                   // JPEG splits one record over several APP11 segments; the others hold it whole
    var parts = {}, out = [];
    blocks.forEach(function (b) {
      var u = new Uint8Array(b); if (!b.jp) { out.push(u); return; }
      if (u.length < 8 || u[0] !== 0x4A || u[1] !== 0x50) return; var en = (u[2] << 8) | u[3], z = ((u[4] << 24) | (u[5] << 16) | (u[6] << 8) | u[7]) >>> 0;
      (parts[en] = parts[en] || []).push({ z: z, data: z > 1 ? u.slice(16) : u.slice(8) });   // later segments repeat the 8-byte box header
    });
    Object.keys(parts).forEach(function (en) { var ps = parts[en].sort(function (x, y) { return x.z - y.z; }), n = ps.reduce(function (s, p) { return s + p.data.length; }, 0), j = new Uint8Array(n), o = 0; ps.forEach(function (p) { j.set(p.data, o); o += p.data.length; }); out.push(j); });
    return out;
  }
  function c2paFacts(blocks) {
    var res = { found: false, labels: [], generators: [], actions: [], sources: [], agents: [], titles: [], signers: [] };
    joinBlocks(blocks).forEach(function (u) {
      var raw = '', k; for (k = 0; k < Math.min(u.length, 4000000); k++) raw += u[k] >= 32 && u[k] < 127 ? String.fromCharCode(u[k]) : '\u0000';
      if (!(/jumb/.test(raw) && /c2pa|c2ma|c2cl/.test(raw))) return; res.found = true;
      try {
        jumbfBoxes(u, 0, u.length, function (type, s, e) {
          if (type === 'jumd') { var j = s + 17, lab = ''; while (j < e && u[j]) lab += String.fromCharCode(u[j++]); if (lab) res.labels.push(lab); }
          else if (type === 'cbor') { try { var val = cborRead(u, s, 0)[0]; if (val && typeof val === 'object') {
            if (typeof val.claim_generator === 'string') res.generators.push(val.claim_generator);
            if (Array.isArray(val.claim_generator_info)) val.claim_generator_info.forEach(function (g) { if (g && g.name) res.generators.push(g.name + (g.version ? ' ' + g.version : '')); });
            ['title', 'dc:title'].forEach(function (key) { if (typeof val[key] === 'string') res.titles.push(val[key]); });
            if (Array.isArray(val.actions)) val.actions.forEach(function (ac) { if (!ac) return; if (ac.action) res.actions.push(ac.action); if (ac.digitalSourceType) res.sources.push(ac.digitalSourceType); var sa = ac.softwareAgent; if (typeof sa === 'string') res.agents.push(sa); else if (sa && sa.name) res.agents.push(sa.name); });
          } } catch (x) { /* this part is not plain data */ } }
          else if (/^(uuid|cbor|bfdb|bidb)$/.test(type) === false && e - s > 100) { certNames(u.slice(s, e)).forEach(function (n) { res.signers.push(n); }); }
        });
        certNames(u).forEach(function (n) { res.signers.push(n); });
      } catch (x) { /* damaged block: the presence is still reported */ }
    });
    ['labels', 'generators', 'actions', 'sources', 'agents', 'titles', 'signers'].forEach(function (k) { res[k] = res[k].filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 8); });
    return res;
  }
  var AI_NAMES = /(midjourney|dall[-· ]?e|firefly|stable ?diffusion|sdxl|comfyui|automatic1111|invokeai|novelai|leonardo\.?ai|ideogram|imagen|gemini|flux|openai|chatgpt|bing image|copilot designer|nano banana|runway|kling|sora|veo|adobe generative|generative fill|generative ai|made with ai|ai[- ]generated)/i;
  function fmtExif(t, g) {
    var rows = [], k, v;
    Object.keys(t).forEach(function (key) { k = +key; v = t[key]; if (TAGS[k] === undefined) return; if (Array.isArray(v)) v = v.join(', '); if (typeof v === 'number' && !isFinite(v)) return; if (k === 0x829A && typeof v === 'number') v = v >= 1 ? v : '1/' + Math.round(1 / v); if (typeof v === 'number' && v % 1) v = Math.round(v * 1000) / 1000; if (v === '' || v === undefined) return; rows.push([TAGS[k], String(v)]); });
    return rows;
  }
  function gpsOf(g) {
    if (!g || !g[2] || !g[4]) return null; function d(a, ref) { if (!Array.isArray(a) || a.length < 3) return null; var x = a[0] + a[1] / 60 + a[2] / 3600; return (ref === 'S' || ref === 'W') ? -x : x; }
    var lat = d(g[2], g[1]), lon = d(g[4], g[3]); return lat === null || lon === null ? null : { lat: lat, lon: lon, alt: typeof g[6] === 'number' ? g[6] : null };
  }
  /* ---------- the page ---------- */
  root.innerHTML = '<div class="tcard"><label class="ic-drop" id="drop" for="file"><b>Choose a picture</b> or drop it here<br><span class="thint">JPEG, PNG, WebP, GIF, TIFF, HEIC or AVIF. It stays on your device: nothing is uploaded.</span></label><input id="file" type="file" accept="image/*" hidden></div><div id="out"></div>' +
    '<div class="tcard"><h2 style="margin-top:0">How to read the result</h2><ul><li><b>AI traces found</b> means the file says an AI tool made or changed it. That is usually reliable, because the tool wrote it there.</li><li><b>Nothing found</b> proves nothing. Screenshots, re-uploads and most apps wipe this information, and anyone can edit or delete it.</li><li>Camera data can be faked as easily as it can be read. Treat it as one clue, not as proof.</li><li><b>Content credentials</b> are signed records of where a picture came from. This tool shows that they exist but <b>cannot check the signature</b>; to verify them use the official <a href="https://contentcredentials.org/verify" target="_blank" rel="noopener noreferrer">Content Credentials Verify</a> page.</li><li>No tool can tell for sure whether a picture is real. Also check who published it, look for the original source, and search for the picture with a reverse image search.</li><li>This tool deliberately gives no “AI or real” score, because such scores are not reliable. <a href="/blog/can-you-trust-an-ai-detector/">Read why</a>.</li></ul></div>';
  var cur = null;
  async function run(file) {
    $('#out').innerHTML = '<div class="tcard"><p>Reading ' + esc(file.name) + '…</p></div>';
    var buf; try { buf = await file.arrayBuffer(); } catch (e) { $('#out').innerHTML = '<div class="tcard"><p>⚠ That file could not be read.</p></div>'; return; }
    var info; try { info = await parse(buf); } catch (e) { $('#out').innerHTML = '<div class="tcard"><p>⚠ This file is damaged or is not a picture this tool can read (' + esc(e.message) + ').</p></div>'; return; }
    if (info.type === '?') { $('#out').innerHTML = '<div class="tcard"><p>⚠ This does not look like a picture file I can read. Try a JPEG, PNG or WebP.</p></div>'; return; }
    cur = { file: file, info: info };
    var ex = info.exif && info.exif.ok ? info.exif : null, rows = ex ? fmtExif(ex.tags) : [], gps = ex ? gpsOf(ex.gps) : null, c2 = c2paFacts(info.c2pa), traces = [], xmpAll = info.xmp.join('\n');
    // traces of AI tools
    if (/trainedAlgorithmicMedia/.test(xmpAll)) traces.push('The picture’s XMP data says its source type is “trained algorithmic media” (made by an AI model).'); if (/compositeWithTrainedAlgorithmicMedia/.test(xmpAll)) traces.push('The XMP data says it is a composite that includes AI-made content.'); else if (/algorithmicMedia|compositeSynthetic/.test(xmpAll)) traces.push('The XMP data marks it as computer-made media.');
    if (c2.sources.some(function (s) { return /trainedAlgorithmicMedia/.test(s); })) traces.push('The content credentials mark it as made by an AI model.');
    var soft = ex && ex.tags[0x0131] ? String(ex.tags[0x0131]) : ''; if (soft && AI_NAMES.test(soft)) traces.push('The “Software” field names an AI tool: ' + soft + '.');
    ['CreatorTool', 'softwareAgent', 'Software'].forEach(function (key) { var m = new RegExp(key + '[^<>"]{0,6}[>"=]\\s*"?([^<"]{3,80})', 'i').exec(xmpAll); if (m && AI_NAMES.test(m[1])) traces.push('The XMP “' + key + '” field names an AI tool: ' + m[1].trim() + '.'); });
    c2.generators.concat(c2.agents).forEach(function (g) { if (AI_NAMES.test(g)) traces.push('The content credentials say it was made with: ' + g + '.'); });
    info.texts.forEach(function (t) { var key = t[0], val = t[1]; if (/^(parameters|prompt|workflow|Dream|sd-metadata|invokeai_metadata|Comment)$/i.test(key) && (/Steps: ?\d+|Sampler|CFG scale|"class_type"|"ckpt_name"|negative prompt|Negative prompt/i.test(val) || /^(workflow|prompt|sd-metadata|invokeai_metadata|Dream)$/i.test(key))) traces.push('The PNG contains a “' + key + '” text block of the kind Stable Diffusion tools such as AUTOMATIC1111, ComfyUI or InvokeAI save (the text of the prompt and the settings).'); else if (AI_NAMES.test(val) && val.length < 4000) traces.push('The PNG text field “' + key + '” mentions an AI tool.'); });
    traces = traces.filter(function (v, i, a) { return a.indexOf(v) === i; });
    var camera = ex && (ex.tags[0x010F] || ex.tags[0x0110]), html = '';
    var verdict = traces.length ? ['⚠', 'Traces of AI found', 'The file itself says an AI tool was involved.', '#b45309'] : c2.found ? ['🔏', 'Content credentials found (not checked)', 'A signed record is attached. Verify it on the official page before you rely on it.', '#1d4ed8'] : camera ? ['📷', 'Looks like it came with camera data', 'It has camera details. These can be edited or copied from another picture.', '#15803d'] : ['❔', 'No origin information found', 'That tells you nothing either way: most apps and websites remove it.', '#475569'];
    html += '<div class="tcard" style="border-left:6px solid ' + verdict[3] + '"><h2 style="margin:0 0 4px">' + verdict[0] + ' ' + verdict[1] + '</h2><p style="margin:0">' + verdict[2] + '</p></div>';
    html += '<div class="tcard"><div class="hl-tiles"><div><span>File</span><b style="font-size:.9rem;word-break:break-all">' + esc(file.name) + '</b></div><div><span>Type and size</span><b style="font-size:.95rem">' + info.type + ' · ' + (file.size < 1048576 ? (file.size / 1024).toFixed(1) + ' KB' : (file.size / 1048576).toFixed(2) + ' MB') + '</b></div><div><span>Pixels</span><b style="font-size:.95rem">' + (info.width ? info.width + ' × ' + info.height : '–') + '</b></div></div></div>';
    if (traces.length) html += '<div class="tcard"><h2 style="margin-top:0">AI traces</h2><ul>' + traces.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
    html += '<div class="tcard"><h2 style="margin-top:0">Content credentials (C2PA)</h2>' + (c2.found ? '<p>✔ A content-credentials block is present. <b>Its signature was not checked here.</b></p>' + (c2.generators.length ? '<p>Made or edited with: <b>' + c2.generators.map(esc).join(' ') + '</b></p>' : '') + (c2.agents.length ? '<p>Software named in it: <b>' + c2.agents.map(esc).join(', ') + '</b></p>' : '') + (c2.actions.length ? '<p class="thint">Recorded actions: ' + c2.actions.map(esc).join(', ') + '</p>' : '') + (c2.sources.length ? '<p class="thint">Source type: ' + c2.sources.map(function (s) { return esc(s.replace(/^.*digitalsourcetype\//, '')); }).join(', ') + '</p>' : '') + (c2.titles.length ? '<p class="thint">Title: ' + c2.titles.map(esc).join(', ') + '</p>' : '') + (c2.signers.length ? '<p class="thint">Names inside the signer’s certificate: ' + c2.signers.map(esc).join('; ') + ' (anyone can put a name in a certificate; the official checker tells you whether it is trusted).</p>' : '') : '<p>None found. That is normal for most pictures.</p>') + '</div>';
    html += '<div class="tcard"><h2 style="margin-top:0">Camera and file details</h2>' + (rows.length ? '<table class="hl-table"><tbody>' + rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>' : '<p>No camera data (EXIF) found.</p>') + (info.xmp.length ? '<p class="thint">XMP data present (' + info.xmp.join('').length + ' characters).</p>' : '') + (info.iptc ? '<p class="thint">IPTC caption data present.</p>' : '') + '</div>';
    if (gps) html += '<div class="tcard" style="border-left:6px solid #b91c1c"><h2 style="margin-top:0">📍 This picture contains a location</h2><p>Taken near <b>' + gps.lat.toFixed(5) + ', ' + gps.lon.toFixed(5) + '</b>' + (gps.alt !== null ? ' at about ' + Math.round(gps.alt) + ' m' : '') + '. Anyone who gets the file can read this. Remove it before you share the picture publicly.</p></div>';
    if (info.texts.length) html += '<div class="tcard"><h2 style="margin-top:0">Text stored in the file</h2><table class="hl-table"><tbody>' + info.texts.map(function (t) { return '<tr><td style="white-space:nowrap">' + esc(t[0]) + '</td><td style="word-break:break-word">' + esc(t[1].length > 600 ? t[1].slice(0, 600) + '… (' + t[1].length + ' characters)' : t[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    if (info.notes.length) html += '<div class="tcard"><p class="thint">' + info.notes.map(esc).join(' ') + '</p></div>';
    html += '<div class="tcard"><h2 style="margin-top:0">Remove the hidden information</h2><p>Make a clean copy with no location, camera or software details. It redraws the picture, so any content credentials are removed too and the file is saved again as ' + (info.type === 'JPEG' ? 'a JPEG' : 'a PNG') + '.</p><p><button type="button" class="tbtn tbtn--primary" id="clean">Download a clean copy</button> <span class="thint" id="cleanmsg"></span></p></div>';
    $('#out').innerHTML = html;
  }
  async function clean() {
    if (!cur) return; var m = $('#cleanmsg'); try {
      var bmp = await createImageBitmap(cur.file), cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height; var cx = cv.getContext('2d'); if (cur.info.type === 'JPEG') { cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); } cx.drawImage(bmp, 0, 0);
      var type = cur.info.type === 'JPEG' ? 'image/jpeg' : 'image/png', blob = await new Promise(function (r) { cv.toBlob(r, type, 0.95); }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = cur.file.name.replace(/\.[^.]+$/, '') + '-clean.' + (type === 'image/jpeg' ? 'jpg' : 'png'); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000); m.textContent = 'Done: ' + a.download;
    } catch (e) { m.textContent = 'This browser could not redraw that file type.'; }
  }
  var drop = $('#drop'), inp = $('#file');
  inp.addEventListener('change', function () { if (inp.files[0]) run(inp.files[0]); });
  ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('on'); }); });
  ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('on'); if (ev === 'drop' && e.dataTransfer.files[0]) run(e.dataTransfer.files[0]); }); });
  root.addEventListener('click', function (e) { if (e.target.id === 'clean') clean(); });
})();
