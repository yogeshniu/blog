/* A small, safe Markdown renderer written for this site (CommonMark and GitHub style: headings, lists, task lists, tables, code,
 * quotes, links, images, footnotes, front matter). Raw HTML is never run: it is shown as text, except a short list of harmless tags.
 *   MD.render(text, { resolveImage: function (src) { return url or null; }, remoteImages: true })
 *     -> { html, toc: [{ level, text, id }], title, front }
 */
window.MD = (function () {
  var SAFE_TAGS = 'br|sub|sup|kbd|mark|u|b|i|em|strong|del|s|details|summary|ins|small';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function plain(html) { return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"); }
  function slug(t) { return t.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s+/g, '-') || 'section'; }
  function safeUrl(u, forImage) {
    u = String(u).trim().replace(/^<|>$/g, '');
    var probe = u.replace(/[\u0000-\u0020\u007f]+/g, '').toLowerCase();
    if (/^(javascript|vbscript|file):/.test(probe)) return '#';
    if (/^data:/.test(probe)) return forImage && /^data:image\/(png|jpe?g|gif|webp|bmp);base64,/.test(probe) ? u : '#';
    return u.replace(/ /g, '%20');
  }
  function isRemote(u) { return /^(https?:)?\/\//i.test(u) || /^data:/i.test(u) || /^blob:/i.test(u); }

  function render(src, opts) {
    opts = opts || {};
    var lines = String(src).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
    var front = null, toc = [], used = {}, title = '', refs = {}, notes = {}, noteOrder = [], noteNo = {};

    /* front matter (Hugo, Jekyll, Obsidian) */
    if (lines[0] && /^(---|\+\+\+)\s*$/.test(lines[0])) {
      var mark = lines[0].trim(), end = -1, k;
      for (k = 1; k < lines.length && k < 400; k++) if (lines[k].trim() === mark) { end = k; break; }
      if (end > 0) { front = lines.slice(1, end).join('\n'); lines = lines.slice(end + 1); }
    }

    /* link reference definitions and footnote definitions (outside code fences) */
    (function () {
      var out = [], fence = null, i, m;
      for (i = 0; i < lines.length; i++) {
        var ln = lines[i];
        if (fence) { out.push(ln); if (new RegExp('^ {0,3}' + fence[0] + '{' + fence.length + ',}\\s*$').test(ln)) fence = null; continue; }
        if ((m = /^ {0,3}(`{3,}|~{3,})/.exec(ln))) { fence = m[1]; out.push(ln); continue; }
        if ((m = /^ {0,3}\[\^([^\]]+)\]:\s*(.*)$/.exec(ln))) {
          var body = [m[2]];
          while (i + 1 < lines.length && (/^( {2,}|\t)\S/.test(lines[i + 1]) || (lines[i + 1] === '' && /^ {2,}\S/.test(lines[i + 2] || '')))) { i++; body.push(lines[i].replace(/^ {1,4}/, '')); }
          notes[m[1]] = body.join('\n'); continue;
        }
        if ((m = /^ {0,3}\[([^\]^][^\]]*)\]:\s*<?(\S+?)>?(?:\s+["'(](.*?)["')])?\s*$/.exec(ln))) { refs[m[1].toLowerCase()] = { url: m[2], title: m[3] || '' }; continue; }
        out.push(ln);
      }
      lines = out;
    })();

    /* ---------------- inline ---------------- */
    function inline(text) {
      var tokens = [];
      function hold(html) { tokens.push(html); return '\u0000' + (tokens.length - 1) + '\u0000'; }
      /* code spans first, so nothing inside them is touched */
      text = text.replace(/(`+)([\s\S]*?[^`])\1(?!`)/g, function (m, a, code) { return hold('<code>' + esc(code.replace(/^ (.*[^ ].*) $/, '$1')) + '</code>'); });
      text = esc(text);
      /* escapes */
      text = text.replace(/\\([\\`*_{}\[\]()#+\-.!|~&lt;&gt;])/g, function (m, c) { return hold(c === '&' ? '&amp;' : c); });
      text = text.replace(/\\(&lt;|&gt;)/g, function (m, c) { return hold(c); });
      /* the few harmless HTML tags */
      text = text.replace(new RegExp('&lt;(\\/?)(' + SAFE_TAGS + ')\\s*\\/?&gt;', 'gi'), function (m, slash, tag) { tag = tag.toLowerCase(); return hold(tag === 'br' ? '<br>' : '<' + slash + tag + '>'); });
      text = text.replace(/&lt;!--[\s\S]*?--&gt;/g, '');
      /* images, then links (an image can sit inside a link) */
      function image(alt, url, ttl) {
        var raw = url.trim().replace(/^<|>$/g, ''), final = null, cls = '';
        if (isRemote(raw)) { final = opts.remoteImages === false && !/^data:|^blob:/i.test(raw) ? null : safeUrl(raw, true); if (final === '#') final = null; }
        else if (opts.resolveImage) final = opts.resolveImage(decodeURI(raw.split(/[?#]/)[0]));
        if (!final) return hold('<span class="mdv-miss" title="' + esc(raw) + '">🖼 ' + (alt || raw.split('/').pop() || 'image') + '</span>');
        return hold('<img src="' + esc(final) + '" alt="' + alt + '"' + (ttl ? ' title="' + ttl + '"' : '') + ' loading="lazy">');
      }
      text = text.replace(/!\[([^\]]*)\]\(\s*(<[^>]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+&quot;([^&]*?)&quot;)?\s*\)/g, function (m, alt, url, ttl) { return image(alt, url, ttl); });
      text = text.replace(/!\[([^\]]*)\]\[([^\]]*)\]/g, function (m, alt, ref) { var r = refs[(ref || alt).toLowerCase()]; return r ? image(alt, r.url, esc(r.title)) : m; });
      function link(label, url, ttl) {
        var u = safeUrl(url), ext = /^https?:/i.test(u);
        return hold('<a href="' + esc(u) + '"' + (ttl ? ' title="' + ttl + '"' : '') + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>') + label + hold('</a>');
      }
      var prev;
      do { prev = text; text = text.replace(/\[((?:[^\[\]]|\u0000\d+\u0000)*)\]\(\s*(<[^>]*>|[^\s()]*(?:\([^\s()]*\)[^\s()]*)*)(?:\s+&quot;([^&]*?)&quot;)?\s*\)/g, function (m, label, url, ttl) { return link(label, url, ttl); }); } while (text !== prev);
      text = text.replace(/\[\^([^\]\s]+)\]/g, function (m, id) {
        if (!(id in notes)) return m;
        if (!(id in noteNo)) { noteNo[id] = noteOrder.length + 1; noteOrder.push(id); }
        return hold('<sup class="mdv-fn"><a href="#fn-' + esc(id) + '" id="fnref-' + esc(id) + '">' + noteNo[id] + '</a></sup>');
      });
      text = text.replace(/\[([^\]]+)\]\[([^\]]*)\]/g, function (m, label, ref) { var r = refs[(ref || label).toLowerCase()]; return r ? link(label, r.url, esc(r.title)) : m; });
      text = text.replace(/\[([^\]]+)\](?!\()/g, function (m, label) { var r = refs[label.toLowerCase()]; return r ? link(label, r.url, esc(r.title)) : m; });
      /* automatic links */
      text = text.replace(/&lt;((?:https?:\/\/|mailto:)[^\s&]+)&gt;/g, function (m, u) { return link(esc(u), u); });
      text = text.replace(/(^|[\s(])(https?:\/\/[^\s<>()\u0000]+[^\s<>()\u0000.,;:!?'"])/g, function (m, pre, u) { return pre + link(u, u.replace(/&amp;/g, '&')); });
      /* emphasis */
      text = text.replace(/\*\*\*(?=\S)([\s\S]*?\S)\*\*\*/g, '<strong><em>$1</em></strong>');
      text = text.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g, '<strong>$1</strong>');
      text = text.replace(/(^|[^\w])__(?=\S)([\s\S]*?\S)__(?!\w)/g, '$1<strong>$2</strong>');
      text = text.replace(/\*(?=[^\s*])([\s\S]*?[^\s*])\*/g, '<em>$1</em>');
      text = text.replace(/(^|[^\w])_(?=[^\s_])([\s\S]*?[^\s_])_(?!\w)/g, '$1<em>$2</em>');
      text = text.replace(/~~(?=\S)([\s\S]*?\S)~~/g, '<del>$1</del>');
      text = text.replace(/( {2,}|\\)\n/g, '<br>\n');
      for (var n = 0; n < 3; n++) text = text.replace(/\u0000(\d+)\u0000/g, function (m, d) { return tokens[+d]; });
      return text;
    }

    /* ---------------- blocks ---------------- */
    var RE = {
      fence: /^( {0,3})(`{3,}|~{3,})\s*([^\s`]*)[^`]*$/, atx: /^ {0,3}(#{1,6})(?:\s+(.*?))?(?:\s+#+)?\s*$/, hr: /^ {0,3}([-*_])(?: *\1){2,} *$/,
      quote: /^ {0,3}>/, bullet: /^( {0,3})([-*+])( +|$)/, ordered: /^( {0,3})(\d{1,9})([.)])( +|$)/,
      delim: /^\s*\|?\s*:?-{1,}:?\s*(?:\|\s*:?-{1,}:?\s*)*\|?\s*$/, comment: /^\s*<!--/, summary: /^\s*<summary>(.*)<\/summary>\s*$/i, htmlBlock: /^\s*<\/?(details|summary)(\s[^>]*)?>\s*$/i
    };
    function startsBlock(l, afterPara) {
      if (RE.fence.test(l) || RE.atx.test(l) || RE.hr.test(l) || RE.quote.test(l)) return true;
      var m;
      if ((m = RE.bullet.exec(l))) return m[3].length > 0 && l.trim().length > m[2].length;
      if ((m = RE.ordered.exec(l))) return m[2] === '1' && l.trim().length > m[2].length + 1;
      return RE.htmlBlock.test(l) || RE.summary.test(l);
    }
    function splitRow(row) {
      row = row.trim().replace(/^\|/, ''); var cells = [], cur = '', code = 0, i, c;
      if (/\|$/.test(row) && !/\\\|$/.test(row)) row = row.slice(0, -1);
      for (i = 0; i < row.length; i++) {
        c = row[i];
        if (c === '\\' && row[i + 1] === '|') { cur += '|'; i++; continue; }
        if (c === '`') code = code ? 0 : 1;
        if (c === '|' && !code) { cells.push(cur.trim()); cur = ''; } else cur += c;
      }
      cells.push(cur.trim()); return cells;
    }
    function heading(level, text) {
      var html = inline(text.trim()), id = slug(html), base = id, n = 1;
      while (used[id]) id = base + '-' + (n++);
      used[id] = 1; var t = plain(html); toc.push({ level: level, text: t, id: id }); if (!title && level === 1) title = t;
      return '<h' + level + ' id="' + id + '">' + html + '<a class="mdv-anchor" href="#' + id + '" aria-label="Link to this heading">#</a></h' + level + '>';
    }

    function parse(L) {
      var out = [], i = 0, m;
      while (i < L.length) {
        var line = L[i];
        if (/^\s*$/.test(line)) { i++; continue; }
        /* html comment */
        if (RE.comment.test(line)) { while (i < L.length && L[i].indexOf('-->') < 0) i++; i++; continue; }
        /* fenced code */
        if ((m = RE.fence.exec(line))) {
          var ch = m[2][0], len = m[2].length, ind = m[1].length, code = [], close = new RegExp('^ {0,3}\\' + ch + '{' + len + ',}\\s*$');
          i++; while (i < L.length && !close.test(L[i])) { code.push(L[i].replace(new RegExp('^ {0,' + ind + '}'), '')); i++; } i++;
          out.push('<pre data-lang="' + esc(m[3]) + '"><code' + (m[3] ? ' class="language-' + esc(m[3]) + '"' : '') + '>' + esc(code.join('\n')) + '</code></pre>'); continue;
        }
        if ((m = RE.atx.exec(line))) { out.push(heading(m[1].length, m[2] || '')); i++; continue; }
        if (RE.hr.test(line)) { out.push('<hr>'); i++; continue; }
        if ((m = RE.summary.exec(line))) { out.push('<summary>' + inline(m[1]) + '</summary>'); i++; continue; }
        if (RE.htmlBlock.test(line)) { var tg = /^\s*<(\/?)(details|summary)/i.exec(line); out.push('<' + tg[1] + tg[2].toLowerCase() + '>'); i++; continue; }
        /* block quote */
        if (RE.quote.test(line)) {
          var q = [];
          while (i < L.length && !/^\s*$/.test(L[i]) && (RE.quote.test(L[i]) || !startsBlock(L[i]))) { q.push(L[i].replace(/^ {0,3}> ?/, '')); i++; }
          var inner = parse(q), call = /^<p>\[!(note|tip|important|warning|caution)\]\s*(<br>)?\s*/i.exec(inner);
          if (call) { var kind = call[1].toLowerCase(); out.push('<blockquote class="mdv-callout mdv-' + kind + '"><p class="mdv-callout-t">' + kind[0].toUpperCase() + kind.slice(1) + '</p>' + (inner.slice(call[0].length) ? '<p>' + inner.slice(call[0].length) : '') + '</blockquote>'); }
          else out.push('<blockquote>' + inner + '</blockquote>');
          continue;
        }
        /* list */
        if ((m = RE.bullet.exec(line)) || (m = RE.ordered.exec(line))) { var r = parseList(L, i); out.push(r.html); i = r.next; continue; }
        /* table */
        if (line.indexOf('|') >= 0 && i + 1 < L.length && RE.delim.test(L[i + 1]) && L[i + 1].indexOf('-') >= 0 && splitRow(line).length === splitRow(L[i + 1]).length) {
          var head = splitRow(line), al = splitRow(L[i + 1]).map(function (c) { return /^:-*:$/.test(c) ? 'center' : /-:$/.test(c) ? 'right' : /^:-/.test(c) ? 'left' : ''; });
          var rows = []; i += 2;
          while (i < L.length && L[i].indexOf('|') >= 0 && !/^\s*$/.test(L[i])) { rows.push(splitRow(L[i])); i++; }
          var cell = function (tag, t, c) { return '<' + tag + (al[c] ? ' style="text-align:' + al[c] + '"' : '') + '>' + inline(t || '') + '</' + tag + '>'; };
          out.push('<div class="mdv-tw"><table><thead><tr>' + head.map(function (t, c) { return cell('th', t, c); }).join('') + '</tr></thead><tbody>' +
            rows.map(function (rw) { return '<tr>' + head.map(function (_, c) { return cell('td', rw[c], c); }).join('') + '</tr>'; }).join('') + '</tbody></table></div>');
          continue;
        }
        /* indented code */
        if (/^ {4}\S/.test(line)) { var ic = []; while (i < L.length && (/^ {4}/.test(L[i]) || (/^\s*$/.test(L[i]) && /^ {4}/.test(L[i + 1] || '')))) { ic.push(L[i].slice(4)); i++; } out.push('<pre><code>' + esc(ic.join('\n')) + '</code></pre>'); continue; }
        /* paragraph (or a setext heading) */
        var para = [line]; i++;
        while (i < L.length && !/^\s*$/.test(L[i])) {
          if (/^ {0,3}=+\s*$/.test(L[i])) { out.push(heading(1, para.join(' '))); para = null; i++; break; }
          if (/^ {0,3}-+\s*$/.test(L[i])) { out.push(heading(2, para.join(' '))); para = null; i++; break; }
          if (startsBlock(L[i])) break;
          if (L[i].indexOf('|') >= 0 && i + 1 < L.length && RE.delim.test(L[i + 1]) && L[i + 1].indexOf('-') >= 0) break;
          para.push(L[i]); i++;
        }
        if (para) out.push('<p>' + inline(para.map(function (s) { return s.replace(/^ +/, ''); }).join('\n')) + '</p>');
      }
      return out.join('\n');
    }

    function parseList(L, i) {
      var first = RE.bullet.exec(L[i]) || RE.ordered.exec(L[i]), ordered = !!RE.ordered.exec(L[i]) && !RE.bullet.exec(L[i]);
      var start = ordered ? +first[2] : 1, items = [], loose = false, baseIndent = first[1].length;
      while (i < L.length) {
        var mm = ordered ? RE.ordered.exec(L[i]) : RE.bullet.exec(L[i]);
        if (!mm || mm[1].length > baseIndent + 3 && items.length) break;
        var markerLen = mm[0].length, rest = L[i].slice(markerLen), content = mm[0].replace(/\S/g, ' ').length;
        if (/^ {5,}/.test(L[i].slice(markerLen - mm[mm.length - 1].length)) && mm[mm.length - 1].length > 4) content = markerLen - mm[mm.length - 1].length + 1;
        var item = [rest.replace(/^ {0,4}/, '')], pendingBlank = false; i++;
        while (i < L.length) {
          var l = L[i];
          if (/^\s*$/.test(l)) { var nx = i + 1; while (nx < L.length && /^\s*$/.test(L[nx])) nx++; if (nx < L.length && (L[nx].match(/^ */)[0].length >= content)) { item.push(''); pendingBlank = true; i++; continue; } break; }
          var ind = l.match(/^ */)[0].length;
          if (ind >= content) { var inner = l.slice(content); if (pendingBlank && /^\S/.test(inner) && !RE.bullet.test(inner) && !RE.ordered.test(inner) && !/^(`{3,}|~{3,})/.test(inner)) loose = true; pendingBlank = false; item.push(inner); i++; continue; }
          if (RE.bullet.test(l) || RE.ordered.test(l) || startsBlock(l)) break;
          if (item[item.length - 1] !== '') { item.push(l.replace(/^ +/, '')); pendingBlank = false; i++; continue; }
          break;
        }
        var skipped = 0; while (i < L.length && /^\s*$/.test(L[i])) { i++; skipped++; }
        var more = i < L.length && (ordered ? RE.ordered.exec(L[i]) : RE.bullet.exec(L[i])) && (ordered ? RE.ordered.exec(L[i])[1].length : RE.bullet.exec(L[i])[1].length) <= baseIndent + 3;
        if (skipped && more) loose = true;
        items.push(item);
        if (!more) { i -= skipped; break; }
      }
      var html = items.map(function (it) {
        var task = /^\[( |x|X)\]\s+/.exec(it[0]), cls = '';
        if (task) { it[0] = it[0].slice(task[0].length); cls = ' class="mdv-task"'; }
        var body = parse(it);
        if (!loose) body = body.replace(/^<p>([\s\S]*?)<\/p>/, '$1').replace(/<\/p>\n<p>/g, '<br>');
        return '<li' + cls + '>' + (task ? '<input type="checkbox" disabled' + (task[1] !== ' ' ? ' checked' : '') + '> ' : '') + body + '</li>';
      }).join('');
      return { html: (ordered ? '<ol' + (start !== 1 ? ' start="' + start + '"' : '') + '>' : '<ul>') + html + (ordered ? '</ol>' : '</ul>'), next: i };
    }

    var html = parse(lines);
    if (noteOrder.length) {
      html += '<hr><ol class="mdv-notes">' + noteOrder.map(function (id) { return '<li id="fn-' + esc(id) + '">' + inline(notes[id].trim().replace(/\n+/g, ' ')) + ' <a href="#fnref-' + esc(id) + '" aria-label="Back to the text">↩</a></li>'; }).join('') + '</ol>';
    }
    return { html: html, toc: toc, title: title, front: front };
  }
  /* Install as an app, and keep the page and everything it uses for offline use.
   * MD.offline(installButton, statusElement) */
  function offline(btn, status) {
    var deferred = null, standalone = window.matchMedia && matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    function say(t) { if (status) status.textContent = t; }
    if (btn) {
      btn.hidden = !!standalone;
      btn.addEventListener('click', function () {
        if (deferred) { deferred.prompt(); deferred.userChoice.then(function () { deferred = null; }); return; }
        var ua = navigator.userAgent;
        say(/iPhone|iPad|iPod/.test(ua) ? 'On iPhone or iPad: tap Share, then “Add to Home Screen”.' : /Firefox/.test(ua) && !/Android/.test(ua) ? 'Firefox on a computer cannot install apps, but this page still works offline after one visit.' : 'Open the browser menu and choose “Install app” or “Add to Home Screen”. (If you do not see it, the app may already be installed.)');
      });
    }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
    window.addEventListener('appinstalled', function () { if (btn) btn.hidden = true; say('Installed. You can open it from your apps or Start menu.'); });
    if (!('serviceWorker' in navigator) || !window.caches) return;
    function keep() {
      var store = 'ysn-learn', urls = {};
      urls[location.pathname] = 1;
      performance.getEntriesByType('resource').forEach(function (r) { try { var u = new URL(r.name); if (u.origin === location.origin && !/\.map$/.test(u.pathname)) urls[u.pathname + u.search] = 1; } catch (e) { /* skip */ } });
      [].forEach.call(document.querySelectorAll('link[rel=manifest], link[rel=icon], link[rel=apple-touch-icon], script[src], link[rel=stylesheet]'), function (n) { var h = n.getAttribute('href') || n.getAttribute('src'); try { var u = new URL(h, location.href); if (u.origin === location.origin) urls[u.pathname] = 1; } catch (e) { /* skip */ } });
      return caches.open(store).then(function (c) {
        return Promise.all(Object.keys(urls).map(function (u) {
          var isPage = u === location.pathname;
          return (isPage ? Promise.resolve(null) : c.match(u)).then(function (hit) { return hit || fetch(u, { cache: 'reload' }).then(function (res) { if (res.ok) return c.put(u, res); }); });
        }));
      });
    }
    navigator.serviceWorker.register('/sw.js').then(function () { return navigator.serviceWorker.ready; }).then(function () {
      var go = function () { keep().then(function () { say('✓ Ready to use offline'); }).catch(function () { /* try again next visit */ }); };
      if (document.readyState === 'complete') setTimeout(go, 800); else window.addEventListener('load', function () { setTimeout(go, 800); });
    }).catch(function () { /* no offline copy on this browser */ });
  }
  return { render: render, esc: esc, slug: slug, offline: offline };
})();
