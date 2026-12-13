/* Nepali Patro page: Today, Calendar, Panchang, Sait and Converter. Needs bs.js, patrolib.js, panchang.js and common.js. */
(function () {
  var BS = window.BS, P = window.PATRO, T = window.T, root = T.root;
  var CITIES = [['Kathmandu', 'काठमाडौं', 27.7172, 85.3240], ['Pokhara', 'पोखरा', 28.2096, 83.9856], ['Biratnagar', 'विराटनगर', 26.4525, 87.2718],
    ['Birgunj', 'वीरगञ्ज', 27.0104, 84.8770], ['Bharatpur', 'भरतपुर', 27.6833, 84.4333], ['Butwal', 'बुटवल', 27.7006, 83.4484],
    ['Janakpur', 'जनकपुर', 26.7288, 85.9266], ['Dharan', 'धरान', 26.8125, 87.2833], ['Nepalgunj', 'नेपालगञ्ज', 28.0500, 81.6167],
    ['Surkhet', 'सुर्खेत', 28.6019, 81.6339], ['Dhangadhi', 'धनगढी', 28.6833, 80.6000]];

  var set = T.store.get('patro-settings', {});
  var opt = { ne: set.ne !== false, city: CITIES[set.city] ? set.city : 0, weekend: set.weekend === 2 ? 2 : 1, size: /^[sml]$/.test(set.size) ? set.size : set.big ? 'l' : 'm', tab: 'today', list: 'month' };

  var now = BS.todayAd(), today = Date.UTC(now.y, now.m - 1, now.d) / 86400000;
  var todayBs = P.bsOf(today), view = { y: todayBs.y, m: todayBs.m }, selected = today;
  var FIRST = P.epoch(BS.MIN_YEAR, 1, 1), LAST = P.epoch(BS.MAX_YEAR, 12, BS.daysInMonth(BS.MAX_YEAR, 12));

  function lat() { return CITIES[opt.city][2]; }
  function lon() { return CITIES[opt.city][3]; }
  function L(ne, en) { return opt.ne ? ne : en; }
  function N(n) { return BS.toDigits(n, opt.ne); }
  function month(m) { return (opt.ne ? BS.MONTHS_NE : BS.MONTHS_EN)[m - 1]; }
  function weekday(w) { return (opt.ne ? BS.WD_NE : BS.WD_EN)[w]; }
  function bsText(b) { return N(b.d) + ' ' + month(b.m) + ' ' + N(b.y); }
  function adText(a) { return a.d + ' ' + BS.AD_MONTHS[a.m - 1] + ' ' + a.y; }
  function info(day) { var b = P.bsOf(day); return b ? P.year(b.y, lat(), lon())[day] : null; }
  function weekend(wd) { return wd === 6 || (opt.weekend === 2 && wd === 0); }
  function clock(min) {
    if (min === null) return '–';
    var m = ((Math.floor(min) % 1440) + 1440) % 1440;
    return N(Math.floor(m / 60) + ':' + T.pad(m % 60)) + (min >= 1440 ? L(' (भोलि)', ' (next day)') : '');
  }
  function span(p) { return clock(p[0]) + ' – ' + clock(p[1]); }
  function away(day) {
    var n = day - today;
    return n === 1 ? L('भोलि', 'tomorrow') : n > 1 ? L(N(n) + ' दिन बाँकी', 'in ' + n + ' days') : '';
  }
  function festNames(i) { return i.fests.map(function (f) { return f.emoji + ' ' + L(f.ne, f.en); }).join(', '); }

  /* build an element: h('div', {class: 'x', onclick: fn}, child, 'text', ...) */
  function h(tag, attrs) {
    var el = document.createElement(tag), k, i, c;
    for (k in attrs) {
      if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) el.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    for (i = 2; i < arguments.length; i++) {
      c = arguments[i];
      if (Array.isArray(c)) c.forEach(function (x) { if (x) el.appendChild(x); });
      else if (c !== null && c !== undefined && c !== false) el.appendChild(c.nodeType ? c : document.createTextNode(c));
    }
    return el;
  }
  function save() { T.store.set('patro-settings', { ne: opt.ne, city: opt.city, weekend: opt.weekend, size: opt.size }); }
  function go(tab) { opt.tab = tab; render(); }
  function button(label, fn, extra) {
    var attrs = { type: 'button', class: 'tbtn', onclick: fn }, k;
    for (k in extra) attrs[k] = extra[k];
    return h('button', attrs, label);
  }
  function rows(pairs) {
    return h('dl', { class: 'pt-rows' }, pairs.map(function (p) { return h('div', {}, h('dt', {}, p[0]), h('dd', {}, p[1])); }));
  }

  function share(i, btn) {
    var text = bsText(i.bs) + ', ' + weekday(i.ad.wd) + ' (' + adText(i.ad) + ')\n' + P.tithiText(i, opt.ne) + (i.fests.length ? '\n' + festNames(i) : '');
    var url = 'https://yogeshsn.com.np/patro/';
    if (navigator.share) navigator.share({ text: text, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(text + '\n' + url).then(function () { btn.textContent = L('कपी भयो', 'Copied'); });
  }

  function dayCard(i, big) {
    var shareButton = button(L('सेयर गर्नुहोस्', 'Share'), function () { share(i, shareButton); });
    return h('div', { class: 'pt-card' + (big ? ' pt-today' : '') },
      h('p', { class: 'pt-weekday' }, weekday(i.ad.wd)),
      h('p', { class: 'pt-date' }, bsText(i.bs)),
      h('p', { class: 'pt-sub' }, adText(i.ad)),
      h('p', { class: 'pt-tithi' }, P.tithiText(i, opt.ne)),
      h('p', { class: 'pt-sub' }, '🌅 ' + L('सूर्योदय ', 'Sunrise ') + clock(i.sunrise) + '   🌇 ' + L('सूर्यास्त ', 'Sunset ') + clock(i.sunset)),
      i.fests.length ? h('p', { class: 'pt-fests' }, festNames(i)) : null,
      h('div', { class: 'pt-nav' }, button(L('पञ्चाङ्ग', 'Panchang'), function () { selected = i.day; go('panchang'); }),
        button(L('साइत', 'Sait'), function () { selected = i.day; go('sait'); }), shareButton));
  }

  function dayList(days, withCountdown) {
    return h('ul', { class: 'pt-list' }, days.map(function (d) {
      return h('li', {}, h('span', {}, festNames(d), h('small', {}, bsText(d.bs) + ' · ' + weekday(d.ad.wd))),
        withCountdown ? h('em', {}, away(d.day)) : null);
    }));
  }
  function festDays(y) {
    var all = P.year(y, lat(), lon());
    return Object.keys(all).map(Number).sort(function (a, b) { return a - b; }).map(function (d) { return all[d]; })
      .filter(function (i) { return i.fests.length; });
  }

  function panelToday() {
    var soon = festDays(todayBs.y).concat(todayBs.y < BS.MAX_YEAR ? festDays(todayBs.y + 1) : [])
      .filter(function (i) { return i.day > today; }).slice(0, 10);
    return [dayCard(info(today), true), h('div', { class: 'pt-card' }, h('h2', {}, L('आउँदा चाडपर्व', 'Coming festivals')), dayList(soon, true))];
  }

  function shift(k) {
    var n = view.y * 12 + view.m - 1 + k, y = Math.floor(n / 12), m = n % 12 + 1;
    if (y < BS.MIN_YEAR || y > BS.MAX_YEAR) return;
    view = { y: y, m: m };
    selected = (y === todayBs.y && m === todayBs.m) ? today : P.epoch(y, m, 1);
    render();
  }

  function panelCalendar() {
    var first = P.epoch(view.y, view.m, 1), len = BS.daysInMonth(view.y, view.m), cells = [], inMonth = [], d, i;
    var yearSel = h('select', { 'aria-label': 'Year', onchange: function (e) { shift((+e.target.value - view.y) * 12); } });
    for (d = BS.MIN_YEAR; d <= BS.MAX_YEAR; d++) yearSel.appendChild(h('option', { value: d, selected: d === view.y }, N(d)));
    var monthSel = h('select', { 'aria-label': 'Month', onchange: function (e) { shift(+e.target.value - view.m); } });
    for (d = 1; d <= 12; d++) monthSel.appendChild(h('option', { value: d, selected: d === view.m }, month(d)));

    for (d = 0; d < 7; d++) cells.push(h('div', { class: 'pt-head' + (weekend(d) ? ' is-holiday' : '') }, opt.ne ? BS.WD_NE_SHORT[d] : BS.WD_EN[d].slice(0, 3)));
    for (d = 0; d < P.fromDay(first).wd; d++) cells.push(h('div', {}));
    for (d = 0; d < len; d++) {
      i = info(first + d);
      inMonth.push(i);
      var red = weekend(i.ad.wd) || i.fests.some(function (f) { return f.holiday; });
      cells.push(h('button', {
        type: 'button',
        class: 'pt-day' + (red ? ' is-holiday' : '') + (i.day === today ? ' is-today' : '') + (i.day === selected ? ' is-on' : '') + (i.tithi === 15 || i.tithi === 30 ? ' is-moon' : ''),
        'aria-label': bsText(i.bs) + (i.fests.length ? ', ' + festNames(i) : ''),
        'aria-pressed': i.day === selected ? 'true' : 'false',
        onclick: (function (day) { return function () { selected = day; render(); }; })(i.day)
      }, h('b', {}, N(i.bs.d)), h('small', { class: 'pt-ad' }, String(i.ad.d)),
        h('small', { class: 'pt-t' }, P.tithiName(i.tithi, opt.ne)),
        i.fests.length ? h('small', { class: 'pt-f' }, L(i.fests[0].ne, i.fests[0].en)) : null));
    }
    var a = P.fromDay(first), z = P.fromDay(first + len - 1);
    var grid = h('div', { class: 'pt-grid' }, cells), x0 = null;
    grid.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    grid.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) shift(dx < 0 ? 1 : -1);
    }, { passive: true });

    var whole = opt.list !== 'month';
    var listed = !whole ? inMonth.filter(function (x) { return x.fests.length; })
      : festDays(view.y).filter(function (x) { return opt.list === 'year' || x.fests.some(function (f) { return f.holiday; }); });
    var filters = h('div', { class: 'pt-nav' }, [['month', 'यस महिना', 'This month'], ['year', 'वर्षभरिका पर्व', 'Whole year'], ['off', 'सार्वजनिक बिदा', 'Holidays']].map(function (t) {
      return button(L(t[1], t[2]), function () { opt.list = t[0]; render(); }, { 'aria-pressed': opt.list === t[0] ? 'true' : 'false' });
    }));

    return [h('div', { class: 'pt-card pt-month' },
      h('div', { class: 'pt-nav' },
        button('←', function () { shift(-1); }, { 'aria-label': 'Previous month' }), monthSel, yearSel,
        button('→', function () { shift(1); }, { 'aria-label': 'Next month' }),
        button(L('आज', 'Today'), function () { view = { y: todayBs.y, m: todayBs.m }; selected = today; render(); }),
        button(L('प्रिन्ट', 'Print'), function () { window.print(); })),
      h('p', { class: 'pt-sub pt-center' }, month(view.m) + ' ' + N(view.y) + ' · ' + a.d + ' ' + BS.AD_MONTHS[a.m - 1] + ' – ' + adText(z)),
      BS.isEstimated(view.y) ? h('p', { class: 'pt-sub pt-center' }, L('यो वर्षको मिति अनुमानित हो।', 'Dates in this year are estimates.')) : null,
      grid),
      dayCard(info(selected), false),
      h('div', { class: 'pt-card' }, h('h2', {}, L('चाडपर्व र बिदा', 'Festivals and holidays') + (whole ? ' ' + N(view.y) : ' · ' + month(view.m))), filters,
        listed.length ? dayList(listed, false) : h('p', { class: 'pt-sub' }, L('यस महिना कुनै पर्व छैन।', 'No festivals this month.')))];
  }

  function dayPicker() {
    var a = P.fromDay(selected);
    function move(day) { if (day >= FIRST && day <= LAST) { selected = day; render(); } }
    return h('div', { class: 'pt-card' },
      h('div', { class: 'pt-nav' },
        button('←', function () { move(selected - 1); }, { 'aria-label': 'Previous day' }),
        h('input', { type: 'date', class: 'pt-input', 'aria-label': 'Date (AD)', value: a.y + '-' + T.pad(a.m) + '-' + T.pad(a.d),
          onchange: function (e) { var v = Date.parse(e.target.value + 'T00:00:00Z'); if (!isNaN(v)) move(v / 86400000); } }),
        button('→', function () { move(selected + 1); }, { 'aria-label': 'Next day' }),
        button(L('आज', 'Today'), function () { move(today); })),
      h('p', { class: 'pt-date pt-center' }, bsText(P.bsOf(selected))),
      h('p', { class: 'pt-sub pt-center' }, weekday(a.wd) + ' · ' + adText(a)));
  }

  function panelPanchang() {
    var i = info(selected), p = P.panchang(i, lat(), lon(), opt.ne);
    function till(name, end) { return name + L(' (' + clock(end) + ' सम्म)', ' (until ' + clock(end) + ')'); }
    return [dayPicker(), h('div', { class: 'pt-card' }, h('h2', {}, L('पञ्चाङ्ग', 'Panchang')), rows([
      [L('तिथि', 'Tithi'), till(P.tithiText(i, opt.ne), p.tithiEnd)],
      [L('वार', 'Vaar'), weekday(i.ad.wd)],
      [L('नक्षत्र', 'Nakshatra'), till(p.nakshatra, p.nakshatraEnd)],
      [L('योग', 'Yoga'), till(p.yoga, p.yogaEnd)],
      [L('करण', 'Karana'), till(p.karana, p.karanaEnd)],
      [L('चन्द्र राशि', 'Moon sign'), p.moonSign],
      [L('सूर्य राशि', 'Sun sign'), p.sunSign],
      [L('अयन', 'Ayana'), p.ayana],
      [L('सूर्योदय', 'Sunrise'), clock(i.sunrise)],
      [L('सूर्यास्त', 'Sunset'), clock(i.sunset)],
      [L('चन्द्रोदय', 'Moonrise'), clock(p.moon.rise)],
      [L('चन्द्रास्त', 'Moonset'), clock(p.moon.set)]]))];
  }

  function panelSait() {
    var s = P.sait(info(selected));
    return [dayPicker(),
      h('div', { class: 'pt-card' }, h('h2', {}, L('शुभ र अशुभ समय', 'Good and avoided times')), rows([
        ['✅ ' + L('ब्रह्म मुहूर्त', 'Brahma muhurta'), span(s.brahma)],
        ['✅ ' + L('अभिजित मुहूर्त', 'Abhijit muhurta'), span(s.abhijit)],
        ['⛔ ' + L('राहु काल', 'Rahu kaal'), span(s.rahu)],
        ['⛔ ' + L('यमगण्ड', 'Yamaganda'), span(s.yamaganda)],
        ['⛔ ' + L('गुलिक काल', 'Gulika kaal'), span(s.gulika)]])),
      h('div', { class: 'pt-card' }, h('h2', {}, L('दिनको चौघडिया', 'Daytime choghadiya')), rows(s.choghadiya.map(function (c) {
        return [(c.good ? '✅ ' : '⛔ ') + L(c.ne, c.en), span([c.from, c.to])];
      })))];
  }

  function picker(y, m, d, ad) {
    var months = ad ? BS.AD_MONTHS : (opt.ne ? BS.MONTHS_NE : BS.MONTHS_EN);
    var yi = h('input', { type: 'number', class: 'pt-input', value: y, 'aria-label': 'Year' });
    var mi = h('select', { class: 'pt-input', 'aria-label': 'Month' }, months.map(function (name, i) { return h('option', { value: i + 1, selected: i + 1 === m }, name); }));
    var di = h('input', { type: 'number', class: 'pt-input', value: d, 'aria-label': 'Day', min: 1, max: 32 });
    return { el: h('div', { class: 'pt-pick' }, di, mi, yi), get: function () { return { y: +yi.value, m: +mi.value, d: +di.value }; } };
  }

  function converter(title, p, run) {
    var out = h('p', { class: 'pt-result', 'aria-live': 'polite' });
    function update() { var v = p.get(); out.textContent = run(v) || L('यो मिति मिलेन।', 'That date does not exist or is out of range.'); }
    p.el.addEventListener('input', update); p.el.addEventListener('change', update); update();
    return h('div', { class: 'pt-card' }, h('h2', {}, title), p.el, out);
  }

  function age(b) {
    var a = BS.bsToAd(b.y, b.m, b.d);
    if (!a || Date.UTC(a.y, a.m - 1, a.d) / 86400000 > today) return null;
    var y = now.y - a.y, m = now.m - a.m, d = now.d - a.d;
    if (d < 0) { m--; d = Math.max(0, d + new Date(Date.UTC(now.y, now.m - 1, 0)).getUTCDate()); }
    if (m < 0) { y--; m += 12; }
    return L(N(y) + ' वर्ष ' + N(m) + ' महिना ' + N(d) + ' दिन', y + ' years ' + m + ' months ' + d + ' days');
  }

  function panelConvert() {
    return [
      converter(L('वि.सं. → ई.सं.', 'BS → AD'), picker(todayBs.y, todayBs.m, todayBs.d), function (v) {
        var a = BS.bsToAd(v.y, v.m, v.d); return a && adText(a) + ' · ' + weekday(a.wd);
      }),
      converter(L('ई.सं. → वि.सं.', 'AD → BS'), picker(now.y, now.m, now.d, true), function (v) {
        var b = BS.adToBs(v.y, v.m, v.d); return b && bsText(b) + ' · ' + weekday(b.wd);
      }),
      converter(L('उमेर (वि.सं. जन्ममितिबाट)', 'Your age (from BS birth date)'), picker(2055, 1, 1), age)];
  }

  var TABS = [['today', 'आज', 'Today', panelToday], ['calendar', 'पात्रो', 'Calendar', panelCalendar],
    ['panchang', 'पञ्चाङ्ग', 'Panchang', panelPanchang], ['sait', 'साइत', 'Sait', panelSait], ['convert', 'रूपान्तरण', 'Converter', panelConvert]];

  function render() {
    var tab = TABS.filter(function (t) { return t[0] === opt.tab; })[0];
    var bar = h('div', { class: 'pt-tabs', role: 'group', 'aria-label': 'Sections' }, TABS.map(function (t) {
      return h('button', { type: 'button', 'aria-pressed': t[0] === opt.tab ? 'true' : 'false', onclick: function () { go(t[0]); } }, L(t[1], t[2]));
    }));
    var settings = h('div', { class: 'pt-settings' },
      button(opt.ne ? 'English' : 'नेपाली', function () { opt.ne = !opt.ne; save(); render(); }),
      h('select', { 'aria-label': L('शहर', 'City'), onchange: function (e) { opt.city = +e.target.value; save(); render(); } },
        CITIES.map(function (c, i) { return h('option', { value: i, selected: i === opt.city }, L(c[1], c[0])); })),
      h('select', { 'aria-label': L('साप्ताहिक बिदा', 'Weekly holiday'), onchange: function (e) { opt.weekend = +e.target.value; save(); render(); } },
        h('option', { value: 1, selected: opt.weekend === 1 }, L('शनिबार बिदा', 'Saturday off')),
        h('option', { value: 2, selected: opt.weekend === 2 }, L('शनि र आइत बिदा', 'Sat and Sun off'))),
      h('div', { class: 'pt-sizes', role: 'group', 'aria-label': L('अक्षरको आकार', 'Text size') },
        [['s', 'सानो', 'Small'], ['m', 'सामान्य', 'Normal'], ['l', 'ठूलो', 'Large']].map(function (z) {
          return button(L(z[1], z[2]), function () { opt.size = z[0]; save(); render(); }, { 'aria-pressed': opt.size === z[0] ? 'true' : 'false' });
        })),
      h('a', { class: 'tbtn pt-widget', href: '/patro/widget/', target: '_blank', rel: 'noopener' }, L('डेस्कटप विजेट', 'Desktop widget')));
    root.classList.toggle('pt-small', opt.size === 's');
    root.classList.toggle('pt-big', opt.size === 'l');
    root.textContent = '';
    [bar, settings].concat(tab[3]()).forEach(function (el) { if (el) root.appendChild(el); });
  }
  render();
})();
