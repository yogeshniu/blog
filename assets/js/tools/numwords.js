/* Amount in words, in English and Nepali, with lakh and crore, for cheques and forms. */
(function () {
  var need = F.need;
  var EN1 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'], EN10 = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  function en99(n) { return n < 20 ? EN1[n] : EN10[Math.floor(n / 10)] + (n % 10 ? '-' + EN1[n % 10] : ''); }
  function en999(n) { var h = Math.floor(n / 100), r = n % 100; return (h ? EN1[h] + ' Hundred' + (r ? ' ' : '') : '') + (r ? en99(r) : ''); }
  var NP = ['शून्य', 'एक', 'दुई', 'तीन', 'चार', 'पाँच', 'छ', 'सात', 'आठ', 'नौ', 'दश', 'एघार', 'बाह्र', 'तेह्र', 'चौध', 'पन्ध्र', 'सोह्र', 'सत्र', 'अठार', 'उन्नाइस', 'बीस', 'एक्काइस', 'बाइस', 'तेइस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताइस', 'अट्ठाइस', 'उनन्तीस', 'तीस', 'एकतीस', 'बत्तीस', 'तेत्तीस', 'चौँतीस', 'पैँतीस', 'छत्तीस', 'सैँतीस', 'अठतीस', 'उनन्चालीस', 'चालीस', 'एकचालीस', 'बयालीस', 'त्रिचालीस', 'चौवालीस', 'पैँतालीस', 'छयालीस', 'सत्चालीस', 'अठचालीस', 'उनन्चास', 'पचास', 'एकाउन्न', 'बाउन्न', 'त्रिपन्न', 'चौवन्न', 'पचपन्न', 'छपन्न', 'सन्ताउन्न', 'अन्ठाउन्न', 'उनान्साठी', 'साठी', 'एकसट्ठी', 'बैसट्ठी', 'त्रिसट्ठी', 'चौँसट्ठी', 'पैँसट्ठी', 'छैसट्ठी', 'सतसट्ठी', 'अठसट्ठी', 'उनन्सत्तरी', 'सत्तरी', 'एकहत्तर', 'बहत्तर', 'त्रिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छयहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी', 'असी', 'एकासी', 'बयासी', 'त्रियासी', 'चौरासी', 'पचासी', 'छयासी', 'सतासी', 'अठासी', 'उनान्नब्बे', 'नब्बे', 'एकान्नब्बे', 'बयान्नब्बे', 'त्रियान्नब्बे', 'चौरान्नब्बे', 'पन्चानब्बे', 'छयान्नब्बे', 'सन्तान्नब्बे', 'अन्ठान्नब्बे', 'उनान्सय'];
  function np999(n) { var h = Math.floor(n / 100), r = n % 100; return (h ? NP[h] + ' सय' + (r ? ' ' : '') : '') + (r ? NP[r] : ''); }
  var UNITS = [['', ''], ['Thousand', 'हजार'], ['Lakh', 'लाख'], ['Crore', 'करोड'], ['Arab', 'अर्ब'], ['Kharab', 'खर्ब']];
  /* split an integer string into the Nepali grouping: last 3 digits, then pairs */
  function groups(s) { var g = [s.slice(-3)]; s = s.slice(0, -3); while (s.length) { g.push(s.slice(-2)); s = s.slice(0, -2); } return g.map(Number); }
  function words(s, lang) {
    if (/^0+$/.test(s)) return lang ? NP[0] : 'Zero';
    var g = groups(s), out = [], i;
    for (i = g.length - 1; i >= 0; i--) { if (!g[i]) continue; out.push(i === 0 ? (lang ? np999(g[0]) : en999(g[0])) : (lang ? NP[g[i]] : en99(g[i])) + ' ' + UNITS[i][lang]); }
    return out.join(' ');
  }
  var WEST = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];
  function west(s) { if (/^0+$/.test(s)) return 'Zero'; var g = [], out = [], i; while (s.length) { g.push(Number(s.slice(-3))); s = s.slice(0, -3); } for (i = g.length - 1; i >= 0; i--) if (g[i]) out.push(en999(g[i]) + (WEST[i] ? ' ' + WEST[i] : '')); return out.join(' '); }
  function npDigits(t) { return t.replace(/\d/g, function (d) { return '०१२३४५६७८९'.charAt(d); }); }
  function nepComma(s) { var last = s.slice(-3), rest = s.slice(0, -3); return rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last : last; }
  F.tool({ id: 'number-words', fields: [['amt', 'Amount (digits, commas or Nepali digits are fine)', '1,23,456.78', null, 'text'], ['cur', 'Money words', 'npr', [['npr', 'Rupees and paisa'], ['none', 'Just the number']]]],
    run: function (v) {
      var t = String(v.amt).trim().replace(/[०-९]/g, function (d) { return '०१२३४५६७८९'.indexOf(d); }).replace(/[,\s]/g, '');
      need(/^\d+(\.\d+)?$/.test(t), 'Write the amount with digits only, for example 1,23,456.78 (no minus sign).');
      var parts = t.split('.'), whole = parts[0].replace(/^0+(?=\d)/, ''), frac = (parts[1] || '').slice(0, 2).padEnd(2, '0'), extra = (parts[1] || '').slice(2);
      need(whole.length <= 13, 'This tool handles amounts below 1,00,00,00,00,00,000 (one kharab hundred).');
      var money = v.cur === 'npr', paisa = Number(frac), hasP = paisa > 0, warn = [];
      if (/[1-9]/.test(extra)) warn.push('Only two decimal places are used: the extra digits were dropped.');
      var enW = words(whole, 0), neW = words(whole, 1), wW = west(whole);
      var en = money ? 'Rupees ' + enW + (hasP ? ' and Paisa ' + words(String(paisa), 0) : '') + ' Only' : enW + (hasP ? ' point ' + frac.split('').map(function (d) { return EN1[+d] || 'Zero'; }).join(' ') : '');
      var ne = money ? neW + ' रुपैयाँ' + (hasP ? ' ' + NP[paisa] + ' पैसा' : '') + ' मात्र' : neW + (hasP ? ' दशमलव ' + frac.split('').map(function (d) { return NP[+d]; }).join(' ') : '');
      var grouped = nepComma(whole) + (hasP ? '.' + frac : '');
      return { tiles: [['In English (lakh and crore)', en], ['In international words', money ? 'Rupees ' + wW + (hasP ? ' and Paisa ' + west(String(paisa)) : '') + ' Only' : wW], ['In Nepali', ne], ['Nepali digits', npDigits(grouped)], ['Grouped the Nepali way', grouped], ['Western grouping', whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (hasP ? '.' + frac : '')]], warn: warn,
        note: 'Nepali number words have accepted spelling variants (for example बैसट्ठी and बयसट्ठी). Check the result against the format your office or bank uses before writing it on a cheque or form.' };
    } });
})();
