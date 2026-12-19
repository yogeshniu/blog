/* Shared helpers for the tools. Everything stays in the visitor's browser. */
window.T = (function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('ysn:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('ysn:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function key(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function rnd(n) { return Math.floor(Math.random() * n); }
  /* make any text safe to put in HTML, including inside quoted attributes */
  function esc(t) { return String(t === null || t === undefined ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(v) { var x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; }
  /* on a lesson page the written lesson sits inside the tool root: draw the tool below it instead of over it */
  function mount() { var r = document.getElementById('tool-root'); if (r && r.querySelector('.lesson')) { var d = document.createElement('div'); d.id = 'tool-app'; r.appendChild(d); return d; } return r; }
  return { mount: mount, $: $, $$: $$, store: store, pad: pad, key: key, today: function () { return key(); }, uid: uid, rnd: rnd, num: num, esc: esc,
           root: document.getElementById('tool-root') };
})();
