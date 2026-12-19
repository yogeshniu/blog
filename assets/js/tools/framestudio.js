/* Frame studio: plane frames (portal frames, buildings, box culverts, tanks) with pressure loads. Shows bending moment, shear, axial force and the deformed shape. */
(function () {
  var root = T.mount(), $ = T.$, esc = T.esc, GW = 9.81;
  function f(v, d) { if (!isFinite(v)) return '–'; if (Math.abs(v) < 5e-9) return '0'; var a = Math.abs(v); d = d === undefined ? (a >= 1000 ? 1 : a >= 100 ? 2 : a >= 1 ? 3 : 4) : d; return String(Number(v.toFixed(d))); }
  var Lc = 3.5;
  /* a member: [from, to, width b (mm), depth h (mm), loads]; load kinds: ['hydro', side, gamma, K, head1, head2], ['press', side, p1, p2], ['vert', w], ['horiz', w] */
  var PRESETS = {
    'culvert-water-in': { name: 'Box culvert full of water (3 m × 3 m clear, 0.5 m walls, 10 m head at the bottom)', E: 25,
      nodes: [[0, 0], [Lc, 0], [Lc, Lc], [0, Lc]], members: [[1, 2, 1000, 500, [['hydro', 'right', GW, 1, 10, 10]]], [2, 3, 1000, 500, [['hydro', 'right', GW, 1, 10, 6.5]]], [3, 4, 1000, 500, [['hydro', 'right', GW, 1, 6.5, 6.5]]], [4, 1, 1000, 500, [['hydro', 'right', GW, 1, 6.5, 10]]]],
      supports: [[1, 'pin'], [2, 'rollerx']], loads: [], note: 'Water inside pushes every wall and slab outward. The push on the floor is larger than the push on the roof, and the difference (the weight of the water, about 120 kN per metre of culvert) is carried by the supports. Dimensions are to the centre-line of the walls (3.5 m), so the clear size is 3 m × 3 m. Head is 10 m at the bottom and 6.5 m at the top.' },
    'culvert-water-out': { name: 'Empty box culvert with 10 m of water outside at the bottom', E: 25,
      nodes: [[0, 0], [Lc, 0], [Lc, Lc], [0, Lc]], members: [[1, 2, 1000, 500, [['hydro', 'left', GW, 1, 10, 10]]], [2, 3, 1000, 500, [['hydro', 'left', GW, 1, 10, 6.5]]], [3, 4, 1000, 500, [['hydro', 'left', GW, 1, 6.5, 6.5]]], [4, 1, 1000, 500, [['hydro', 'left', GW, 1, 6.5, 10]]]],
      supports: [[1, 'pin'], [2, 'rollerx']], loads: [], note: 'The same water now presses on the outside. The walls and slabs are squeezed, so they carry compression as well as bending. Water pushes the empty culvert up like a boat (about 120 kN per metre), so the reactions come out negative: that is the hold-down (weight or anchors) needed to stop it floating.' },
    'culvert-buried': { name: 'Buried box culvert: 4 m of soil on top, earth pressure on the walls', E: 25,
      nodes: [[0, 0], [Lc, 0], [Lc, Lc], [0, Lc]], members: [[1, 2, 1000, 500, [['vert', -109.5]]], [2, 3, 1000, 500, [['hydro', 'left', 18, 0.5, 7.75, 4.25], ['vert', 12.5]]], [3, 4, 1000, 500, [['vert', 84.5]]], [4, 1, 1000, 500, [['hydro', 'left', 18, 0.5, 4.25, 7.75], ['vert', 12.5]]]],
      supports: [[1, 'pin'], [2, 'rollerx']], loads: [], note: 'Top slab: 4 m of soil (18 kN/m³) plus its own weight (12.5 kN/m). Walls: earth pressure with K = 0.5, plus their own weight. Bottom slab: its own weight and an equal and opposite uniform soil reaction. The loads balance, so the reactions are almost zero.' },
    'portal-udl': { name: 'Portal frame, fixed bases, uniform load on the beam', E: 25,
      nodes: [[0, 0], [0, 4], [6, 4], [6, 0]], members: [[1, 2, 300, 450, []], [2, 3, 300, 600, [['vert', 20]]], [4, 3, 300, 450, []]], supports: [[1, 'fixed'], [4, 'fixed']], loads: [], note: '' },
    'portal-sway': { name: 'Portal frame pushed sideways (sway)', E: 25,
      nodes: [[0, 0], [0, 4], [6, 4], [6, 0]], members: [[1, 2, 300, 450, []], [2, 3, 300, 450, []], [4, 3, 300, 450, []]], supports: [[1, 'pin'], [4, 'pin']], loads: [[2, 30, 0, 0]], note: 'A horizontal force at the top left corner sways the frame. Notice the moments at the column bases are zero (pins) and the beam bends in double curvature.' },
    'two-storey': { name: 'Two-storey frame with wind loads', E: 25,
      nodes: [[0, 0], [0, 3], [0, 6], [5, 6], [5, 3], [5, 0]], members: [[1, 2, 300, 400, []], [2, 3, 300, 400, []], [3, 4, 300, 500, [['vert', 12]]], [4, 5, 300, 400, []], [5, 6, 300, 400, []], [2, 5, 300, 500, [['vert', 18]]]], supports: [[1, 'fixed'], [6, 'fixed']], loads: [[2, 20, 0, 0], [3, 10, 0, 0]], note: '' },
    'tank-open': { name: 'Open water tank (3 walls and a base), 3 m of water', E: 25,
      nodes: [[0, 3.2], [0, 0], [4, 0], [4, 3.2]], members: [[1, 2, 1000, 300, [['hydro', 'right', GW, 1, 0, 3.2]]], [2, 3, 1000, 300, [['hydro', 'right', GW, 1, 3.2, 3.2]]], [3, 4, 1000, 300, [['hydro', 'right', GW, 1, 3.2, 0]]]], supports: [[2, 'pin'], [3, 'rollerx']], loads: [], note: 'The water presses outward on the walls (triangular pressure) and down on the base; the ground holds the base up. Joint 1 and joint 4 are the free tops of the walls.' },
    'l-frame': { name: 'Corner frame: a bracket with a load at the end', E: 25,
      nodes: [[0, 0], [0, 4], [3, 4]], members: [[1, 2, 300, 400, []], [2, 3, 300, 400, [['vert', 8]]]], supports: [[1, 'fixed']], loads: [[3, 0, 15, 0]], note: '' }
  };
  var SUP = { fixed: 'Fixed (cannot move or rotate)', pin: 'Pin (cannot move)', rollerx: 'Roller on the ground (moves in x)', rollery: 'Roller on a wall (moves in y)' };
  var st = { E: 25, nodes: [], members: [], supports: [], loads: [], view: 'M', note: '' };
  function loadPreset(key) {
    var p = PRESETS[key] || PRESETS['culvert-water-in']; st.E = p.E; st.note = p.note || '';
    st.nodes = p.nodes.map(function (n) { return { x: n[0], y: n[1] }; });
    st.members = p.members.map(function (m) { return { a: m[0], b: m[1], bw: m[2], h: m[3], loads: m[4].map(function (l) { return l[0] === 'hydro' ? { k: 'hydro', side: l[1], g: l[2], K: l[3], h1: l[4], h2: l[5] } : l[0] === 'press' ? { k: 'press', side: l[1], p1: l[2], p2: l[3] } : l[0] === 'vert' ? { k: 'vert', w: l[1] } : { k: 'horiz', w: l[1] }; }) }; });
    st.supports = p.supports.map(function (s) { return { n: s[0], type: s[1] }; }); st.loads = p.loads.map(function (l) { return { n: l[0], fx: l[1], fy: l[2], m: l[3] }; });
  }
  root.innerHTML = '<div class="tcard"><div class="tgrid tgrid--wide"><label class="tfield">Start from an example<select class="tinput" id="pre">' + Object.keys(PRESETS).map(function (k) { return '<option value="' + k + '">' + esc(PRESETS[k].name) + '</option>'; }).join('') + '</select></label><label class="tfield">Elastic modulus E (GPa)<input class="tinput" id="E" type="number" step="any" min="0.1"></label></div><p class="thint" id="pnote"></p></div>' +
    '<div class="tcard"><div class="tgrid"><div><h2 style="margin-top:0">Joints</h2><table class="hl-table bs-tab" id="tn"></table><p><button type="button" class="tbtn" id="addN">+ Joint</button></p></div><div><h2 style="margin-top:0">Members</h2><table class="hl-table bs-tab" id="tm"></table><p><button type="button" class="tbtn" id="addM">+ Member</button></p></div></div><p class="thint">A member goes from joint A to joint B. The section is a rectangle b × h in mm (for a wall or slab use b = 1000 mm to analyse a 1 m strip). Number a closed frame <b>anticlockwise</b> so that “right of A→B” is outward.</p></div>' +
    '<div class="tcard"><h2 style="margin-top:0">Loads on members</h2><table class="hl-table bs-tab" id="tl"></table><p style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="tbtn" data-add="hydro">+ Water or soil pressure</button><button type="button" class="tbtn" data-add="press">+ Pressure (kN/m² given)</button><button type="button" class="tbtn" data-add="vert">+ Vertical load along the member</button><button type="button" class="tbtn" data-add="horiz">+ Horizontal load along the member</button></p></div>' +
    '<div class="tcard"><div class="tgrid"><div><h2 style="margin-top:0">Supports</h2><table class="hl-table bs-tab" id="ts"></table><p><button type="button" class="tbtn" id="addS">+ Support</button></p></div><div><h2 style="margin-top:0">Loads on joints</h2><table class="hl-table bs-tab" id="tj"></table><p><button type="button" class="tbtn" id="addJ">+ Joint load</button></p></div></div><p class="thint">Joint loads: Fx to the right, Fy downward, M clockwise (all positive). Pressure loads are per metre of member length (and per metre width of the structure).</p></div>' +
    '<p id="msg" class="thint" aria-live="polite"></p><div id="out"></div>';
  function head(cols) { return '<thead><tr>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead>'; }
  function inp(t, i, k, v, extra) { return '<input class="tinput" data-t="' + t + '" data-i="' + i + '" data-k="' + k + '" type="number" step="any" value="' + v + '"' + (extra || '') + '>'; }
  function tabN() { $('#tn').innerHTML = head(['#', 'x (m)', 'y (m)', '']) + '<tbody>' + st.nodes.map(function (n, i) { return '<tr><td><b>' + (i + 1) + '</b></td><td>' + inp('n', i, 'x', n.x) + '</td><td>' + inp('n', i, 'y', n.y) + '</td><td><button type="button" class="tbtn" data-d="n" data-i="' + i + '" aria-label="Remove joint">✕</button></td></tr>'; }).join('') + '</tbody>'; }
  function tabM() { $('#tm').innerHTML = head(['#', 'A', 'B', 'b (mm)', 'h (mm)', '']) + '<tbody>' + st.members.map(function (m, i) { return '<tr><td><b>' + (i + 1) + '</b></td><td>' + inp('m', i, 'a', m.a, ' min="1" step="1"') + '</td><td>' + inp('m', i, 'b', m.b, ' min="1" step="1"') + '</td><td>' + inp('m', i, 'bw', m.bw, ' min="1"') + '</td><td>' + inp('m', i, 'h', m.h, ' min="1"') + '</td><td><button type="button" class="tbtn" data-d="m" data-i="' + i + '" aria-label="Remove member">✕</button></td></tr>'; }).join('') + '</tbody>'; }
  function sideSel(i, j, v) { return '<select class="tinput" data-t="ml" data-i="' + i + '" data-j="' + j + '" data-k="side"><option value="right"' + (v === 'right' ? ' selected' : '') + '>right of A→B (outward on an anticlockwise frame)</option><option value="left"' + (v === 'left' ? ' selected' : '') + '>left of A→B (inward on an anticlockwise frame)</option></select>'; }
  function mi(i, j, k, v) { return '<input class="tinput" data-t="ml" data-i="' + i + '" data-j="' + j + '" data-k="' + k + '" type="number" step="any" value="' + v + '">'; }
  function tabL() {
    var rows = []; st.members.forEach(function (m, i) { m.loads.forEach(function (l, j) {
      var cells = l.k === 'hydro' ? '<td><b>Water or soil pressure</b></td><td>' + sideSel(i, j, l.side) + '</td><td class="thint">unit weight γ (kN/m³)' + mi(i, j, 'g', l.g) + 'factor K' + mi(i, j, 'K', l.K) + 'depth at A (m)' + mi(i, j, 'h1', l.h1) + 'depth at B (m)' + mi(i, j, 'h2', l.h2) + '</td>' : l.k === 'press' ? '<td><b>Pressure</b></td><td>' + sideSel(i, j, l.side) + '</td><td class="thint">at A (kN/m)' + mi(i, j, 'p1', l.p1) + 'at B (kN/m)' + mi(i, j, 'p2', l.p2) + '</td>' : '<td><b>' + (l.k === 'vert' ? 'Vertical load, down +' : 'Horizontal load, right +') + '</b></td><td class="thint">kN per metre of member</td><td>' + mi(i, j, 'w', l.w) + '</td>';
      rows.push('<tr><td>Member <b>' + (i + 1) + '</b></td>' + cells + '<td><button type="button" class="tbtn" data-dl="' + i + '" data-j="' + j + '" aria-label="Remove this load">✕</button></td></tr>'); }); });
    $('#tl').innerHTML = '<tbody>' + (rows.join('') || '<tr><td>No member loads yet.</td></tr>') + '</tbody>';
  }
  function tabS() { $('#ts').innerHTML = head(['Joint', 'Kind', '']) + '<tbody>' + st.supports.map(function (s, i) { return '<tr><td>' + inp('s', i, 'n', s.n, ' min="1" step="1"') + '</td><td><select class="tinput" data-t="s" data-i="' + i + '" data-k="type">' + Object.keys(SUP).map(function (k) { return '<option value="' + k + '"' + (s.type === k ? ' selected' : '') + '>' + SUP[k] + '</option>'; }).join('') + '</select></td><td><button type="button" class="tbtn" data-d="s" data-i="' + i + '" aria-label="Remove support">✕</button></td></tr>'; }).join('') + '</tbody>'; }
  function tabJ() { $('#tj').innerHTML = head(['Joint', 'Fx (kN)', 'Fy (kN)', 'M (kN·m)', '']) + '<tbody>' + st.loads.map(function (l, i) { return '<tr><td>' + inp('j', i, 'n', l.n, ' min="1" step="1"') + '</td><td>' + inp('j', i, 'fx', l.fx) + '</td><td>' + inp('j', i, 'fy', l.fy) + '</td><td>' + inp('j', i, 'm', l.m) + '</td><td><button type="button" class="tbtn" data-d="j" data-i="' + i + '" aria-label="Remove joint load">✕</button></td></tr>'; }).join('') + '</tbody>'; }
  function tables() { tabN(); tabM(); tabL(); tabS(); tabJ(); $('#E').value = st.E; $('#pnote').textContent = st.note; }
  function spec() {
    var nn = st.nodes.length; if (nn < 2) throw new Error('Add at least two joints.'); if (!st.members.length) throw new Error('Add at least one member.'); if (!st.supports.length) throw new Error('Add the supports.');
    st.nodes.forEach(function (n, i) { if (!isFinite(n.x) || !isFinite(n.y)) throw new Error('Joint ' + (i + 1) + ' has an empty coordinate.'); });
    var E = st.E * 1e6;
    var members = st.members.map(function (m, i) {
      if (!(m.a >= 1 && m.a <= nn && m.b >= 1 && m.b <= nn) || m.a !== Math.round(m.a) || m.b !== Math.round(m.b) || m.a === m.b) throw new Error('Member ' + (i + 1) + ': A and B must be two different joints from 1 to ' + nn + '.');
      if (!(m.bw > 0 && m.h > 0)) throw new Error('Member ' + (i + 1) + ': give the width b and depth h.');
      var b = m.bw / 1000, h = m.h / 1000, ml = [];
      m.loads.forEach(function (l) {
        if (l.k === 'hydro') { if (![l.g, l.K, l.h1, l.h2].every(isFinite)) throw new Error('Member ' + (i + 1) + ' has an empty pressure value.'); ml.push({ type: 'normal', p1: l.g * l.K * l.h1, p2: l.g * l.K * l.h2, side: l.side }); }
        else if (l.k === 'press') { if (![l.p1, l.p2].every(isFinite)) throw new Error('Member ' + (i + 1) + ' has an empty pressure value.'); ml.push({ type: 'normal', p1: l.p1, p2: l.p2, side: l.side }); }
        else if (l.k === 'vert') { if (!isFinite(l.w)) throw new Error('Member ' + (i + 1) + ' has an empty load.'); ml.push({ type: 'global', wv: l.w, wh: 0 }); } else { if (!isFinite(l.w)) throw new Error('Member ' + (i + 1) + ' has an empty load.'); ml.push({ type: 'global', wv: 0, wh: l.w }); }
      });
      return { a: m.a - 1, b: m.b - 1, EA: E * b * h, EI: E * b * Math.pow(h, 3) / 12, loads: ml };
    });
    st.supports.forEach(function (s, i) { if (!(s.n >= 1 && s.n <= nn)) throw new Error('Support ' + (i + 1) + ' is at a joint that does not exist.'); });
    st.loads.forEach(function (l, i) { if (!(l.n >= 1 && l.n <= nn) || ![l.fx, l.fy, l.m].every(isFinite)) throw new Error('Joint load ' + (i + 1) + ' is not complete.'); });
    return { nodes: st.nodes.map(function (n) { return { x: +n.x, y: +n.y }; }), members: members, supports: st.supports.map(function (s) { return { n: s.n - 1, ux: s.type === 'fixed' || s.type === 'pin' || s.type === 'rollery', uy: s.type === 'fixed' || s.type === 'pin' || s.type === 'rollerx', rz: s.type === 'fixed' }; }), loads: st.loads.map(function (l) { return { n: l.n - 1, fx: +l.fx, fy: +l.fy, m: +l.m }; }) };
  }
  var COL = { M: '#b91c1c', V: '#1d4ed8', N: '#15803d' }, NAME = { M: 'Bending moment M (kN·m), drawn on the tension side', V: 'Shear force V (kN)', N: 'Axial force N (kN): tension +, compression −', D: 'Deformed shape (greatly exaggerated)', L: 'Loads and supports' };
  function draw(sp, res) {
    var xs = sp.nodes.map(function (n) { return n.x; }), ys = sp.nodes.map(function (n) { return n.y; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var W = 820, pad = 100, wsp = Math.max(x1 - x0, 1e-9), hsp = Math.max(y1 - y0, 1e-9), sc = Math.min((W - 2 * pad) / wsp, 420 / hsp, 150), H = hsp * sc + 2 * pad;
    var X = function (x) { return pad + (x - x0) * sc + ((W - 2 * pad) - wsp * sc) / 2; }, Y = function (y) { return H - pad - (y - y0) * sc; }, o = '', v = st.view;
    // loads and supports first (soft), then the structure, then diagrams
    function arrow(x, y, dx, dy, col) { var l = Math.hypot(dx, dy); if (l < 1) return ''; var ux = dx / l, uy = dy / l; return '<path d="M' + x + ' ' + y + 'L' + (x + dx) + ' ' + (y + dy) + 'M' + (x + dx - 7 * ux + 4 * uy) + ' ' + (y + dy - 7 * uy - 4 * ux) + 'L' + (x + dx) + ' ' + (y + dy) + 'L' + (x + dx - 7 * ux - 4 * uy) + ' ' + (y + dy - 7 * uy + 4 * ux) + '" fill="none" stroke="' + col + '" stroke-width="1.5" stroke-linecap="round"/>'; }
    if (v === 'L' || v === 'D') {
      var pmax = 1e-9; res.members.forEach(function (m) { pmax = Math.max(pmax, Math.abs(m.q1), Math.abs(m.q1 + m.qs * m.L)); });
      res.members.forEach(function (m) {
        var A = sp.nodes[m.a], c = m.c, s = m.s, nl = [-s, c];
        if (Math.abs(m.q1) > 1e-12 || Math.abs(m.qs) > 1e-12) {
          var n = Math.max(3, Math.round(m.L * sc / 26));
          for (var k = 0; k <= n; k++) { var t = m.L * k / n, q = m.q1 + m.qs * t, base = [A.x + c * t, A.y + s * t], len = Math.abs(q) / pmax * 34; if (len < 3) continue; var dir = q >= 0 ? 1 : -1, px = X(base[0]), py = Y(base[1]), ex = nl[0] * dir, ey = nl[1] * dir; o += arrow(px - ex * (len + 6), py + ey * (len + 6), ex * len, -ey * len, '#c2410c'); }
          var qa = m.q1, qb = m.q1 + m.qs * m.L, d1 = qa >= 0 ? 1 : -1, d2 = qb >= 0 ? 1 : -1, la = Math.abs(qa) / pmax * 34 + 6, lb = Math.abs(qb) / pmax * 34 + 6, P1 = [A.x, A.y], P2 = [A.x + c * m.L, A.y + s * m.L];
          o += '<path d="M' + (X(P1[0]) - nl[0] * d1 * la) + ' ' + (Y(P1[1]) + nl[1] * d1 * la) + 'L' + (X(P2[0]) - nl[0] * d2 * lb) + ' ' + (Y(P2[1]) + nl[1] * d2 * lb) + '" stroke="#c2410c" stroke-width="1.2" fill="none"/>';
        }
        if (Math.abs(m.ax) > 1e-12 && m.ax !== undefined) { /* axial part of vertical or horizontal loads is shown through the numbers */ }
      });
      sp.loads.forEach(function (l) { var n = sp.nodes[l.n], x = X(n.x), y = Y(n.y); if (l.fy) o += arrow(x, y - (l.fy > 0 ? 44 : -44), 0, l.fy > 0 ? 38 : -38, '#7c2d12'); if (l.fx) o += arrow(x - (l.fx > 0 ? 44 : -44), y, l.fx > 0 ? 38 : -38, 0, '#7c2d12'); if (l.m) o += '<text x="' + (x + 8) + '" y="' + (y - 8) + '" font-size="12" fill="#7c2d12">M ' + f(Math.abs(l.m)) + (l.m > 0 ? ' ↻' : ' ↺') + '</text>'; if (l.fx || l.fy) o += '<text x="' + (x + 8) + '" y="' + (y - 10 - (l.fy ? 8 : 0)) + '" font-size="11.5" fill="#7c2d12">' + [(l.fx ? f(Math.abs(l.fx)) + ' kN →' : ''), (l.fy ? f(Math.abs(l.fy)) + ' kN ↓' : '')].filter(Boolean).join(' ') + '</text>'; });
    }
    // members
    var dscale = 0;
    if (v === 'D') { var dm = 1e-12; res.d.forEach(function (q, i) { if (i % 3 < 2) dm = Math.max(dm, Math.abs(q)); }); dscale = 0.07 * Math.max(wsp, hsp) / dm; }
    res.members.forEach(function (m) { var A = sp.nodes[m.a], B = sp.nodes[m.b]; o += '<line x1="' + X(A.x) + '" y1="' + Y(A.y) + '" x2="' + X(B.x) + '" y2="' + Y(B.y) + '" stroke="' + (v === 'D' ? '#94a3b8' : 'var(--primary)') + '" stroke-width="' + (v === 'D' ? 3 : 5) + '" stroke-linecap="round"/>'; });
    if (v === 'D') res.members.forEach(function (m) { var A = sp.nodes[m.a], d = ''; m.pts.forEach(function (p, k) { var gx = A.x + m.c * p.s + (p.u * m.c - p.v * m.s) * dscale, gy = A.y + m.s * p.s + (p.u * m.s + p.v * m.c) * dscale; d += (k ? 'L' : 'M') + X(gx).toFixed(1) + ' ' + Y(gy).toFixed(1); }); o += '<path d="' + d + '" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>'; });
    if (v === 'M' || v === 'V' || v === 'N') {
      var mx = 1e-12; res.members.forEach(function (m) { m.pts.forEach(function (p) { mx = Math.max(mx, Math.abs(p[v])); }); });
      var k = 62 / mx, col = COL[v], sgn = v === 'M' ? -1 : 1;
      res.members.forEach(function (m) {
        var A = sp.nodes[m.a], nl = [-m.s, m.c], d = 'M' + X(A.x) + ' ' + Y(A.y), back = '';
        m.pts.forEach(function (p) { var bx = A.x + m.c * p.s, by = A.y + m.s * p.s, ox = nl[0] * sgn * p[v] * k, oy = nl[1] * sgn * p[v] * k; d += 'L' + (X(bx) + ox).toFixed(1) + ' ' + (Y(by) - oy).toFixed(1); });
        var B = sp.nodes[m.b]; d += 'L' + X(B.x) + ' ' + Y(B.y) + 'Z';
        o += '<path d="' + d + '" fill="' + col + '" fill-opacity=".2" stroke="' + col + '" stroke-width="2" stroke-linejoin="round"/>';
        var cand = [m.pts[0], m.pts[m.pts.length - 1]], hiP = m.pts.reduce(function (a, b2) { return b2[v] > a[v] ? b2 : a; }), loP = m.pts.reduce(function (a, b2) { return b2[v] < a[v] ? b2 : a; }); [hiP, loP].forEach(function (q) { if (Math.abs(q[v]) > 1e-9 && q !== m.pts[0] && q !== m.pts[m.pts.length - 1]) cand.push(q); });
        cand.forEach(function (p) { if (Math.abs(p[v]) < 0.04 * mx) return; var bx = A.x + m.c * p.s, by = A.y + m.s * p.s, ox = nl[0] * sgn * p[v] * k, oy = nl[1] * sgn * p[v] * k, tx = X(bx) + ox + nl[0] * sgn * (p[v] >= 0 ? 1 : -1) * 12, ty = Y(by) - oy - nl[1] * sgn * (p[v] >= 0 ? 1 : -1) * 12; o += '<circle cx="' + (X(bx) + ox) + '" cy="' + (Y(by) - oy) + '" r="2.8" fill="' + col + '"/><text x="' + tx + '" y="' + (ty + 4) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--primary)" paint-order="stroke" stroke="var(--theme)" stroke-width="3.5">' + f(p[v]) + '</text>'; });
      });
    }
    sp.nodes.forEach(function (n, i) { o += '<circle cx="' + X(n.x) + '" cy="' + Y(n.y) + '" r="4.5" fill="var(--theme)" stroke="var(--primary)" stroke-width="2"/><text x="' + (X(n.x) + 7) + '" y="' + (Y(n.y) + 16) + '" font-size="11" fill="var(--secondary)">' + (i + 1) + '</text>'; });
    sp.supports.forEach(function (s) { var n = sp.nodes[s.n], x = X(n.x), y = Y(n.y); if (s.rz) o += '<rect x="' + (x - 15) + '" y="' + (y + 4) + '" width="30" height="9" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>'; else { o += '<path d="M' + x + ' ' + (y + 5) + 'L' + (x - 12) + ' ' + (y + 26) + 'L' + (x + 12) + ' ' + (y + 26) + 'Z" fill="var(--entry)" stroke="#475569" stroke-width="2"/>'; if (!(s.ux && s.uy)) o += '<circle cx="' + (x - 6) + '" cy="' + (y + 31) + '" r="4" fill="none" stroke="#475569" stroke-width="1.6"/><circle cx="' + (x + 6) + '" cy="' + (y + 31) + '" r="4" fill="none" stroke="#475569" stroke-width="1.6"/>'; } });
    return '<svg viewBox="0 0 ' + W + ' ' + H.toFixed(0) + '" width="100%" role="img" aria-label="' + NAME[v] + '" style="max-width:' + W + 'px">' + o + '</svg>';
  }
  function render() {
    var msg = $('#msg'); msg.textContent = ''; var sp, res;
    try { sp = spec(); res = S.frame(sp); } catch (e) { msg.innerHTML = '⚠ ' + esc(e.message); $('#out').innerHTML = ''; return; }
    var rows = res.members.map(function (m, i) {
      var Mx = m.pts.reduce(function (a, b) { return b.M > a.M ? b : a; }), Mn = m.pts.reduce(function (a, b) { return b.M < a.M ? b : a; }), p0 = m.pts[0], p1 = m.pts[m.pts.length - 1];
      return '<tr><td>' + (i + 1) + '</td><td>' + (m.a + 1) + '→' + (m.b + 1) + '</td><td>' + f(m.L) + '</td><td>' + f(p0.M) + ' / ' + f(p1.M) + '</td><td>' + f(Mx.M) + ' (s=' + f(Mx.s) + ') / ' + f(Mn.M) + ' (s=' + f(Mn.s) + ')</td><td>' + f(p0.V) + ' / ' + f(p1.V) + '</td><td>' + f(p0.N) + ' / ' + f(p1.N) + '</td></tr>';
    }).join('');
    var rx = 0, ry = 0, rm = 0, ax = 0, ay = 0, am = 0;
    res.reactions.forEach(function (r) { if (r.dir === 'x') rx += r.R; else if (r.dir === 'y') ry += r.R; });
    res.members.forEach(function (m) { var L = m.L, A = sp.nodes[m.a]; var fxl = 0, fyl = 0; /* resultants of member loads in global axes */ var q2 = m.q1 + m.qs * L, qres = (m.q1 + q2) / 2 * L; fxl += m.c * m.ax * L - m.s * qres; fyl += m.s * m.ax * L + m.c * qres; ax += fxl; ay += fyl; });
    sp.loads.forEach(function (l) { ax += l.fx; ay -= l.fy; });
    var tot = res.reactions.filter(function (r) { return r.dir === 'y'; }).reduce(function (a, r) { return a + Math.abs(r.R); }, 0);
    var tiles = [['Joints / members', sp.nodes.length + ' / ' + sp.members.length], ['Reactions', res.reactions.filter(function (r) { return !r.spring; }).map(function (r) { return 'joint ' + (r.node + 1) + ' ' + r.dir + ' = ' + f(r.R); }).join(' · ')], ['Equilibrium check', 'ΣFx loads + reactions = ' + f(ax + rx, 6) + ', ΣFy = ' + f(ay + ry, 6) + ' (should be 0)']];
    var big = { M: 0, V: 0, N: 0 }; res.members.forEach(function (m) { m.pts.forEach(function (p) { ['M', 'V', 'N'].forEach(function (k) { if (Math.abs(p[k]) > Math.abs(big[k])) big[k] = p[k]; }); }); });
    tiles.push(['Largest moment', f(big.M) + ' kN·m'], ['Largest shear', f(big.V) + ' kN'], ['Largest axial force', f(big.N) + ' kN (' + (big.N >= 0 ? 'tension' : 'compression') + ')']);
    var tabs = ['M', 'V', 'N', 'D', 'L'].map(function (k) { return '<button type="button" class="tg-chip" data-v="' + k + '" aria-pressed="' + (st.view === k) + '">' + { M: 'Bending moment', V: 'Shear force', N: 'Axial force', D: 'Deformed shape', L: 'Loads' }[k] + '</button>'; }).join('');
    $('#out').innerHTML = '<div class="tcard"><div class="hl-tiles">' + tiles.map(function (t) { return '<div><span>' + t[0] + '</span><b style="font-size:.93rem">' + esc(t[1]) + '</b></div>'; }).join('') + '</div></div>' +
      '<div class="tcard"><div class="tg-chips" id="vt">' + tabs + '</div><h2 style="margin:10px 0 0;font-size:1.05rem">' + NAME[st.view] + '</h2>' + draw(sp, res) + '</div>' +
      '<div class="tcard"><h2 style="margin-top:0">Member results</h2><div style="overflow-x:auto"><table class="hl-table"><thead><tr><th>#</th><th>A→B</th><th>Length (m)</th><th>M at A / B (kN·m)</th><th>Largest / smallest M inside (kN·m)</th><th>V at A / B (kN)</th><th>N at A / B (kN)</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="thint">Moment M is positive when it stretches the side to the <b>right</b> of the direction A→B (that is the side where the diagram is drawn). V is positive when the part before the cut pushes the part after it toward the left of A→B. N is positive in tension. s is the distance along the member from joint A.</p></div>' +
      '<div class="tcard"><h2 style="margin-top:0">Reactions</h2><table class="hl-table"><thead><tr><th>Joint</th><th>Direction</th><th>Reaction</th></tr></thead><tbody>' + res.reactions.map(function (r) { return '<tr><td>' + (r.node + 1) + '</td><td>' + { x: 'horizontal, to the right +', y: 'vertical, up +', m: 'moment, anticlockwise +' }[r.dir] + '</td><td><b>' + f(r.R) + (r.dir === 'm' ? ' kN·m' : ' kN') + '</b></td></tr>'; }).join('') + '</tbody></table></div>' +
      '<p class="thint">Method: every member is a beam-column (axial and bending stiffness EA and EI from E, b and h). The program assembles the stiffness of all joints (3 unknowns each: two displacements and a rotation), solves, and then finds the end forces and the diagrams inside every member. Joints are rigid and the frame is assumed to behave elastically with small deflections.</p>';
    $('#vt').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { st.view = b.dataset.v; render(); } });
  }
  var timer; function later() { clearTimeout(timer); timer = setTimeout(render, 160); }
  root.addEventListener('input', function (e) {
    var t = e.target; if (t.id === 'E') { st.E = +t.value; later(); return; } if (!t.dataset.t) return;
    var v = t.tagName === 'SELECT' ? t.value : +t.value;
    if (t.dataset.t === 'ml') st.members[+t.dataset.i].loads[+t.dataset.j][t.dataset.k] = v; else { var arr = { n: st.nodes, m: st.members, s: st.supports, j: st.loads }[t.dataset.t]; arr[+t.dataset.i][t.dataset.k] = v; }
    later();
  });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.dl !== undefined) { st.members[+b.dataset.dl].loads.splice(+b.dataset.j, 1); tabL(); render(); }
    else if (b.dataset.d) { var d = b.dataset.d, i = +b.dataset.i;
      if (d === 'n') { var idx = i + 1; st.members = st.members.filter(function (m) { return m.a !== idx && m.b !== idx; }).map(function (m) { m.a = m.a > idx ? m.a - 1 : m.a; m.b = m.b > idx ? m.b - 1 : m.b; return m; }); st.supports = st.supports.filter(function (s) { return s.n !== idx; }).map(function (s) { s.n = s.n > idx ? s.n - 1 : s.n; return s; }); st.loads = st.loads.filter(function (l) { return l.n !== idx; }).map(function (l) { l.n = l.n > idx ? l.n - 1 : l.n; return l; }); st.nodes.splice(i, 1); }
      else ({ m: st.members, s: st.supports, j: st.loads }[d]).splice(i, 1);
      tables(); render(); }
    else if (b.dataset.add) {
      if (!st.members.length) return; var mi2 = st.members.length - 1, k = b.dataset.add; st.members[mi2].loads.push(k === 'hydro' ? { k: 'hydro', side: 'right', g: GW, K: 1, h1: 5, h2: 5 } : k === 'press' ? { k: 'press', side: 'right', p1: 10, p2: 10 } : { k: k, w: 10 }); tabL(); render(); }
    else if (b.id === 'addN') { st.nodes.push({ x: 0, y: 0 }); tables(); render(); } else if (b.id === 'addM') { st.members.push({ a: 1, b: Math.min(2, st.nodes.length), bw: 300, h: 400, loads: [] }); tables(); render(); }
    else if (b.id === 'addS') { st.supports.push({ n: 1, type: 'fixed' }); tables(); render(); } else if (b.id === 'addJ') { st.loads.push({ n: 1, fx: 10, fy: 0, m: 0 }); tables(); render(); }
  });
  root.addEventListener('change', function (e) { if (e.target.dataset.t === 's' || e.target.dataset.t === 'ml') later(); });
  $('#pre').addEventListener('change', function () { loadPreset(this.value); tables(); render(); });
  var want = window.FRAME_PRESET || new URLSearchParams(location.search).get('preset') || 'culvert-water-in'; loadPreset(want); if (PRESETS[want]) $('#pre').value = want; if (window.FRAME_VIEW) st.view = window.FRAME_VIEW; tables(); render();
})();
