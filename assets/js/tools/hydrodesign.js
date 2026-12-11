/* Hydropower Design: a lesson and a worked demo for each part, with plots and sensitivity analysis.
 * Needs common.js, hydrolib.js, hchart.js and hydrolessons.js.
 */
(function () {
  var T = window.T, root = T.root, chart = window.HChart, fmt = chart.fmt, PARTS = window.HLESSONS;
  var saved = T.store.get('hydrodesign', {});
  var part = Math.max(0, Math.min(PARTS.length - 1, saved.part || 0)), view = saved.view === 'demo' ? 'demo' : 'lesson';
  var values = {}, studyOut = 0, studyIn = 0;

  function $(id) { return document.getElementById(id); }
  function defaults(p) { var v = {}; p.inputs.forEach(function (i) { v[i[0]] = i[2]; }); return v; }
  function current() { var p = PARTS[part]; return values[p.id] || (values[p.id] = defaults(p)); }
  function run(p, v) {
    try {
      var r = p.calc(v);
      return r.out.every(function (o) { return isFinite(o[1]); }) ? r : null;
    } catch (e) { return null; }
  }

  function frame() {
    T.store.set('hydrodesign', { part: part, view: view });
    root.innerHTML = '<div class="hd-parts"><label>Component<select class="tinput" id="hd-part">' + PARTS.map(function (p, i) {
      return '<option value="' + i + '"' + (i === part ? ' selected' : '') + '>' + p.name + '</option>';
    }).join('') + '</select></label><button class="tbtn" type="button" data-view="lesson" aria-pressed="' + (view === 'lesson') + '">📘 Lecture</button>' +
      '<button class="tbtn" type="button" data-view="demo" aria-pressed="' + (view === 'demo') + '">🧮 Design demo</button></div><div id="hd-body"></div>' +
      '<div class="hd-move"><button class="tbtn" type="button" id="hd-prev"' + (part === 0 ? ' disabled' : '') + '>← Previous part</button>' +
      '<button class="tbtn" type="button" id="hd-next"' + (part === PARTS.length - 1 ? ' disabled' : '') + '>Next part →</button></div>';
    if (view === 'lesson') {
      $('hd-body').innerHTML = '<div class="tcard hd-lesson">' + PARTS[part].lecture + '<p><button class="tbtn tbtn--primary" type="button" data-view="demo">Try the design demo →</button></p></div>';
    } else demo();
  }

  function demo() {
    var p = PARTS[part], v = current(), first = run(p, defaults(p));
    studyOut = 0; studyIn = 0;
    $('hd-body').innerHTML = '<div class="tcard"><h2>Inputs</h2><div class="tgrid">' + p.inputs.map(function (i) {
      return '<label>' + i[1] + '<input class="tinput" type="number" step="any" data-in="' + i[0] + '" value="' + v[i[0]] + '"></label>';
    }).join('') + '</div><button class="tbtn" type="button" id="hd-reset">Reset to the example</button></div>' +
      '<div id="hd-results"></div>' +
      '<div class="tcard"><h2>Plot and sensitivity</h2><div class="hd-parts"><label>Result to study<select class="tinput" id="hd-out">' +
      first.out.map(function (o, i) { return '<option value="' + i + '">' + o[0] + '</option>'; }).join('') + '</select></label>' +
      '<label>Vary this input<select class="tinput" id="hd-in">' + p.inputs.map(function (i, k) { return '<option value="' + k + '">' + i[1] + '</option>'; }).join('') + '</select></label></div>' +
      '<div id="hd-sweep"></div><h3>What matters most (each input changed by ±20 %)</h3><div id="hd-tornado"></div></div>' +
      '<p class="thint">Teaching and preliminary-design demo. Check any real design against the governing guidelines (DoED, USBR) and site data.</p>';
    update();
  }

  function update() {
    var p = PARTS[part], v = current(), r = run(p, v);
    if (!r) { $('hd-results').innerHTML = '<div class="tcard"><p>These values do not give a physical answer. Check the inputs.</p></div>'; $('hd-sweep').innerHTML = $('hd-tornado').innerHTML = ''; return; }
    $('hd-results').innerHTML = '<div class="hl-tiles">' + r.out.map(function (o) { return '<div><span>' + o[0] + '</span><b>' + fmt(o[1]) + ' ' + o[2] + '</b></div>'; }).join('') + '</div>' +
      (r.note ? '<div class="tcard"><p><b>' + r.note + '</b></p></div>' : '') +
      (r.checks.length ? '<div class="tcard"><h2>Design checks</h2><ul class="hd-checks">' + r.checks.map(function (c) {
        return '<li class="' + (c.ok ? 'is-ok' : 'is-bad') + '">' + (c.ok ? '✅' : '❌') + ' ' + c.name +
          (typeof c.value === 'number' ? ' <small>(' + fmt(c.value) + (c.limit === undefined || c.limit === null ? '' : ' against ' + (typeof c.limit === 'number' ? fmt(c.limit) : c.limit)) + ')</small>' : '') + '</li>';
      }).join('') + '</ul></div>' : '');
    plots(p, v, r);
  }

  function plots(p, v, base) {
    var input = p.inputs[studyIn], out = base.out[studyOut], xs = [], ys = [], i, trial, r, x;
    for (i = 0; i <= 24; i++) {
      x = v[input[0]] * (0.5 + i / 24);
      trial = {}; Object.keys(v).forEach(function (k) { trial[k] = v[k]; });
      trial[input[0]] = x;
      r = run(p, trial);
      xs.push(fmt(x)); ys.push(r ? r.out[studyOut][1] : null);
    }
    chart($('hd-sweep'), { title: out[0] + ' against ' + input[1], x: xs, series: [{ name: out[0], values: ys }], unit: out[2], xLabel: input[1] });

    var swings = p.inputs.map(function (inp) {
      function at(factor) {
        var t = {}; Object.keys(v).forEach(function (k) { t[k] = v[k]; });
        t[inp[0]] = v[inp[0]] * factor;
        var res = run(p, t);
        return res && out[1] ? (res.out[studyOut][1] - out[1]) / Math.abs(out[1]) * 100 : null;
      }
      return { name: inp[1], low: at(0.8), high: at(1.2) };
    }).sort(function (a, b) { return Math.abs(b.high || 0) + Math.abs(b.low || 0) - Math.abs(a.high || 0) - Math.abs(a.low || 0); });
    var max = Math.max(1, Math.max.apply(null, swings.map(function (s) { return Math.max(Math.abs(s.low || 0), Math.abs(s.high || 0)); })));
    function bar(value, cls) {
      if (value === null) return '';
      var width = Math.abs(value) / max * 50;
      return '<i class="' + cls + '" style="left:' + (value < 0 ? 50 - width : 50) + '%;width:' + width + '%"></i>';
    }
    function pct(value) { return value === null ? 'n/a' : (value > 0 ? '+' : '') + value.toFixed(1) + ' %'; }
    $('hd-tornado').innerHTML = '<div class="hc-legend"><span><i class="hc-key1"></i>input −20 %</span><span><i class="hc-key2"></i>input +20 %</span></div>' +
      swings.map(function (s) {
        return '<div class="hd-row"><span>' + s.name + '</span><div class="hd-track">' + bar(s.low, 'hc-key1') + bar(s.high, 'hc-key2') + '</div><small>' + pct(s.low) + ' / ' + pct(s.high) + '</small></div>';
      }).join('') + '<p class="thint">Change in “' + out[0] + '” from its present value of ' + fmt(out[1]) + ' ' + out[2] + '.</p>';
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-view')) { view = b.getAttribute('data-view'); frame(); }
    else if (b.id === 'hd-prev' || b.id === 'hd-next') { part += b.id === 'hd-next' ? 1 : -1; frame(); root.scrollIntoView(); }
    else if (b.id === 'hd-reset') { delete values[PARTS[part].id]; demo(); }
  });
  root.addEventListener('change', function (e) {
    if (e.target.id === 'hd-part') { part = +e.target.value; frame(); }
    else if (e.target.id === 'hd-out') { studyOut = +e.target.value; update(); }
    else if (e.target.id === 'hd-in') { studyIn = +e.target.value; update(); }
  });
  root.addEventListener('input', function (e) {
    var key = e.target.getAttribute('data-in');
    if (!key) return;
    var n = T.num(e.target.value);
    if (isFinite(n)) { current()[key] = n; update(); }
  });
  frame();
})();
