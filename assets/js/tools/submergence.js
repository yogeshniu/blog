/* Intake submergence by several published rules, side by side, checked against the lowest operating level. */
(function () {
  var root = T.mount(), $ = T.$, G = 9.81;
  // ref 'top': S is measured above the top of the opening. 'any': the reader chooses, because sources differ.
  var METHODS = [
    { id: 'gordon', name: 'Gordon (1970)', ref: 'top', on: true, how: 'S = C V √d, with C = 0.543 (straight approach) or 0.724 (side approach)', s: function (p) { return (p.side ? 0.724 : 0.543) * p.V * Math.sqrt(p.D); } },
    { id: 'knauss', name: 'Knauss (1987)', ref: 'any', on: true, how: 'S = D (0.5 + 2F)', s: function (p) { return p.D * (0.5 + 2 * p.F); } },
    { id: 'prosser', name: 'Prosser (1977)', ref: 'any', on: true, how: 'S = 1.5 D', s: function (p) { return 1.5 * p.D; } },
    { id: 'hi', name: 'Hydraulic Institute', ref: 'any', on: false, how: 'S = D (1 + 2.3F). Written for pump intakes with a bell mouth', s: function (p) { return p.D * (1 + 2.3 * p.F); } },
    { id: 'reddy', name: 'Reddy & Pickford (1972)', ref: 'top', on: false, how: 'S = D (1 + F), without an anti-vortex device. From pump sump tests', s: function (p) { return p.D * (1 + p.F); } },
    { id: 'itdg', name: 'Micro-hydro rule (ITDG)', ref: 'any', on: false, how: 'S = 1.5 V² / 2g. For small schemes only', s: function (p) { return 1.5 * p.V * p.V / (2 * G); } }
  ];
  function num(id, label, value) { return '<label class="tfield">' + label + '<input class="tinput" id="sm-' + id + '" type="number" step="any" value="' + value + '"></label>'; }
  function sel(id, label, opts) { return '<label class="tfield">' + label + '<select class="tinput" id="sm-' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select></label>'; }
  root.insertAdjacentHTML('beforeend',
    '<div class="tcard"><h2>Your intake</h2><div class="trow">' +
    num('q', 'Total discharge Q (m³/s)', 40) + num('n', 'Number of openings', 1) +
    sel('shape', 'Opening shape', [['rect', 'Rectangular'], ['circ', 'Circular']]) +
    num('b', '<span id="sm-bl">Width b (m)</span>', 4) + num('d', '<span id="sm-dl">Height d (m)</span>', 4) +
    num('sill', 'Sill (invert) level (m a.s.l.)', 100) + num('mol', 'Minimum operating level (m a.s.l.)', 109) +
    sel('side', 'Approach flow', [['1', 'From the side or uneven'], ['0', 'Straight and even']]) +
    sel('ref', 'Measure S from (rules where sources differ)', [['top', 'Top of opening (safer)'], ['mid', 'Centre of opening']]) +
    '</div></div><div id="sm-out" aria-live="polite"></div>');
  var on = {}; METHODS.forEach(function (m) { on[m.id] = m.on; });
  function f(x, n) { return x.toFixed(n === undefined ? 2 : n); }

  function sketch(sill, top, mol, need) {
    var lo = sill - (top - sill) * 0.3, hi = Math.max(mol, need) + (top - sill) * 0.4;
    var y = function (z) { return 250 - (z - lo) / (hi - lo) * 230; };
    var line = function (z, dash, color, label) {
      return '<path d="M20 ' + y(z) + 'H230" stroke="' + color + '" stroke-width="2" fill="none"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/><text x="236" y="' + (y(z) + 4) + '" fill="currentColor">' + label + ' ' + f(z) + '</text>';
    };
    return '<svg viewBox="0 0 420 270" role="img" aria-label="Section through the intake and its water levels" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;font-size:13px">' +
      '<rect x="20" y="' + y(mol) + '" width="180" height="' + Math.max(0, y(sill) - y(mol)) + '" fill="#4c9be8" opacity=".25"/>' +
      '<path d="M20 ' + y(sill) + 'H200V' + y(lo) + 'H20Z" fill="#8a8f98" opacity=".5"/><rect x="200" y="20" width="30" height="' + Math.max(0, y(top) - 20) + '" fill="#8a8f98" opacity=".8"/>' +
      '<rect x="200" y="' + y(sill) + '" width="30" height="' + (250 - y(sill)) + '" fill="#8a8f98" opacity=".8"/>' +
      '<rect x="200" y="' + y(top) + '" width="30" height="' + (y(sill) - y(top)) + '" fill="#4c9be8" opacity=".55"/>' +
      line(mol, false, '#1c7ed6', 'Min. operating') + line(need, true, mol >= need ? '#2f9e44' : '#e03131', 'Needed') +
      line(top, true, '#868e96', 'Top') + line(sill, true, '#868e96', 'Sill') + '</svg>';
  }

  function run() {
    var circ = $('#sm-shape').value === 'circ';
    $('#sm-b').parentNode.hidden = circ; $('#sm-dl').textContent = circ ? 'Diameter D (m)' : 'Height d (m)';
    var q = +$('#sm-q').value, n = Math.floor(+$('#sm-n').value), b = +$('#sm-b').value, D = +$('#sm-d').value,
      sill = parseFloat($('#sm-sill').value), mol = parseFloat($('#sm-mol').value);
    if (!(q > 0 && n >= 1 && D > 0 && (circ || b > 0) && isFinite(sill) && isFinite(mol))) { $('#sm-out').innerHTML = '<div class="tcard"><p>Fill in every box with a valid number.</p></div>'; return; }
    var A = circ ? Math.PI * D * D / 4 : b * D, V = q / n / A, p = { V: V, D: D, F: V / Math.sqrt(G * D), side: $('#sm-side').value === '1' };
    var top = sill + D, mid = sill + D / 2, useMid = $('#sm-ref').value === 'mid';
    var rows = METHODS.map(function (m) {
      var S = m.s(p), from = m.ref === 'any' && useMid ? mid : top;
      return { m: m, S: S, from: from === mid ? 'centre' : 'top', wl: from + S };
    });
    var used = rows.filter(function (r) { return on[r.m.id]; });
    var need = used.length ? Math.max.apply(null, used.map(function (r) { return r.wl; })) : NaN;
    var verdict = !used.length ? 'Tick at least one method.'
      : mol >= need ? '✅ The minimum operating level is ' + f(mol - need) + ' m above what these methods ask for.'
        : '❌ The minimum operating level is ' + f(need - mol) + ' m too low. Lower the sill, widen the opening or add openings, then check again.';
    $('#sm-out').innerHTML =
      '<div class="tcard"><h2>Result</h2><p><b>' + verdict + '</b></p>' + (used.length ?
        '<p>Lowest water level needed: <b>' + f(need) + ' m</b> (set by ' + used.filter(function (r) { return need - r.wl < 0.005; }).map(function (r) { return r.m.name; }).join(', ') + ').<br>' +
        'Velocity at the opening V = <b>' + f(V) + ' m/s</b>, Froude number F = <b>' + f(p.F) + '</b>, area of one opening ' + f(A) + ' m².</p>' + sketch(sill, top, mol, need) : '') + '</div>' +
      '<div class="tcard"><h2>Method by method</h2><div style="overflow-x:auto"><table><thead><tr><th>Use</th><th>Method</th><th>S (m)</th><th>From</th><th>Water level (m)</th><th>At your MOL</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td><input type="checkbox" data-m="' + r.m.id + '"' + (on[r.m.id] ? ' checked' : '') + ' aria-label="Use ' + T.esc(r.m.name) + '"></td><th scope="row">' + T.esc(r.m.name) + '<br><small>' + T.esc(r.m.how) + '</small></th><td>' + f(r.S) + '</td><td>' + r.from + '</td><td>' + f(r.wl) + '</td><td>' + (mol >= r.wl ? '✅' : '❌') + '</td></tr>';
      }).join('') + '</tbody></table></div></div>' +
      '<div class="tcard"><p>These rules disagree because each came from different intakes. None includes the swirl of your approach flow, so treat the answer as a first check and use a model study for an important intake. For the background, read <a href="/learn/outlets/critical-submergence/">critical submergence</a>.</p></div>';
  }
  root.addEventListener('input', function (e) { if (e.target.dataset && e.target.dataset.m) return; run(); });
  root.addEventListener('change', function (e) { if (e.target.dataset && e.target.dataset.m) on[e.target.dataset.m] = e.target.checked; run(); });
  run();
})();
