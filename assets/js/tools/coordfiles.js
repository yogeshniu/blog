/* The file tab: move survey points between Civil 3D, GIS and Google Earth. Drawn by coordconv.js. */
window.COORD_FILES = function (root) {
  var need = F.need, n = F.n;
  var SYS = [['ll', 'Latitude and longitude (WGS84)'], ['u44', 'UTM zone 44N'], ['u45', 'UTM zone 45N'], ['m81', 'Nepal MUTM 81°'], ['m84', 'Nepal MUTM 84°'], ['m87', 'Nepal MUTM 87°']];
  var LAYOUT = [['pnezd', 'Name, North, East, Elevation, Description (Civil 3D PNEZD)'], ['penzd', 'Name, East, North, Elevation, Description (PENZD)'], ['nez', 'North, East, Elevation (NEZ, no names)'], ['enz', 'East, North, Elevation (ENZ, no names)']];
  var ORDER = { pnezd: { name: 0, n: 1, e: 2, z: 3, d: 4 }, penzd: { name: 0, e: 1, n: 2, z: 3, d: 4 }, nez: { n: 0, e: 1, z: 2 }, enz: { e: 0, n: 1, z: 2 } };
  function forward(sys, lat, lon) { return sys === 'll' ? { e: lon, n: lat } : sys.charAt(0) === 'u' ? GEO.utm(lat, lon, +sys.slice(1)) : GEO.mutm(lat, lon, +sys.slice(1)); }
  /* grid to latitude and longitude, by correcting a guess until the forward formula agrees */
  function inverse(sys, e, nn) {
    var lon0 = sys.charAt(0) === 'u' ? +sys.slice(1) * 6 - 183 : +sys.slice(1), lat = nn / 110700, lon = lon0, i, p;
    for (i = 0; i < 40; i++) {
      p = forward(sys, lat, lon); need(p, 'A point is outside Nepal for MUTM: check the system and that East and North are not swapped.');
      var de = e - p.e, dn = nn - p.n;
      if (Math.abs(de) < 0.0005 && Math.abs(dn) < 0.0005) return [lat, lon];
      lat += dn / 110900; lon += de / (111320 * Math.cos(lat * Math.PI / 180));
    }
    throw new Error('A point could not be converted: check the coordinates and the coordinate system.');
  }
  function x(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clean(s) { return String(s || '').replace(/[\r\n]+/g, ' ').trim(); }
  /* pasted Google Earth KML or GeoJSON becomes a list of features of latitude, longitude, height */
  function fromFile(text) {
    var out = [], t = text.trim();
    function pushLine(name, type, pts, desc) { if (pts.length) out.push({ name: name, type: type, pts: pts, desc: desc || '' }); }
    if (t.charAt(0) === '{') {
      var j; try { j = JSON.parse(t); } catch (e) { throw new Error('This looks like GeoJSON but it could not be read: ' + e.message); }
      var fs = j.type === 'FeatureCollection' ? j.features : j.type === 'Feature' ? [j] : [{ type: 'Feature', geometry: j, properties: {} }];
      fs.forEach(function (f, i) {
        var g = f.geometry || {}, pr = f.properties || {}, nm = clean(pr.name || pr.Name || pr.id || 'F' + (i + 1)), c = g.coordinates || [];
        function ll(q) { return [Number(q[1]), Number(q[0]), Number(q[2] || 0)]; }
        if (g.type === 'Point') pushLine(nm, 'Point', [ll(c)], pr.description);
        else if (g.type === 'MultiPoint') c.forEach(function (q, k) { pushLine(nm + '-' + (k + 1), 'Point', [ll(q)], pr.description); });
        else if (g.type === 'LineString') pushLine(nm, 'LineString', c.map(ll), pr.description);
        else if (g.type === 'Polygon') pushLine(nm, 'Polygon', c[0].map(ll).slice(0, -1), pr.description);
      });
    } else {
      var d = new DOMParser().parseFromString(t, 'application/xml');
      need(!d.querySelector('parsererror'), 'This looks like KML but it could not be read.');
      Array.prototype.forEach.call(d.getElementsByTagName('Placemark'), function (pm, i) {
        var nm = clean((pm.getElementsByTagName('name')[0] || {}).textContent) || 'P' + (i + 1), ds = clean((pm.getElementsByTagName('description')[0] || {}).textContent);
        [['Point', 'Point'], ['LineString', 'LineString'], ['LinearRing', 'Polygon']].forEach(function (g) {
          Array.prototype.forEach.call(pm.getElementsByTagName(g[0]), function (el) {
            if (g[0] === 'LinearRing' && el.parentNode.parentNode.parentNode !== pm && el.parentNode.parentNode !== pm) { /* inner rings are skipped below */ }
            var c = (el.getElementsByTagName('coordinates')[0] || {}).textContent || '';
            var pts = c.trim().split(/\s+/).filter(Boolean).map(function (q) { var a = q.split(',').map(Number); return [a[1], a[0], a[2] || 0]; });
            if (g[0] === 'LinearRing') { if (el.parentNode.tagName !== 'outerBoundaryIs') return; pts = pts.slice(0, -1); }
            pts.forEach(function (q) { need(isFinite(q[0]) && isFinite(q[1]), 'A KML coordinate could not be read.'); });
            pushLine(nm, g[1], pts, ds);
          });
        });
      });
    }
    need(out.length, 'No points or lines were found in the pasted file.');
    return out;
  }
  F.tool({ root: root, id: 'coordinate-batch',
    fields: [['from', 'Coordinate system of your points', 'm84', SYS], ['lay', 'Column order of your points', 'pnezd', LAYOUT], ['to', 'Grid for the Civil 3D and DXF files', 'm84', SYS.slice(1)], ['join', 'Also draw the points as', 'none', [['none', 'Points only'], ['line', 'One line through them'], ['poly', 'One closed area']]]],
    table: { label: 'Your points, or paste a Google Earth KML or a GeoJSON file here', help: 'Civil 3D: export from Points, Export Points as PNEZD, comma or space delimited. For latitude and longitude, North means latitude and East means longitude.', example: 'P1, 3064200.000, 629500.000, 1335.2, BM\nP2, 3064410.000, 629780.000, 1342.0, TREE\nP3, 3064150.000, 630050.000, 1318.5, CORNER\nP4, 3063980.000, 629720.000, 1325.8, CORNER' },
    run: function (v, rows, raw) {
      var text = String(raw.data || ''), feats = [], i;
      if (/^\s*(<|\{)/.test(text)) feats = fromFile(text);
      else {
        need(rows.length >= 1, 'Enter at least one point, or paste a KML or GeoJSON file.'); need(rows.length <= 20000, 'Please convert up to 20,000 points at a time.');
        var o = ORDER[v.lay], lines = text.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== '#'; });
        rows.forEach(function (r, k) {
          var a = F.number(r[o.e], 'the East value in line ' + (k + 1)), b = F.number(r[o.n], 'the North value in line ' + (k + 1)), z = o.z !== undefined && r[o.z] ? F.number(r[o.z], 'the elevation in line ' + (k + 1)) : 0, ll;
          var spaced = !/[,;\t]/.test(lines[k] || ''), desc = o.d !== undefined ? (spaced ? r.slice(o.d).join(' ') : r[o.d] || '') : '';
          if (v.from === 'll') { need(Math.abs(b) <= 90 && Math.abs(a) <= 180, 'Line ' + (k + 1) + ': latitude must be within 90 and longitude within 180. Is North and East the right way round?'); ll = [b, a]; }
          else ll = inverse(v.from, a, b);
          feats.push({ name: o.name !== undefined ? clean(r[o.name]) || 'P' + (k + 1) : 'P' + (k + 1), type: 'Point', pts: [[ll[0], ll[1], z]], desc: clean(desc) });
        });
        if (v.join !== 'none' && feats.length >= (v.join === 'poly' ? 3 : 2)) feats.push({ name: v.join === 'poly' ? 'Area' : 'Line', type: v.join === 'poly' ? 'Polygon' : 'LineString', pts: feats.filter(function (f) { return f.type === 'Point'; }).map(function (f) { return f.pts[0]; }), desc: '', extra: true });
      }
      /* one table row for every vertex */
      var table = [], g, label = SYS.filter(function (s) { return s[0] === v.to; })[0][1], showN = 0;
      feats.forEach(function (f) {
        f.rows = f.pts.map(function (q, k) {
          g = forward(v.to, q[0], q[1]); need(g, 'MUTM covers Nepal only: "' + f.name + '"');
          return { name: f.pts.length > 1 ? f.name + '-' + (k + 1) : f.name, lat: q[0], lon: q[1], z: q[2], e: g.e, n: g.n, d: f.desc };
        });
        if (!f.extra) f.rows.forEach(function (r) { table.push(r); });
      });
      need(table.length, 'Nothing to convert.');
      var head = ['Name', 'Latitude', 'Longitude', 'Easting', 'Northing', 'Elevation', 'Description'];
      var cells = table.map(function (p) { return [p.name, p.lat.toFixed(8), p.lon.toFixed(8), p.e.toFixed(v.to === 'll' ? 8 : 3), p.n.toFixed(v.to === 'll' ? 8 : 3), String(Math.round(p.z * 1000) / 1000), p.d]; });
      var coordKml = function (f) { return f.pts.map(function (q) { return q[1].toFixed(8) + ',' + q[0].toFixed(8) + ',' + q[2]; }).join(' '); };
      var kml = '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document>' + feats.map(function (f) {
        var geo = f.type === 'Point' ? '<Point><coordinates>' + coordKml(f) + '</coordinates></Point>' : f.type === 'LineString' ? '<LineString><tessellate>1</tessellate><coordinates>' + coordKml(f) + '</coordinates></LineString>' : '<Polygon><outerBoundaryIs><LinearRing><coordinates>' + coordKml(f) + ' ' + f.pts[0][1].toFixed(8) + ',' + f.pts[0][0].toFixed(8) + ',' + f.pts[0][2] + '</coordinates></LinearRing></outerBoundaryIs></Polygon>';
        return '<Placemark><name>' + x(f.name) + '</name>' + (f.desc ? '<description>' + x(f.desc) + '</description>' : '') + geo + '</Placemark>';
      }).join('') + '</Document></kml>';
      var gj = { type: 'FeatureCollection', features: feats.map(function (f) {
        var c = f.pts.map(function (q) { return [Number(q[1].toFixed(8)), Number(q[0].toFixed(8)), q[2]]; });
        return { type: 'Feature', properties: { name: f.name, description: f.desc }, geometry: f.type === 'Point' ? { type: 'Point', coordinates: c[0] } : f.type === 'LineString' ? { type: 'LineString', coordinates: c } : { type: 'Polygon', coordinates: [c.concat([c[0]])] } };
      }) };
      var gpx = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="yogeshsn.com.np" xmlns="http://www.topografix.com/GPX/1/1">' + table.map(function (p) { return '<wpt lat="' + p.lat.toFixed(8) + '" lon="' + p.lon.toFixed(8) + '"><ele>' + p.z + '</ele><name>' + x(p.name) + '</name>' + (p.d ? '<desc>' + x(p.d) + '</desc>' : '') + '</wpt>'; }).join('') + '</gpx>';
      var pnezd = table.map(function (p) { return [p.name.replace(/,/g, ' '), p.n.toFixed(v.to === 'll' ? 8 : 3), p.e.toFixed(v.to === 'll' ? 8 : 3), Math.round(p.z * 1000) / 1000, p.d.replace(/,/g, ' ')].join(','); }).join('\r\n') + '\r\n';
      var dxf = ['0', 'SECTION', '2', 'ENTITIES'];
      feats.forEach(function (f) {
        if (f.type === 'Point') f.rows.forEach(function (p) { dxf.push('0', 'POINT', '8', 'POINTS', '10', p.e.toFixed(4), '20', p.n.toFixed(4), '30', String(p.z), '0', 'TEXT', '8', 'NAMES', '10', (p.e + 1).toFixed(4), '20', (p.n + 1).toFixed(4), '30', String(p.z), '40', '2', '1', p.name); });
        else { dxf.push('0', 'POLYLINE', '8', 'LINES', '66', '1', '70', f.type === 'Polygon' ? '1' : '0'); f.rows.forEach(function (p) { dxf.push('0', 'VERTEX', '8', 'LINES', '10', p.e.toFixed(4), '20', p.n.toFixed(4), '30', String(p.z)); }); dxf.push('0', 'SEQEND', '8', 'LINES'); }
      });
      dxf.push('0', 'ENDSEC', '0', 'EOF');
      var firstE = table[0];
      return { tiles: [['Points', String(table.length)], ['Lines and areas', String(feats.filter(function (f) { return f.type !== 'Point'; }).length)], ['Grid in the Civil 3D and DXF files', label], ['First point', firstE.name + ': ' + (v.to === 'll' ? firstE.lat.toFixed(6) + ', ' + firstE.lon.toFixed(6) : firstE.e.toFixed(2) + ' E, ' + firstE.n.toFixed(2) + ' N')]],
        table: { head: head, rows: cells },
        files: [{ name: 'points.kml', text: kml, type: 'application/vnd.google-earth.kml+xml' }, { name: 'points.geojson', text: JSON.stringify(gj, null, 1), type: 'application/geo+json' }, { name: 'civil3d_PNEZD.txt', text: pnezd, type: 'text/plain' }, { name: 'points.dxf', text: dxf.join('\r\n') + '\r\n', type: 'application/dxf' }, { name: 'points.csv', text: F.csv(head, cells) }, { name: 'points.gpx', text: gpx, type: 'application/gpx+xml' }],
        plots: [{ title: 'Where the points are', xl: v.to === 'll' ? 'longitude' : 'easting (m)', yl: v.to === 'll' ? 'latitude' : 'northing (m)', equal: v.to !== 'e', series: feats.filter(function (f) { return f.type !== 'Point'; }).map(function (f) { return { name: f.name, color: 2, pts: f.rows.map(function (p) { return [p.e, p.n]; }).concat(f.type === 'Polygon' ? [[f.rows[0].e, f.rows[0].n]] : []) }; }).concat([{ name: 'Points', dots: true, pts: table.slice(0, 300).map(function (p) { return [p.e, p.n, table.length <= 25 ? p.name : '']; }) }]) }],
        note: 'Civil 3D to GIS and Google Earth: choose the drawing’s coordinate system as the first setting, then open points.kml in Google Earth or drag points.geojson into QGIS or ArcGIS (both are latitude and longitude, EPSG:4326). Google Earth or GIS to Civil 3D: paste the KML or GeoJSON, pick the grid you want, then import civil3d_PNEZD.txt (Points, Import Points, PNEZD comma delimited) or insert points.dxf. A drawing with local, unreferenced coordinates cannot be placed on the map. For UTM, QGIS codes are EPSG:32644 and EPSG:32645. MUTM uses the Everest 1830 ellipsoid with the published WGS84 shift (EPSG 6208): fine for planning, but use the Survey Department’s own parameters for cadastral or control work.' };
    } });
};
