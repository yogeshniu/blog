/* Coding lessons (Python, Rust, vibe coding): quiz buttons, copy buttons on code, previous / next links.
 * The lesson text is written in the page itself, so it stays readable without this script.
 * Quiz scores are kept on this device in the same place as the other lessons (ysn:prac). */
(function () {
  var root = document.getElementById('tool-root');
  if (!root) return;

  function remember(ok) {
    try {
      var all = JSON.parse(localStorage.getItem('ysn:prac') || '{}'), k = location.pathname, r = all[k] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++; r.t = Date.now(); all[k] = r;
      localStorage.setItem('ysn:prac', JSON.stringify(all));
    } catch (e) { /* private mode: nothing is kept */ }
  }

  /* quiz: the first tap on each question counts */
  var questions = Array.prototype.slice.call(root.querySelectorAll('.quiz-q')), answered = 0, right = 0;
  var total = document.createElement('p');
  total.className = 'quiz-total';
  total.setAttribute('aria-live', 'polite');
  questions.forEach(function (q) {
    /* mix the choices, so the right one is not always in the same place */
    var mix = Array.prototype.slice.call(q.querySelectorAll('button')), end = q.querySelector('.quiz-why');
    mix.sort(function () { return Math.random() - 0.5; }).forEach(function (b) { q.insertBefore(b, end); });
    var buttons = Array.prototype.slice.call(q.querySelectorAll('button')), why = q.querySelector('.quiz-why');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        if (q.dataset.done) return;
        q.dataset.done = '1';
        var ok = b.hasAttribute('data-ok');
        buttons.forEach(function (o) {
          o.setAttribute('aria-disabled', 'true');
          if (o.hasAttribute('data-ok')) { o.classList.add('is-right'); o.insertAdjacentText('beforeend', '  ✓'); }
        });
        if (!ok) { b.classList.add('is-wrong'); b.insertAdjacentText('beforeend', '  ✗'); }
        if (why) { why.hidden = false; why.insertAdjacentText('afterbegin', ok ? 'Correct. ' : 'Not quite. '); }
        remember(ok);
        answered++; if (ok) right++;
        total.textContent = answered === questions.length ? 'You got ' + right + ' of ' + questions.length + '.' : '';
      });
    });
  });
  if (questions.length) questions[questions.length - 1].parentNode.appendChild(total);
  if (questions.length && new URLSearchParams(location.search).has('practice')) questions[0].scrollIntoView({ block: 'center' });

  /* copy button on every code block (not on output) */
  root.querySelectorAll('.lesson pre').forEach(function (pre) {
    var code = pre.querySelector('code');
    if (!code || code.classList.contains('language-text') || !navigator.clipboard) return;
    var box = pre.closest('.highlight') || pre, b = document.createElement('button');
    b.type = 'button'; b.className = 'code-copy'; b.textContent = 'Copy';
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      });
    });
    box.classList.add('has-copy');
    box.appendChild(b);
  });

  /* previous and next lesson, from the list the page already carries */
  var data = document.getElementById('lesson-urls'), lesson = root.querySelector('.lesson');
  if (!data || !lesson) return;
  var urls = JSON.parse(data.textContent), i = urls.indexOf(location.pathname);
  if (i < 0) return;
  var nav = document.createElement('nav');
  nav.className = 'lesson-step';
  nav.setAttribute('aria-label', 'Previous and next lesson');
  function link(url, label) {
    var a = document.createElement('a');
    a.href = url; a.className = 'tbtn'; a.textContent = label;
    nav.appendChild(a);
  }
  if (i > 0) link(urls[i - 1], '← Previous lesson');
  if (i < urls.length - 1) link(urls[i + 1], 'Next lesson →');
  lesson.appendChild(nav);
})();
