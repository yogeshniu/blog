/* Snake: eat, grow, do not crash. Walls or wrap-around. */
(function () {
  var root = T.root, $ = T.$, N = 18, S = 20, snake, dir, queue, food, score, over, paused, timer, wrap = false, started;

  root.innerHTML = '<div class="g-wrap"><div class="g-hud"><span>Score <b id="s">0</b></span><span>Best <b id="b">0</b></span>' +
    '<label>Edges <select class="tinput" id="mode"><option value="wall">Walls</option><option value="wrap">Wrap around</option></select></label></div>' +
    '<canvas class="g-canvas" id="cv" width="' + N * S + '" height="' + N * S + '" role="img" aria-label="Snake game"></canvas>' +
    '<div class="g-msg" id="msg" aria-live="polite"></div>' +
    '<div class="g-pad"><button type="button" class="tbtn" data-d="up" aria-label="Up" style="grid-area:u">▲</button><button type="button" class="tbtn" data-d="left" aria-label="Left" style="grid-area:l">◀</button>' +
    '<button type="button" class="tbtn" data-d="down" aria-label="Down" style="grid-area:d">▼</button><button type="button" class="tbtn" data-d="right" aria-label="Right" style="grid-area:r">▶</button></div>' +
    '<div class="g-row"><button type="button" class="tbtn tbtn--primary" id="go">Start</button><button type="button" class="tbtn" id="pause">Pause</button></div>' +
    '<p class="thint">Arrow keys, W A S D or swipe on the board. Space pauses.</p></div>';
  var cv = $('#cv'), ctx = cv.getContext('2d');
  var VEC = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

  function best() { return G.getBest('snake-' + (wrap ? 'wrap' : 'wall')) || 0; }
  function place() {
    var free = [], x, y;
    for (x = 0; x < N; x++) for (y = 0; y < N; y++) if (!snake.some(function (s) { return s[0] === x && s[1] === y; })) free.push([x, y]);
    food = free.length ? free[T.rnd(free.length)] : null;
  }
  function reset() {
    var m = (N / 2) | 0;
    snake = [[m, m], [m - 1, m], [m - 2, m]]; dir = 'right'; queue = []; score = 0; over = false; paused = false; started = false;
    clearTimeout(timer); place(); $('#msg').textContent = 'Press Start or an arrow key.'; $('#go').textContent = 'Start';
    $('#s').textContent = 0; $('#b').textContent = best(); draw();
  }
  function turn(d) {
    if (over) return;
    var last = queue.length ? queue[queue.length - 1] : dir;
    if (VEC[d][0] + VEC[last][0] === 0 && VEC[d][1] + VEC[last][1] === 0) return;   /* no U-turn */
    if (d !== last && queue.length < 3) queue.push(d);
    if (!started) run();
  }
  function run() {
    if (over) return;
    started = true; paused = false; $('#msg').textContent = ''; $('#go').textContent = 'Restart';
    clearTimeout(timer); tick();
  }
  function tick() {
    if (paused || over) return;
    if (queue.length) dir = queue.shift();
    var h = snake[0], nx = h[0] + VEC[dir][0], ny = h[1] + VEC[dir][1];
    if (wrap) { nx = (nx + N) % N; ny = (ny + N) % N; }
    else if (nx < 0 || ny < 0 || nx >= N || ny >= N) return end();
    var eat = food && nx === food[0] && ny === food[1];
    if (snake.some(function (s, i) { return s[0] === nx && s[1] === ny && (eat || i < snake.length - 1); })) return end();
    snake.unshift([nx, ny]);
    if (eat) { score += 10; G.beep(660, 70, 'square', 0.04); place(); $('#s').textContent = score; } else snake.pop();
    draw();
    if (!food) return end(true);
    timer = setTimeout(tick, Math.max(65, 140 - score * 0.6));
  }
  function end(full) {
    over = true; clearTimeout(timer);
    var fresh = score > best(); if (fresh) G.record('snake-' + (wrap ? 'wrap' : 'wall'), score);
    $('#b').textContent = best();
    $('#msg').textContent = (full ? '🏆 You filled the board! ' : '💥 Game over. ') + 'Score ' + score + (fresh ? ' – a new best!' : '.');
    G.beep(180, 250, 'sawtooth', 0.05); draw();
  }
  function draw() {
    ctx.fillStyle = G.color('--entry'); ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = G.color('--border');
    var x, y;
    for (x = 0; x < N; x++) for (y = 0; y < N; y++) if ((x + y) % 2) ctx.fillRect(x * S, y * S, S, S);
    if (food) { ctx.fillStyle = G.color('--accent2'); ctx.beginPath(); ctx.arc(food[0] * S + S / 2, food[1] * S + S / 2, S / 2.7, 0, 7); ctx.fill(); }
    snake.forEach(function (s, i) {
      ctx.fillStyle = i ? G.color('--accent') : G.color('--primary');
      ctx.fillRect(s[0] * S + 1, s[1] * S + 1, S - 2, S - 2);
    });
  }
  G.arrows(turn);
  G.keys({ ' ': function () { if (started && !over) { paused = !paused; $('#pause').textContent = paused ? 'Resume' : 'Pause'; if (!paused) tick(); } } });
  G.swipe(cv, turn, 18);
  T.$$('.g-pad button', root).forEach(function (b) { b.addEventListener('click', function () { turn(b.dataset.d); }); });
  $('#go').addEventListener('click', function () { reset(); run(); });
  $('#pause').addEventListener('click', function () { if (started && !over) { paused = !paused; this.textContent = paused ? 'Resume' : 'Pause'; if (!paused) tick(); } });
  $('#mode').addEventListener('change', function () { wrap = this.value === 'wrap'; reset(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && started && !over && !paused) { paused = true; $('#pause').textContent = 'Resume'; } });
  reset();
})();
