/* Reads coordinates typed the way Google Earth accepts them: decimal degrees, degrees-minutes-seconds, or UTM.
 * window.parseCoords(text) returns [latitude, longitude] or null.
 */
window.parseCoords = function (text) {
  var t = String(text).trim().toUpperCase().replace(/[′’]/g, "'").replace(/[″”“]/g, '"').replace(/''/g, '"');
  var u = t.match(/^(\d{1,2})\s*([C-HJ-NP-X])\s+(\d{5,7}(?:\.\d+)?)\s*M?E?[\s,]+(\d{1,8}(?:\.\d+)?)\s*M?N?$/);
  if (u) return utmToLatLon(+u[1], u[2] >= 'N', +u[3], +u[4]);
  if (/[A-DF-MO-RT-VX-Z]/.test(t)) return null;                 /* only N, S, E, W may appear, otherwise it is a place name */
  var parts = t.match(/[NSEW]|-?\d+(?:\.\d+)?/g);
  if (!parts) return null;
  var groups = [], current = { nums: [], dir: '' };
  parts.forEach(function (p) {
    if (/[NSEW]/.test(p)) {
      if (current.nums.length && !current.dir) { current.dir = p; groups.push(current); current = { nums: [], dir: '' }; }
      else { if (current.nums.length) groups.push(current); current = { nums: [], dir: p }; }
    } else current.nums.push(+p);
  });
  if (current.nums.length) groups.push(current);
  if (groups.length === 1) {                                     /* no letters: split the numbers in two halves */
    var n = groups[0].nums;
    if (n.length % 2 || n.length > 6) return null;
    groups = [{ nums: n.slice(0, n.length / 2), dir: '' }, { nums: n.slice(n.length / 2), dir: '' }];
  }
  if (groups.length !== 2) return null;
  var value = groups.map(function (g) {
    if (!g.nums.length || g.nums.length > 3) return NaN;
    var v = Math.abs(g.nums[0]) + (g.nums[1] || 0) / 60 + (g.nums[2] || 0) / 3600;
    return g.nums[0] < 0 || g.dir === 'S' || g.dir === 'W' ? -v : v;
  });
  if (/[EW]/.test(groups[0].dir)) value.reverse();
  var lat = value[0], lon = value[1];
  return isFinite(lat) && isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? [lat, lon] : null;

  function utmToLatLon(zone, north, east, northing) {
    var a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), ep2 = e2 / (1 - e2), k0 = 0.9996, d2r = Math.PI / 180;
    if (zone < 1 || zone > 60) return null;
    var x = east - 500000, y = north ? northing : northing - 1e7;
    var mu = y / k0 / (a * (1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 * e2 * e2 / 256));
    var e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
    var p = mu + (3 * e1 / 2 - 27 * Math.pow(e1, 3) / 32) * Math.sin(2 * mu) + (21 * e1 * e1 / 16 - 55 * Math.pow(e1, 4) / 32) * Math.sin(4 * mu) + (151 * Math.pow(e1, 3) / 96) * Math.sin(6 * mu);
    var c = ep2 * Math.pow(Math.cos(p), 2), t = Math.pow(Math.tan(p), 2), s = 1 - e2 * Math.pow(Math.sin(p), 2);
    var N = a / Math.sqrt(s), R = a * (1 - e2) / Math.pow(s, 1.5), D = x / (N * k0);
    var lat = p - N * Math.tan(p) / R * (D * D / 2 - (5 + 3 * t + 10 * c - 4 * c * c - 9 * ep2) * Math.pow(D, 4) / 24 + (61 + 90 * t + 298 * c + 45 * t * t - 252 * ep2 - 3 * c * c) * Math.pow(D, 6) / 720);
    var lon = (D - (1 + 2 * t + c) * Math.pow(D, 3) / 6 + (5 - 2 * c + 28 * t - 3 * c * c + 8 * ep2 + 24 * t * t) * Math.pow(D, 5) / 120) / Math.cos(p);
    return [lat / d2r, zone * 6 - 183 + lon / d2r];
  }
};
