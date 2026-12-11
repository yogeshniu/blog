/* Panchang and daily sait, added onto window.PATRO (patrolib.js).
 * Nakshatra, yoga, karana and rashi use sidereal longitudes (Lahiri ayanamsa). Times are minutes after midnight, Nepal time.
 */
(function () {
  var P = window.PATRO, A = P.astro;
  var NAK_NE = ['अश्विनी', 'भरणी', 'कृत्तिका', 'रोहिणी', 'मृगशिरा', 'आर्द्रा', 'पुनर्वसु', 'पुष्य', 'अश्लेषा', 'मघा', 'पूर्वाफाल्गुनी', 'उत्तराफाल्गुनी', 'हस्त', 'चित्रा', 'स्वाती', 'विशाखा', 'अनुराधा', 'ज्येष्ठा', 'मूल', 'पूर्वाषाढा', 'उत्तराषाढा', 'श्रवण', 'धनिष्ठा', 'शतभिषा', 'पूर्वभाद्रपदा', 'उत्तरभाद्रपदा', 'रेवती'];
  var NAK_EN = ['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'];
  var YOGA_NE = ['विष्कम्भ', 'प्रीति', 'आयुष्मान', 'सौभाग्य', 'शोभन', 'अतिगण्ड', 'सुकर्मा', 'धृति', 'शूल', 'गण्ड', 'वृद्धि', 'ध्रुव', 'व्याघात', 'हर्षण', 'वज्र', 'सिद्धि', 'व्यतीपात', 'वरीयान', 'परिघ', 'शिव', 'सिद्ध', 'साध्य', 'शुभ', 'शुक्ल', 'ब्रह्म', 'ऐन्द्र', 'वैधृति'];
  var YOGA_EN = ['Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula', 'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyana', 'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti'];
  var KARANA_NE = ['बव', 'बालव', 'कौलव', 'तैतिल', 'गर', 'वणिज', 'विष्टि (भद्रा)', 'शकुनि', 'चतुष्पाद', 'नाग', 'किंस्तुघ्न'];
  var KARANA_EN = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Garaja', 'Vanija', 'Vishti (Bhadra)', 'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna'];
  var RASHI_NE = ['मेष', 'वृष', 'मिथुन', 'कर्कट', 'सिंह', 'कन्या', 'तुला', 'वृश्चिक', 'धनु', 'मकर', 'कुम्भ', 'मीन'];
  var RASHI_EN = ['Mesh (Aries)', 'Brish (Taurus)', 'Mithun (Gemini)', 'Karkat (Cancer)', 'Singha (Leo)', 'Kanya (Virgo)', 'Tula (Libra)', 'Brischik (Scorpio)', 'Dhanu (Sagittarius)', 'Makar (Capricorn)', 'Kumbha (Aquarius)', 'Meen (Pisces)'];

  function rad(d) { return d * Math.PI / 180; }
  function norm(x) { return ((x % 360) + 360) % 360; }
  function ayanamsa(j) { return 23.853 + 0.013969 * ((j - 2451545) / 365.25); }
  function nakIndex(j) { return Math.floor(norm(A.moonLon(j) - ayanamsa(j)) / (360 / 27)) % 27; }
  function yogaIndex(j) { return Math.floor(norm(A.sunLon(j) + A.moonLon(j) - 2 * ayanamsa(j)) / (360 / 27)) % 27; }
  function halfTithi(j) { return Math.floor(norm(A.moonLon(j) - A.sunLon(j)) / 6) % 60; }
  function karanaName(k) { return k === 0 ? 10 : k >= 57 ? k - 50 : (k - 1) % 7; }

  /* the moment (Julian day) after j at which index(j) next changes */
  function endsAt(index, j) {
    var start = index(j), a = j, b = j, i, mid;
    for (i = 0; i < 48 && index(b) === start; i++) { a = b; b += 1 / 24; }
    for (i = 0; i < 20; i++) { mid = (a + b) / 2; if (index(mid) === start) a = mid; else b = mid; }
    return b;
  }

  /* Moon's height above the horizon in degrees */
  function moonAltitude(j, lat, lon) {
    var t = (j - 2451545) / 36525;
    var d = 297.8501921 + 445267.1114034 * t, mp = 134.9633964 + 477198.8675055 * t, f = 93.2720950 + 483202.0175233 * t;
    var beta = [[0, 0, 1, 5128122], [0, 1, 1, 280602], [0, 1, -1, 277693], [2, 0, -1, 173237], [2, -1, 1, 55413], [2, -1, -1, 46271], [2, 0, 1, 32573], [0, 2, 1, 17198]]
      .reduce(function (sum, c) { return sum + c[3] * Math.sin(rad(c[0] * d + c[1] * mp + c[2] * f)); }, 0) / 1e6;
    var l = rad(A.moonLon(j)), b = rad(beta), e = rad(23.4393 - 0.013 * t);
    var ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
    var dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
    var hour = rad(norm(280.46061837 + 360.98564736629 * (j - 2451545) + lon)) - ra;
    return Math.asin(Math.sin(rad(lat)) * Math.sin(dec) + Math.cos(rad(lat)) * Math.cos(dec) * Math.cos(hour)) * 180 / Math.PI;
  }

  /* moonrise and moonset of a day; null when there is none that day */
  function moonTimes(day, lat, lon) {
    var out = { rise: null, set: null }, prev = moonAltitude(A.jd(day, 0), lat, lon) - 0.125, m, h, at;
    for (m = 10; m <= 1440; m += 10) {
      h = moonAltitude(A.jd(day, m), lat, lon) - 0.125;
      at = m - 10 + 10 * prev / (prev - h);
      if (prev < 0 && h >= 0) out.rise = at;
      if (prev >= 0 && h < 0) out.set = at;
      prev = h;
    }
    return out;
  }

  P.panchang = function (info, lat, lon, ne) {
    var j = A.jd(info.day, info.sunrise);
    function until(index) { return (endsAt(index, j) - j) * 1440 + info.sunrise; }
    var tropical = A.sunLon(j);
    function sign(longitude) { return (ne ? RASHI_NE : RASHI_EN)[Math.floor(norm(longitude - ayanamsa(j)) / 30) % 12]; }
    return {
      tithiEnd: until(A.tithi),
      nakshatra: (ne ? NAK_NE : NAK_EN)[nakIndex(j)], nakshatraEnd: until(nakIndex),
      yoga: (ne ? YOGA_NE : YOGA_EN)[yogaIndex(j)], yogaEnd: until(yogaIndex),
      karana: (ne ? KARANA_NE : KARANA_EN)[karanaName(halfTithi(j))], karanaEnd: until(halfTithi),
      moonSign: sign(A.moonLon(j)), sunSign: sign(tropical),
      ayana: tropical >= 270 || tropical < 90 ? (ne ? 'उत्तरायण' : 'Uttarayan') : (ne ? 'दक्षिणायन' : 'Dakshinayan'),
      moon: moonTimes(info.day, lat, lon)
    };
  };

  /* daily muhurta: periods worked out from sunrise, sunset and the weekday */
  var CHOGHADIYA = [['उद्वेग', 'Udveg', false], ['चर', 'Char', true], ['लाभ', 'Labh', true], ['अमृत', 'Amrit', true], ['काल', 'Kaal', false], ['शुभ', 'Shubh', true], ['रोग', 'Rog', false]];
  P.sait = function (info) {
    var rise = info.sunrise, len = info.sunset - rise, wd = info.ad.wd, part = len / 8;
    function eighth(n) { return [rise + (n - 1) * part, rise + n * part]; }
    var first = [0, 3, 6, 2, 5, 1, 4][wd], chog = [], i, c;
    for (i = 0; i < 8; i++) {
      c = CHOGHADIYA[(first + i) % 7];
      chog.push({ ne: c[0], en: c[1], good: c[2], from: rise + i * part, to: rise + (i + 1) * part });
    }
    return {
      brahma: [rise - 96, rise - 48], abhijit: [rise + 7 * len / 15, rise + 8 * len / 15],
      rahu: eighth([8, 2, 7, 5, 6, 4, 3][wd]), yamaganda: eighth([5, 4, 3, 2, 1, 7, 6][wd]), gulika: eighth([7, 6, 5, 4, 3, 2, 1][wd]),
      choghadiya: chog
    };
  };
})();
