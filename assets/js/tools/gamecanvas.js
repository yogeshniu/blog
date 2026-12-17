/* Shared set-up for the canvas games: a sharp canvas, a frame loop, tap and space. */
window.GC = (function () {
  function make(W, H, label, hint) {
    T.root.innerHTML = '<div class="g-wrap">' +
      '<div class="g-hud"><span>Score <b id="s">0</b></span><span>Best <b id="b">0</b></span>' +
      '<button type="button" class="tbtn tbtn--primary" id="new">New game</button></div>' +
      '<canvas class="g-canvas" id="cv" tabindex="0" aria-label="' + label + '"></canvas>' +
      '<div class="g-msg" id="msg" aria-live="polite"></div><p class="thint">' + hint + '</p></div>';
    var cv = T.$('#cv'), ratio = window.devicePixelRatio || 1, cx = cv.getContext('2d');
    cv.width = W * ratio; cv.height = H * ratio;
    cv.style.width = W + 'px'; cv.style.aspectRatio = W + ' / ' + H; cv.style.height = 'auto';
    cx.scale(ratio, ratio);
    return { cv: cv, cx: cx };
  }
  /* calls step(dt) each frame; dt is capped so a hidden tab does not jump */
  function loop(step) {
    var last = null;
    function frame(t) {
      var dt = last === null ? 0 : Math.min(0.033, (t - last) / 1000);
      last = t;
      step(dt);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  /* position of a pointer event in canvas units */
  function at(cv, e, W) {
    var r = cv.getBoundingClientRect(), k = W / r.width;
    return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k };
  }
  function text(cx, s, x, y, size, color, align) {
    cx.fillStyle = color || '#fff'; cx.font = '700 ' + size + 'px system-ui, sans-serif';
    cx.textAlign = align || 'center'; cx.textBaseline = 'middle'; cx.fillText(s, x, y);
  }
  function press(cv, fn) {
    cv.addEventListener('pointerdown', function (e) { e.preventDefault(); fn(e); });
    G.keys({ ' ': function () { fn(null); }, ArrowUp: function () { fn(null); } });
  }
  return { make: make, loop: loop, at: at, text: text, press: press };
})();
