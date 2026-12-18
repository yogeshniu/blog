/* SGPA, CGPA and the grade needed to reach a target. */
(function () {
  var need = F.need, n = F.n;
  var SCALES = { us4: { name: '4.0 scale (A to F)', max: 4, g: { 'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, F: 0 } }, ten: { name: '10 point scale (O to F)', max: 10, g: { O: 10, 'A+': 9, A: 8, 'B+': 7, B: 6, C: 5, P: 4, F: 0 } }, num: { name: 'I will type grade points as numbers', max: 4, g: {} } };
  F.tool({ id: 'gpa-calculator',
    fields: [['sc', 'Grading scale', 'us4', Object.keys(SCALES).map(function (k) { return [k, SCALES[k].name]; })], ['pf', 'Percentage per grade point (leave empty to use 25 for the 4.0 scale and 9.5 for the 10 point scale)', '', null, 'text'], ['tg', 'Target CGPA (optional, 0 to skip)', 3.5], ['rc', 'Credits still to study', 30]],
    table: { label: 'Semester, course, credit hours, grade', help: 'Write the grade as a letter on your scale, or as the grade point number. Universities differ: the grade values used here can be checked in the table below.', example: '1, Engineering Mathematics I, 3, A\n1, Physics, 3, B+\n1, Programming, 3, A-\n1, Drawing, 2, B\n2, Engineering Mathematics II, 3, B+\n2, Basic Electrical, 3, B\n2, Fluid Mechanics, 3, A-\n2, Workshop, 2, A\n3, Hydrology, 3, A\n3, Structures, 4, B+\n3, Surveying, 3, A-\n3, Numerical Methods, 3, B' },
    run: function (v, rows) {
      var pfv = String(v.pf).trim() === '' ? (v.sc === 'ten' ? 9.5 : 25) : Number(v.pf); need(isFinite(pfv) && pfv > 0, 'Enter the percentage per grade point as a number, or leave it empty.');
      var S = SCALES[v.sc], sem = {}, order = [], total = 0, pts = 0, warn = [];
      need(rows.length >= 1, 'Enter at least one course.');
      rows.forEach(function (r, i) {
        need(r.length >= 4, 'Line ' + (i + 1) + ' needs: semester, course, credit, grade.');
        var s = r[0], cr = F.number(r[r.length - 2], 'the credit in line ' + (i + 1)), gr = r[r.length - 1], g = S.g[gr] !== undefined ? S.g[gr] : S.g[gr.toUpperCase()] !== undefined ? S.g[gr.toUpperCase()] : Number(gr);
        need(cr > 0, 'Credit must be above zero in line ' + (i + 1) + '.');
        need(isFinite(g) && gr !== '' && g >= 0 && g <= S.max, 'Line ' + (i + 1) + ': "' + gr + '" is not a grade on this scale. Use one of ' + (Object.keys(S.g).join(', ') || 'a number') + ' or a number up to ' + S.max + '.');
        if (!sem[s]) { sem[s] = { c: 0, p: 0, n: 0 }; order.push(s); }
        sem[s].c += cr; sem[s].p += cr * g; sem[s].n++; total += cr; pts += cr * g;
      });
      var cum = 0, cc = 0, cgs = [], sg = [], table = order.map(function (s, i) { cc += sem[s].c; cum += sem[s].p; var sgpa = sem[s].p / sem[s].c; sg.push([i + 1, sgpa]); cgs.push([i + 1, cum / cc]); return [s, String(sem[s].n), n(sem[s].c, 1), n(sgpa, 2), n(cum / cc, 2)]; });
      var cgpa = pts / total, tiles = [['CGPA', n(cgpa, 3)], ['Credits counted', n(total, 1)], ['Estimated percentage', n(Math.min(100, cgpa * pfv), 1) + ' %'], ['Best semester', 'Semester ' + order[sg.indexOf(sg.reduce(function (a, b) { return b[1] > a[1] ? b : a; }))] + ' (' + n(Math.max.apply(null, sg.map(function (q) { return q[1]; })), 2) + ')']];
      if (v.tg > 0 && v.rc > 0) { var need_ = (v.tg * (total + v.rc) - pts) / v.rc; tiles.push(['Average grade point needed in the next ' + n(v.rc, 0) + ' credits to reach ' + n(v.tg, 2), need_ > S.max ? 'more than the maximum (' + S.max + '): not reachable' : need_ <= 0 ? 'already safe' : n(need_, 2)]); if (need_ > S.max) warn.push('A target of ' + n(v.tg, 2) + ' cannot be reached with ' + n(v.rc, 0) + ' more credits. The highest possible CGPA is ' + n((pts + S.max * v.rc) / (total + v.rc), 2) + '.'); }
      return { tiles: tiles, warn: warn,
        plots: order.length > 1 ? [{ title: 'Semester grade average and running CGPA', xl: 'semester', yl: 'grade point', series: [{ name: 'SGPA', pts: sg, color: 2 }, { name: 'CGPA so far', pts: cgs, color: 0 }] }] : [],
        table: { head: ['Semester', 'Courses', 'Credits', 'SGPA', 'CGPA so far'], rows: table },
        note: 'Grade values for the chosen scale: ' + Object.keys(S.g).map(function (k) { return k + ' = ' + S.g[k]; }).join(', ') + '. Your university may use different values or a different percentage rule: ask your department and change the percentage per grade point to match.' };
    } });
})();
