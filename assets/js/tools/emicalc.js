/* Loan instalment (EMI) with a full schedule, extra payments and the real cost of a flat rate. */
(function () {
  var need = F.need, n = F.n;
  F.tool({ id: 'loan-emi',
    fields: [['P', 'Loan amount', 2500000], ['rate', 'Interest rate (% a year)', 11.5], ['yrs', 'Years to repay', 15], ['kind', 'How interest is charged', 'red', [['red', 'On the balance left (normal bank loan)'], ['flat', 'Flat on the first amount (hire purchase, some cooperatives)']]], ['extra', 'Extra you can pay each month (optional)', 0], ['fee', 'Processing fee (% of the loan)', 0.5]],
    run: function (v) {
      need(v.P > 0 && v.rate >= 0 && v.rate <= 100 && v.yrs > 0 && v.yrs <= 50 && v.extra >= 0 && v.fee >= 0 && v.fee < 20, 'Check the amount, rate (0 to 100), years (up to 50), and extra payment.');
      var m = Math.round(v.yrs * 12), r = v.rate / 1200, emi, flat = v.kind === 'flat';
      emi = flat ? (v.P + v.P * v.rate / 100 * v.yrs) / m : (r === 0 ? v.P / m : v.P * r * Math.pow(1 + r, m) / (Math.pow(1 + r, m) - 1));
      function schedule(extra) {
        var bal = v.P, rows = [], tI = 0, k = 0;
        while (bal > 0.005 && k < m + 1) {
          k++; var i = flat ? v.P * v.rate / 1200 : bal * r, pr = flat ? v.P / m : emi - i, pay = Math.min(bal + i, emi + extra), prin = pay - i;
          if (flat) { prin = Math.min(bal, pr + extra); pay = prin + i; }
          bal = Math.max(0, bal - prin); tI += i; rows.push([k, pay, prin, i, bal]);
        }
        return { rows: rows, interest: tI, months: k };
      }
      var base = schedule(0), fast = v.extra > 0 ? schedule(+v.extra) : base, fee = v.P * v.fee / 100;
      /* the true yearly rate hidden in a flat rate: the rate that makes the instalments repay the loan */
      var apr = null; if (flat) { var lo = 0, hi = 2, i2; for (i2 = 0; i2 < 100; i2++) { var q = (lo + hi) / 2, pv = emi * (1 - Math.pow(1 + q, -m)) / q; if (pv > v.P) lo = q; else hi = q; } apr = (lo + hi) / 2 * 1200; }
      var tiles = [['Monthly instalment', n(emi, 0)], ['Total interest', n(base.interest, 0)], ['Total you pay back', n(v.P + base.interest + fee, 0)], ['Interest as a share of the loan', n(base.interest / v.P * 100, 0) + ' %'], ['Number of instalments', String(m)]];
      if (fee > 0) tiles.push(['Processing fee', n(fee, 0)]);
      if (apr !== null) tiles.push(['The real yearly rate behind this flat rate', n(apr, 2) + ' %']);
      if (v.extra > 0) { tiles.push(['With the extra payment: finished in', n(fast.months / 12, 1) + ' years (' + fast.months + ' months)']); tiles.push(['Interest saved', n(base.interest - fast.interest, 0)]); }
      var yearly = [], y; for (y = 0; y * 12 < fast.rows.length; y++) { var sl = fast.rows.slice(y * 12, y * 12 + 12); yearly.push([String(y + 1), n(sl.reduce(function (s, q) { return s + q[1]; }, 0), 0), n(sl.reduce(function (s, q) { return s + q[2]; }, 0), 0), n(sl.reduce(function (s, q) { return s + q[3]; }, 0), 0), n(sl[sl.length - 1][4], 0)]); }
      return { tiles: tiles, warn: flat ? ['A flat rate is charged on the full amount for the whole period, so it costs far more than the same number on a normal reducing-balance loan.'] : [],
        plots: [{ title: 'Money still owed', xl: 'year', yl: 'balance', series: [{ name: 'Normal payments', pts: [[0, v.P]].concat(base.rows.map(function (q) { return [q[0] / 12, q[4]]; })) }].concat(v.extra > 0 ? [{ name: 'With extra payments', color: 1, pts: [[0, v.P]].concat(fast.rows.map(function (q) { return [q[0] / 12, q[4]]; })) }] : []) }, { title: 'Each year: how much goes to interest and how much to the loan', xl: 'year', yl: 'paid in the year', series: [{ name: 'Interest', color: 1, pts: yearly.map(function (r) { return [+r[0], +r[3].replace(/,/g, '')]; }) }, { name: 'Loan repaid', color: 0, pts: yearly.map(function (r) { return [+r[0], +r[2].replace(/,/g, '')]; }) }] }],
        table: { head: ['Year', 'Paid', 'Loan repaid', 'Interest', 'Balance at year end'], rows: yearly },
        files: [{ name: 'loan-schedule.csv', text: F.csv(['Month', 'Payment', 'Principal', 'Interest', 'Balance'], fast.rows.map(function (q) { return q.map(function (x, i) { return i ? x.toFixed(2) : x; }); })) }],
        note: 'This is an estimate. Banks round differently, may change the rate (floating loans) and add insurance or other charges; ask for the official schedule.' };
    } });
})();
