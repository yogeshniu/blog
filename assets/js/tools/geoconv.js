/* Coordinate formats, distances, areas and file formats for the Map tool. Pure functions, window.GEO.
 * Points are [latitude, longitude, height?] on WGS84.
 */
(function () {
  var R = Math.PI / 180;

  /* transverse Mercator on any ellipsoid */
  function tm(lat, lon, a, f, lon0, k0, fe) {
    var e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = lat * R, l = (lon - lon0) * R;
    var N = a / Math.sqrt(1 - e2 * Math.sin(p) * Math.sin(p)), t = Math.tan(p) * Math.tan(p), c = ep2 * Math.cos(p) * Math.cos(p), A = Math.cos(p) * l;
    var M = a * ((1 - e2 / 4 - 3 * e2 * e2 / 64 - 5 * e2 * e2 * e2 / 256) * p - (3 * e2 / 8 + 3 * e2 * e2 / 32 + 45 * e2 * e2 * e2 / 1024) * Math.sin(2 * p) +
      (15 * e2 * e2 / 256 + 45 * e2 * e2 * e2 / 1024) * Math.sin(4 * p) - (35 * e2 * e2 * e2 / 3072) * Math.sin(6 * p));
    var x = k0 * N * (A + (1 - t + c) * Math.pow(A, 3) / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep2) * Math.pow(A, 5) / 120) + fe;
    var y = k0 * (M + N * Math.tan(p) * (A * A / 2 + (5 - t + 9 * c + 4 * c * c) * Math.pow(A, 4) / 24 + (61 - 58 * t + t * t + 600 * c - 330 * ep2) * Math.pow(A, 6) / 720));
    return { e: x, n: y };
  }

  function utm(lat, lon, zone) {
    zone = zone || Math.floor((lon + 180) / 6) + 1;
    var p = tm(lat, lon, 6378137, 1 / 298.257223563, zone * 6 - 183, 0.9996, 500000);
    return { zone: zone, hemi: lat < 0 ? 'S' : 'N', e: p.e, n: p.n < 0 ? p.n + 1e7 : p.n };
  }

  /* Nepal MUTM: Everest 1830 (1937) ellipsoid on the Nagarkot datum (shift from WGS84: EPSG 6208), 3-degree zones at 81, 84, 87 E */
  function mutm(lat, lon, central) {
    if (lat < 26 || lat > 31 || lon < 79.5 || lon > 88.5) return null;
    central = central || (lon < 82.5 ? 81 : lon < 85.5 ? 84 : 87);
    var a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), p = lat * R, l = lon * R;
    var N = a / Math.sqrt(1 - e2 * Math.sin(p) * Math.sin(p));
    var X = N * Math.cos(p) * Math.cos(l) - 293.17, Y = N * Math.cos(p) * Math.sin(l) - 726.18, Z = N * (1 - e2) * Math.sin(p) - 245.36;
    var a2 = 6377276.345, f2 = 1 / 300.8017, e22 = f2 * (2 - f2), d = Math.sqrt(X * X + Y * Y), q = Math.atan2(Z, d * (1 - e22)), i, n2;
    for (i = 0; i < 5; i++) { n2 = a2 / Math.sqrt(1 - e22 * Math.sin(q) * Math.sin(q)); q = Math.atan2(Z + e22 * n2 * Math.sin(q), d); }
    var out = tm(q / R, Math.atan2(Y, X) / R, a2, f2, central, 0.9999, 500000);
    return { central: central, e: out.e, n: out.n };
  }

  function dms(value, pos, neg) {
    var v = Math.abs(value), d = Math.floor(v), m = Math.floor((v - d) * 60), s = ((v - d) * 60 - m) * 60;
    if (s > 59.995) { s = 0; m++; }
    if (m === 60) { m = 0; d++; }
    return d + '°' + (m < 10 ? '0' : '') + m + "'" + (s < 10 ? '0' : '') + s.toFixed(2) + '"' + (value >= 0 ? pos : neg);
  }
  function ddm(value, pos, neg) {
    var v = Math.abs(value), d = Math.floor(v);
    return d + '° ' + ((v - d) * 60).toFixed(4) + "' " + (value >= 0 ? pos : neg);
  }
  function mgrs(lat, lon) {
    if (lat < -80 || lat > 84) return null;
    var u = utm(lat, lon), band = 'CDEFGHJKLMNPQRSTUVWX'.charAt(Math.min(19, Math.floor((lat + 80) / 8)));
    var col = ['ABCDEFGH', 'JKLMNPQR', 'STUVWXYZ'][(u.zone - 1) % 3].charAt(Math.floor(u.e / 100000) - 1);
    var rows = 'ABCDEFGHJKLMNPQRSTUV', row = rows.charAt((Math.floor(u.n / 100000) + (u.zone % 2 ? 0 : 5)) % 20);
    function five(v) { return ('0000' + Math.floor(v % 100000)).slice(-5); }
    return u.zone + band + ' ' + col + row + ' ' + five(u.e) + ' ' + five(u.n);
  }
  function plusCode(lat, lon) {
    var A = '23456789CFGHJMPQRVWX', la = Math.min(179.999999, Math.max(0, lat + 90)), lo = ((lon + 180) % 360 + 360) % 360, out = '', size = 20, i;
    for (i = 0; i < 5; i++) {
      var a = Math.floor(la / size), b = Math.floor(lo / size);
      out += A.charAt(a) + A.charAt(b);
      la -= a * size; lo -= b * size; size /= 20;
      if (i === 3) out += '+';
    }
    return out;
  }
  function formats(lat, lon) {
    var u = utm(lat, lon), m = mutm(lat, lon), rows = [
      ['Decimal', lat.toFixed(6) + ', ' + lon.toFixed(6)],
      ['Degrees minutes seconds', dms(lat, 'N', 'S') + ' ' + dms(lon, 'E', 'W')],
      ['Degrees decimal minutes', ddm(lat, 'N', 'S') + ', ' + ddm(lon, 'E', 'W')],
      ['UTM (WGS84)', u.zone + u.hemi + ' ' + u.e.toFixed(1) + ' E ' + u.n.toFixed(1) + ' N']];
    if (m) rows.push(['Nepal MUTM ' + m.central + '°', m.e.toFixed(1) + ' E ' + m.n.toFixed(1) + ' N']);
    var g = mgrs(lat, lon);
    if (g) rows.push(['MGRS', g]);
    rows.push(['Plus code', plusCode(lat, lon)]);
    rows.push(['Web Mercator (EPSG:3857)', (lon * R * 6378137).toFixed(1) + ' X ' + (Math.log(Math.tan(Math.PI / 4 + lat * R / 2)) * 6378137).toFixed(1) + ' Y']);
    return rows;
  }

  function distance(a, b) {
    var dp = (b[0] - a[0]) * R, dl = (b[1] - a[1]) * R;
    var h = Math.pow(Math.sin(dp / 2), 2) + Math.cos(a[0] * R) * Math.cos(b[0] * R) * Math.pow(Math.sin(dl / 2), 2);
    return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function length(pts) {
    var s = 0, i;
    for (i = 1; i < pts.length; i++) s += distance(pts[i - 1], pts[i]);
    return s;
  }
  function bearing(a, b) {
    var y = Math.sin((b[1] - a[1]) * R) * Math.cos(b[0] * R);
    var x = Math.cos(a[0] * R) * Math.sin(b[0] * R) - Math.sin(a[0] * R) * Math.cos(b[0] * R) * Math.cos((b[1] - a[1]) * R);
    return (Math.atan2(y, x) / R + 360) % 360;
  }
  function area(pts) {
    var s = 0, i, a, b;
    for (i = 0; i < pts.length; i++) {
      a = pts[i]; b = pts[(i + 1) % pts.length];
      s += (b[1] - a[1]) * R * (2 + Math.sin(a[0] * R) + Math.sin(b[0] * R));
    }
    return Math.abs(s * 6378137 * 6378137 / 2);
  }
  /* split into larger and smaller land units, e.g. ropani-aana-paisa-daam */
  function split(m2, sizes) {
    var small = sizes[sizes.length - 1], rest = Math.round(m2 / small * 10) / 10, out = [], i, per;
    for (i = 0; i < sizes.length - 1; i++) {
      per = sizes[i] / small;
      out.push(Math.floor(rest / per + 1e-9));
      rest -= out[i] * per;
    }
    out.push(Math.round(rest * 10) / 10);
    return out.join('-');
  }
  function ropani(m2) { return split(m2, [508.737, 31.796, 7.949, 1.987]); }
  function bigha(m2) { return split(m2, [6772.63, 338.63, 16.93]); }

  /* ---- files: features are { type: 'point'|'line'|'area', name, note, pts } ---- */
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ring(f) { return f.type === 'area' && f.pts.length > 2 ? f.pts.concat([f.pts[0]]) : f.pts; }

  function kml(list) {
    function c(p) { return p[1].toFixed(7) + ',' + p[0].toFixed(7) + (isFinite(p[2]) ? ',' + p[2] : ''); }
    return '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>' + list.map(function (f) {
      var shape = f.type === 'point' ? '<Point><coordinates>' + c(f.pts[0]) + '</coordinates></Point>'
        : f.type === 'area' && f.pts.length > 2 ? '<Polygon><outerBoundaryIs><LinearRing><coordinates>' + ring(f).map(c).join(' ') + '</coordinates></LinearRing></outerBoundaryIs></Polygon>'
          : '<LineString><coordinates>' + f.pts.map(c).join(' ') + '</coordinates></LineString>';
      return '<Placemark><name>' + esc(f.name) + '</name><description>' + esc(f.note) + '</description>' + shape + '</Placemark>';
    }).join('') + '</Document></kml>';
  }
  function geojson(list) {
    function xy(p) { return isFinite(p[2]) ? [p[1], p[0], p[2]] : [p[1], p[0]]; }
    return JSON.stringify({ type: 'FeatureCollection', features: list.map(function (f) {
      var g = f.type === 'point' ? { type: 'Point', coordinates: xy(f.pts[0]) }
        : f.type === 'area' && f.pts.length > 2 ? { type: 'Polygon', coordinates: [ring(f).map(xy)] } : { type: 'LineString', coordinates: f.pts.map(xy) };
      return { type: 'Feature', properties: { name: f.name, note: f.note || '' }, geometry: g };
    }) });
  }
  function csv(list) {
    var rows = ['feature,type,vertex,latitude,longitude,height_m,utm_zone,utm_e,utm_n,mutm_cm,mutm_e,mutm_n,note'];
    function q(t) { return '"' + String(t || '').replace(/"/g, '""') + '"'; }
    list.forEach(function (f) {
      f.pts.forEach(function (p, i) {
        var u = utm(p[0], p[1]), m = mutm(p[0], p[1]);
        rows.push([q(f.name), f.type, i + 1, p[0].toFixed(7), p[1].toFixed(7), isFinite(p[2]) ? p[2] : '', u.zone + u.hemi, u.e.toFixed(2), u.n.toFixed(2),
          m ? m.central : '', m ? m.e.toFixed(2) : '', m ? m.n.toFixed(2) : '', q(f.note)].join(','));
      });
    });
    return rows.join('\r\n');
  }
  function gpx(list) {
    function pt(tag, p, name) { return '<' + tag + ' lat="' + p[0].toFixed(7) + '" lon="' + p[1].toFixed(7) + '">' + (isFinite(p[2]) ? '<ele>' + p[2] + '</ele>' : '') + (name ? '<name>' + esc(name) + '</name>' : '') + '</' + tag + '>'; }
    return '<?xml version="1.0" encoding="UTF-8"?><gpx version="1.1" creator="yogeshsn.com.np" xmlns="http://www.topografix.com/GPX/1/1">' +
      list.filter(function (f) { return f.type === 'point'; }).map(function (f) { return pt('wpt', f.pts[0], f.name); }).join('') +
      list.filter(function (f) { return f.type !== 'point'; }).map(function (f) {
        return '<trk><name>' + esc(f.name) + '</name><trkseg>' + ring(f).map(function (p) { return pt('trkpt', p); }).join('') + '</trkseg></trk>';
      }).join('') + '</gpx>';
  }
  /* AutoCAD DXF (R12): points and 3D polylines in metres of one UTM zone, with name labels */
  function dxf(list) {
    var zone = list.length ? utm(list[0].pts[0][0], list[0].pts[0][1]).zone : 45, out = ['0', 'SECTION', '2', 'ENTITIES'];
    function xyz(p) { var u = utm(p[0], p[1], zone); return ['10', u.e.toFixed(3), '20', u.n.toFixed(3), '30', (isFinite(p[2]) ? p[2] : 0).toFixed(3)]; }
    function add() { Array.prototype.push.apply(out, arguments); }
    list.forEach(function (f) {
      var layer = f.type.toUpperCase() + 'S';
      if (f.type === 'point') { add('0', 'POINT', '8', layer); out = out.concat(xyz(f.pts[0])); }
      else {
        add('0', 'POLYLINE', '8', layer, '66', '1', '70', f.type === 'area' ? '9' : '8');
        f.pts.forEach(function (p) { add('0', 'VERTEX', '8', layer); out = out.concat(xyz(p)); add('70', '32'); });
        add('0', 'SEQEND', '8', layer);
      }
      add('0', 'TEXT', '8', 'LABELS');
      out = out.concat(xyz(f.pts[0]));
      add('40', '2.5', '1', String(f.name || '').replace(/[\r\n]+/g, ' '));
    });
    add('0', 'ENDSEC', '0', 'EOF');
    return out.join('\r\n');
  }

  /* read KML, GPX, GeoJSON or CSV text into features */
  function parse(text, fileName) {
    var list = [], t = text.replace(/^﻿/, '').trim();
    function push(type, pts, name, note) {
      pts = pts.filter(function (p) { return isFinite(p[0]) && isFinite(p[1]) && Math.abs(p[0]) <= 90 && Math.abs(p[1]) <= 180; });
      if (type === 'area' && pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts = pts.slice(0, -1);
      if (pts.length) list.push({ type: type, name: name || '', note: note || '', pts: pts });
    }
    if (/\.geojson$|\.json$/i.test(fileName) || t.charAt(0) === '{') {
      var data = JSON.parse(t), features = data.type === 'FeatureCollection' ? data.features : data.type === 'Feature' ? [data] : [{ geometry: data, properties: {} }];
      var ll = function (c) { return [+c[1], +c[0], c.length > 2 ? +c[2] : undefined]; };
      features.forEach(function (f) {
        var g = f.geometry || {}, p = f.properties || {}, name = p.name || p.Name || '', note = p.note || p.description || '';
        if (g.type === 'Point') push('point', [ll(g.coordinates)], name, note);
        else if (g.type === 'MultiPoint') g.coordinates.forEach(function (c) { push('point', [ll(c)], name, note); });
        else if (g.type === 'LineString') push('line', g.coordinates.map(ll), name, note);
        else if (g.type === 'MultiLineString') g.coordinates.forEach(function (c) { push('line', c.map(ll), name, note); });
        else if (g.type === 'Polygon') push('area', g.coordinates[0].map(ll), name, note);
        else if (g.type === 'MultiPolygon') g.coordinates.forEach(function (c) { push('area', c[0].map(ll), name, note); });
      });
    } else if (t.charAt(0) === '<') {
      var doc = new DOMParser().parseFromString(t, 'application/xml');
      var text1 = function (node, tag) { var e = node.getElementsByTagName(tag)[0]; return e ? e.textContent.trim() : ''; };
      var coords = function (node) {
        return text1(node, 'coordinates').split(/\s+/).filter(Boolean).map(function (s) { var c = s.split(','); return [+c[1], +c[0], c.length > 2 ? +c[2] : undefined]; });
      };
      Array.prototype.forEach.call(doc.getElementsByTagName('Placemark'), function (pm) {
        var name = text1(pm, 'name'), note = text1(pm, 'description');
        Array.prototype.forEach.call(pm.getElementsByTagName('Point'), function (g) { push('point', coords(g), name, note); });
        Array.prototype.forEach.call(pm.getElementsByTagName('LineString'), function (g) { push('line', coords(g), name, note); });
        Array.prototype.forEach.call(pm.getElementsByTagName('Polygon'), function (g) { push('area', coords(g), name, note); });
      });
      var gp = function (e) { var ele = text1(e, 'ele'); return [+e.getAttribute('lat'), +e.getAttribute('lon'), ele ? +ele : undefined]; };
      Array.prototype.forEach.call(doc.getElementsByTagName('wpt'), function (w) { push('point', [gp(w)], text1(w, 'name')); });
      ['trk', 'rte'].forEach(function (tag) {
        Array.prototype.forEach.call(doc.getElementsByTagName(tag), function (tr) {
          push('line', Array.prototype.map.call(tr.getElementsByTagName(tag === 'trk' ? 'trkpt' : 'rtept'), gp), text1(tr, 'name'));
        });
      });
    } else {
      var lines = t.split(/\r?\n/).filter(Boolean), head = lines[0].toLowerCase().split(/[,;\t]/);
      var col = function (re) { var i; for (i = 0; i < head.length; i++) if (re.test(head[i].replace(/"/g, '').trim())) return i; return -1; };
      var la = col(/^lat/), lo = col(/^(lon|lng)/), nm = col(/^(name|id|feature|point)/), start = 1;
      if (la < 0 || lo < 0) { la = 0; lo = 1; nm = 2; start = 0; }
      lines.slice(start).forEach(function (line, i) {
        var c = line.split(/[,;\t]/).map(function (s) { return s.replace(/^"|"$/g, ''); });
        push('point', [[parseFloat(c[la]), parseFloat(c[lo])]], c[nm] || 'P' + (i + 1));
      });
    }
    return list;
  }

  window.GEO = { utm: utm, mutm: mutm, formats: formats, distance: distance, length: length, bearing: bearing, area: area, ropani: ropani, bigha: bigha,
    kml: kml, geojson: geojson, csv: csv, gpx: gpx, dxf: dxf, parse: parse };
})();
