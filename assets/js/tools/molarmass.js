/* Molar mass and composition from a chemical formula, with grams and moles conversion. Works with brackets and hydrates such as CuSO4·5H2O. */
(function () {
  var need = F.need, n = F.n;
  var W = {}; ('H:1.008,He:4.0026,Li:6.94,Be:9.0122,B:10.81,C:12.011,N:14.007,O:15.999,F:18.998,Ne:20.180,Na:22.990,Mg:24.305,Al:26.982,Si:28.085,P:30.974,S:32.06,Cl:35.45,Ar:39.95,K:39.098,Ca:40.078,Sc:44.956,Ti:47.867,V:50.942,Cr:51.996,Mn:54.938,Fe:55.845,Co:58.933,Ni:58.693,Cu:63.546,Zn:65.38,Ga:69.723,Ge:72.630,As:74.922,Se:78.971,Br:79.904,Kr:83.798,Rb:85.468,Sr:87.62,Y:88.906,Zr:91.224,Nb:92.906,Mo:95.95,Tc:98,Ru:101.07,Rh:102.91,Pd:106.42,Ag:107.87,Cd:112.41,In:114.82,Sn:118.71,Sb:121.76,Te:127.60,I:126.90,Xe:131.29,Cs:132.91,Ba:137.33,La:138.91,Ce:140.12,Pr:140.91,Nd:144.24,Pm:145,Sm:150.36,Eu:151.96,Gd:157.25,Tb:158.93,Dy:162.50,Ho:164.93,Er:167.26,Tm:168.93,Yb:173.05,Lu:174.97,Hf:178.49,Ta:180.95,W:183.84,Re:186.21,Os:190.23,Ir:192.22,Pt:195.08,Au:196.97,Hg:200.59,Tl:204.38,Pb:207.2,Bi:208.98,Po:209,At:210,Rn:222,Fr:223,Ra:226,Ac:227,Th:232.04,Pa:231.04,U:238.03,Np:237,Pu:244,Am:243,Cm:247,Bk:247,Cf:251,Es:252,Fm:257,Md:258,No:259,Lr:266,Rf:267,Db:268,Sg:269,Bh:270,Hs:277,Mt:278,Ds:281,Rg:282,Cn:285,Nh:286,Fl:289,Mc:290,Lv:293,Ts:294,Og:294').split(',').forEach(function (p) { var q = p.split(':'); W[q[0]] = parseFloat(q[1]); });
  var OPEN = { '(': ')', '[': ']', '{': '}' }, CLOSE = { ')': 1, ']': 1, '}': 1 };
  function parseFormula(src) {
    var s = String(src).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/\^[^·.*•]*$/, '').replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 8320); });
    need(s.length > 0, 'Type a formula, for example H2SO4 or Ca(OH)2.');
    var parts = s.split(/[·•*]|\.(?=\d*[A-Z(])/), total = {}, pi;
    parts.forEach(function (part) {
      if (!part) return; var mult = 1, m = /^(\d+)(.*)$/.exec(part); if (m) { mult = parseInt(m[1], 10); part = m[2]; }
      var sub = parseGroup(part); Object.keys(sub).forEach(function (k) { total[k] = (total[k] || 0) + sub[k] * mult; });
    });
    return total;
  }
  function parseGroup(s) {
    var i = 0, stack = [{}];
    while (i < s.length) {
      var c = s[i];
      if (OPEN[c]) { stack.push({ close: OPEN[c] }); i++; }
      else if (CLOSE[c]) {
        need(stack.length > 1, 'There is a closing bracket “' + c + '” with no opening bracket.'); var top = stack.pop(); need(top.close === c, 'The brackets do not match near “' + c + '”.'); i++;
        var m = /^\d+/.exec(s.slice(i)), k = m ? parseInt(m[0], 10) : 1; if (m) i += m[0].length;
        Object.keys(top).forEach(function (e) { if (e !== 'close') stack[stack.length - 1][e] = (stack[stack.length - 1][e] || 0) + top[e] * k; });
      } else if (/[A-Z]/.test(c)) {
        var sym = c; if (/[a-z]/.test(s[i + 1] || '')) { sym += s[i + 1]; if (!(sym in W) && /[a-z]/.test(s[i + 2] || '') && (sym + s[i + 2]) in W) sym += s[i + 2]; }
        if (!(sym in W)) { sym = c; }
        need(sym in W, '“' + sym + '” is not an element. Element symbols start with a capital letter, for example Na, Cl, Fe.'); i += sym.length;
        var m2 = /^\d+/.exec(s.slice(i)), cnt = m2 ? parseInt(m2[0], 10) : 1; if (m2) i += m2[0].length;
        stack[stack.length - 1][sym] = (stack[stack.length - 1][sym] || 0) + cnt;
      } else need(false, 'I did not understand “' + c + '”. Use element symbols (capital letter first, like Cu not cu), numbers and brackets, for example Al2(SO4)3.');
    }
    need(stack.length === 1, 'A bracket is not closed.');
    return stack[0];
  }
  F.tool({
    id: 'molarmass',
    fields: [['formula', 'Formula', 'CuSO4·5H2O', null, 'text'], ['qty', 'Amount (optional, 0 = skip)', 25], ['unit', 'Amount is in', 'g', [['g', 'grams'], ['mg', 'milligrams'], ['kg', 'kilograms'], ['mol', 'moles'], ['mmol', 'millimoles']]]],
    run: function (v) {
      var comp = parseFormula(v.formula), els = Object.keys(comp); need(els.length > 0, 'No elements found in that formula.');
      var M = els.reduce(function (s, e) { return s + W[e] * comp[e]; }, 0), sorted = els.slice().sort(function (a, b) { return W[b] * comp[b] - W[a] * comp[a]; });
      var tiles = [['Molar mass', n(M, 6) + ' g/mol'], ['Elements', String(els.length)], ['Atoms in one unit', String(els.reduce(function (s, e) { return s + comp[e]; }, 0))]];
      var NA = 6.02214076e23;
      if (v.qty > 0) { var mol = v.unit === 'mol' ? v.qty : v.unit === 'mmol' ? v.qty / 1000 : (v.unit === 'g' ? v.qty : v.unit === 'mg' ? v.qty / 1000 : v.qty * 1000) / M; tiles.push(['Moles', n(mol, 6) + ' mol'], ['Mass', n(mol * M, 6) + ' g'], ['Units (molecules or formula units)', n(mol * NA, 4)]); }
      var rows = sorted.map(function (e) { var m = W[e] * comp[e]; return [e, comp[e], n(W[e], 6), n(m, 6), n(m / M * 100, 5) + ' %']; });
      return { tiles: tiles, table: { head: ['Element', 'Atoms', 'Atomic mass', 'Mass in the formula', 'Mass percent'], rows: rows }, plots: [{ title: 'Share of the mass', xl: 'element number in the table', yl: 'mass percent', series: [{ name: 'Mass %', pts: sorted.map(function (e, i) { return [i + 1, W[e] * comp[e] / M * 100]; }), color: 1, dots: true }] }],
        note: 'Atomic masses are rounded standard values; for radioactive elements the mass number of the longest-lived isotope is used. Capital letters matter: Co is cobalt, CO is carbon monoxide. Hydrates: write CuSO4·5H2O or CuSO4.5H2O or CuSO4*5H2O.' };
    }
  });
})();
