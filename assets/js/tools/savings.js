/* Savings and compound interest planner: a starting amount, monthly deposits, growth, inflation, and the result in lakh and crore. */
(function () {
  var need = F.need, n = F.n;
  function lakh(x, d) {                                          // 12,34,567.89 style grouping
    var neg = x < 0, s = Math.abs(x).toFixed(d || 0), p = s.split('.'), i = p[0], last = i.slice(-3), rest = i.slice(0, -3);
    rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    return (neg ? '−' : '') + (rest ? rest + ',' : '') + last + (p[1] ? '.' + p[1] : '');
  }
  function words(x) { var a = Math.abs(x); return a >= 1e7 ? n(a / 1e7, 4) + ' crore' : a >= 1e5 ? n(a / 1e5, 4) + ' lakh' : a >= 1e3 ? n(a / 1e3, 4) + ' thousand' : n(a, 4); }
  function simulate(P0, dep, rate, years, k, grow, start) {
    var rm = Math.pow(1 + rate / 100 / k, k / 12) - 1, bal = P0, put = P0, rows = [], m, y, d = dep;
    for (y = 1; y <= years; y++) {
      var yin = 0, y0 = bal;
      for (m = 0; m < 12; m++) { if (start) { bal += d; put += d; yin += d; } bal *= 1 + rm; if (!start) { bal += d; put += d; yin += d; } }
      rows.push({ y: y, dep: yin, put: put, bal: bal, gain: bal - put, d: d });
      d *= 1 + grow / 100;
    }
    return { bal: bal, put: put, rows: rows, rm: rm };
  }
  F.tool({
    id: 'savings',
    fields: [['P0', 'Money you start with (Rs)', 100000], ['dep', 'Deposit every month (Rs)', 10000], ['rate', 'Interest per year (%)', 8], ['years', 'Years', 15], ['k', 'Interest added', 12, [[12, 'every month'], [4, 'every 3 months'], [2, 'every 6 months'], [1, 'once a year'], [365, 'every day']]], ['grow', 'Raise the deposit every year by (%)', 0], ['infl', 'Price rise (inflation) per year (%)', 5], ['when', 'Deposit is made', 0, [[0, 'at the end of each month'], [1, 'at the start of each month']]]],
    run: function (v) {
      need(v.P0 >= 0 && v.dep >= 0, 'Money cannot be negative.'); need(v.P0 > 0 || v.dep > 0, 'Give a starting amount or a monthly deposit.'); need(v.rate >= -50 && v.rate <= 200, 'Use an interest rate between −50 and 200 %.'); need(v.years >= 1 && v.years <= 80 && v.years === Math.round(v.years), 'Use a whole number of years from 1 to 80.'); need(v.grow >= -50 && v.grow <= 100, 'Use a yearly raise between −50 and 100 %.');
      var k = +v.k, st = +v.when === 1, S = simulate(v.P0, v.dep, v.rate, v.years, k, v.grow, st), real = S.bal / Math.pow(1 + v.infl / 100, v.years), gain = S.bal - S.put;
      var tiles = [['You will have', 'Rs ' + lakh(S.bal) + ' (' + words(S.bal) + ')'], ['You put in', 'Rs ' + lakh(S.put)], ['Interest earned', 'Rs ' + lakh(gain) + ' (' + n(S.put ? gain / S.put * 100 : 0, 3) + ' % of what you put in)'], ['Worth in today’s money', 'Rs ' + lakh(real) + ' (' + words(real) + ')'], ['Real yearly growth', n(((1 + v.rate / 100) / (1 + v.infl / 100) - 1) * 100, 3) + ' % after inflation']];
      if (v.rate > 0) tiles.push(['Rule of 72', 'money doubles in about ' + n(72 / v.rate, 3) + ' years at ' + v.rate + ' %']);
      var pts = function (key) { return [[0, v.P0]].concat(S.rows.map(function (r) { return [r.y, r[key]]; })); };
      return { tiles: tiles, plots: [{ title: 'Your savings over the years', xl: 'year', yl: 'Rs', series: [{ name: 'Balance', pts: pts('bal'), color: 1 }, { name: 'What you put in', pts: pts('put'), color: 2, dash: true }] }],
        table: { head: ['Year', 'Deposit this year', 'Total put in', 'Balance', 'Interest so far'], rows: S.rows.map(function (r) { return [r.y, lakh(r.dep), lakh(r.put), lakh(r.bal), lakh(r.gain)]; }) },
        files: [{ name: 'savings-plan.csv', text: F.csv(['year', 'deposit_this_year', 'total_put_in', 'balance', 'interest_so_far'], S.rows.map(function (r) { return [r.y, r.dep, r.put, r.bal, r.gain]; })) }],
        note: 'The interest rate is a yearly rate; it is turned into an equal monthly rate for the chosen way of adding interest. Tax, fees and changes in the rate are not included. This is a planning aid, not financial advice. Amounts use lakh and crore grouping.' };
    }
  });
})();
