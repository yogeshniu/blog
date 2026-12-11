/* A small Nepali date window. Installed as an app it can sit on the taskbar, and shows today's BS day on its icon. */
(function () {
  var BS = window.BS, P = window.PATRO, box = document.getElementById('w'), shown = '';
  function N(n) { return BS.toDigits(n, true); }
  function line(cls, text) { var d = document.createElement('div'); d.className = cls; d.textContent = text; return d; }
  function render() {
    var a = BS.todayAd(), day = Date.UTC(a.y, a.m - 1, a.d) / 86400000, b = P.bsOf(day), i = P.year(b.y, 27.7172, 85.3240)[day];
    var np = new Date(Date.now() + 20700000), time = N(np.getUTCHours() + ':' + (np.getUTCMinutes() < 10 ? '0' : '') + np.getUTCMinutes());
    var key = day + time;
    if (key === shown) return;
    shown = key;
    box.textContent = '';
    [line('small', i ? BS.WD_NE[i.ad.wd] + ' · ' + time : time), line('day', N(b.d)), line('month', BS.MONTHS_NE[b.m - 1] + ' ' + N(b.y)),
      line('small', a.d + ' ' + BS.AD_MONTHS[a.m - 1] + ' ' + a.y), line('small', P.tithiText(i, true)),
      i.fests.length ? line('fest', i.fests.map(function (f) { return f.emoji + ' ' + f.ne; }).join(', ')) : null
    ].forEach(function (el) { if (el) box.appendChild(el); });
    document.title = N(b.d) + ' ' + BS.MONTHS_NE[b.m - 1];
    if (navigator.setAppBadge) navigator.setAppBadge(b.d).catch(function () {});
  }
  render();
  setInterval(render, 15000);

  var install = document.getElementById('install'), prompt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; install.hidden = false; });
  install.addEventListener('click', function () { if (prompt) { prompt.prompt(); prompt = null; install.hidden = true; } });

  /* Chrome and Edge on a computer can keep a small copy above all other windows */
  var float = document.getElementById('float');
  if (window.documentPictureInPicture) {
    float.hidden = false;
    float.addEventListener('click', function () {
      window.documentPictureInPicture.requestWindow({ width: 220, height: 260 }).then(function (w) {
        w.document.head.appendChild(document.querySelector('style').cloneNode(true));
        var home = box;
        w.document.body.appendChild(box);
        w.addEventListener('pagehide', function () { document.body.insertBefore(home, document.querySelector('nav')); });
      });
    });
  }
  if (window.matchMedia('(display-mode: standalone)').matches) { try { window.resizeTo(300, 380); } catch (e) {} }
})();
