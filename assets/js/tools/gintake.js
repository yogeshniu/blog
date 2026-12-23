/* Intake Designer: size an intake that stays free of vortices and keeps its velocity sensible, for the least cost. An original puzzle. */
(function () {
  var root = T.mount(), $ = T.$, G = 9.81, VMIN = 0.6, VMAX = 1.4;   // velocity range as used in the site's intake design tool
  var LEVELS = [
    { name: 'Village micro-hydro', Q: 0.5, mol: 1.2, dig: 8, gate: 12 },
    { name: 'Run-of-river plant', Q: 12, mol: 6.0, dig: 30, gate: 10 },
    { name: 'Rock is expensive here', Q: 20, mol: 7.0, dig: 80, gate: 9 },
    { name: 'Gates are expensive here', Q: 35, mol: 12.0, dig: 25, gate: 40 },
    { name: 'Shallow pond', Q: 30, mol: 6.0, dig: 40, gate: 12 },
    { name: 'Big reservoir intake', Q: 90, mol: 16.0, dig: 45, gate: 15 }
  ];
  var lv = 0, shots = 0;
  // cost: excavation grows with the depth below the pond floor and with the width; the gate grows with its area
  function price(L, b, d, depth) { return Math.round(L.dig * depth * (b + 2) + L.gate * b * d * 4); }
  function judge(L, b, d, depth) {
    var V = L.Q / (b * d), S = L.mol - (-depth + d), need = 0.724 * V * Math.sqrt(d);   // sill is at -depth; levels measured from the pond floor
    return { V: V, S: S, need: need, deep: S >= need, speed: V >= VMIN && V <= VMAX, shape: d / b >= 0.5 && d / b <= 2, cost: price(L, b, d, depth) };
  }
  // cheapest passing design on the same steps as the sliders, so three stars is always reachable
  function best(L) {
    var out = Infinity;
    for (var b = 0.4; b <= 12.001; b += 0.2) for (var d = 0.4; d <= 9.001; d += 0.2) for (var h = 0; h <= 8.001; h += 0.2) {
      var j = judge(L, +b.toFixed(1), +d.toFixed(1), +h.toFixed(1));
      if (j.deep && j.speed && j.shape) { if (j.cost < out) out = j.cost; break; }
    }
    return out;
  }
  var BEST = LEVELS.map(best), stars = T.store.get('gintake-stars', {});
  function slider(id, label, min, max, value) { return '<label class="tfield">' + label + ': <b id="gi-' + id + 'v"></b><input id="gi-' + id + '" type="range" min="' + min + '" max="' + max + '" step="0.2" value="' + value + '" style="width:100%"></label>'; }
  root.insertAdjacentHTML('beforeend',
    '<div class="tcard"><p id="gi-level" style="margin-top:0"></p><div id="gi-view"></div>' +
    slider('b', 'Gate width (m)', 0.4, 12, 2) + slider('d', 'Gate height (m)', 0.4, 9, 2) + slider('h', 'Dig the sill below the pond floor (m)', 0, 8, 0) +
    '<div id="gi-read" aria-live="polite"></div><p class="trow"><button type="button" class="tbtn" id="gi-go">Fill the pond and test</button> <button type="button" class="tbtn" id="gi-next" hidden>Next site</button></p><p id="gi-msg" aria-live="assertive"></p></div>' +
    '<div class="tcard"><h2>How to play</h2><ul><li>Choose a gate and how deep to dig, so that the plant gets its water at the lowest pond level.</li><li>The gate velocity must be 0.6 to 1.4 m/s, and its height between half and twice its width.</li><li>The water above the gate must be at least S = 0.724 V √d (Gordon, side approach), or a vortex sucks in air.</li><li>Cheaper passing designs earn more stars: ★★★ within 5% of the cheapest.</li></ul></div>');

  function view(L, b, d, h, j, tested) {
    var lo = -9, hi = L.mol + 2, y = function (z) { return 230 - (z - lo) / (hi - lo) * 220; };
    var sill = -h, top = sill + d, gw = 24;
    var s = '<svg viewBox="0 0 420 240" role="img" aria-label="Section of the pond and your intake gate" style="width:100%;height:auto;display:block;font-size:12px">' +
      '<rect x="0" y="' + y(L.mol) + '" width="300" height="' + (y(0) - y(L.mol)) + '" fill="#4c9be8" opacity=".3"/>' +
      '<rect x="220" y="' + y(0) + '" width="80" height="' + (y(sill) - y(0)) + '" fill="#4c9be8" opacity=".3"/>' +
      '<path d="M0 ' + y(0) + 'H220V' + y(sill) + 'H300V240H0Z" fill="#8a6d4b" opacity=".6"/>' +
      '<rect x="300" y="5" width="' + gw + '" height="' + Math.max(0, y(top) - 5) + '" fill="#8a8f98"/><rect x="300" y="' + y(sill) + '" width="' + gw + '" height="' + (240 - y(sill)) + '" fill="#8a8f98"/>' +
      '<rect x="300" y="' + y(top) + '" width="96" height="' + (y(sill) - y(top)) + '" fill="#4c9be8" opacity=".55"/>' +
      '<path d="M0 ' + y(L.mol) + 'H300" stroke="#1c7ed6" stroke-width="2"/><text x="6" y="' + (y(L.mol) - 5) + '" fill="currentColor">lowest pond level: ' + L.mol + ' m above the floor</text>';
    if (tested && !j.deep) {   // the vortex, drawn from the surface down into the gate
      var x = 270, a = y(L.mol), z = y(top) + 6;
      for (var i = 0; i < 9; i++) { var t = i / 8, w = 26 * (1 - t) + 3; s += '<ellipse cx="' + (x + 28 * t * t) + '" cy="' + (a + (z - a) * t) + '" rx="' + w + '" ry="' + (3 + w / 8) + '" fill="none" stroke="#e03131" stroke-width="1.8"><animate attributeName="rx" values="' + w + ';' + (w * 0.6) + ';' + w + '" dur="0.7s" begin="' + (i * 0.08) + 's" repeatCount="indefinite"/></ellipse>'; }
    }
    return s + '</svg>';
  }
  function values() { return [+$('#gi-b').value, +$('#gi-d').value, +$('#gi-h').value]; }
  function draw(tested) {
    var L = LEVELS[lv], v = values(), j = judge(L, v[0], v[1], v[2]);
    ['b', 'd', 'h'].forEach(function (k, i) { $('#gi-' + k + 'v').textContent = v[i].toFixed(1); });
    $('#gi-level').innerHTML = '<b>Site ' + (lv + 1) + ' of ' + LEVELS.length + ': ' + L.name + '.</b> Flow ' + L.Q + ' m³/s. Stars so far: ' + (stars[lv] ? '★'.repeat(stars[lv]) : 'none') + '.';
    $('#gi-view').innerHTML = view(L, v[0], v[1], v[2], j, tested);
    $('#gi-read').innerHTML = '<p>Velocity <b>' + j.V.toFixed(2) + ' m/s</b> ' + (j.speed ? '✅' : j.V > VMAX ? '❌ too fast' : '❌ too slow: silt settles') +
      '<br>Water above the gate <b>' + j.S.toFixed(2) + ' m</b>, needed <b>' + j.need.toFixed(2) + ' m</b> ' + (j.deep ? '✅' : '❌') +
      '<br>Gate shape ' + (j.shape ? '✅' : '❌ height must be half to twice the width') + '<br>Cost <b>' + j.cost.toLocaleString() + '</b> units</p>';
    return j;
  }
  $('#gi-go').addEventListener('click', function () {
    var j = draw(true); shots++;
    if (!(j.deep && j.speed && j.shape)) { $('#gi-msg').textContent = !j.deep ? 'A vortex is pulling air into the tunnel. Try again.' : 'No vortex, but the gate still fails a check above.'; return; }
    var got = j.cost <= BEST[lv] * 1.05 ? 3 : j.cost <= BEST[lv] * 1.2 ? 2 : 1;
    if (got > (stars[lv] || 0)) { stars[lv] = got; T.store.set('gintake-stars', stars); }
    draw(true); $('#gi-msg').textContent = 'It works! ' + '★'.repeat(got) + (got < 3 ? ' A cheaper design exists: about ' + BEST[lv].toLocaleString() + ' units.' : ' That is about as cheap as it gets.');
    $('#gi-next').hidden = false;
  });
  $('#gi-next').addEventListener('click', function () { lv = (lv + 1) % LEVELS.length; this.hidden = true; $('#gi-msg').textContent = ''; draw(false); });
  ['b', 'd', 'h'].forEach(function (k) { $('#gi-' + k).addEventListener('input', function () { $('#gi-msg').textContent = ''; draw(false); }); });
  draw(false);
  window.__gintake = { best: BEST };
})();
