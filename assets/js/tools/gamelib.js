/* Helpers shared by the games: touch swipes, keyboard, best scores, sound. */
window.G = (function () {
  var DIRS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  function typing(e) { return /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName); }
  /* swipe on an element: fn('up' | 'down' | 'left' | 'right') */
  function swipe(el, fn, min) {
    var x0 = 0, y0 = 0, on = false;
    min = min || 24;
    el.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; x0 = t.clientX; y0 = t.clientY; on = true; }, { passive: true });
    el.addEventListener('touchmove', function (e) { if (on) e.preventDefault(); }, { passive: false });
    el.addEventListener('touchend', function (e) {
      if (!on) return;
      on = false;
      var t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < min) return;
      fn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
    });
  }
  /* arrow keys and W A S D: fn(direction, event). Returns a function that removes the listener. */
  function arrows(fn) {
    function on(e) {
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      var d = DIRS[e.key];
      if (d) { e.preventDefault(); fn(d, e); }
    }
    document.addEventListener('keydown', on);
    return function () { document.removeEventListener('keydown', on); };
  }
  /* any other keys: map of key name to function */
  function keys(map) {
    function on(e) {
      if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
      var f = map[e.key];
      if (f) { e.preventDefault(); f(e); }
    }
    document.addEventListener('keydown', on);
    return function () { document.removeEventListener('keydown', on); };
  }
  function best(name) { return T.store.get('best-' + name, null); }
  /* records a score and says whether it is a new best; lower = true when a smaller number is better (time, moves) */
  function record(name, score, lower) {
    var b = best(name);
    if (b === null || (lower ? score < b : score > b)) { T.store.set('best-' + name, score); return true; }
    return false;
  }
  function color(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'; }
  var ctx = null, muted = T.store.get('muted', false);
  function beep(freq, ms, type, gain) {
    if (muted) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || 'sine'; o.frequency.value = freq;
      g.gain.value = gain || 0.08;
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ms / 1000);
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + ms / 1000);
    } catch (e) { /* no sound is fine */ }
  }
  function setMuted(v) { muted = !!v; T.store.set('muted', muted); }
  function isMuted() { return muted; }
  function fmtTime(s) { return Math.floor(s / 60) + ':' + T.pad(Math.floor(s % 60)); }
  function shuffle(a) { var i, j, t; for (i = a.length - 1; i > 0; i--) { j = T.rnd(i + 1); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  return { swipe: swipe, arrows: arrows, keys: keys, getBest: best, record: record, color: color, beep: beep, setMuted: setMuted, isMuted: isMuted, fmtTime: fmtTime, shuffle: shuffle };
})();
