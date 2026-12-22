/* Writing to Markdown: paste from Word, Google Docs or a web page, or open a .docx file. Everything happens in the browser.
 * Steps: (1) the source is cleaned into simple, tidy HTML (headings, lists, tables, bold and italic, links, pictures),
 *        (2) that tidy HTML is written out as Markdown.  Uses MD from mdlib.js for the preview. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc;
  document.body.classList.add('tool-compact');
  var DEF = { bullet: '-', em: '*', br: 'spaces', pics: 'files', under: 'drop', escape: true };
  var S = Object.assign({}, DEF, T.store.get('mdc', {}));
  var HEAD_RE = /^h[1-6]$/, BLOCK_RE = /^(p|div|h[1-6]|ul|ol|li|table|tr|td|th|pre|blockquote|hr|section|article|header|footer|figure|dl|dt|dd|center)$/;
  var MONO_RE = /consolas|courier|mono|menlo|lucida console|source code|fira code/i;
  var state = { mode: 'none', html: '', text: '', name: 'document', images: [], notes: [] };

  /* ================= small helpers ================= */
  function styleOf(el, prop) { var m = new RegExp('(?:^|;)\\s*' + prop + '\\s*:\\s*([^;]+)', 'i').exec(el.getAttribute && el.getAttribute('style') || ''); return m ? m[1].trim().toLowerCase() : ''; }
  function collapse(t) { return t.replace(/[ \t\r\n\u00a0\u2007\u202f]+/g, ' '); }
  function escHtml(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function attr(t) { return escHtml(t).replace(/"/g, '&quot;'); }
  function isBold(w) { return w === 'bold' || w === 'bolder' || parseInt(w, 10) >= 600; }
  function unsafeLink(u) { return /^\s*(javascript|vbscript|data|file):/i.test(u); }
  function cleanHref(h) {
    h = (h || '').trim(); if (!h) return '';
    var m = /safelinks\.protection\.outlook\.com\/.*[?&]url=([^&]+)/i.exec(h); if (m) { try { h = decodeURIComponent(m[1]); } catch (e) { /* keep */ } }
    var g = /^https?:\/\/www\.google\.[a-z.]+\/url\?(?:.*&)?(?:q|url)=([^&]+)/i.exec(h); if (g) { try { h = decodeURIComponent(g[1]); } catch (e) { /* keep */ } }
    return unsafeLink(h) ? '' : h;
  }

  /* ================= runs: pieces of text with their formatting ================= */
  function sameFormat(a, b) { return !a.br && !b.br && !a.html && !b.html && !a.fn && !b.fn && a.b === b.b && a.i === b.i && a.s === b.s && a.c === b.c && a.u === b.u && a.sup === b.sup && a.sub === b.sub && a.href === b.href; }
  function runsToHtml(runs) {
    var seq = [], k, r;
    for (k = 0; k < runs.length; k++) { r = runs[k]; if (seq.length && sameFormat(seq[seq.length - 1], r)) seq[seq.length - 1] = Object.assign({}, seq[seq.length - 1], { t: seq[seq.length - 1].t + r.t }); else seq.push(Object.assign({}, r)); }
    /* tidy spaces around line breaks and at the ends */
    var atStart = true, prevSpace = false;
    seq.forEach(function (x) {
      if (x.br) { atStart = true; prevSpace = false; return; }
      if (x.t === undefined) { atStart = false; prevSpace = false; return; }
      x.t = x.t.replace(/ {2,}/g, ' ');
      if (atStart || prevSpace) x.t = x.t.replace(/^ /, '');
      if (x.t) { atStart = false; prevSpace = / $/.test(x.t); }
    });
    for (k = 0; k < seq.length; k++) if (seq[k].br || seq[k + 1] === undefined || seq[k + 1].br) { if (seq[k].t !== undefined) seq[k].t = seq[k].t.replace(/ $/, ''); }
    seq = seq.filter(function (x) { return x.br || x.html || x.fn || x.t; });
    while (seq.length && seq[seq.length - 1].br) seq.pop(); while (seq.length && seq[0].br) seq.shift();
    var out = '', i = 0;
    while (i < seq.length) {
      var x = seq[i];
      if (x.href !== undefined && x.href && !x.br && !x.html) {
        var j = i, inner = ''; while (j < seq.length && seq[j].href === x.href && !seq[j].br) { inner += fmt(seq[j], true); j++; }
        out += '<a href="' + attr(x.href) + '">' + inner + '</a>'; i = j; continue;
      }
      out += fmt(x, false); i++;
    }
    return out;
  }
  function fmt(x, inLink) {
    if (x.br) return '<br>'; if (x.html) return x.html; if (x.fn) return '<sup class="fn" data-id="' + x.fn + '">' + x.fn + '</sup>';
    var h = escHtml(x.t);
    if (x.c) h = '<code>' + h + '</code>'; if (x.sup) h = '<sup>' + h + '</sup>'; if (x.sub) h = '<sub>' + h + '</sub>';
    if (x.s) h = '<del>' + h + '</del>'; if (x.u && !inLink) h = '<u>' + h + '</u>';
    if (x.i) h = '<em>' + h + '</em>'; if (x.b) h = '<strong>' + h + '</strong>';
    return h;
  }

  /* ================= (1a) cleaning pasted HTML ================= */
  function imgHtml(el) {
    var src = (el.getAttribute('src') || '').trim(), alt = (el.getAttribute('alt') || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
    if (/^(https?:|data:image\/)/i.test(src)) return '<img src="' + attr(src) + '" alt="' + attr(alt) + '">';
    state.notes.push('pic'); return '<img alt="' + attr(alt) + '" data-missing="1">';
  }
  function collectRuns(node, st, runs) {
    var k, c;
    if (node.nodeType === 3) { var t = collapse(node.nodeValue); if (t) runs.push(Object.assign({ t: t }, st)); return; }
    if (node.nodeType !== 1) return;
    var tag = node.nodeName.toLowerCase();
    if (/^(script|style|head|meta|link|title|xml|object|noscript|template|svg)$/.test(tag) || /^o:p$/.test(tag)) return;
    if (tag === 'br') { runs.push({ br: true }); return; }
    if (tag === 'img') { runs.push({ html: imgHtml(node) }); return; }
    if (/^(input|button|select|textarea)$/.test(tag)) return;
    var s2 = Object.assign({}, st);
    if (tag === 'b' || tag === 'strong') s2.b = true; if (tag === 'i' || tag === 'em' || tag === 'cite' || tag === 'var' || tag === 'dfn') s2.i = true;
    if (tag === 's' || tag === 'strike' || tag === 'del') s2.s = true; if (tag === 'u' || tag === 'ins') s2.u = true;
    if (/^(code|kbd|tt|samp)$/.test(tag)) s2.c = true; if (tag === 'sup') s2.sup = true; if (tag === 'sub') s2.sub = true;
    if (tag === 'font' && MONO_RE.test(node.getAttribute('face') || '')) s2.c = true;
    var fw = styleOf(node, 'font-weight'); if (fw) s2.b = isBold(fw);
    var fs = styleOf(node, 'font-style'); if (fs) s2.i = /italic|oblique/.test(fs);
    var td = styleOf(node, 'text-decoration(?:-line)?'); if (td) { if (/line-through/.test(td)) s2.s = true; if (/underline/.test(td)) s2.u = true; }
    var va = styleOf(node, 'vertical-align'); if (/^super/.test(va)) s2.sup = true; else if (/^sub/.test(va)) s2.sub = true;
    var ff = styleOf(node, 'font-family'); if (ff && MONO_RE.test(ff)) s2.c = true;
    if (tag === 'a') {
      var href = cleanHref(node.getAttribute('href'));
      if (href && href.charAt(0) !== '#' && !/_toc|_ref\d/i.test(href)) { s2.href = href; s2.u = false; }
    }
    var isBlock = BLOCK_RE.test(tag), before = runs.length;
    if (isBlock && runs.length && !runs[runs.length - 1].br) runs.push({ br: true });
    for (k = 0, c = node.childNodes; k < c.length; k++) collectRuns(c[k], s2, runs);
    if (isBlock && runs.length > before && !runs[runs.length - 1].br) runs.push({ br: true });
  }
  function inlineHtml(nodes) { var runs = []; nodes.forEach(function (n) { collectRuns(n, {}, runs); }); return runsToHtml(runs); }

  function isMonoPara(el) {
    var any = false, ok = true;
    (function w(n) { var k; if (!ok) return; if (n.nodeType === 3) { if (n.nodeValue.trim()) { any = true; var p = n.parentNode, mono = false; while (p && p !== el.parentNode) { var tg = p.nodeName.toLowerCase(), ff = styleOf(p, 'font-family'); if (/^(code|kbd|tt|samp)$/.test(tg) || (ff && MONO_RE.test(ff)) || (tg === 'font' && MONO_RE.test(p.getAttribute('face') || ''))) { mono = true; break; } p = p.parentNode; } if (!mono) ok = false; } return; } if (n.nodeType === 1) for (k = 0; k < n.childNodes.length; k++) w(n.childNodes[k]); })(el);
    return any && ok;
  }
  function plainText(el) { var out = ''; (function w(n) { if (n.nodeType === 3) out += n.nodeValue.replace(/\u00a0/g, ' '); else if (n.nodeType === 1) { if (n.nodeName.toLowerCase() === 'br') out += '\n'; for (var k = 0; k < n.childNodes.length; k++) w(n.childNodes[k]); } })(el); return out.replace(/\r/g, '').replace(/\n$/, ''); }
  function hasBlockChild(el) { return !!el.querySelector('p,div,h1,h2,h3,h4,h5,h6,ul,ol,table,pre,blockquote,hr,li'); }

  /* lists made of Word's "list paragraphs" (and docx numbering): collects items and builds nested <ul>/<ol> */
  function ListBuilder() { this.stack = []; this.html = ''; }
  ListBuilder.prototype.add = function (level, ordered, start, content) {
    var st = this.stack, tag = ordered ? 'ol' : 'ul';
    while (st.length && st[st.length - 1].level > level) { this.html += '</li></' + st.pop().tag + '>'; }
    if (st.length && st[st.length - 1].level === level) { if (st[st.length - 1].tag !== tag) { this.html += '</li></' + st.pop().tag + '>'; } else this.html += '</li>'; }
    if (!st.length || st[st.length - 1].level < level) { this.html += '<' + tag + (ordered && start > 1 ? ' start="' + start + '"' : '') + '>'; st.push({ level: level, tag: tag }); }
    else if (st[st.length - 1].level === level && st[st.length - 1].tag !== tag) { this.html += '<' + tag + '>'; st.push({ level: level, tag: tag }); }
    this.html += '<li>' + content;
  };
  ListBuilder.prototype.close = function () { while (this.stack.length) this.html += '</li></' + this.stack.pop().tag + '>'; return this.html; };

  function wordListInfo(el) {
    var style = el.getAttribute('style') || '', cls = el.getAttribute('class') || '', m = /mso-list:\s*[^;]*?level(\d+)/i.exec(style), listy = /mso-list:/i.test(style) && !/mso-list:\s*none/i.test(style);
    if (!(listy || /^MsoListParagraph/i.test(cls))) return null;
    var marker = el.querySelector('span[style*="mso-list:Ignore"], span[style*="mso-list: Ignore"]');
    if (!m && !marker && !/^MsoListParagraph/i.test(cls)) return null;
    return { level: m ? +m[1] : 1, marker: marker };
  }
  function markerInfo(txt) {
    txt = (txt || '').replace(/[\u00a0\s]+/g, '').trim();
    var ord = /^\(?(\d+|[a-zA-Z]|[ivxlcdmIVXLCDM]+)[.)\]]$/.test(txt) && !/^[oO]$/.test(txt);
    var n = /^\(?(\d+)/.exec(txt);
    return { ordered: ord, start: n ? +n[1] : 1 };
  }

  function tableHtml(tbl) {
    var rows = [].slice.call(tbl.rows || tbl.querySelectorAll('tr')), grid = [], carry = {}, anyTh = !!tbl.querySelector('th'), r, hdr = [];
    rows.forEach(function (tr, ri) {
      var line = [], col = 0, cells = [].slice.call(tr.cells || tr.children).filter(function (c) { return /^t[dh]$/i.test(c.nodeName); });
      function fillCarry() { while (carry[col] > 0) { line.push({ h: '' }); carry[col]--; col++; } }
      cells.forEach(function (c) {
        fillCarry();
        var runs = []; collectRuns(c, {}, runs); var h = runsToHtml(runs), cs = Math.max(1, parseInt(c.getAttribute('colspan'), 10) || 1), rs = Math.max(1, parseInt(c.getAttribute('rowspan'), 10) || 1), k;
        line.push({ h: h, th: /^th$/i.test(c.nodeName) }); col++;
        for (k = 1; k < cs; k++) { line.push({ h: '' }); if (rs > 1) carry[col] = rs - 1; col++; }
        if (rs > 1) carry[col - cs] = rs - 1;
      });
      fillCarry(); grid.push(line);
    });
    var width = grid.reduce(function (m, l) { return Math.max(m, l.length); }, 0);
    if (!grid.length || !width) return '';
    return '<table>' + grid.map(function (l, ri) {
      var cells = []; for (var c = 0; c < width; c++) { var x = l[c] || { h: '' }; var th = ri === 0 || (anyTh && x.th); cells.push('<' + (th ? 'th' : 'td') + '>' + x.h + '</' + (th ? 'th' : 'td') + '>'); }
      return '<tr>' + cells.join('') + '</tr>';
    }).join('') + '</table>';
  }
  function listFromEl(el) {
    var tag = el.nodeName.toLowerCase(), start = parseInt(el.getAttribute('start'), 10), out = '<' + tag + (tag === 'ol' && start > 1 ? ' start="' + start + '"' : '') + '>';
    [].forEach.call(el.children, function (li) {
      if (!/^li$/i.test(li.nodeName)) return;
      var inline = [], nested = '';
      [].forEach.call(li.childNodes, function (n) { if (n.nodeType === 1 && /^(ul|ol)$/i.test(n.nodeName)) nested += listFromEl(n); else inline.push(n); });
      out += '<li>' + inlineHtml(inline) + nested + '</li>';
    });
    return out + '</' + tag + '>';
  }

  function walkBlocks(parent, out) {
    var buf = [], lists = null, code = null;
    function flushInline() { if (buf.length) { var h = inlineHtml(buf); if (h) out.push('<p>' + h + '</p>'); buf = []; } }
    function flushList() { if (lists) { out.push(lists.close()); lists = null; } }
    function flushCode() { if (code) { out.push('<pre><code>' + escHtml(code.join('\n')) + '</code></pre>'); code = null; } }
    function flushAll() { flushInline(); flushList(); flushCode(); }
    [].forEach.call(parent.childNodes, function (n) {
      if (n.nodeType === 8) return;
      if (n.nodeType === 3) { if (!n.nodeValue.trim() && !buf.length) return; buf.push(n); return; }
      if (n.nodeType !== 1) return;
      var tag = n.nodeName.toLowerCase();
      if (/^(script|style|head|meta|link|title|xml|noscript|template|colgroup)$/.test(tag) || tag === 'o:p') return;
      if (!BLOCK_RE.test(tag)) {
        /* inline element: either holds blocks (Google Docs wraps everything in <b>) or is part of a paragraph */
        if (hasBlockChild(n)) { flushAll(); walkBlocks(n, out); } else buf.push(n);
        return;
      }
      var wl = tag === 'p' ? wordListInfo(n) : null;
      if (wl) {
        flushInline(); flushCode();
        var mk = wl.marker ? wl.marker.textContent : '', info = markerInfo(mk);
        if (wl.marker) wl.marker.parentNode.removeChild(wl.marker);
        if (!lists) lists = new ListBuilder();
        lists.add(wl.level, info.ordered, info.start, inlineHtml([n]));
        return;
      }
      flushInline(); flushList();
      if (tag === 'p' || (tag === 'div' && !hasBlockChild(n))) {
        if (isMonoPara(n)) { (code = code || []).push(plainText(n)); return; }
        flushCode();
        var h = inlineHtml([n]); if (!h) return;
        var cls = n.getAttribute('class') || '';
        if (/^MsoTitle/i.test(cls)) out.push('<h1>' + h + '</h1>');
        else if (/^Mso(Quote|IntenseQuote)/i.test(cls)) out.push('<blockquote><p>' + h + '</p></blockquote>');
        else out.push('<p>' + h + '</p>');
        return;
      }
      flushCode();
      if (HEAD_RE.test(tag)) { var hh = inlineHtml([n]); if (hh) out.push('<' + tag + '>' + hh + '</' + tag + '>'); }
      else if (tag === 'ul' || tag === 'ol') out.push(listFromEl(n));
      else if (tag === 'table') { var th = tableHtml(n); if (th) out.push(th); }
      else if (tag === 'pre') { var tx = plainText(n); if (tx.trim()) out.push('<pre><code>' + escHtml(tx) + '</code></pre>'); }
      else if (tag === 'blockquote') { var inner = []; walkBlocks(n, inner); if (inner.length) out.push('<blockquote>' + inner.join('') + '</blockquote>'); }
      else if (tag === 'hr') out.push('<hr>');
      else if (tag === 'li') { out.push('<ul>' + '<li>' + inlineHtml([n]) + '</li></ul>'); }
      else walkBlocks(n, out);
    });
    flushAll();
  }
  function cleanClipboardHtml(html) {
    state.notes = [];
    var doc = new DOMParser().parseFromString(html, 'text/html'), out = [];
    walkBlocks(doc.body, out);
    return out.join('\n');
  }
  function textToHtml(text) { return text.split(/\n{2,}/).map(function (p) { return p.trim() ? '<p>' + escHtml(p.trim()).replace(/\n/g, '<br>') + '</p>' : ''; }).join('\n'); }

  /* ================= (1b) reading a .docx file ================= */
  function u8text(u8) { return new TextDecoder('utf-8').decode(u8); }
  function unzip(buf) {
    var u8 = new Uint8Array(buf), dv = new DataView(buf), e = -1, i;
    for (i = u8.length - 22; i >= Math.max(0, u8.length - 65600); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('This is not a .docx file (it is not a zip archive).');
    var count = dv.getUint16(e + 10, true), p = dv.getUint32(e + 16, true), ent = {};
    for (i = 0; i < count; i++) {
      if (dv.getUint32(p, true) !== 0x02014b50) break;
      var nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      ent[u8text(u8.subarray(p + 46, p + 46 + nl))] = { method: dv.getUint16(p + 10, true), csize: dv.getUint32(p + 20, true), lho: dv.getUint32(p + 42, true) };
      p += 46 + nl + xl + cl;
    }
    function read(name) {
      var en = ent[name]; if (!en) return Promise.resolve(null);
      var lh = en.lho, start = lh + 30 + dv.getUint16(lh + 26, true) + dv.getUint16(lh + 28, true), data = u8.slice(start, start + en.csize);
      if (en.method === 0) return Promise.resolve(data);
      if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('This browser cannot open .docx files. Please use a recent Chrome, Edge, Firefox or Safari.'));
      return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer().then(function (b) { return new Uint8Array(b); });
    }
    return { has: function (n) { return !!ent[n]; }, bytes: read, text: function (n) { return read(n).then(function (b) { return b && u8text(b); }); }, names: Object.keys(ent) };
  }
  var WNS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main', RNS = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  function xml(t) { return t ? new DOMParser().parseFromString(t, 'application/xml') : null; }
  function kids(el, name) { return el ? [].filter.call(el.childNodes, function (n) { return n.nodeType === 1 && n.localName === name; }) : []; }
  function kid(el, name) { return kids(el, name)[0] || null; }
  function wa(el, name) { return el ? (el.getAttributeNS(WNS, name) || el.getAttribute('w:' + name) || '') : ''; }
  function ra(el, name) { return el ? (el.getAttributeNS(RNS, name) || el.getAttribute('r:' + name) || '') : ''; }
  function on(el) { if (!el) return null; var v = wa(el, 'val'); return !(v === '0' || v === 'false' || v === 'off' || v === 'none'); }
  function b64(u8) { var s = '', k; for (k = 0; k < u8.length; k += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(k, k + 0x8000)); return btoa(s); }
  var MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', bmp: 'image/bmp', webp: 'image/webp', svg: 'image/svg+xml' };

  function docxToHtml(buf) {
    return Promise.resolve().then(function () {
      var z = unzip(buf); state.notes = [];
      if (!z.has('word/document.xml')) throw new Error('This zip file has no Word document inside.');
      return Promise.all(['word/document.xml', 'word/styles.xml', 'word/numbering.xml', 'word/_rels/document.xml.rels', 'word/footnotes.xml'].map(function (n) { return z.text(n); })).then(function (t) {
        var D = xml(t[0]), STY = xml(t[1]), NUM = xml(t[2]), REL = xml(t[3]), FN = xml(t[4]);
        if (D.getElementsByTagName('parsererror').length) throw new Error('The Word document could not be read.');
        var rels = {}, styles = {}, abs = {}, nums = {}, media = {}, jobs = [];
        if (REL) [].forEach.call(REL.getElementsByTagName('Relationship'), function (r) { rels[r.getAttribute('Id')] = { target: r.getAttribute('Target'), mode: r.getAttribute('TargetMode') }; });
        if (STY) kids(STY.documentElement, 'style').forEach(function (s) {
          var rpr = kid(s, 'rPr'), ppr = kid(s, 'pPr'), np = ppr && kid(ppr, 'numPr');
          styles[wa(s, 'styleId')] = { name: (wa(kid(s, 'name'), 'val') || '').toLowerCase(), based: wa(kid(s, 'basedOn'), 'val'), b: rpr && on(kid(rpr, 'b')), i: rpr && on(kid(rpr, 'i')), s: rpr && on(kid(rpr, 'strike')), fonts: rpr && kid(rpr, 'rFonts') ? (wa(kid(rpr, 'rFonts'), 'ascii') || '') : '',
            outline: ppr && kid(ppr, 'outlineLvl') ? +wa(kid(ppr, 'outlineLvl'), 'val') : null, numId: np && kid(np, 'numId') ? wa(kid(np, 'numId'), 'val') : '', ilvl: np && kid(np, 'ilvl') ? +wa(kid(np, 'ilvl'), 'val') : null };
        });
        if (NUM) {
          kids(NUM.documentElement, 'abstractNum').forEach(function (a) { var lv = {}; kids(a, 'lvl').forEach(function (l) { lv[wa(l, 'ilvl')] = { fmt: wa(kid(l, 'numFmt'), 'val'), start: +wa(kid(l, 'start'), 'val') || 1 }; }); abs[wa(a, 'abstractNumId')] = lv; });
          kids(NUM.documentElement, 'num').forEach(function (n) { nums[wa(n, 'numId')] = wa(kid(n, 'abstractNumId'), 'val'); });
        }
        function chain(id) { var out = [], g = 0; while (id && styles[id] && g++ < 12) { out.push(styles[id]); id = styles[id].based; } return out; }
        function pick(id, key) { var c = chain(id), k; for (k = 0; k < c.length; k++) if (c[k][key] !== null && c[k][key] !== undefined && c[k][key] !== '') return c[k][key]; return null; }
        function headingLevel(id, ppr) {
          var c = chain(id), k, m;
          for (k = 0; k < c.length; k++) { if ((m = /^heading\s*([1-9])/.exec(c[k].name))) return Math.min(6, +m[1]); if (c[k].name === 'title') return 1; }
          var o = ppr && kid(ppr, 'outlineLvl') ? +wa(kid(ppr, 'outlineLvl'), 'val') : pick(id, 'outline'); return o !== null && o >= 0 && o < 9 ? Math.min(6, o + 1) : 0;
        }
        /* pictures: collect the ones that are used, as data addresses */
        function mediaFor(rid) {
          var r = rels[rid]; if (!r || r.mode === 'External') return Promise.resolve(null);
          var path = r.target.charAt(0) === '/' ? r.target.slice(1) : 'word/' + r.target.replace(/^\.\//, ''), ext = (path.split('.').pop() || '').toLowerCase();
          if (!MIME[ext]) return Promise.resolve({ unsupported: true });
          return z.bytes(path).then(function (b) { return b ? { src: 'data:' + MIME[ext] + ';base64,' + b64(b) } : null; });
        }
        var fnOrder = [], fnById = {};
        if (FN) kids(FN.documentElement, 'footnote').forEach(function (f) { if (!/separator|continuation/i.test(wa(f, 'type'))) fnById[wa(f, 'id')] = f; });

        function runProps(r, pstyle) {
          var rp = kid(r, 'rPr'), rs = rp && kid(rp, 'rStyle') ? wa(kid(rp, 'rStyle'), 'val') : '', f = {}, k;
          var cs = chain(rs).concat(chain(pstyle).slice(0, 1));
          cs.forEach(function (s) { if (s.b !== null && s.b !== undefined && f.b === undefined) f.b = s.b; if (s.i !== null && s.i !== undefined && f.i === undefined) f.i = s.i; if (s.s && f.s === undefined) f.s = true; if (s.fonts && f.c === undefined && MONO_RE.test(s.fonts)) f.c = true; if (/^(source code|html code|code|macro text)/.test(s.name)) f.c = true; });
          if (rp) {
            var b = on(kid(rp, 'b')), i = on(kid(rp, 'i')), s = on(kid(rp, 'strike')) || on(kid(rp, 'dstrike')), u = kid(rp, 'u'), va = kid(rp, 'vertAlign'), fo = kid(rp, 'rFonts');
            if (b !== null) f.b = b; if (i !== null) f.i = i; if (s) f.s = true; if (u && wa(u, 'val') && wa(u, 'val') !== 'none') f.u = true;
            if (va) { if (wa(va, 'val') === 'superscript') f.sup = true; else if (wa(va, 'val') === 'subscript') f.sub = true; }
            if (fo && MONO_RE.test(wa(fo, 'ascii') || wa(fo, 'hAnsi') || '')) f.c = true;
          }
          return f;
        }
        function paraRuns(p, pstyle, hl, runs, waits) {
          kids(p, '*').forEach(function () { });
          [].forEach.call(p.childNodes, function (n) {
            if (n.nodeType !== 1) return;
            var nm = n.localName;
            if (nm === 'r') {
              var f = Object.assign({}, runProps(n, pstyle), hl ? { href: hl } : {});
              [].forEach.call(n.childNodes, function (c) {
                if (c.nodeType !== 1) return; var cn = c.localName;
                if (cn === 't') runs.push(Object.assign({ t: c.textContent }, f));
                else if (cn === 'tab') runs.push(Object.assign({ t: ' ' }, f));
                else if (cn === 'br' || cn === 'cr') { if (wa(c, 'type') !== 'page') runs.push({ br: true }); }
                else if (cn === 'noBreakHyphen') runs.push(Object.assign({ t: '-' }, f));
                else if (cn === 'footnoteReference') { var id = wa(c, 'id'); if (fnById[id]) { var no = fnOrder.indexOf(id) + 1 || (fnOrder.push(id), fnOrder.length); runs.push({ fn: String(no) }); } }
                else if (cn === 'drawing' || cn === 'pict') {
                  var blip = c.getElementsByTagNameNS('*', 'blip')[0], vid = c.getElementsByTagNameNS('*', 'imagedata')[0], dp = c.getElementsByTagNameNS('*', 'docPr')[0];
                  var rid = blip ? ra(blip, 'embed') : vid ? ra(vid, 'id') : '', alt = dp ? (dp.getAttribute('descr') || dp.getAttribute('title') || '').replace(/\s+/g, ' ').trim() : '', slot = { html: '' };
                  runs.push(slot);
                  waits.push(mediaFor(rid).then(function (m) { slot.html = m && m.src ? '<img src="' + attr(m.src) + '" alt="' + attr(alt) + '">' : (state.notes.push('pic'), '<img alt="' + attr(alt) + '" data-missing="1">'); }));
                }
              });
            } else if (nm === 'hyperlink') {
              var rid2 = ra(n, 'id'), tgt = rid2 && rels[rid2] && rels[rid2].mode === 'External' ? cleanHref(rels[rid2].target) : '';
              paraRuns(n, pstyle, tgt || hl, runs, waits);
            } else if (/^(ins|smartTag|sdt|sdtContent|fldSimple|customXml|moveTo)$/.test(nm)) paraRuns(n, pstyle, hl, runs, waits);
          });
        }
        function paragraph(p, waits) {
          var ppr = kid(p, 'pPr'), ps = ppr && kid(ppr, 'pStyle') ? wa(kid(ppr, 'pStyle'), 'val') : '', runs = [];
          paraRuns(p, ps, '', runs, waits);
          var np = ppr && kid(ppr, 'numPr'), numId = np && kid(np, 'numId') ? wa(kid(np, 'numId'), 'val') : pick(ps, 'numId'), ilvl = np && kid(np, 'ilvl') ? +wa(kid(np, 'ilvl'), 'val') : (pick(ps, 'ilvl') || 0);
          var sname = (chain(ps)[0] || {}).name || '';
          return { runs: runs, ps: ps, ppr: ppr, numId: numId, ilvl: ilvl, h: headingLevel(ps, ppr), sname: sname, mono: runs.length && runs.every(function (r) { return r.br || r.html !== undefined || !r.t || !r.t.trim() || r.c; }) && runs.some(function (r) { return r.t && r.t.trim(); }) };
        }
        function blocksOf(container, waits, out) {
          var lists = null, code = null;
          function flush() { if (lists) { out.push(function () { return lists_.close(); }); } }
          var cur = null;
          function closeList() { if (cur) { var l = cur; out.push(function () { return l.close(); }); cur = null; } }
          function closeCode() { if (code) { var c = code; out.push(function () { return '<pre><code>' + escHtml(c.join('\n')) + '</code></pre>'; }); code = null; } }
          [].forEach.call(container.childNodes, function (el) {
            if (el.nodeType !== 1) return;
            var nm = el.localName;
            if (nm === 'sdt') { var sc = kid(el, 'sdtContent'); if (sc) blocksOf(sc, waits, out); return; }
            if (nm === 'tbl') { closeList(); closeCode(); out.push(tableFromDocx(el, waits)); return; }
            if (nm !== 'p') return;
            var info = paragraph(el, waits), runs = info.runs;
            if (info.numId && info.numId !== '0' && !info.h) {
              closeCode();
              var lv = (abs[nums[info.numId]] || {})[info.ilvl] || {}, ordered = !!lv.fmt && lv.fmt !== 'bullet' && lv.fmt !== 'none';
              if (!cur) cur = new ListBuilder();
              var slot = { c: null }, lb = cur; lb.add(info.ilvl + 1, ordered, lv.start || 1, '\u0001' + out.length + ':' + (slot.i = pending.length) + '\u0001'); pending.push(runs); return;
            }
            closeList();
            if (info.mono) { (code = code || []).push(runs.map(function (r) { return r.br ? '\n' : (r.t || ''); }).join('')); return; }
            closeCode();
            var idx = pending.length; pending.push(runs);
            if (info.h) out.push(function () { return rt(idx, '<h' + info.h + '>', '</h' + info.h + '>'); });
            else if (/^(quote|intense quote|block text)$/.test(info.sname)) out.push(function () { return rt(idx, '<blockquote><p>', '</p></blockquote>'); });
            else out.push(function () { return rt(idx, '<p>', '</p>'); });
          });
          closeList(); closeCode();
        }
        var pending = [];
        function rt(idx, a, b) { var h = runsToHtml(pending[idx]); return h ? a + h + b : ''; }
        function tableFromDocx(tbl, waits) {
          var rows = kids(tbl, 'tr'), grid = [], vm = {}, hdr = false;
          rows.forEach(function (tr, ri) {
            var line = [], col = 0, trp = kid(tr, 'trPr'); if (ri === 0 && trp && kid(trp, 'tblHeader')) hdr = true;
            kids(tr, 'tc').forEach(function (tc) {
              var tcp = kid(tc, 'tcPr'), gs = tcp && kid(tcp, 'gridSpan') ? +wa(kid(tcp, 'gridSpan'), 'val') : 1, vmg = tcp && kid(tcp, 'vMerge'), runs = [];
              if (vmg && !wa(vmg, 'val') || (vmg && wa(vmg, 'val') === 'continue')) { line.push(null); col++; for (var q = 1; q < gs; q++) { line.push(null); col++; } return; }
              kids(tc, 'p').forEach(function (p, pi) { var inf = paragraph(p, waits); if (runs.length && inf.runs.length) runs.push({ br: true }); inf.runs.forEach(function (r) { runs.push(r); }); });
              var idx = pending.length; pending.push(runs); line.push({ idx: idx }); col++;
              for (var k = 1; k < gs; k++) { line.push({ idx: -1 }); col++; }
            });
            grid.push(line);
          });
          return function () {
            var width = grid.reduce(function (m, l) { return Math.max(m, l.length); }, 0); if (!width) return '';
            return '<table>' + grid.map(function (l, ri) { var tg = ri === 0 ? 'th' : 'td', cells = ''; for (var c = 0; c < width; c++) { var x = l[c]; cells += '<' + tg + '>' + (x && x.idx >= 0 ? runsToHtml(pending[x.idx]) : '') + '</' + tg + '>'; } return '<tr>' + cells + '</tr>'; }).join('') + '</table>';
          };
        }
        var waits = [], out = [], body = D.getElementsByTagNameNS(WNS, 'body')[0];
        blocksOf(body, waits, out);
        var fnPending = [];
        return Promise.all(waits).then(function () {
          var html = out.map(function (f) { return typeof f === 'function' ? f() : f; }).filter(Boolean).join('\n');
          html = html.replace(/\u0001(\d+):(\d+)\u0001/g, function (m, o, i) { return runsToHtml(pending[+i]); });
          /* footnotes (their own paragraphs, read after the body so the numbering follows the text) */
          var fnHtml = '';
          return (function doFn(i) {
            if (i >= fnOrder.length) return Promise.resolve();
            var f = fnById[fnOrder[i]], ws = [], runs = [];
            kids(f, 'p').forEach(function (p) { var inf = paragraph(p, ws); if (runs.length && inf.runs.length) runs.push({ br: true }); inf.runs.forEach(function (r) { runs.push(r); }); });
            return Promise.all(ws).then(function () { fnHtml += '<div data-id="' + (i + 1) + '">' + runsToHtml(runs) + '</div>'; return doFn(i + 1); });
          })(0).then(function () { return html + (fnHtml ? '\n<section class="fns">' + fnHtml + '</section>' : ''); });
        });
      });
    });
  }

  /* ================= (2) tidy HTML -> Markdown ================= */
  function toMarkdown(html) {
    var doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'), pics = [], footnotes = [];
    function wrap(s, mark) {
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); if (!m[2]) return s;
      return m[1] + mark + m[2] + mark + m[3];
    }
    function escText(t, st) {
      t = t.replace(/\u00a0/g, ' ');
      if (!S.escape) return t;
      t = t.replace(/\\/g, '\\\\').replace(/\*/g, '\\*').replace(/`/g, '\\`').replace(/\[/g, '\\[').replace(/\]/g, '\\]').replace(/~~/g, '\\~\\~').replace(/<(?=[A-Za-z\/!?])/g, '\\<');
      t = t.replace(/(^|[^A-Za-z0-9])_|_(?=[^A-Za-z0-9]|$)/g, function (m) { return m.replace('_', '\\_'); });
      if (st.start) t = t.replace(/^(\s*)(#{1,6}(?=\s|$)|>|[-+](?=\s)|\d+[.)](?=\s)|={3,}$|-{3,}$)/, function (m, sp, tok) { return sp + (/^\d/.test(tok) ? tok.replace(/([.)])/, '\\$1') : '\\' + tok); });
      return t;
    }
    function codeSpan(t) { var run = (t.match(/`+/g) || []).reduce(function (m, x) { return Math.max(m, x.length); }, 0), f = new Array(run + 2).join('`'); return f + (/^`|`$/.test(t) ? ' ' + t + ' ' : t) + f; }
    function href(u) { return u.replace(/ /g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29'); }
    function picture(el) {
      var src = el.getAttribute('src') || '', alt = (el.getAttribute('alt') || '').replace(/[\[\]\n]/g, ' ').trim();
      if (S.pics === 'skip') return '';
      if (!src) return '*[Picture not copied' + (alt ? ': ' + alt : '') + ']*';
      if (/^data:/.test(src) && S.pics === 'files') {
        var mm = /^data:image\/([a-z0-9+.-]+);base64,(.*)$/i.exec(src), ext = mm ? mm[1].toLowerCase().replace('jpeg', 'jpg').replace('svg+xml', 'svg') : 'png', n = pics.length + 1, name = 'images/image-' + n + '.' + ext;
        if (mm) { pics.push({ name: name, b64: mm[2] }); return '![' + alt + '](' + name + ')'; }
      }
      return '![' + alt + '](' + src + ')';
    }
    function inl(nodes, st) {
      var out = '';
      [].forEach.call(nodes, function (n) {
        if (n.nodeType === 3) { var t = n.nodeValue; if (!t) return; var e = escText(t, st); if (t.trim()) st.start = false; out += e; return; }
        if (n.nodeType !== 1) return;
        var tag = n.nodeName.toLowerCase(), s;
        if (tag === 'br') { out += S.br === 'backslash' ? '\\\n' : '  \n'; st.start = true; return; }
        if (tag === 'img') { out += picture(n); st.start = false; return; }
        if (tag === 'code') { out += codeSpan(n.textContent); st.start = false; return; }
        if (tag === 'sup' && n.className === 'fn') { out += '[^' + n.getAttribute('data-id') + ']'; st.start = false; return; }
        var inner = inl(n.childNodes, st);
        if (tag === 'strong' || tag === 'b') out += st.noBold ? inner : wrap(inner, '**');
        else if (tag === 'em' || tag === 'i') out += wrap(inner, S.em);
        else if (tag === 'del' || tag === 's') out += wrap(inner, '~~');
        else if (tag === 'u') out += S.under === 'tag' ? (inner.trim() ? '<u>' + inner + '</u>' : inner) : inner;
        else if (tag === 'sup' || tag === 'sub') out += inner.trim() ? '<' + tag + '>' + inner + '</' + tag + '>' : inner;
        else if (tag === 'a') { var h = n.getAttribute('href') || ''; out += !inner.trim() ? '' : (inner.trim() === h ? '<' + h + '>' : '[' + inner + '](' + href(h) + ')'); }
        else out += inner;
      });
      return out;
    }
    function inlineOf(el, extra) { var st = Object.assign({ start: true }, extra || {}); return inl(el.childNodes, st).replace(/[ \t]+\n/g, function (m) { return m; }).replace(/^\s+|\s+$/g, ''); }
    function cell(el) { return inlineOf(el, { noBold: /^th$/i.test(el.nodeName) }).replace(/\n+/g, '<br>').replace(/ {2}<br>/g, '<br>').replace(/\|/g, '\\|'); }
    function listMd(el, ordered) {
      var n = parseInt(el.getAttribute('start'), 10) || 1, lines = [];
      [].forEach.call(el.children, function (li) {
        if (!/^li$/i.test(li.nodeName)) return;
        var marker = ordered ? (n++) + '. ' : S.bullet + ' ', pad = new Array(marker.length + 1).join(' '), inline = [], nested = [];
        [].forEach.call(li.childNodes, function (c) { if (c.nodeType === 1 && /^(ul|ol)$/i.test(c.nodeName)) nested.push(c); else inline.push(c); });
        var text = inl(inline, { start: true }).replace(/^\s+|\s+$/g, '');
        var block = marker + text.replace(/\n/g, '\n' + pad);
        nested.forEach(function (c) { block += '\n' + listMd(c, /^ol$/i.test(c.nodeName)).split('\n').map(function (l) { return pad + l; }).join('\n'); });
        lines.push(block);
      });
      return lines.join('\n');
    }
    function tableMd(t) {
      var rows = [].map.call(t.querySelectorAll('tr'), function (tr) { return [].map.call(tr.children, cell); });
      if (!rows.length) return ''; var w = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0), line = function (r) { var c = []; for (var k = 0; k < w; k++) c.push(r[k] || ''); return '| ' + c.join(' | ') + ' |'; };
      var sep = '|' + new Array(w + 1).join(' --- |');
      return [line(rows[0]), sep].concat(rows.slice(1).map(line)).join('\n');
    }
    function blocks(parent) {
      var out = [];
      [].forEach.call(parent.childNodes, function (n) {
        if (n.nodeType === 3) { if (n.nodeValue.trim()) out.push(escText(n.nodeValue.trim(), { start: true })); return; }
        if (n.nodeType !== 1) return;
        var tag = n.nodeName.toLowerCase(), t;
        if (/^h[1-6]$/.test(tag)) { t = inlineOf(n, { noBold: true }); if (t) out.push(new Array(+tag[1] + 1).join('#') + ' ' + t.replace(/\n/g, ' ')); }
        else if (tag === 'p') { t = inlineOf(n); if (t) out.push(t); }
        else if (tag === 'ul' || tag === 'ol') out.push(listMd(n, tag === 'ol'));
        else if (tag === 'table') { t = tableMd(n); if (t) out.push(t); }
        else if (tag === 'pre') { var code = n.textContent.replace(/\n$/, ''), fence = /```/.test(code) ? '````' : '```'; out.push(fence + '\n' + code + '\n' + fence); }
        else if (tag === 'blockquote') { t = blocks(n).join('\n\n'); if (t) out.push(t.split('\n').map(function (l) { return l ? '> ' + l : '>'; }).join('\n')); }
        else if (tag === 'hr') out.push('---');
        else if (tag === 'section' && n.className === 'fns') [].forEach.call(n.children, function (d) { footnotes.push('[^' + d.getAttribute('data-id') + ']: ' + inlineOf(d).replace(/\n+/g, ' ')); });
        else { var sub = blocks(n); sub.forEach(function (x) { out.push(x); }); }
      });
      return out;
    }
    var md = blocks(doc.body).join('\n\n');
    if (footnotes.length) md += '\n\n' + footnotes.join('\n\n');
    md = md.replace(/\n{3,}/g, '\n\n').replace(/^\s+|\s+$/g, '') + '\n';
    return { md: md, pics: pics };
  }

  /* ================= user interface ================= */
  root.innerHTML =
    '<div class="mdc" id="mdc">' +
    '<div class="mdc-bar">' +
    '<button type="button" class="tbtn tbtn--small tbtn--primary" id="mdc-paste">📋 Paste from clipboard</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdc-open">📂 Open a Word file (.docx)</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdc-clear">Clear</button>' +
    '<button type="button" class="tbtn tbtn--small" id="mdc-install" title="Install as an app and use it without internet">⬇ Install app</button>' +
    '<span class="mdc-gap"></span>' +
    '<details class="mdc-opt"><summary class="tbtn tbtn--small">⚙ Options</summary><div class="mdc-optbox">' +
    '<label>Bullets <select id="o-bullet"><option value="-">- dash</option><option value="*">* star</option><option value="+">+ plus</option></select></label>' +
    '<label>Italic <select id="o-em"><option value="*">*italic*</option><option value="_">_italic_</option></select></label>' +
    '<label>Line breaks <select id="o-br"><option value="spaces">two spaces</option><option value="backslash">backslash</option></select></label>' +
    '<label>Pictures <select id="o-pics"><option value="files">separate files (zip)</option><option value="embed">inside the text</option><option value="skip">leave out</option></select></label>' +
    '<label>Underline <select id="o-under"><option value="drop">ignore</option><option value="tag">keep as &lt;u&gt;</option></select></label>' +
    '<label class="mdc-check"><input type="checkbox" id="o-escape"> Escape special characters</label>' +
    '</div></details></div><p class="mdc-offline" id="mdc-offline" role="status"></p>' +
    '<div class="mdc-cols">' +
    '<section class="mdc-pane"><h2>1. Your writing</h2><div id="mdc-src" class="mdv-doc mdc-src" contenteditable="true" spellcheck="false" role="textbox" aria-label="Paste your writing here" data-ph="Click here, then press Ctrl+V to paste from Word, Google Docs or a web page. You can also drop a .docx file here."></div></section>' +
    '<section class="mdc-pane"><div class="mdc-tabs" role="tablist"><button type="button" role="tab" id="t-md" aria-selected="true">2. Markdown</button><button type="button" role="tab" id="t-pv" aria-selected="false">Preview</button></div>' +
    '<textarea id="mdc-out" class="mdc-out" spellcheck="false" aria-label="Markdown result" placeholder="The Markdown appears here"></textarea><div id="mdc-pv" class="mdv-doc mdc-pv" hidden></div>' +
    '<div class="mdc-actions"><button type="button" class="tbtn tbtn--small tbtn--primary" id="mdc-copy" disabled>Copy Markdown</button><button type="button" class="tbtn tbtn--small" id="mdc-dl" disabled>Download .md</button><button type="button" class="tbtn tbtn--small" id="mdc-zip" hidden>Download .md with pictures (.zip)</button><span id="mdc-stat" class="thint" aria-live="polite"></span></div></section>' +
    '</div><p class="mdc-note" id="mdc-note" role="status"></p>' +
    '<input type="file" id="mdc-file" accept=".docx,.html,.htm,.txt,.md,.markdown" hidden>' +
    '</div>';
  var el = { src: $('#mdc-src'), out: $('#mdc-out'), pv: $('#mdc-pv'), note: $('#mdc-note'), stat: $('#mdc-stat'), zip: $('#mdc-zip') };
  ['bullet', 'em', 'br', 'pics', 'under'].forEach(function (k) { var s = $('#o-' + k); s.value = S[k]; s.addEventListener('change', function () { S[k] = s.value; T.store.set('mdc', S); update(); }); });
  $('#o-escape').checked = S.escape; $('#o-escape').addEventListener('change', function () { S.escape = this.checked; T.store.set('mdc', S); update(); });

  var lastPics = [];
  function say(t, bad) { el.note.textContent = t || ''; el.note.className = 'mdc-note' + (bad ? ' mdc-bad' : ''); }
  function update() {
    var md = '', notes = [];
    if (state.mode === 'html') { var r = toMarkdown(state.html); md = r.md; lastPics = r.pics; if (state.notes.indexOf('pic') >= 0) notes.push(state.docx ? 'Some pictures are in a format that browsers cannot show (for example EMF or WMF), so they were left out.' : 'Some pictures could not be copied from the clipboard: Word keeps pictures out of what it copies. To include them, use “Open a Word file (.docx)”.'); }
    else if (state.mode === 'text') { md = state.text; lastPics = []; }
    el.out.value = md; fillPreview(); stats(md);
    el.zip.hidden = !lastPics.length || S.pics !== 'files';
    say(notes.join(' '));
  }
  function stats(md) {
    var has = !!md.trim(); $('#mdc-copy').disabled = !has; $('#mdc-dl').disabled = !has;
    el.stat.textContent = has ? md.split(/\s+/).filter(Boolean).length + ' words · ' + md.split('\n').length + ' lines' : '';
  }
  function fillPreview() { if (!el.pv.hidden) el.pv.innerHTML = el.out.value.trim() ? MD.render(el.out.value, { remoteImages: true, resolveImage: function (s) { var p = lastPics.filter(function (x) { return x.name === s; })[0]; return p ? 'data:image/' + (p.name.split('.').pop().replace('jpg', 'jpeg')) + ';base64,' + p.b64 : null; } }).html : '<p class="mdv-empty-note">Nothing to show yet.</p>'; }
  function setHtml(html, name, docx) {
    state.mode = 'html'; state.html = html; state.docx = !!docx; if (name) state.name = name;
    el.src.innerHTML = html || ''; el.src.classList.remove('mdc-plain'); [].forEach.call(el.src.querySelectorAll('img[data-missing]'), function (i) { i.replaceWith(Object.assign(document.createElement('span'), { className: 'mdv-miss', textContent: '🖼 picture' })); });
    update();
  }
  function setText(text, name) { state.mode = 'text'; state.text = text; if (name) state.name = name; el.src.textContent = text; el.src.classList.add('mdc-plain'); update(); }
  function fromClipboard(html, text) {
    if (html && /<(p|div|h[1-6]|ul|ol|table|span|b|i|strong|em|a|li|br)\b/i.test(html)) { var clean = cleanClipboardHtml(html); if (clean.replace(/<[^>]+>/g, '').trim() || /<img|<hr/.test(clean)) { setHtml(clean); return; } }
    if (text) setText(text.replace(/\r\n?/g, '\n'));
  }
  el.src.addEventListener('paste', function (e) { e.preventDefault(); var cd = e.clipboardData; fromClipboard(cd.getData('text/html'), cd.getData('text/plain')); });
  document.addEventListener('paste', function (e) { var t = e.target; if (t === el.src || t === el.out || (t.tagName || '').toLowerCase() === 'input') return; e.preventDefault(); fromClipboard(e.clipboardData.getData('text/html'), e.clipboardData.getData('text/plain')); });
  el.src.addEventListener('input', function () { if (state.mode === 'text' || !el.src.firstChild) { state.mode = el.src.textContent.trim() ? 'text' : 'none'; state.text = el.src.textContent; } else { state.html = cleanClipboardHtml(el.src.innerHTML); } update(); });
  $('#mdc-paste').addEventListener('click', function () {
    if (!navigator.clipboard || !navigator.clipboard.read) { say('Your browser does not allow reading the clipboard from a button. Click the left box and press Ctrl+V instead.', true); return; }
    navigator.clipboard.read().then(function (items) {
      var it = items[0], types = it.types, html = null;
      return (types.indexOf('text/html') >= 0 ? it.getType('text/html').then(function (b) { return b.text(); }) : Promise.resolve('')).then(function (h) { html = h; return types.indexOf('text/plain') >= 0 ? it.getType('text/plain').then(function (b) { return b.text(); }) : ''; }).then(function (t) { fromClipboard(html, t); });
    }).catch(function () { say('The browser did not allow reading the clipboard. Click the left box and press Ctrl+V instead.', true); });
  });
  function readFile(f) {
    var n = f.name.replace(/\.[^.]+$/, '');
    if (/\.docx$/i.test(f.name)) { say('Reading ' + f.name + '…'); return f.arrayBuffer().then(docxToHtml).then(function (h) { setHtml(h, n, true); }).catch(function (e) { say(e.message || 'That file could not be read.', true); }); }
    if (/\.(html?)$/i.test(f.name)) return f.text().then(function (t) { setHtml(cleanClipboardHtml(t), n); });
    if (/\.(txt|md|markdown)$/i.test(f.name)) return f.text().then(function (t) { setText(t, n); });
    if (/\.(doc|rtf|odt)$/i.test(f.name)) say('Only .docx files can be opened. In Word, use File, Save As, and choose “Word Document (.docx)”.', true); else say('That kind of file is not supported. Use .docx, .html or .txt.', true);
  }
  $('#mdc-open').addEventListener('click', function () { var i = $('#mdc-file'); i.value = ''; i.click(); });
  $('#mdc-file').addEventListener('change', function (e) { if (e.target.files[0]) readFile(e.target.files[0]); });
  var depth = 0, pane = el.src.parentNode;
  function hasFiles(e) { return e.dataTransfer && [].indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
  window.addEventListener('dragenter', function (e) { if (hasFiles(e)) { depth++; pane.classList.add('mdc-drop'); } });
  window.addEventListener('dragleave', function (e) { if (hasFiles(e) && --depth <= 0) { depth = 0; pane.classList.remove('mdc-drop'); } });
  window.addEventListener('dragover', function (e) { if (hasFiles(e)) e.preventDefault(); });
  window.addEventListener('drop', function (e) { if (!hasFiles(e)) return; e.preventDefault(); depth = 0; pane.classList.remove('mdc-drop'); if (e.dataTransfer.files[0]) readFile(e.dataTransfer.files[0]); });
  $('#mdc-clear').addEventListener('click', function () { state = { mode: 'none', html: '', text: '', name: 'document', images: [], notes: [] }; el.src.innerHTML = ''; el.out.value = ''; lastPics = []; update(); say(''); });
  el.out.addEventListener('input', function () { stats(el.out.value); fillPreview(); });
  function tab(preview) { el.out.hidden = preview; el.pv.hidden = !preview; $('#t-md').setAttribute('aria-selected', String(!preview)); $('#t-pv').setAttribute('aria-selected', String(preview)); fillPreview(); }
  $('#t-md').addEventListener('click', function () { tab(false); }); $('#t-pv').addEventListener('click', function () { tab(true); });
  $('#mdc-copy').addEventListener('click', function () { navigator.clipboard.writeText(el.out.value).then(function () { el.stat.textContent = 'Copied'; setTimeout(function () { stats(el.out.value); }, 1400); }); });
  function save(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function fname() { var h = /^#\s+(.+)$/m.exec(el.out.value), base = (state.name !== 'document' ? state.name : h ? h[1] : 'document').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 60) || 'document'; return base; }
  $('#mdc-dl').addEventListener('click', function () { save(new Blob([el.out.value], { type: 'text/markdown;charset=utf-8' }), fname() + '.md'); });
  /* a small zip writer (no compression) for the text and its pictures */
  var CRC = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function makeZip(files) {
    var enc = new TextEncoder(), parts = [], cd = [], off = 0;
    files.forEach(function (f) {
      var nm = enc.encode(f.name), data = f.data, c = crc(data), lh = new DataView(new ArrayBuffer(30)), ch = new DataView(new ArrayBuffer(46));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true); lh.setUint32(14, c, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nm.length, true);
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(14, 0x21, true); ch.setUint32(16, c, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
      parts.push(lh.buffer, nm, data); cd.push(ch.buffer, nm); off += 30 + nm.length + data.length;
    });
    var cdSize = cd.reduce(function (s, b) { return s + (b.byteLength !== undefined ? b.byteLength : b.length); }, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    return new Blob(parts.concat(cd, [end.buffer]), { type: 'application/zip' });
  }
  el.zip.addEventListener('click', function () {
    var enc = new TextEncoder(), base = fname(), files = [{ name: base + '/' + base + '.md', data: enc.encode(el.out.value) }];
    lastPics.forEach(function (p) { var bin = atob(p.b64), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); files.push({ name: base + '/' + p.name, data: u }); });
    save(makeZip(files), base + '.zip');
  });
  MD.offline($('#mdc-install'), $('#mdc-offline'));
  window.__mdc = { clean: cleanClipboardHtml, toMd: toMarkdown, docx: docxToHtml, set: fromClipboard, S: S, readFile: readFile };
  update();
})();
