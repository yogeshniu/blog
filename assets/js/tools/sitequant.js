/* Everyday site quantities: concrete, brickwork, reinforcement and excavation, each with its working shown. */
(function () {
  var root = T.mount(), $ = T.$, CFT = 35.3147, BAG = 50 / 1440;   // m3 to cubic feet; m3 in one 50 kg bag at 1440 kg/m3
  function f(x, n) { return x.toLocaleString('en-IN', { maximumFractionDigits: n === undefined ? 2 : n, minimumFractionDigits: 0 }); }
  function num(id, label, value) { return '<label class="tfield">' + label + '<input class="tinput" id="sq-' + id + '" type="number" step="any" min="0" value="' + value + '"></label>'; }
  function sel(id, label, opts, value) { return '<label class="tfield">' + label + '<select class="tinput" id="sq-' + id + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === value ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>'; }
  function card(id, title, fields, note) { return '<div class="tcard" id="sq-c-' + id + '"><h2>' + title + '</h2><div class="trow">' + fields + '</div><div id="sq-o-' + id + '" aria-live="polite"></div><p class="thint">' + note + '</p></div>'; }
  function steps(result, lines) { return '<p><b>' + result + '</b></p><ol>' + lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ol>'; }
  var v = function (id) { var x = $('#sq-' + id).value.trim(); return x === '' ? NaN : +x; };
  var ok = function (list) { return list.every(function (x) { return isFinite(x) && x >= 0; }); };
  var BAD = '<p><b>Fill in every box with a number that is zero or more.</b></p>';

  root.insertAdjacentHTML('beforeend',
    card('con', '1. Concrete materials',
      num('cv', 'Concrete volume (m³)', 3) + sel('mix', 'Nominal mix (cement : sand : aggregate)', [['1,5,10', 'M5 (1:5:10)'], ['1,4,8', 'M7.5 (1:4:8)'], ['1,3,6', 'M10 (1:3:6)'], ['1,2,4', 'M15 (1:2:4)'], ['1,1.5,3', 'M20 (1:1.5:3)']], '1,2,4') +
      num('wc', 'Water-cement ratio (by weight)', 0.5) + num('cw', 'Wastage (%)', 2),
      'Dry volume is taken as 1.54 times the wet volume, and cement as 1440 kg/m³. Water assumes dry sand and aggregate. Design mixes need their own proportions.') +
    card('brk', '2. Brick wall and mortar',
      num('wl', 'Wall length (m)', 5) + num('wh', 'Wall height (m)', 3) + num('op', 'Doors and windows (m²)', 2) +
      sel('leaf', 'Wall thickness', [['1', 'Half brick'], ['2', 'One brick'], ['3', 'One and a half brick']], '2') +
      num('bl', 'Brick length (mm)', 230) + num('bw', 'Brick width (mm)', 110) + num('bh', 'Brick height (mm)', 55) + num('mj', 'Mortar joint (mm)', 10) +
      sel('mm', 'Mortar (cement : sand)', [['3', '1:3'], ['4', '1:4'], ['5', '1:5'], ['6', '1:6']], '5') + num('bwz', 'Wastage (%)', 5),
      'Dry mortar is taken as 1.33 times the wet volume. Use the size of the bricks actually delivered.') +
    card('bar', '3. Reinforcement weight and bar bending schedule',
      '<label class="tfield" style="flex:1 1 100%">One bar mark per line: name, diameter (mm), cut length (m), number of bars<textarea class="tinput" id="sq-bars" rows="5">Main bars, 16, 3.6, 8\nStirrups, 8, 1.45, 24\nSlab bars, 10, 4.2, 30</textarea></label>' + num('stock', 'Length of a stock bar (m)', 12),
      'Weight per metre = D²/162 kg. Cut length must already include hooks, bends and laps. Stock bars are counted by cutting the longest pieces first; it ignores saw cuts, and a cleverer plan may save a bar.') +
    card('exc', '4. Excavation and truck trips',
      num('el', 'Bottom length (m)', 10) + num('eb', 'Bottom width (m)', 1.2) + num('ed', 'Depth (m)', 1.5) + num('ws', 'Working space on each side (m)', 0.3) +
      num('ss', 'Side slope, horizontal for 1 vertical (0 = vertical)', 0) + num('sw', 'Swell (%)', 25) + num('tc', 'Truck capacity (m³)', 4),
      'Swell depends on the soil. A vertical cut deeper than about 1.5 m may need shoring: check the soil and your safety code.'));

  function concrete() {
    var vol = v('cv'), wc = v('wc'), w = v('cw'), m = $('#sq-mix').value.split(',').map(Number), sum = m[0] + m[1] + m[2];
    if (!ok([vol, wc, w])) return BAD;
    var dry = vol * 1.54 * (1 + w / 100), c = dry * m[0] / sum, s = dry * m[1] / sum, a = dry * m[2] / sum, bags = c / BAG, water = wc * c * 1440;
    return steps('Cement ' + f(bags, 1) + ' bags, sand ' + f(s) + ' m³ (' + f(s * CFT, 0) + ' cft), aggregate ' + f(a) + ' m³ (' + f(a * CFT, 0) + ' cft), water ' + f(water, 0) + ' litres.',
      ['Dry volume = ' + f(vol) + ' × 1.54 × ' + f(1 + w / 100) + ' = ' + f(dry, 3) + ' m³', 'Sum of the ratio = ' + f(sum), 'Cement = ' + f(dry, 3) + ' × ' + m[0] + '/' + f(sum) + ' = ' + f(c, 3) + ' m³ = ' + f(c * 1440, 0) + ' kg = ' + f(bags, 1) + ' bags of 50 kg',
        'Sand = ' + f(dry, 3) + ' × ' + m[1] + '/' + f(sum) + ' = ' + f(s, 3) + ' m³', 'Aggregate = ' + f(dry, 3) + ' × ' + m[2] + '/' + f(sum) + ' = ' + f(a, 3) + ' m³', 'Water = ' + f(wc) + ' × ' + f(c * 1440, 0) + ' kg = ' + f(water, 0) + ' litres']);
  }
  function brick() {
    var L = v('wl'), H = v('wh'), O = v('op'), n = +$('#sq-leaf').value, l = v('bl') / 1000, w = v('bw') / 1000, h = v('bh') / 1000, j = v('mj') / 1000, x = +$('#sq-mm').value, wz = v('bwz');
    if (!ok([L, H, O, l, w, h, j, wz]) || !(l > 0 && w > 0 && h > 0)) return BAD;
    var area = L * H - O;
    if (area <= 0) return '<p><b>The openings are as large as the wall or larger.</b></p>';
    var t = n * w + (n - 1) * j, per = n / ((l + j) * (h + j)), count = area * per, buy = Math.ceil(count * (1 + wz / 100));
    var wet = area * t - count * l * w * h, dry = wet * 1.33 * (1 + wz / 100), c = dry / (1 + x), s = c * x;
    return steps('Bricks ' + f(buy, 0) + ', cement ' + f(c / BAG, 1) + ' bags, sand ' + f(s) + ' m³ (' + f(s * CFT, 0) + ' cft).',
      ['Wall area = ' + f(L) + ' × ' + f(H) + ' − ' + f(O) + ' = ' + f(area) + ' m²', 'Wall thickness = ' + f(t * 1000, 0) + ' mm; bricks per m² = ' + n + ' / (' + f(l + j, 3) + ' × ' + f(h + j, 3) + ') = ' + f(per, 1),
        'Bricks = ' + f(area) + ' × ' + f(per, 1) + ' = ' + f(count, 0) + ', with ' + f(wz) + '% wastage ' + f(buy, 0), 'Wet mortar = wall volume ' + f(area * t, 3) + ' − brick volume ' + f(count * l * w * h, 3) + ' = ' + f(wet, 3) + ' m³',
        'Dry mortar = ' + f(wet, 3) + ' × 1.33 × ' + f(1 + wz / 100) + ' = ' + f(dry, 3) + ' m³', 'Cement = ' + f(dry, 3) + ' / ' + (1 + x) + ' = ' + f(c, 3) + ' m³; sand = ' + x + ' × cement = ' + f(s, 3) + ' m³']);
  }
  // stock bars to buy: longest pieces first, each cut from the first bar with room left (offcuts from one diameter are not joined)
  function stockBars(pieces, stock) {
    if (pieces.length > 20000 || !(stock > 0)) return null;
    var left = [];
    pieces.sort(function (a, b) { return b - a; });
    for (var i = 0; i < pieces.length; i++) {
      var need = pieces[i], k = 0;
      if (need > stock + 1e-9) return null;
      while (k < left.length && left[k] < need - 1e-9) k++;
      if (k === left.length) left.push(stock);
      left[k] -= need;
    }
    return left.length;
  }
  function bars() {
    var stock = v('stock'), rows = [], bad = [], by = {}, total = 0;
    $('#sq-bars').value.split('\n').forEach(function (line, i) {
      if (!line.trim()) return;
      var p = line.split(/[,;\t]/).map(function (s) { return s.trim(); }), d = +p[1], len = +p[2], n = +p[3];
      if (p.length !== 4 || !(d > 0 && len > 0 && n > 0 && n === Math.floor(n))) { bad.push(i + 1); return; }
      var all = len * n, kg = d * d / 162 * all;
      rows.push([p[0], d, len, n, all, kg]); total += kg;
      var g = by[d] || (by[d] = { len: 0, kg: 0, pieces: [] }); g.len += all; g.kg += kg;
      for (var q = 0; q < n && g.pieces.length <= 20000; q++) g.pieces.push(len);
    });
    if (!rows.length) return '<p><b>Type at least one line, for example: Main bars, 16, 3.6, 8</b></p>';
    var table = function (head, body) { return '<div style="overflow-x:auto"><table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + body.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; };
    var dias = Object.keys(by).map(Number).sort(function (a, b) { return a - b; });
    return (bad.length ? '<p><b>Line ' + bad.join(', ') + ' was left out: it needs a name, a diameter, a length and a whole number of bars.</b></p>' : '') +
      '<p><b>Total steel ' + f(total, 1) + ' kg</b></p>' +
      table(['Mark', 'Dia (mm)', 'Cut length (m)', 'No.', 'Total length (m)', 'Weight (kg)'], rows.map(function (r) { return [T.esc(r[0]), r[1], f(r[2], 3), r[3], f(r[4]), f(r[5], 1)]; })) +
      '<h3>By diameter</h3>' + table(['Dia (mm)', 'kg per m', 'Total length (m)', 'Weight (kg)', 'Stock bars to buy'], dias.map(function (d) {
        var g = by[d], count = stockBars(g.pieces.slice(), stock);
        return [d, f(d * d / 162, 3), f(g.len), f(g.kg, 1), count === null ? 'check: piece longer than stock, or too many pieces' : count];
      }));
  }
  function dig() {
    var L = v('el'), B = v('eb'), D = v('ed'), ws = v('ws'), s = v('ss'), sw = v('sw'), tc = v('tc');
    if (!ok([L, B, D, ws, s, sw, tc]) || !(L > 0 && B > 0 && D > 0 && tc > 0)) return BAD;
    var l1 = L + 2 * ws, b1 = B + 2 * ws, l2 = l1 + 2 * s * D, b2 = b1 + 2 * s * D, A1 = l1 * b1, A2 = l2 * b2, Am = (l1 + l2) / 2 * (b1 + b2) / 2;
    var vol = D / 6 * (A1 + 4 * Am + A2), loose = vol * (1 + sw / 100), trips = Math.ceil(loose / tc - 1e-9);
    return steps('Dig ' + f(vol) + ' m³ in the ground, haul ' + f(loose) + ' m³ loose, in ' + trips + ' truck trips.',
      ['Bottom of the cut = ' + f(l1) + ' × ' + f(b1) + ' = ' + f(A1) + ' m²', 'Top of the cut = ' + f(l2) + ' × ' + f(b2) + ' = ' + f(A2) + ' m²', 'Volume = D/6 × (bottom + 4 × middle + top) = ' + f(D) + '/6 × (' + f(A1) + ' + 4 × ' + f(Am) + ' + ' + f(A2) + ') = ' + f(vol) + ' m³',
        'Loose volume = ' + f(vol) + ' × ' + f(1 + sw / 100) + ' = ' + f(loose) + ' m³', 'Trips = ' + f(loose) + ' / ' + f(tc) + ', rounded up = ' + trips]);
  }
  function run() { $('#sq-o-con').innerHTML = concrete(); $('#sq-o-brk').innerHTML = brick(); $('#sq-o-bar').innerHTML = bars(); $('#sq-o-exc').innerHTML = dig(); }
  root.addEventListener('input', run);
  root.addEventListener('change', run);
  run();
})();
