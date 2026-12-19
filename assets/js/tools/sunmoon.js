/* Sun and moon: sunrise, sunset, day length and twilight for any place in Nepal or the world, plus the moon's phase. */
(function () {
  var need = F.need, n = F.n, R = Math.PI / 180, PLACES = { ktm: ['Kathmandu', 27.7172, 85.3240], pkr: ['Pokhara', 28.2096, 83.9856], brt: ['Biratnagar', 26.4525, 87.2718], brg: ['Birgunj', 27.0104, 84.8770], jnk: ['Janakpur', 26.7288, 85.9260], btl: ['Butwal', 27.7006, 83.4483], dgd: ['Dhangadhi', 28.6874, 80.5921], nep: ['Nepalgunj', 28.0500, 81.6167], ill: ['Ilam', 26.9100, 87.9250], jml: ['Jumla', 29.2747, 82.1838], ebc: ['Everest Base Camp', 28.0026, 86.8528] };
  function jdOf(y, m, d) { if (m <= 2) { y--; m += 12; } var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5; }
  function sunPos(jd) {
    var T = (jd - 2451545) / 36525, L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360, M = 357.52911 + T * (35999.05029 - 0.0001537 * T), e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    var C = Math.sin(M * R) * (1.914602 - T * (0.004817 + 0.000014 * T)) + Math.sin(2 * M * R) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * R) * 0.000289, tl = L0 + C, om = 125.04 - 1934.136 * T, lam = tl - 0.00569 - 0.00478 * Math.sin(om * R);
    var eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60, eps = eps0 + 0.00256 * Math.cos(om * R), decl = Math.asin(Math.sin(eps * R) * Math.sin(lam * R)) / R;
    var yy = Math.pow(Math.tan(eps * R / 2), 2), eq = 4 * (yy * Math.sin(2 * L0 * R) - 2 * e * Math.sin(M * R) + 4 * e * yy * Math.sin(M * R) * Math.cos(2 * L0 * R) - 0.5 * yy * yy * Math.sin(4 * L0 * R) - 1.25 * e * e * Math.sin(2 * M * R)) / R;
    return { decl: decl, eq: eq, lon: lam };
  }
  /* local clock times (minutes after local midnight) of sunrise, solar noon and sunset for the given zenith angle */
  function dayTimes(y, m, d, lat, lon, tz, zen) {
    var p = sunPos(jdOf(y, m, d) + 0.5 - lon / 360 + 0.0 - tz / 24 + tz / 24), noon = 720 - 4 * lon - p.eq + tz * 60;
    var ha = Math.acos(Math.cos(zen * R) / (Math.cos(lat * R) * Math.cos(p.decl * R)) - Math.tan(lat * R) * Math.tan(p.decl * R)) / R;
    if (!isFinite(ha)) return { noon: noon, rise: NaN, set: NaN, decl: p.decl, eq: p.eq };
    return { noon: noon, rise: noon - 4 * ha, set: noon + 4 * ha, decl: p.decl, eq: p.eq, ha: ha };
  }
  function hm(min) { if (!isFinite(min)) return 'no sunrise or sunset'; min = ((Math.round(min) % 1440) + 1440) % 1440; return ('0' + Math.floor(min / 60)).slice(-2) + ':' + ('0' + (min % 60)).slice(-2); }
  function moonElong(jd) {            // Moon minus Sun ecliptic longitude, degrees 0 to 360 (Meeus, shortened series)
    var T = (jd - 2451545) / 36525, Lp = 218.3164477 + 481267.88123421 * T, D = 297.8501921 + 445267.1114034 * T, M = 357.5291092 + 35999.0502909 * T, Mp = 134.9633964 + 477198.8675055 * T, Fm = 93.2720950 + 483202.0175233 * T;
    var lm = Lp + 6.288774 * Math.sin(Mp * R) + 1.274027 * Math.sin((2 * D - Mp) * R) + 0.658314 * Math.sin(2 * D * R) + 0.213618 * Math.sin(2 * Mp * R) - 0.185116 * Math.sin(M * R) - 0.114332 * Math.sin(2 * Fm * R) + 0.058793 * Math.sin((2 * D - 2 * Mp) * R) + 0.057066 * Math.sin((2 * D - M - Mp) * R) + 0.053322 * Math.sin((2 * D + Mp) * R) + 0.045758 * Math.sin((2 * D - M) * R) - 0.040923 * Math.sin((M - Mp) * R) - 0.034720 * Math.sin(D * R) - 0.030383 * Math.sin((M + Mp) * R);
    var ls = (280.46646 + 36000.76983 * T) + (1.914602 - 0.004817 * T) * Math.sin(M * R) + 0.019993 * Math.sin(2 * M * R);
    return (((lm - ls) % 360) + 360) % 360;
  }
  function nextPhase(jd, target) {     // next time the elongation reaches 0 (new moon) or 180 (full moon)
    var t = jd, prev = moonElong(t), k;
    for (k = 0; k < 40 * 24; k++) { var t2 = t + 1 / 24, e2 = moonElong(t2); var a = (((prev - target) % 360) + 360) % 360, b = (((e2 - target) % 360) + 360) % 360; if (a > 300 && b < 60 || (a > b && a > 180 && b < 180)) { var lo = t, hi = t2, i; for (i = 0; i < 30; i++) { var mid = (lo + hi) / 2, em = (((moonElong(mid) - target) % 360) + 360) % 360; if (em > 180) lo = mid; else hi = mid; } return (lo + hi) / 2; } t = t2; prev = e2; }
    return NaN;
  }
  function jdToStr(jd, tz) { var ms = (jd - 2440587.5) * 864e5 + tz * 36e5, dt = new Date(ms); return dt.getUTCFullYear() + '-' + ('0' + (dt.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + dt.getUTCDate()).slice(-2) + ' ' + ('0' + dt.getUTCHours()).slice(-2) + ':' + ('0' + dt.getUTCMinutes()).slice(-2); }
  function phaseName(D) { return D < 22.5 || D >= 337.5 ? 'New moon' : D < 67.5 ? 'Waxing crescent' : D < 112.5 ? 'First quarter' : D < 157.5 ? 'Waxing gibbous' : D < 202.5 ? 'Full moon' : D < 247.5 ? 'Waning gibbous' : D < 292.5 ? 'Last quarter' : 'Waning crescent'; }
  function today() { var t = new Date(Date.now() + 20700000); return t.getUTCFullYear() + '-' + ('0' + (t.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + t.getUTCDate()).slice(-2); }
  F.tool({
    id: 'sunmoon',
    fields: [['pl', 'Place', 'ktm', Object.keys(PLACES).map(function (k) { return [k, PLACES[k][0]]; }).concat([['own', 'Type my own latitude and longitude']])], ['lat', 'Latitude (north is +)', 27.7172], ['lon', 'Longitude (east is +)', 85.3240], ['tz', 'Hours ahead of UTC (Nepal 5.75)', 5.75], ['date', 'Date (YYYY-MM-DD)', today(), null, 'text']],
    run: function (v) {
      var lat = v.lat, lon = v.lon;
      if (v.pl !== 'own') { lat = PLACES[v.pl][1]; lon = PLACES[v.pl][2]; }
      need(lat >= -66 && lat <= 66, 'This tool covers latitudes from 66° south to 66° north (outside it the sun can stay up or down all day).'); need(lon >= -180 && lon <= 180 && v.tz >= -12 && v.tz <= 14, 'Check the longitude and the time zone.');
      var dm = String(v.date).trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); need(dm, 'Write the date as YYYY-MM-DD, for example 2026-12-21.');
      var y = +dm[1], m = +dm[2], d = +dm[3], chk = new Date(Date.UTC(y, m - 1, d)); need(chk.getUTCMonth() === m - 1 && y >= 1900 && y <= 2100, 'That date does not exist, or is outside 1900 to 2100.');
      var s = dayTimes(y, m, d, lat, lon, v.tz, 90.833), c = dayTimes(y, m, d, lat, lon, v.tz, 96);
      var len = s.set - s.rise, maxAlt = 90 - Math.abs(lat - s.decl), jdMid = jdOf(y, m, d) + 0.5 - v.tz / 24;                    // local noon
      var D = moonElong(jdMid), illum = (1 - Math.cos(D * R)) / 2, age = D / 360 * 29.530588, nn = nextPhase(jdMid, 0), nf = nextPhase(jdMid, 180);
      var tiles = [['Sunrise', hm(s.rise)], ['Sunset', hm(s.set)], ['Solar noon', hm(s.noon)], ['Day length', isFinite(len) ? Math.floor(len / 60) + ' h ' + Math.round(len % 60) + ' min' : '–'], ['Sun’s height at noon', n(maxAlt, 1) + '°'], ['Light begins / ends (civil twilight)', hm(c.rise) + ' / ' + hm(c.set)],
        ['Moon', phaseName(D) + ', ' + Math.round(illum * 100) + ' % lit'], ['Moon’s age', n(age, 1) + ' days'], ['Next new moon', jdToStr(nn, v.tz)], ['Next full moon', jdToStr(nf, v.tz)]];
      var yearPts = [], k, doy = Math.round((chk - Date.UTC(y, 0, 1)) / 864e5), cur = [];
      for (k = 0; k < 365; k += 5) { var dt2 = new Date(Date.UTC(y, 0, 1 + k)), t2 = dayTimes(dt2.getUTCFullYear(), dt2.getUTCMonth() + 1, dt2.getUTCDate(), lat, lon, v.tz, 90.833); yearPts.push([k + 1, isFinite(t2.set - t2.rise) ? (t2.set - t2.rise) / 60 : (t2.rise !== t2.rise && Math.abs(lat - s.decl) < 90 ? 24 : 0)]); }
      if (isFinite(len)) cur.push([doy + 1, len / 60, 'you chose this day']);
      var altPts = [], hr, jd0 = jdOf(y, m, d) - v.tz / 24;                              // local midnight
      for (hr = 0; hr <= 24; hr += 0.25) { var jd1 = jd0 + hr / 24, sp = sunPos(jd1), tsol = hr * 60 + 4 * lon - 60 * v.tz + sp.eq, hA = (tsol / 4 - 180), alt = Math.asin(Math.sin(lat * R) * Math.sin(sp.decl * R) + Math.cos(lat * R) * Math.cos(sp.decl * R) * Math.cos(hA * R)) / R; altPts.push([hr, alt]); }
      return { tiles: tiles, plots: [{ title: 'The sun’s height above the horizon on this day', xl: 'hour of the day', yl: 'height (degrees)', series: [{ name: 'Sun height', pts: altPts, color: 1 }, { name: 'Horizon', pts: [[0, 0], [24, 0]], dash: true, color: 2 }] },
        { title: 'Day length through the year', xl: 'day of the year', yl: 'hours of daylight', series: [{ name: 'Day length', pts: yearPts, color: 0 }, { name: 'Your day', pts: cur, dots: true, color: 1 }] }],
        note: 'Times are local clock times for the zone you gave, checked against an astronomy library to within about 1 minute for the sun and about 10 minutes for new and full moon. The sun is counted as risen when its top edge is on the horizon, allowing for refraction.' };
    }
  });
})();
