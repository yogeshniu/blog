/* Patro engine: tithi, lunar month, sunrise/sunset and Nepali festivals. Exposed as window.PATRO.
 * A JavaScript port of the author's Yogi Patro Android app (Astro.kt and Patro.kt).
 * Sun and Moon positions follow Meeus, "Astronomical Algorithms" (main terms). Times are Nepal time (UTC+5:45).
 * Festival days are calculated, so a few may differ by a day from the official government list.
 * A "day" here is a day number: days since 1970-01-01. Needs bs.js (window.BS).
 */
(function () {
  var BS = window.BS, MS = 86400000;
  function rad(d) { return d * Math.PI / 180; }
  function norm(x) { return ((x % 360) + 360) % 360; }
  function jd(day, minutes) { return 2440587.5 + day + (minutes - 345) / 1440; }

  function sunLon(j) {
    var t = (j - 2451545) / 36525;
    var l0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t;
    var m = 357.52911 + 35999.05029 * t - 0.0001537 * t * t;
    var c = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(rad(m)) + (0.019993 - 0.000101 * t) * Math.sin(rad(2 * m)) +
      0.000289 * Math.sin(rad(3 * m));
    var om = 125.04 - 1934.136 * t;
    return norm(l0 + c - 0.00569 - 0.00478 * Math.sin(rad(om)));
  }

  /* D, M, M', F, coefficient (millionths of a degree) */
  var TERMS = [
    0, 0, 1, 0, 6288774, 2, 0, -1, 0, 1274027, 2, 0, 0, 0, 658314, 0, 0, 2, 0, 213618, 0, 1, 0, 0, -185116,
    0, 0, 0, 2, -114332, 2, 0, -2, 0, 58793, 2, -1, -1, 0, 57066, 2, 0, 1, 0, 53322, 2, -1, 0, 0, 45758,
    0, 1, -1, 0, -40923, 1, 0, 0, 0, -34720, 0, 1, 1, 0, -30383, 2, 0, 0, -2, 15327, 0, 0, 1, 2, -12528,
    0, 0, 1, -2, 10980, 4, 0, -1, 0, 10675, 0, 0, 3, 0, 10034, 4, 0, -2, 0, 8548, 2, 1, -1, 0, -7888,
    2, 1, 0, 0, -6766, 1, 0, -1, 0, -5163, 1, 1, 0, 0, 4987, 2, -1, 1, 0, 4036, 2, 0, 2, 0, 3994,
    4, 0, 0, 0, 3861, 2, 0, -3, 0, 3665, 0, 1, -2, 0, -2689, 2, 0, -1, 2, -2602, 2, -1, -2, 0, 2390,
    1, 0, 1, 0, -2348, 2, -2, 0, 0, 2236, 0, 1, 2, 0, -2120, 0, 2, 0, 0, -2069];

  function moonLon(j) {
    var t = (j - 2451545) / 36525;
    var lp = 218.3164477 + 481267.88123421 * t, d = 297.8501921 + 445267.1114034 * t;
    var m = 357.5291092 + 35999.0502909 * t, mp = 134.9633964 + 477198.8675055 * t, f = 93.2720950 + 483202.0175233 * t;
    var e = 1 - 0.002516 * t, s = 0, i, km;
    for (i = 0; i < TERMS.length; i += 5) {
      km = TERMS[i + 1];
      s += TERMS[i + 4] * (km ? Math.pow(e, Math.abs(km)) : 1) *
        Math.sin(rad(TERMS[i] * d + km * m + TERMS[i + 2] * mp + TERMS[i + 3] * f));
    }
    s += 3958 * Math.sin(rad(119.75 + 131.849 * t)) + 1962 * Math.sin(rad(lp - f)) + 318 * Math.sin(rad(53.09 + 479264.290 * t));
    return norm(lp + s / 1e6 - 0.00478 * Math.sin(rad(125.04 - 1934.136 * t)));
  }

  function elongation(j) { return norm(moonLon(j) - sunLon(j)); }
  /* 1-15 shukla paksha (15 = purnima), 16-30 krishna paksha (30 = aunsi) */
  function tithi(j) { return Math.min(30, Math.max(1, Math.floor(elongation(j) / 12) + 1)); }
  function rashi(j) { return Math.min(11, Math.floor(norm(sunLon(j) - (23.853 + 0.013969 * ((j - 2451545) / 365.25))) / 30)); }

  /* NOAA sunrise / sunset, minutes after midnight Nepal time */
  function sunMinutes(day, lat, lon, rise) {
    var doy = day - Date.UTC(new Date(day * MS).getUTCFullYear(), 0, 1) / MS + 1;
    var g = 2 * Math.PI / 365 * (doy - 1 + ((rise ? 6 : 18) - 12) / 24);
    var eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
    var de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) -
      0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
    var x = Math.cos(rad(90.833)) / (Math.cos(rad(lat)) * Math.cos(de)) - Math.tan(rad(lat)) * Math.tan(de);
    var ha = Math.acos(Math.max(-1, Math.min(1, x))) * 180 / Math.PI;
    return (rise ? 720 - 4 * (lon + ha) - eq : 720 - 4 * (lon - ha) - eq) + 345;
  }

  function newMoonBetween(a, b) {
    for (var i = 0; i < 32; i++) { var mid = (a + b) / 2; if (elongation(mid) > 180) a = mid; else b = mid; }
    return b;
  }

  /* ---- names ---- */
  var TITHI_NE = ['प्रतिपदा', 'द्वितीया', 'तृतीया', 'चतुर्थी', 'पञ्चमी', 'षष्ठी', 'सप्तमी', 'अष्टमी', 'नवमी', 'दशमी', 'एकादशी', 'द्वादशी', 'त्रयोदशी', 'चतुर्दशी', 'पूर्णिमा'];
  var TITHI_EN = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima'];
  var LUNAR_NE = ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ', 'श्रावण', 'भाद्र', 'आश्विन', 'कार्तिक', 'मार्ग', 'पौष', 'माघ', 'फाल्गुन'];
  var LUNAR_EN = ['Chaitra', 'Baisakh', 'Jestha', 'Asar', 'Shrawan', 'Bhadra', 'Ashwin', 'Kartik', 'Mangsir', 'Poush', 'Magh', 'Falgun'];
  function tithiName(t, ne) { return t === 30 ? (ne ? 'औंसी' : 'Aunsi') : (ne ? TITHI_NE : TITHI_EN)[t === 15 ? 14 : (t - 1) % 15]; }
  function tithiText(info, ne) {
    var idx = info.tithi > 15 ? info.lunar % 12 + 1 : info.lunar;
    var month = (ne ? LUNAR_NE : LUNAR_EN)[idx - 1];
    if (info.adhik) month = (ne ? 'अधिक ' : 'Adhik ') + month;
    var paksha = info.tithi <= 15 ? (ne ? 'शुक्ल पक्ष' : 'Shukla paksha') : (ne ? 'कृष्ण पक्ष' : 'Krishna paksha');
    return month + ' ' + paksha + ' ' + tithiName(info.tithi, ne);
  }

  /* ---- festivals: [lunar month, tithi, time of day, Nepali, English, public holiday, emoji, take last] ---- */
  var RULES = [
    [7, 1, 'rise', 'घटस्थापना', 'Ghatasthapana', 1, '🌾'], [7, 7, 'rise', 'फूलपाती', 'Fulpati', 1, '🌼'],
    [7, 8, 'rise', 'महाअष्टमी', 'Maha Ashtami', 1, '🪔'], [7, 9, 'rise', 'महानवमी', 'Maha Navami', 1, '🪔'],
    [7, 10, 840, 'विजया दशमी (दशैं टीका)', 'Vijaya Dashami (Dashain Tika)', 1, '🔴'],
    [7, 11, 'rise', 'पापाङ्कुशा एकादशी', 'Papankusha Ekadashi', 1, '🪔'],
    [7, 15, 1440, 'कोजाग्रत पूर्णिमा', 'Kojagrat Purnima', 0, '🌕'], [7, 30, 'dusk', 'लक्ष्मी पूजा', 'Laxmi Puja', 1, '🪔', true],
    [8, 1, 'rise', 'गोवर्धन पूजा · म्ह: पूजा', 'Govardhan Puja · Mha Puja', 1, '🐂'], [8, 2, 'rise', 'भाइटीका', 'Bhai Tika', 1, '🌈'],
    [8, 6, 'set', 'छठ पर्व', 'Chhath Parva', 1, '🌅'], [8, 11, 'rise', 'हरिबोधिनी एकादशी', 'Haribodhini Ekadashi', 0, '🙏'],
    [8, 29, 'rise', 'बाला चतुर्दशी', 'Bala Chaturdashi', 0, '🪔'], [9, 15, 'rise', 'उधौली · योमरी पुन्ही', 'Udhauli · Yomari Punhi', 0, '🍡'],
    [11, 1, 'rise', 'सोनाम ल्होसार', 'Sonam Lhosar', 1, '🏔'], [11, 5, 630, 'बसन्त पञ्चमी · सरस्वती पूजा', 'Basanta Panchami · Saraswati Puja', 0, '📚'],
    [11, 29, 1440, 'महाशिवरात्रि', 'Maha Shivaratri', 1, '🔱'], [12, 1, 'rise', 'ग्याल्पो ल्होसार', 'Gyalpo Lhosar', 1, '🏔'],
    [12, 15, 'set', 'फागु पूर्णिमा (होली)', 'Fagu Purnima (Holi)', 1, '🎨'], [12, 29, 'rise', 'घोडेजात्रा', 'Ghode Jatra', 0, '🐎'],
    [1, 8, 'rise', 'चैते दशैं', 'Chaite Dashain', 0, '🪔'], [1, 9, 720, 'रामनवमी', 'Ram Navami', 1, '🏹'],
    [1, 30, 'rise', 'मातातीर्थ औंसी (आमाको मुख हेर्ने दिन)', "Mata Tirtha Aunsi (Mother's Day)", 0, '💐'],
    [2, 15, 'rise', 'बुद्ध जयन्ती', 'Buddha Jayanti', 1, '☸️'], [4, 15, 'rise', 'गुरु पूर्णिमा', 'Guru Purnima', 0, '🙏'],
    [5, 5, 'rise', 'नाग पञ्चमी', 'Nag Panchami', 0, '🐍'], [5, 15, 'rise', 'जनै पूर्णिमा · रक्षाबन्धन', 'Janai Purnima · Raksha Bandhan', 1, '🧵'],
    [5, 16, 'rise', 'गाईजात्रा', 'Gai Jatra', 0, '🐄'], [5, 23, 1440, 'श्रीकृष्ण जन्माष्टमी', 'Krishna Janmashtami', 1, '🪈'],
    [5, 30, 'rise', 'कुशे औंसी (बुबाको मुख हेर्ने दिन)', "Kushe Aunsi (Father's Day)", 0, '👨'],
    [6, 3, 'rise', 'हरितालिका तीज', 'Haritalika Teej', 1, '💃'], [6, 5, 'rise', 'ऋषि पञ्चमी', 'Rishi Panchami', 0, '🙏'],
    [6, 14, 'rise', 'इन्द्रजात्रा', 'Indra Jatra', 0, '🎭']];

  /* fixed in the BS calendar: [month, day, Nepali, English, holiday, emoji] */
  var FIXED_BS = [
    [1, 1, 'नयाँ वर्ष', 'Nepali New Year', 1, '🎉'], [1, 11, 'लोकतन्त्र दिवस', 'Loktantra Diwas', 1, '🇳🇵'], [1, 18, 'मजदुर दिवस', 'Labour Day', 0, '🛠'],
    [2, 15, 'गणतन्त्र दिवस', 'Ganatantra Diwas', 1, '🇳🇵'], [3, 15, 'दही चिउरा खाने दिन · रोपाइँ', 'Dahi Chiura · Ropain Day', 0, '🌾'],
    [4, 1, 'साउने संक्रान्ति', 'Saune Sankranti', 0, '🌿'], [6, 3, 'संविधान दिवस', 'Constitution Day', 1, '🇳🇵'],
    [9, 15, 'तमु ल्होसार', 'Tamu Lhosar', 1, '🏔'], [9, 27, 'पृथ्वी जयन्ती', 'Prithvi Jayanti', 1, '🇳🇵'],
    [10, 1, 'माघे संक्रान्ति', 'Maghe Sankranti', 1, '🍠'], [10, 16, 'शहीद दिवस', "Martyrs' Day", 0, '🕯'], [11, 7, 'प्रजातन्त्र दिवस', 'Prajatantra Diwas', 1, '🇳🇵']];
  /* fixed in the Gregorian calendar */
  var FIXED_AD = [[1, 1, 'अङ्ग्रेजी नयाँ वर्ष', "New Year's Day", 0, '🎆'], [3, 8, 'अन्तर्राष्ट्रिय नारी दिवस', "International Women's Day", 1, '👩'], [12, 25, 'क्रिसमस', 'Christmas', 1, '🎄']];

  function epoch(y, m, d) { var a = BS.bsToAd(y, m, d); return a ? Date.UTC(a.y, a.m - 1, a.d) / MS : null; }
  function fromDay(day) { var d = new Date(day * MS); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), wd: d.getUTCDay() }; }
  function bsOf(day) { var a = fromDay(day); return BS.adToBs(a.y, a.m, a.d); }

  var cache = {};
  /* every day of one BS year: { dayNumber: info } */
  function year(y, lat, lon) {
    var key = y + ':' + lat + ':' + lon;
    if (cache[key]) return cache[key];
    if (y < BS.MIN_YEAR || y > BS.MAX_YEAR) return {};
    var start = epoch(y, 1, 1), end = epoch(y, 12, BS.daysInMonth(y, 12));
    var a = start - 45, b = end + 45, n = b - a + 2;
    var moons = [], prevJ = jd(a, 720), prevE = elongation(prevJ), d, j, e, i, k;
    for (d = a + 1; d <= b + 35; d++) {
      j = jd(d, 720); e = elongation(j);
      if (e < prevE) moons.push(newMoonBetween(prevJ, j));
      prevJ = j; prevE = e;
    }
    var rashis = moons.map(rashi), T = [], M = [], A = [], rise = [], set = [];
    for (i = 0; i < n; i++) {
      rise[i] = sunMinutes(a + i, lat, lon, true); set[i] = sunMinutes(a + i, lat, lon, false);
      j = jd(a + i, rise[i]); T[i] = tithi(j);
      for (k = -1; k + 1 < moons.length && moons[k + 1] <= j;) k++;
      M[i] = k >= 0 ? ((rashis[k] - 11) % 12 + 12) % 12 + 1 : 0;
      A[i] = k >= 0 && k + 1 < rashis.length && rashis[k + 1] === rashis[k];
    }
    var fests = {};
    function add(day, ne, en, holiday, emoji) {
      if (day >= start && day <= end) (fests[day] = fests[day] || []).push({ ne: ne, en: en, holiday: !!holiday, emoji: emoji });
    }
    RULES.forEach(function (r) {
      var i = 0, j, x, hit, t;
      while (i < n - 1) {
        if (M[i] !== r[0] || A[i]) { i++; continue; }
        for (j = i; j < n - 1 && M[j] === r[0] && !A[j];) j++;
        hit = -1;
        for (x = i; x < j; x++) {
          t = r[2] === 'rise' ? T[x] : tithi(jd(a + x, r[2] === 'set' ? set[x] : r[2] === 'dusk' ? set[x] + 45 : r[2]));
          if (t === r[1]) { hit = x; if (!r[7]) break; }
        }
        if (hit < 0) for (x = i; x < j; x++) if (T[x] === r[1]) { hit = x; break; }   /* not running at that hour: take its sunrise day */
        if (hit < 0) {   /* skipped tithi: it belongs to the day in which it falls */
          for (x = i; x < j; x++) {
            var ahead = (r[1] - T[x] + 30) % 30;
            if (ahead >= 1 && ahead < (T[x + 1] - T[x] + 30) % 30) { hit = x; break; }
          }
        }
        if (hit >= 0) {
          add(a + hit, r[3], r[4], r[5], r[6]);
          if (r[1] === 30 && r[0] === 7) {
            add(a + hit - 2, 'काग तिहार', 'Kaag Tihar', 0, '🐦');
            add(a + hit - 1, 'कुकुर तिहार · नरक चतुर्दशी', 'Kukur Tihar', 0, '🐕');
          }
        }
        i = j;
      }
    });
    FIXED_BS.forEach(function (f) { if (f[1] <= BS.daysInMonth(y, f[0])) add(epoch(y, f[0], f[1]), f[2], f[3], f[4], f[5]); });
    var out = {};
    for (d = start; d <= end; d++) {
      var ad = fromDay(d);
      FIXED_AD.forEach(function (f) { if (ad.m === f[0] && ad.d === f[1]) add(d, f[2], f[3], f[4], f[5]); });
      i = d - a;
      out[d] = { day: d, bs: bsOf(d), ad: ad, tithi: T[i], lunar: M[i], adhik: A[i], sunrise: rise[i], sunset: set[i], fests: fests[d] || [] };
    }
    cache[key] = out;
    return out;
  }

  window.PATRO = { astro: { jd: jd, sunLon: sunLon, moonLon: moonLon, tithi: tithi }, year: year, epoch: epoch, fromDay: fromDay, bsOf: bsOf, tithiName: tithiName, tithiText: tithiText };
})();
