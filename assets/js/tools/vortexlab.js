/* Critical submergence of an intake: Gordon (1970) and Reddy & Pickford (1972), as cited in EM 1110-2-1602 para 4-3c. */
(function () {
  var root = T.mount(), $ = T.$;
  var G = 9.81, FT = 3.28084, K = Math.sqrt(FT);          // Gordon's C is for ft and ft/s; in metres it is C x sqrt(3.281)
  var CASES = [['Enid', 116, 33], ['Denison', 245, 79], ['Oroville (model)', 305, 102]];   // read from Plate C-35, ft units
  var PRESETS = { small: [6, 'rect', 1.5, 1.5, 2.5], mid: [60, 'rect', 4, 4, 5], shallow: [90, 'rect', 4, 5, 2.5] };

  root.insertAdjacentHTML('beforeend',
    '<div class="tcard"><h2>Calculator: how deep must the intake be?</h2>' +
    '<div class="trow">' +
    '<label class="tfield">Opening shape<select class="tinput" id="vx-shape"><option value="rect">Rectangular gate</option><option value="circ">Circular inlet</option></select></label>' +
    '<label class="tfield">Discharge Q (m³/s)<input class="tinput" id="vx-q" type="number" step="any" min="0" value="60"></label>' +
    '<label class="tfield"><span id="vx-dl">Gate height d (m)</span><input class="tinput" id="vx-d" type="number" step="any" min="0" value="4"></label>' +
    '<label class="tfield" id="vx-wf">Gate width w (m)<input class="tinput" id="vx-w" type="number" step="any" min="0" value="4"></label>' +
    '<label class="tfield">Water above top of opening S (m)<input class="tinput" id="vx-s" type="number" step="any" min="0" value="5"></label>' +
    '</div><p class="trow"><button type="button" class="tbtn" data-p="small">Small hydro intake</button> <button type="button" class="tbtn" data-p="mid">Medium intake</button> <button type="button" class="tbtn" data-p="shallow">Shallow, large flow</button></p>' +
    '<div id="vx-out" aria-live="polite"></div></div>');

  function f(x, n) { return isFinite(x) ? x.toFixed(n === undefined ? 2 : n) : '–'; }
  function chart(x, y) {
    var W = 420, H = 360, L = 48, B = 40, R = 12, Tp = 10;
    var xm = Math.max(120, Math.min(2000, Math.ceil(Math.max(x * 1.25, 120) / 40) * 40));
    var ym = Math.max(Math.ceil(Math.max(y * 1.2, 0.4 * xm * 1.05) / 10) * 10, 40);
    var px = function (v) { return L + v / xm * (W - L - R); }, py = function (v) { return H - B - v / ym * (H - B - Tp); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Your intake on Gordon\'s vortex chart" style="width:100%;height:auto;font-size:13px;max-width:620px;display:block;margin:0 auto" fill="currentColor">';
    for (var i = 0; i <= 5; i++) {
      var gx = xm * i / 5, gy = ym * i / 5;
      s += '<path d="M' + px(gx) + ' ' + py(0) + 'V' + py(ym) + 'M' + px(0) + ' ' + py(gy) + 'H' + px(xm) + '" stroke="currentColor" opacity=".15" fill="none"/>';
      s += '<text x="' + px(gx) + '" y="' + (H - B + 15) + '" text-anchor="middle">' + Math.round(gx) + '</text><text x="' + (L - 6) + '" y="' + (py(gy) + 4) + '" text-anchor="end">' + Math.round(gy) + '</text>';
    }
    var line = function (c, dash, label) {
      var end = Math.min(xm, ym / c);
      return '<path d="M' + px(0) + ' ' + py(0) + 'L' + px(end) + ' ' + py(c * end) + '" stroke="currentColor" stroke-width="2" fill="none"' + (dash ? ' stroke-dasharray="7 5"' : '') + '/>' +
        '<text x="' + (px(end * 0.62) + (dash ? 8 : -8)) + '" y="' + (py(c * end * 0.62) + (dash ? 14 : -4)) + '" text-anchor="' + (dash ? 'start' : 'end') + '">' + label + '</text>';
    };
    s += line(0.4, false, '0.4: side') + line(0.3, true, '0.3: straight');
    CASES.forEach(function (c) {
      if (c[1] > xm || c[2] > ym) return;
      s += '<rect x="' + (px(c[1]) - 4) + '" y="' + (py(c[2]) - 4) + '" width="8" height="8" opacity=".65"/><text x="' + (px(c[1]) + (c[1] > xm * 0.7 ? -7 : 7)) + '" y="' + (py(c[2]) + 16) + '" text-anchor="' + (c[1] > xm * 0.7 ? 'end' : 'start') + '" opacity=".8">' + c[0] + '</text>';
    });
    if (x <= xm && y <= ym) s += '<circle cx="' + px(x) + '" cy="' + py(y) + '" r="7" fill="#e8590c" stroke="#fff" stroke-width="2"/><text x="' + (px(x) + 10) + '" y="' + (py(y) - 8) + '" font-weight="700">your intake</text>';
    s += '<text x="' + ((L + W - R) / 2) + '" y="' + (H - 4) + '" text-anchor="middle">V√d (ft units, as in Plate C-35)</text>';
    s += '<text transform="translate(12 ' + ((H - B) / 2) + ') rotate(-90)" text-anchor="middle">Submergence S (ft)</text></svg>';
    return s;
  }
  function run() {
    var circ = $('#vx-shape').value === 'circ';
    $('#vx-wf').hidden = circ; $('#vx-dl').textContent = circ ? 'Inlet diameter d (m)' : 'Gate height d (m)';
    var q = +$('#vx-q').value, d = +$('#vx-d').value, w = +$('#vx-w').value, S = +$('#vx-s').value;
    if (!(q > 0 && d > 0 && (circ || w > 0) && S >= 0)) { $('#vx-out').innerHTML = '<p>Enter positive numbers to see the result.</p>'; return; }
    var A = circ ? Math.PI * d * d / 4 : w * d, V = q / A, F = V / Math.sqrt(G * d);
    var sym = 0.3 * K * V * Math.sqrt(d), lat = 0.4 * K * V * Math.sqrt(d), r1 = F * d, r2 = (1 + F) * d;
    var verdict = S >= lat ? '✅ Deep enough by Gordon, even with a side approach.'
      : S >= sym ? '⚠ Enough only if the flow comes straight in. The manual recommends the side-approach value for design.'
        : '❌ Too shallow by Gordon: expect air-drawing vortices.';
    var out = [];
    if (V * FT < 3.41 || V * FT > 22.2) out.push('velocity (1.04 to 6.77 m/s)');
    if (d * FT < 4.2 || d * FT > 26) out.push('opening height (1.28 to 7.92 m)');
    if (!circ && (d / w < 0.9 || d / w > 1.5)) out.push('height to width ratio (0.9 to 1.5)');
    var row = function (a, b) { return '<tr><th scope="row">' + a + '</th><td>' + b + '</td></tr>'; };
    $('#vx-out').innerHTML = '<p><b>' + verdict + '</b></p><table><tbody>' +
      row('Velocity at the opening V', f(V) + ' m/s') + row('Froude number F = V/√(g d)', f(F)) +
      row('Gordon, straight approach: S = 0.543 V√d', f(sym) + ' m') +
      row('Gordon, side approach: S = 0.724 V√d (design)', '<b>' + f(lat) + ' m</b>') +
      row('Reddy &amp; Pickford with anti-vortex device: S = F d', f(r1) + ' m') +
      row('Reddy &amp; Pickford without device: S = (1 + F) d', f(r2) + ' m') +
      row('Your water above the opening', f(S) + ' m (S/d = ' + f(S / d) + ')') + '</tbody></table>' +
      (out.length ? '<p class="thint">Outside the range of the 29 intakes Gordon studied: ' + out.join(', ') + '. Treat the answer with extra care.</p>' : '') +
      '<p class="thint">Reddy and Pickford studied pump sumps with a bell-mouth inlet, so their d and V are taken at the bell mouth. A model study is advised when in doubt.</p>' +
      chart(V * FT * Math.sqrt(d * FT), S * FT);
  }
  ['shape', 'q', 'd', 'w', 's'].forEach(function (k) { $('#vx-' + k).addEventListener('input', run); });
  Array.prototype.forEach.call(root.querySelectorAll('[data-p]'), function (b) {
    b.addEventListener('click', function () { var p = PRESETS[b.getAttribute('data-p')]; $('#vx-q').value = p[0]; $('#vx-shape').value = p[1]; $('#vx-d').value = p[2]; $('#vx-w').value = p[3]; $('#vx-s').value = p[4]; run(); });
  });
  run();
})();
