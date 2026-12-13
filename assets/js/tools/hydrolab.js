/* River and Hydrology Explorer: pick a place on a river and analyse it with open satellite and model data.
 * Flow: GEOGLOWS v2. Rain, snow, climate: ERA5 / forecast through Open-Meteo. River height and width: NASA/CNES SWOT through
 * PO.DAAC Hydrocron. Map layers: NASA GIBS. Reach locations: SWOT River Database (SWORD). Everything runs in the browser.
 * Needs common.js, riverstats.js, hchart.js; loads Leaflet from a CDN.
 */
(function () {
  var T = window.T, RS = window.RS, chart = window.HChart, fmt = chart.fmt, root = T.root;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var PLACES = [['Karnali at Chisapani', 28.6435, 81.2850], ['Narayani at Devghat', 27.7430, 84.4290], ['Sapta Koshi at Chatara', 26.8660, 87.1560],
    ['Mahakali near Tanakpur', 29.0750, 80.1230], ['Arun near Tumlingtar', 27.2552, 87.2051], ['West Rapti at Kusum', 28.0040, 82.0850],
    ['Bagmati near Karmaiya', 27.1300, 85.4800]];
  var PERIODS = [2, 5, 10, 25, 50, 100, 1000, 10000];
  var here = T.store.get('hydrolab-place', { name: PLACES[0][0], lat: PLACES[0][1], lon: PLACES[0][2] });
  var cache = {}, tab = 'flow', token = 0, reaches = [], reachesLoaded = false, reachesReady, map, marker;

  function $(id) { return document.getElementById(id); }
  function day(offset) { return new Date(Date.now() + offset * 86400000).toISOString().slice(0, 10); }

  root.innerHTML =
    '<form class="hl-bar" id="hl-find"><select class="tinput" id="hl-place" aria-label="Choose a river site"><option value="">River sites in Nepal…</option>' +
    PLACES.map(function (p, i) { return '<option value="' + i + '">' + p[0] + '</option>'; }).join('') + '</select>' +
    '<input class="tinput" id="hl-q" placeholder="Place, or lat, lon (27.7895, 85.8995)" aria-label="Search a place or enter coordinates"><button class="tbtn" type="submit">Search</button></form>' +
    '<div class="hl-bar"><label>Satellite layer <select class="tinput" id="hl-layer"><option value="">None</option>' +
    '<option value="flood">Flood water (VIIRS, 2 days)</option><option value="water">Surface water (Sentinel-1)</option><option value="snow">Snow cover (VIIRS)</option>' +
    '<option value="rain">Rainfall rate (GPM IMERG)</option><option value="soil">Soil moisture (SMAP)</option><option value="photo">True colour picture</option></select></label>' +
    '<label>Date <input class="tinput" type="date" id="hl-date" value="' + day(-3) + '" max="' + day(0) + '"></label></div>' +
    '<div id="hl-map" class="map-box hl-map" role="application" aria-label="Map. Tap a river to analyse it."></div>' +
    '<p class="thint" id="hl-key"></p>' +
    '<div class="tcard" id="hl-site"></div>' +
    '<div class="hl-tabs" role="group" aria-label="Analysis">' +
    [['flow', 'River flow'], ['flood', 'Flood'], ['live', 'Live watch (Nepal)'], ['rain', 'Rain & climate'], ['snow', 'Snow'], ['swot', 'SWOT satellite'], ['shed', 'Watershed'], ['plan', 'Hydropower & storage']].map(function (t) {
      return '<button class="tbtn" type="button" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div><div class="hl-bar"><label>Flow record<select class="tinput" id="hl-from"><option value="19900101">1990 to now (faster)</option>' +
    '<option value="19400101">1940 to now (long term)</option></select></label><button class="tbtn" type="button" id="hl-print">Print / save as PDF</button></div>' +
    '<div id="hl-out" aria-live="polite"></div>';

  /* ---- data ---- */
  function json(url) {
    function ask() { return fetch(url).then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('The data service answered ' + r.status + '.')); }); }
    return ask().catch(function () { return new Promise(function (done) { setTimeout(done, 2500); }).then(ask); });
  }
  function once(key, make) {
    if (!cache[key]) cache[key] = make().catch(function (e) { delete cache[key]; throw e; });
    return cache[key];
  }
  function key() { return here.lat.toFixed(4) + ',' + here.lon.toFixed(4); }
  var GEO = 'https://geoglows.ecmwf.int/api/v2/';
  /* The model river nearest a point: the one with the largest upstream area among the mapped lines close by.
     The preset sites are stored, so they work even when the map service does not. */
  var KNOWN = { '28.6435,81.2850': [441259411, 48469], '27.7430,84.4290': [441226428, 33476], '26.8660,87.1560': [441137026, 57158],
    '29.0750,80.1230': [441171330, 16286], '27.2552,87.2051': [441236081, 30073], '28.0040,82.0850': [441201648, 5658], '27.1300,85.4800': [441066837, 2958] };
  var LINES = 'https://livefeeds3.arcgis.com/arcgis/rest/services/GEOGLOWS/GlobalWaterModel_Medium/MapServer/0/query';
  function river() {
    var k = key(), lat = here.lat, lon = here.lon;
    function near(d) {
      return json(LINES + '?geometry=' + [lon - d, lat - d, lon + d, lat + d].join(',') + '&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects' +
        '&where=' + encodeURIComponent('comid IS NOT NULL AND upstreamarea IS NOT NULL') + '&outFields=comid,upstreamarea&orderByFields=' + encodeURIComponent('upstreamarea DESC') +
        '&returnGeometry=false&resultRecordCount=1&f=json').then(function (r) {
          if (r.error) throw new Error('The river map service is not answering. Try again in a minute.');
          var f = (r.features || [])[0];
          return f ? { id: +f.attributes.comid, area: f.attributes.upstreamarea / 1e6 } : null;
        });
    }
    return once('id' + k, function () {
      if (KNOWN[k]) return Promise.resolve({ id: KNOWN[k][0], area: KNOWN[k][1] });
      /* look about 1.5 km around the point, then about 5 km */
      return near(0.015).then(function (best) { return best || near(0.05); }).then(function (best) {
        if (!best) throw new Error('No river near this point. Tap closer to a river.');
        return best;
      });
    });
  }
  function riverId() { return river().then(function (r) { return r.id; }); }
  /* keep long downloads in the browser for a week, so a second visit is instant */
  function kept(url, ttl) {
    if (!window.caches) return json(url);
    var tag = url + '&t=' + Math.floor(Date.now() / (ttl || 6048e5));
    return window.caches.open('hydrolab').then(function (store) {
      return store.match(tag).then(function (hit) {
        if (hit) return hit.json();
        return json(url).then(function (d) { store.put(tag, new Response(JSON.stringify(d))).catch(function () {}); return d; });
      });
    }).catch(function () { return json(url); });
  }
  /* The preset rivers come with a ready-made copy of their 1990-to-now record (data/geoglows), so their first view
     does not wait for the model service, which needs about 15 seconds for a river it has not read recently. The live
     record is fetched in the background and replaces the copy if it has more days. */
  var STORED = {};
  Object.keys(KNOWN).forEach(function (k) { STORED[KNOWN[k][0]] = true; });
  function storedRecord(id) {
    return fetch('/data/geoglows/' + id + '.json').then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('no copy')); }).then(function (d) {
      var t0 = Date.UTC(+d.start.slice(0, 4), +d.start.slice(5, 7) - 1, +d.start.slice(8, 10));
      return { id: id, dates: d.values.map(function (v, i) { return new Date(t0 + i * 864e5).toISOString().slice(0, 10); }), values: d.values };
    });
  }
  function history() {
    var from = $('hl-from').value, k = key() + from;
    return once('q' + k, function () {
      return riverId().then(function (id) {
        function live() {
          return kept(GEO + 'retrospectivedaily/' + id + '?format=json&start_date=' + from).then(function (d) {
            return { id: id, dates: d.datetime.map(function (s) { return s.slice(0, 10); }), values: d[String(id)] };
          });
        }
        if (from !== '19900101' || !STORED[id]) return live();
        return storedRecord(id).then(function (copy) {
          live().then(function (fresh) {
            if (fresh.values.length <= copy.values.length) return;
            cache['q' + k] = Promise.resolve(fresh);
            if (key() + $('hl-from').value === k && (tab === 'flow' || tab === 'flood')) show();
          }).catch(function () { /* the copy is good enough */ });
          return copy;
        }, live);
      });
    });
  }
  function forecast() {
    var k = key();
    /* today's model run is sometimes unreadable on the server: fall back to the run of an earlier day */
    return once('f' + k, function () {
      return riverId().then(function (id) {
        function runFrom(back) {
          var url = GEO + 'forecaststats/' + id + '?format=json' + (back ? '&date=' + day(-back).replace(/-/g, '') : '');
          return kept(url, 3 * 36e5).catch(function (e) {
            if (back >= 3) throw new Error('The flood forecast service is not answering. The flood frequency in “River flow” still works.');
            return runFrom(back + 1);
          });
        }
        return runFrom(0);
      });
    });
  }
  function climate() {
    var k = key();
    return once('c' + k, function () {
      var end = (new Date().getUTCFullYear() - 1) + '-12-31';
      return json('https://archive-api.open-meteo.com/v1/archive?latitude=' + here.lat + '&longitude=' + here.lon +
        '&start_date=1990-01-01&end_date=' + end + '&daily=precipitation_sum,snowfall_sum,temperature_2m_mean,et0_fao_evapotranspiration&timezone=auto').then(function (d) { return d.daily; });
    });
  }
  function weather() {
    var k = key();
    return once('w' + k, function () {
      return json('https://api.open-meteo.com/v1/forecast?latitude=' + here.lat + '&longitude=' + here.lon +
        '&daily=precipitation_sum,snowfall_sum,temperature_2m_max,temperature_2m_min&past_days=30&forecast_days=10&timezone=auto').then(function (d) { return d.daily; });
    });
  }
  /* names the satellite river database gets wrong */
  var RENAMED = { '45244500251': 'Karnali', '45244500261': 'Karnali' };
  /* The reach to show for a point: at a confluence several are close, so take the widest within 1 km,
     otherwise the nearest within 5 km. Distance is measured to the river line, not only to its vertices. */
  function nearestReach() {
    var c = Math.cos(here.lat * Math.PI / 180), close = null, best = null, bestD = Infinity;
    function distance(line) {
      var d = Infinity, i, a, b, dx, dy, t;
      for (i = 0; i < line.length; i++) {
        a = [(line[i][1] - here.lon) * 111 * c, (line[i][0] - here.lat) * 111];
        b = i + 1 < line.length ? [(line[i + 1][1] - here.lon) * 111 * c, (line[i + 1][0] - here.lat) * 111] : a;
        dx = b[0] - a[0]; dy = b[1] - a[1];
        t = Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / (dx * dx + dy * dy || 1e-12)));
        d = Math.min(d, Math.sqrt(Math.pow(a[0] + t * dx, 2) + Math.pow(a[1] + t * dy, 2)));
      }
      return d;
    }
    reaches.forEach(function (r) {
      var d = distance(r[4]);
      if (d < bestD) { bestD = d; best = r; }
      if (d < 1 && (!close || r[2] > close[2])) close = r;
    });
    var pick = close || (bestD < 5 ? best : null);
    return pick ? { id: pick[0], name: RENAMED[pick[0]] || pick[1], width: pick[2], area: pick[3], level: pick[5] } : null;
  }
  function swot(id) {
    return once('s' + id, function () {
      return json('https://soto.podaac.earthdatacloud.nasa.gov/hydrocron/v1/timeseries?feature=Reach&feature_id=' + id +
        '&start_time=2023-07-01T00:00:00Z&end_time=' + day(0) + 'T00:00:00Z&output=csv&collection_name=SWOT_L2_HR_RiverSP_D&fields=reach_id,time_str,wse,width,slope,reach_q')
        /* the service answers 400 for a reach it has no readings of */
        .catch(function (e) { if (/ 400/.test(e.message)) return { results: { csv: 'none' } }; throw e; })
        .then(function (d) {
          return d.results.csv.trim().split('\n').slice(1).map(function (line) {
            var p = line.split(',');
            return { time: p[1], wse: +p[2], width: +p[3], slope: +p[4], quality: +p[5] };
          }).filter(function (r) { return r.time !== 'no_data' && r.wse > -1e6 && r.width > -1e6 && r.quality < 3; })
            .sort(function (a, b) { return a.time < b.time ? -1 : 1; });
        });
    });
  }

  /* ---- page pieces ---- */
  function tiles(list) {
    return '<div class="hl-tiles">' + list.map(function (t) { return '<div><span>' + t[0] + '</span><b>' + t[1] + '</b>' + (t[2] ? '<small>' + t[2] + '</small>' : '') + '</div>'; }).join('') + '</div>';
  }
  function card(title, id, extra) { return '<div class="tcard"><h2>' + title + '</h2>' + (extra || '') + '<div id="' + id + '"></div></div>'; }
  function table(head, rows) {
    return '<div class="hl-scroll"><table><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function source(text) { return '<p class="thint">' + text + '</p>'; }
  function download(name, lines) {
    var url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/csv' })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function trendText(t, unit) {
    if (!t) return '–';
    return (t.slope >= 0 ? '+' : '') + fmt(t.slope * 10) + ' ' + unit + ' per decade' + (t.significant ? '' : ' (not significant)');
  }
  function floodLevels(h) {
    var years = RS.years(h), peaks = years.map(function (y) { return Math.max.apply(null, y.values); });
    var g = RS.gumbel(peaks), lp = RS.logPearson(peaks);
    return { gumbel: g, years: years, list: PERIODS.map(function (T) { return { T: T, q: g.value(T), lp: lp.value(T) }; }) };
  }

  /* ---- watershed (Global Watersheds service) ---- */
  var shedLayers = null;
  function lengthKm(coords) {
    var s = 0, i, a, b, dx, dy;
    for (i = 1; i < coords.length; i++) {
      a = coords[i - 1]; b = coords[i];
      dy = (b[1] - a[1]) * 111.2; dx = (b[0] - a[0]) * 111.2 * Math.cos((a[1] + b[1]) * Math.PI / 360);
      s += Math.sqrt(dx * dx + dy * dy);
    }
    return s;
  }
  function polygons(shape) { return shape.type === 'Polygon' ? [shape.coordinates] : shape.coordinates; }
  function ringArea(ring) {
    var s = 0, r = Math.PI / 180, i, a, b;
    for (i = 0; i < ring.length - 1; i++) {
      a = ring[i]; b = ring[i + 1];
      s += (b[0] - a[0]) * r * (2 + Math.sin(a[1] * r) + Math.sin(b[1] * r));
    }
    return Math.abs(s * 6378.137 * 6378.137 / 2);
  }
  function watershed() {
    var k = key(), q = '?lat=' + here.lat + '&lng=' + here.lon + '&precision=low', API = 'https://mghydro.com/app/';
    return once('ws' + k, function () {
      return Promise.all([json(API + 'watershed_api' + q), json(API + 'upstream_rivers_api' + q).catch(function () { return { features: [] }; }),
        json(API + 'flowpath_api' + q).catch(function () { return { features: [] }; })]).then(function (r) {
          if (!r[0].features || !r[0].features.length) throw new Error('No watershed could be drawn from this point.');
          var shape = r[0].features[0].geometry, area = 0, riverKm = 0, order = 0, pathKm = 0;
          polygons(shape).forEach(function (p) { area += ringArea(p[0]); });
          /* the river piece holding the point can run on downstream of it: keep only what lies inside the catchment */
          r[1].features = r[1].features.map(function (f) {
            var inner = f.geometry.coordinates.filter(function (c) { return polygons(shape).some(function (p) { return within(p[0], c[0], c[1]); }); });
            return { type: 'Feature', properties: f.properties, geometry: { type: 'LineString', coordinates: inner } };
          }).filter(function (f) { return f.geometry.coordinates.length > 1; });
          r[1].features.forEach(function (f) { riverKm += lengthKm(f.geometry.coordinates); order = Math.max(order, f.properties.sorder || 0); });
          r[2].features.forEach(function (f) { pathKm += lengthKm(f.geometry.coordinates); });
          return { shape: shape, rivers: r[1], path: r[2], area: area, riverKm: riverKm, order: order, pathKm: pathKm };
        });
    });
  }
  function drawShed(w) {
    if (!map) return;
    var L = window.L;
    if (shedLayers) map.removeLayer(shedLayers);
    shedLayers = L.layerGroup().addTo(map);
    var outline = L.geoJSON(w.shape, { interactive: false, style: { color: '#b3122e', weight: 2, fillOpacity: 0.08 } }).addTo(shedLayers);
    L.geoJSON(w.rivers, { interactive: false, style: function (f) { return { color: '#1769c9', weight: Math.max(1, (f.properties.sorder || 2) - 1) }; } }).addTo(shedLayers);
    L.geoJSON(w.path, { interactive: false, style: { color: '#eb6834', weight: 3 } }).addTo(shedLayers);
    map.fitBounds(outline.getBounds(), { padding: [20, 20] });
    marker.bringToFront();
  }
  function save(name, type, text) {
    var url = URL.createObjectURL(new Blob([text], { type: type })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function kml(w) {
    function line(c) { return c.map(function (p) { return p[0] + ',' + p[1]; }).join(' '); }
    var body = polygons(w.shape).map(function (p) { return '<Placemark><name>Watershed</name><Polygon><outerBoundaryIs><LinearRing><coordinates>' + line(p[0]) + '</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark>'; }).join('') +
      w.rivers.features.concat(w.path.features).map(function (f) { return '<Placemark><LineString><coordinates>' + line(f.geometry.coordinates) + '</coordinates></LineString></Placemark>'; }).join('');
    return '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document>' + body + '</Document></kml>';
  }

  /* points spread evenly inside the watershed */
  function inside(shape, count) {
    function within(ring, x, y) {
      var hit = false, i, j;
      for (i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        if ((ring[i][1] > y) !== (ring[j][1] > y) && x < (ring[j][0] - ring[i][0]) * (y - ring[i][1]) / (ring[j][1] - ring[i][1]) + ring[i][0]) hit = !hit;
      }
      return hit;
    }
    var polys = polygons(shape), xs = [], ys = [];
    polys.forEach(function (p) { p[0].forEach(function (c) { xs.push(c[0]); ys.push(c[1]); }); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    var step = Math.sqrt((x1 - x0) * (y1 - y0) / count / 1.6) || 0.001, out = [], x, y;
    for (y = y0 + step / 2; y < y1; y += step) for (x = x0 + step / 2; x < x1; x += step) {
      if (polys.some(function (p) { return within(p[0], x, y); })) out.push([y, x]);
    }
    return out;
  }
  function coords(points) {
    return 'latitude=' + points.map(function (p) { return p[0].toFixed(4); }).join(',') + '&longitude=' + points.map(function (p) { return p[1].toFixed(4); }).join(',');
  }
  function analyse(w, button) {
    var box = $('hl-catch'), asked = key();
    button.disabled = true;
    box.innerHTML = '<div class="tcard"><p>⏳ Sampling elevation and ten years of rain across the catchment…</p></div>';
    var points = inside(w.shape, 260), groups = [], i;
    for (i = 0; i < points.length && groups.length < 4; i += 100) groups.push(points.slice(i, i + 100));
    var wide = inside(w.shape, 9).slice(0, 12);
    if (!wide.length) wide = points.slice(0, 1);
    var year = new Date().getUTCFullYear() - 1;
    Promise.all([
      Promise.all(groups.map(function (g) { return json('https://api.open-meteo.com/v1/elevation?' + coords(g)); })),
      json('https://archive-api.open-meteo.com/v1/archive?' + coords(wide) + '&start_date=' + (year - 9) + '-01-01&end_date=' + year + '-12-31&daily=precipitation_sum&timezone=GMT').catch(function () { return null; }),
      history().catch(function () { return null; })
    ]).then(function (r) {
      if (asked !== key()) return;
      var z = [];
      r[0].forEach(function (d) { z = z.concat(d.elevation); });
      z = z.filter(function (v) { return v !== null && isFinite(v); }).sort(function (a, b) { return a - b; });
      if (!z.length) throw new Error('No elevation data.');
      var places = r[1] ? (Array.isArray(r[1]) ? r[1] : [r[1]]) : [], months = [], m;
      var per = places.map(function (p) { return RS.monthly({ dates: p.daily.time, values: p.daily.precipitation_sum }, true); });
      for (m = 0; m < 12; m++) months.push(RS.mean(per.map(function (p) { return p[m]; })));
      var rain = places.length ? RS.sum(months) : null, h = r[2], runoff = h ? RS.mean(h.values) * 31557600 / (w.area * 1e6) * 1000 : null;
      function above(level) { return (z.filter(function (v) { return v >= level; }).length / z.length * 100).toFixed(0) + '%'; }
      var low = Math.floor(z[0] / 500) * 500, bands = [], labels = [];
      for (m = low; m <= z[z.length - 1]; m += 500) {
        labels.push(String(m));
        bands.push(z.filter(function (v) { return v >= m && v < m + 500; }).length / z.length * 100);
      }
      box.innerHTML = tiles([['Elevation', fmt(z[0]) + ' – ' + fmt(z[z.length - 1]) + ' m', 'median ' + fmt(z[Math.floor(z.length / 2)]) + ' m'],
        ['Above 3,000 m', above(3000)], ['Above 5,000 m', above(5000), 'snow and ice zone'], ['Catchment rain', rain === null ? 'not available now' : fmt(rain) + ' mm a year', year - 9 + '–' + year],
        ['Modelled runoff', runoff === null ? '–' : fmt(runoff) + ' mm a year'], ['Runoff ÷ rain', runoff === null || rain === null ? '–' : (runoff / rain).toFixed(2)]]) +
        floodTable(w, z, h) +
        card('Area by elevation band', 'cc1') + (places.length ? card('Catchment rain by month', 'cc2') : '') +
        source('Sampled estimate: ' + z.length + ' elevation points and ' + places.length + ' rain points (ERA5, Open-Meteo). A runoff ratio above 1 means the rain data is too low for these mountains, or glaciers and the flow model add water.');
      chart($('cc1'), { title: 'Hypsometry', x: labels, xFull: labels.map(function (l) { return l + '–' + (+l + 500) + ' m'; }), series: [{ name: 'Area', values: bands, kind: 'bar' }], unit: '% of area', xLabel: 'elevation (m)' });
      if (places.length) chart($('cc2'), { title: 'Monthly catchment rain', x: MONTHS, series: [{ name: 'Rain', values: months, kind: 'bar' }], unit: 'mm' });
      deeper(w, box, z, months, rain, h);
    }).catch(function (e) {
      box.innerHTML = '<div class="tcard"><p>The catchment analysis could not finish. The free data service may be busy; try again in a minute.</p></div>';
    }).then(function () { button.disabled = false; });
  }

  /* ---- live Nepal gauges (DHM data through the BIPAD portal) ---- */
  var BIPAD = 'https://bipadportal.gov.np/api/v1/', gaugeLayer = null, stationCache = null, stationTime = 0;
  function esc(t) { return T.esc(t); }
  function mm(v) { return v === null || v === undefined ? '–' : fmt(v); }
  function number(v) { return v === null || v === undefined || !isFinite(+v) ? null : +v; }
  function stations() {
    if (stationCache && Date.now() - stationTime < 5 * 60000) return stationCache;
    stationTime = Date.now();
    var dayAgo = Date.now() - 86400000;
    function recent(t) { return t && Date.parse(t) > dayAgo; }
    stationCache = Promise.all([json(BIPAD + 'river-stations/?limit=1000'), json(BIPAD + 'rain-stations/?limit=1000')]).then(function (r) {
      return {
        rivers: r[0].results.filter(function (x) { return x.point && recent(x.waterLevelOn); }).map(function (x) {
          var level = number(x.waterLevel), warn = number(x.warningLevel), danger = number(x.dangerLevel), status = String(x.status || '');
          return { name: x.title, lat: x.point.coordinates[1], lon: x.point.coordinates[0], level: level, warn: warn, danger: danger, time: x.waterLevelOn, trend: x.steady || '',
            rank: /DANGER/.test(status) && /ABOVE/.test(status) ? 2 : /ABOVE/.test(status) ? 1 : 0 };
        }),
        rain: r[1].results.filter(function (x) { return x.point && recent(x.measuredOn); }).map(function (x) {
          var by = {};
          (x.averages || []).forEach(function (a) { by[a.interval] = number(a.value); });
          return { name: x.title, lat: x.point.coordinates[1], lon: x.point.coordinates[0], h1: by[1], h3: by[3], h6: by[6], h24: by[24] };
        })
      };
    });
    stationCache.catch(function () { stationCache = null; });
    return stationCache;
  }
  function away(g) {
    var dy = (g.lat - here.lat) * 111.2, dx = (g.lon - here.lon) * 111.2 * Math.cos(here.lat * Math.PI / 180);
    return Math.sqrt(dx * dx + dy * dy);
  }
  function within(ring, x, y) {
    var hit = false, i, j;
    for (i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      if ((ring[i][1] > y) !== (ring[j][1] > y) && x < (ring[j][0] - ring[i][0]) * (y - ring[i][1]) / (ring[j][1] - ring[i][1]) + ring[i][0]) hit = !hit;
    }
    return hit;
  }
  /* river distance taken as 1.4 times the straight line; flood waves in Himalayan rivers move at roughly 3 to 6 m/s */
  function travel(g) {
    var metres = away(g) * 1400;
    function t(speed) { var min = Math.round(metres / speed / 60); return min < 90 ? min + ' min' : (min / 60).toFixed(1) + ' h'; }
    return t(6) + ' – ' + t(3);
  }
  function drawGauges(list) {
    if (!map) return;
    var L = window.L;
    if (gaugeLayer) map.removeLayer(gaugeLayer);
    gaugeLayer = L.layerGroup().addTo(map);
    list.forEach(function (g) {
      L.circleMarker([g.lat, g.lon], { radius: g.rank ? 8 : 5, color: '#fff', weight: 2, fillColor: ['#1b8a4b', '#d98400', '#c0162c'][g.rank], fillOpacity: 1, bubblingMouseEvents: false })
        .addTo(gaugeLayer).bindTooltip(esc(g.name) + ': ' + ['normal', 'above warning', 'above DANGER'][g.rank])
        .on('click', function () { go(g.lat, g.lon, g.name); });
    });
    marker.bringToFront();
  }
  function rainWatch(w) {
    var pts = inside(w.shape, 10).slice(0, 14);
    if (!pts.length) pts = [[here.lat, here.lon]];
    return json('https://api.open-meteo.com/v1/forecast?' + coords(pts) + '&hourly=precipitation&past_days=1&forecast_days=3&timezone=Asia%2FKathmandu').then(function (d) {
      var places = Array.isArray(d) ? d : [d], time = places[0].hourly.time;
      var series = time.map(function (t, i) { return RS.mean(places.map(function (p) { return p.hourly.precipitation[i]; })); });
      var now = new Date(Date.now() + 20700000).toISOString().slice(0, 13), at = 0;
      time.forEach(function (t, i) { if (t.slice(0, 13) <= now) at = i; });
      return { time: time, series: series, past: RS.sum(series.slice(Math.max(0, at - 23), at + 1)), next: RS.sum(series.slice(at + 1, at + 25)),
        peak: Math.max.apply(null, places.map(function (p) { return RS.sum(p.hourly.precipitation.slice(at + 1, at + 25)); })) };
    });
  }

  /* design floods used for ungauged basins in Nepal: WECS (1990) and DHM (2004) regional formulas and Modified Dicken's */
  function nepalFloods(area, below3000, snow) {
    var z = { 2: 0, 5: 0.842, 10: 1.282, 20: 1.645, 50: 2.054, 100: 2.326, 1000: 3.09, 10000: 3.719 };
    function regional(q2, q100, T) { return Math.exp(Math.log(q2) + z[T] * Math.log(q100 / q2) / 2.326); }
    var a = Math.max(1, below3000), p = 100 * (snow + 6) / area;
    return [2, 5, 10, 20, 50, 100, 1000, 10000].map(function (T) {
      var c = 2.342 * Math.log(0.6 * T) / Math.LN10 * Math.log(1185 / p) / Math.LN10 + 4;
      return { T: T, wecs: regional(1.8767 * Math.pow(a + 1, 0.8783), 14.63 * Math.pow(a + 1, 0.7342), T),
        dhm: regional(2.29 * Math.pow(a, 0.86), 20.7 * Math.pow(a, 0.72), T), dicken: c * Math.pow(area, 0.75) };
    });
  }

  /* every flood method side by side: fitted to the model's flow record, and the Nepal formulas for ungauged basins */
  function floodTable(w, z, h) {
    function share(test) { return w.area * z.filter(test).length / z.length; }
    var fitted = null;
    if (h) {
      var peaks = RS.years(h).map(function (y) { return Math.max.apply(null, y.values); });
      fitted = { gumbel: RS.gumbel(peaks), lp: RS.logPearson(peaks), n: peaks.length };
    }
    var rows = nepalFloods(w.area, share(function (v) { return v < 3000; }), share(function (v) { return v >= 5000; }));
    return '<div class="tcard"><h2>Design floods, all methods (m³/s)</h2>' + table(['Return period', 'Gumbel', 'Log-Pearson III', 'WECS 1990', 'DHM 2004', "Modified Dicken's"], rows.map(function (f) {
      return [f.T.toLocaleString('en-US') + ' years', fitted ? fmt(fitted.gumbel.value(f.T)) : '–', fitted ? fmt(fitted.lp.value(f.T)) : '–', fmt(f.wecs), fmt(f.dhm), fmt(f.dicken)];
    })) + '<p class="thint">Gumbel and Log-Pearson III are fitted to ' + (fitted ? fitted.n + ' years of' : 'the') + ' modelled daily flow, so real instantaneous peaks are higher. ' +
      'WECS, DHM and Dicken’s use catchment area, area below 3,000 m and snow area above 5,000 m. Desk-study estimates only.</p></div>';
  }

  /* shape, time of concentration, design-storm hydrograph and water balance, added below the catchment analysis */
  function deeper(w, box, z, months, rain, h) {
    var C = window.CATCH, asked = key(), outer = polygons(w.shape)[0][0];
    var perimeter = polygons(w.shape).reduce(function (s, p) { return s + C.length(p[0]); }, 0);
    var main = C.mainRiver(w.rivers.features, [here.lon, here.lat]);
    var cx = RS.mean(outer.map(function (p) { return p[0]; })), cy = RS.mean(outer.map(function (p) { return p[1]; }));
    var year = new Date().getUTCFullYear() - 1;
    var ends = main && main.km > 0 ? json('https://api.open-meteo.com/v1/elevation?' + coords([[main.outlet[1], main.outlet[0]], [main.head[1], main.head[0]]])) : Promise.resolve(null);
    Promise.all([ends, json('https://archive-api.open-meteo.com/v1/archive?latitude=' + cy.toFixed(4) + '&longitude=' + cx.toFixed(4) +
      '&start_date=1990-01-01&end_date=' + year + '-12-31&daily=precipitation_sum,et0_fao_evapotranspiration&timezone=GMT').catch(function () { return null; })]).then(function (r) {
        if (asked !== key()) return;
        var centre = r[1] && r[1].daily;
        var wettest = centre && RS.gumbel(RS.years({ dates: centre.time, values: centre.precipitation_sum }).map(function (y) { return Math.max.apply(null, y.values); }));
        var pet = centre && RS.mean(RS.years({ dates: centre.time, values: centre.et0_fao_evapotranspiration }).map(function (y) { return RS.sum(y.values); }));
        var html = '', tc = null;
        var mapped = !!(r[0] && main.km > 0.6 * Math.sqrt(w.area) && r[0].elevation[1] > r[0].elevation[0]);
        /* no usable mapped river: Hack's law for its length, and the catchment's own heights for its fall */
        var long = mapped ? main.km : 1.4 * Math.pow(w.area, 0.6);
        var foot = mapped ? r[0].elevation[0] : z[0];
        if (z.length > 3) {
          var fall = Math.max(1, mapped ? r[0].elevation[1] - r[0].elevation[0] : z[Math.floor(z.length * 0.9)] - z[0]), slope = fall / (long * 1000);
          var height = Math.max(1, RS.mean(z) - foot), s = C.shape(w.area, perimeter, long, w.riverKm);
          var t = C.concentration(long, slope, w.area, height);
          tc = t.kirpich;
          html += '<div class="tcard"><h2>Catchment shape and response</h2>' + table(['Property', 'Value'], [
            ['Perimeter', fmt(perimeter) + ' km'], [mapped ? 'Main river length (mapped)' : 'Main river length (estimated)', fmt(long) + ' km'], ['Average river slope' + (mapped ? '' : ' (estimated)'), (slope * 100).toFixed(2) + ' %'],
            ['Relief', fmt(z[z.length - 1] - z[0]) + ' m'], ['Compactness (Gravelius)', s.compactness.toFixed(2)], ['Form factor', s.formFactor.toFixed(2)],
            ['Elongation ratio', s.elongation.toFixed(2)], ['Drainage density (mapped rivers)', s.density.toFixed(3) + ' km/km²'],
            ['Time of concentration, Kirpich', fmt(t.kirpich) + ' h'], ['Time of concentration, Giandotti', fmt(t.giandotti) + ' h']]) + '</div>';
          if (centre) html += '<div class="tcard"><h2>Design storm and flood hydrograph</h2><div class="hl-bar">' +
            '<label>Return period<select class="tinput" id="sc-t">' + PERIODS.slice(0, 7).map(function (T) { return '<option value="' + T + '"' + (T === 100 ? ' selected' : '') + '>' + T.toLocaleString('en-US') + ' years</option>'; }).join('') + '</select></label>' +
            '<label>Curve number (30–98)<input class="tinput" type="number" id="sc-cn" value="75" min="30" max="98"></label></div>' +
            '<div id="sc-out"></div><div id="sc-chart"></div>' +
            (w.area > 500 ? '<p class="thint">⚠️ This catchment is ' + fmt(w.area) + ' km². The method assumes one storm covering the whole area, so it overstates floods above a few hundred km².</p>' : '') + '</div>';
        }
        var balance = centre && rain !== null;
        var evaporation = balance ? C.actualEvaporation(rain, pet) : 0, expected = balance ? rain - evaporation : 0;
        var runoffMonths = h ? RS.monthly(h).map(function (q, m) { return q * 86400 * [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m] / (w.area * 1e6) * 1000; }) : null;
        var modelled = runoffMonths ? RS.sum(runoffMonths) : null;
        if (balance) html += '<div class="tcard"><h2>Water balance (a year)</h2>' + table(['Term', 'mm a year'], [['Rain and snow', fmt(rain)], ['Evaporation demand (potential)', fmt(pet)],
          ['Likely actual evaporation (Budyko)', fmt(evaporation)], ['Runoff expected from the balance', fmt(expected)], ['Runoff in the flow model', modelled === null ? '–' : fmt(modelled)],
          ['Unexplained (glaciers, groundwater or data error)', modelled === null ? '–' : fmt(modelled - expected)]]) + '<div id="wb-chart"></div></div>';
        if (!balance) html += '<div class="tcard"><p>Rain data is not available right now (the free service limits requests each hour), so the storm and water-balance parts are skipped.</p></div>';
        box.insertAdjacentHTML('beforeend', html);
        if (balance) chart($('wb-chart'), { title: 'Monthly rain and runoff', x: MONTHS, unit: 'mm',
          series: [{ name: 'Rain and snow', values: months, kind: 'bar', color: 1 }].concat(runoffMonths ? [{ name: 'Runoff (model)', values: runoffMonths, kind: 'bar', color: 2 }] : []) });
        if (tc !== null && centre) {
          var run = function () {
            var T = +$('sc-t').value, cn = Math.max(30, Math.min(98, window.T.num($('sc-cn').value) || 75));
            var s = C.storm(wettest.value(T), tc, w.area, cn);
            $('sc-out').innerHTML = tiles([['Storm rain', fmt(s.rain) + ' mm', 'over ' + fmt(s.duration) + ' h'], ['Runoff depth', fmt(s.runoff) + ' mm'],
              ['Peak flow', fmt(s.peak) + ' m³/s'], ['Time to peak', fmt(s.timeToPeak) + ' h']]);
            chart($('sc-chart'), { title: 'Storm hydrograph', x: s.time.map(function (t) { return fmt(t); }), series: [{ name: 'Flow', values: s.flow }], unit: 'm³/s', xLabel: 'hours from storm start' });
          };
          $('sc-t').addEventListener('change', run);
          $('sc-cn').addEventListener('input', run);
          run();
        }
      }).catch(function () { box.insertAdjacentHTML('beforeend', '<div class="tcard"><p>The storm and water-balance part could not load. Press “Analyse the catchment” again in a minute.</p></div>'); });
  }

  /* ---- analyses ---- */
  var VIEWS = {
    shed: function (out) {
      return watershed().then(function (w) {
        return function () {
          drawShed(w);
          out.innerHTML = tiles([['Watershed area', fmt(w.area) + ' km²', 'upstream of the marker'], ['Mapped upstream rivers', fmt(w.riverKm) + ' km'],
            ['Largest stream order', String(w.order || '–')], ['Flow path downstream', w.pathKm ? fmt(w.pathKm) + ' km' : '–', 'to the sea or a sink']]) +
            '<div class="tcard"><p>The map shows the watershed (red), its rivers (blue) and the path the water takes downstream (orange).</p>' +
            '<div class="hl-bar"><button class="tbtn tbtn--primary" type="button" id="hl-analyse">Analyse the catchment</button>' +
            '<button class="tbtn" type="button" id="hl-geojson">Download GeoJSON</button><button class="tbtn" type="button" id="hl-kml">Download KML</button></div></div>' +
            '<div id="hl-catch"></div>' +
            source('Watershed and rivers from Global Watersheds by Matthew Heberger (mghydro.com), based on MERIT-Hydro / MERIT-Basins. Check the outline before using it for design.');
          $('hl-map').scrollIntoView({ behavior: 'smooth', block: 'center' });
          $('hl-geojson').onclick = function () {
            var features = [{ type: 'Feature', properties: { name: 'watershed', area_km2: Math.round(w.area) }, geometry: w.shape }]
              .concat(w.rivers.features, w.path.features);
            save('watershed.geojson', 'application/geo+json', JSON.stringify({ type: 'FeatureCollection', features: features }));
          };
          $('hl-kml').onclick = function () { save('watershed.kml', 'application/vnd.google-earth.kml+xml', kml(w)); };
          $('hl-analyse').onclick = function () { analyse(w, this); };
        };
      });
    },
    plan: function (out) {
      return history().then(function (h) {
        return function () {
          var fdc = RS.durationCurve(h.values), months = RS.monthly(h), driest = Math.min.apply(null, months);
          out.innerHTML = '<div class="tcard"><h2>Hydropower potential</h2><div class="hl-bar">' +
            '<label>Net head (m)<input class="tinput" type="number" id="hp-h" value="100" min="1"></label>' +
            '<label>Efficiency<input class="tinput" type="number" id="hp-e" value="0.86" min="0.3" max="0.95" step="0.01"></label>' +
            '<label>Design flow: exceeded %<input class="tinput" type="number" id="hp-p" value="40" min="5" max="95"></label>' +
            '<label>Release downstream (m³/s)<input class="tinput" type="number" id="hp-r" value="' + (0.1 * driest).toFixed(1) + '" min="0" step="0.1"></label></div>' +
            '<div id="hp-out"></div><div id="hp-chart"></div></div>' +
            '<div class="tcard"><h2>Storage needed for a steady supply</h2><div id="st-chart"></div><div id="st-table"></div></div>' +
            source('Screening estimates from modelled flow: constant head and efficiency, no outages. Storage uses the sequent-peak method on monthly flows, without evaporation, sediment or release rules.');
          function power() {
            var H = T.num($('hp-h').value), eff = T.num($('hp-e').value), p = T.num($('hp-p').value), keep = T.num($('hp-r').value) || 0;
            if (!(H > 0 && eff > 0 && p > 0 && p < 100)) { $('hp-out').textContent = 'Enter a head, an efficiency and a percentage.'; return; }
            var design = Math.max(0, fdc.at(p) - keep), mw = 9.81 * design * H * eff / 1000;
            var daily = { dates: h.dates, values: h.values.map(function (q) { return q === null ? null : 9.81 * Math.max(0, Math.min(q - keep, design)) * H * eff * 24 / 1e6; }) };
            var energy = RS.monthly(daily, true), total = RS.sum(energy);
            $('hp-out').innerHTML = tiles([['Design discharge', fmt(design) + ' m³/s'], ['Installed capacity', fmt(mw) + ' MW'], ['Energy per year', fmt(total) + ' GWh'],
              ['Plant factor', mw ? (total / (mw * 8.76) * 100).toFixed(0) + '%' : '–'], ['Dry season (Dec–May)', fmt(energy[11] + RS.sum(energy.slice(0, 5))) + ' GWh']]);
            chart($('hp-chart'), { title: 'Monthly energy', x: MONTHS, series: [{ name: 'Energy', values: energy, kind: 'bar' }], unit: 'GWh' });
          }
          ['hp-h', 'hp-e', 'hp-p', 'hp-r'].forEach(function (id) { $(id).addEventListener('input', power); });
          power();
          /* sequent peak: the largest running shortfall when a fixed share of the mean flow is drawn every month */
          var monthly = {}, order = [];
          h.dates.forEach(function (d, i) {
            var k = d.slice(0, 7);
            if (!monthly[k]) { monthly[k] = 0; order.push(k); }
            monthly[k] += (h.values[i] || 0) * 86400 / 1e6;
          });
          var mean = RS.mean(h.values), shares = [30, 40, 50, 60, 70, 80, 90];
          var need = shares.map(function (share) {
            var draft = mean * share / 100 * 86400 * 30.44 / 1e6, short = 0, worst = 0;
            order.forEach(function (k) { short = Math.max(0, short + draft - monthly[k]); worst = Math.max(worst, short); });
            return worst;
          });
          chart($('st-chart'), { title: 'Storage against supply', x: shares.map(function (s) { return s + '%'; }), series: [{ name: 'Storage', values: need, kind: 'bar' }], unit: 'million m³', xLabel: 'share of mean flow supplied' });
          $('st-table').innerHTML = table(['Steady supply (m³/s)', 'Storage (million m³)'], shares.map(function (s, i) { return [fmt(mean * s / 100) + ' (' + s + '%)', fmt(need[i])]; }));
        };
      });
    },
    live: function (out) {
      return Promise.all([stations(), watershed().catch(function () { return null; })]).then(function (r) {
        var s = r[0], w = r[1];
        var wetness = w ? rainWatch(w).catch(function () { return null; }) : Promise.resolve(null);
        return wetness.then(function (rain) {
          return function () {
            function upstream(list) {
              return w ? list.filter(function (g) { return polygons(w.shape).some(function (p) { return within(p[0], g.lon, g.lat); }); }) : [];
            }
            function nearest(list) { return list.slice().sort(function (a, b) { return away(a) - away(b); }).slice(0, 6); }
            var up = upstream(s.rivers), upRain = upstream(s.rain);
            var rivers = (up.length ? up : nearest(s.rivers)).slice().sort(function (a, b) { return b.rank - a.rank || away(a) - away(b); }).slice(0, 14);
            var gauges = (upRain.length ? upRain : nearest(s.rain)).slice().sort(function (a, b) { return (b.h24 || 0) - (a.h24 || 0); }).slice(0, 10);
            var danger = s.rivers.filter(function (g) { return g.rank === 2; }), warning = s.rivers.filter(function (g) { return g.rank === 1; });
            var upBad = up.filter(function (g) { return g.rank > 0; }).length;
            drawGauges(s.rivers);
            var html = tiles([
              ['Upstream of you', w ? (upBad ? '⚠️ ' + upBad + ' gauge(s) high' : up.length ? '✅ No gauge above warning' : 'No live gauge upstream') : '–', up.length + ' live river gauge(s)'],
              ['All Nepal, above danger', String(danger.length), 'of ' + s.rivers.length + ' gauges reporting'], ['All Nepal, above warning', String(warning.length)]].concat(rain ? [
              ['Catchment rain, last 24 h', fmt(rain.past) + ' mm'], ['Catchment rain, next 24 h', fmt(rain.next) + ' mm', 'forecast'],
              ['Wettest part, next 24 h', fmt(rain.peak) + ' mm', rain.peak >= 100 ? '⚠️ very heavy' : rain.peak >= 50 ? 'heavy' : 'forecast']] : []));
            if (rain) html += card('Rain over the catchment: yesterday and next 3 days', 'lv1');
            html += '<div class="tcard"><h2>' + (up.length ? 'River gauges upstream' : 'Nearest river gauges') + '</h2>' +
              (rivers.length ? table(['Gauge', 'Level (m)', 'Warning / danger', 'Status', 'Flood travel to you', 'Read at'], rivers.map(function (g) {
                return [esc(g.name), g.level === null ? '–' : g.level.toFixed(2), (g.warn === null ? '–' : g.warn) + ' / ' + (g.danger === null ? '–' : g.danger),
                  ['✅ normal', '⚠️ warning', '🚨 danger'][g.rank] + (g.trend ? ', ' + g.trend.toLowerCase() : ''), up.length ? travel(g) : '–', g.time.slice(5, 16).replace('T', ' ')];
              })) : '<p>No gauge has reported in the last day.</p>') + '</div>';
            html += '<div class="tcard"><h2>' + (upRain.length ? 'Rain stations upstream' : 'Nearest rain stations') + '</h2>' +
              (gauges.length ? table(['Station', '1 h (mm)', '3 h', '6 h', '24 h'], gauges.map(function (g) {
                return [esc(g.name), mm(g.h1), mm(g.h3), mm(g.h6), mm(g.h24)];
              })) : '<p>No rain station has reported in the last day.</p>') + '</div>';
            html += '<div class="tcard"><p><b>Sudden floods from a glacier lake or landslide dam give no rain warning.</b> A fast rise or fall at an upstream gauge is the sign to move to high ground. ' +
              'Official warnings: DHM (hydrology.gov.np) and emergency number 1149.</p></div>' +
              source('Gauges: Department of Hydrology and Meteorology through the BIPAD portal, readings from the last 24 hours. Rain forecast: Open-Meteo. Travel time is a rough guess at 3–6 m/s. This page is not an official warning service.');
            out.innerHTML = html;
            if (rain) chart($('lv1'), { title: 'Hourly catchment rain', x: rain.time.map(function (t) { return t.slice(5, 13).replace('T', ' ') + 'h'; }), series: [{ name: 'Rain', values: rain.series, kind: 'bar' }], unit: 'mm per hour' });
          };
        });
      });
    },
    flow: function (out) {
      return history().then(function (h) {
        return function () {
          var years = RS.years(h), annual = years.map(function (y) { return RS.mean(y.values); }), x = years.map(function (y) { return y.year; });
          var fdc = RS.durationCurve(h.values), months = RS.monthly(h);
          var low = RS.mean(years.map(function (y) { return RS.sevenDayMin(y.values); }));
          var volume = annual.map(function (q) { return q * 31.5576 / 1000; });   /* billion m³ */
          out.innerHTML = tiles([['Long-term mean flow', fmt(RS.mean(h.values)) + ' m³/s', h.dates[0].slice(0, 4) + '–' + h.dates[h.dates.length - 1].slice(0, 4)],
            ['Water in a year', fmt(RS.mean(volume)) + ' billion m³', 'driest ' + fmt(Math.min.apply(null, volume)) + ', wettest ' + fmt(Math.max.apply(null, volume))],
            ['Q40', fmt(fdc.at(40)) + ' m³/s', 'exceeded 40% of days'], ['Q90', fmt(fdc.at(90)) + ' m³/s', 'dry-season flow'],
            ['Baseflow index', RS.baseflowIndex(h.values).toFixed(2)], ['Mean 7-day low', fmt(low) + ' m³/s'],
            ['Trend in yearly flow', trendText(RS.trend(x, annual), 'm³/s')]]) +
            card('Monthly pattern', 'c1') + card('Flow duration curve', 'c2') + card('Yearly mean flow', 'c3') +
            '<div class="tcard"><h2>Design flows</h2>' + table(['Exceeded', 'Flow (m³/s)'], [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95].map(function (p) { return ['Q' + p, fmt(fdc.at(p))]; })) +
            '<button class="tbtn" type="button" id="hl-csv">Download daily flow (CSV)</button> <button class="tbtn" type="button" id="hl-annual">Download yearly flow (CSV)</button></div>' +
            source('Modelled flow from GEOGLOWS v2 (river ' + h.id + '), not a gauge. It can be far from reality, especially in the dry season; check against measurements before design.');
          chart($('c1'), { title: 'Mean flow by month', x: MONTHS, series: [{ name: 'Mean flow', values: months, kind: 'bar' }], unit: 'm³/s' });
          chart($('c2'), { title: 'Flow duration curve', x: fdc.p.map(function (p) { return p + '%'; }), series: [{ name: 'Flow', values: fdc.q }], unit: 'm³/s', log: true, xLabel: 'time exceeded' });
          chart($('c3'), { title: 'Yearly mean flow', x: x, series: [{ name: 'Mean flow', values: annual, kind: 'bar' }], unit: 'm³/s' });
          $('hl-annual').onclick = function () { download('annual-' + h.id + '.csv', ['year,mean_flow_m3s,volume_billion_m3'].concat(x.map(function (y, i) { return y + ',' + annual[i].toFixed(2) + ',' + volume[i].toFixed(3); }))); };
          $('hl-csv').onclick = function () { download('flow-' + h.id + '.csv', ['date,flow_m3s'].concat(h.dates.map(function (d, i) { return d + ',' + h.values[i]; }))); };
        };
      });
    },
    flood: function (out) {
      return Promise.all([forecast(), history()]).then(function (r) {
        var f = r[0], h = r[1];
        return function () {
          var levels = floodLevels(h), idx = [], i;
          for (i = 0; i < f.datetime.length; i++) if (typeof f.flow_med[i] === 'number') idx.push(i);
          function pick(a) { return idx.map(function (i) { return typeof a[i] === 'number' ? a[i] : null; }); }
          var med = pick(f.flow_med), peak = Math.max.apply(null, med), passed = levels.list.filter(function (l) { return peak >= l.q; }).pop();
          var maxima = levels.years.map(function (y) { return Math.max.apply(null, y.values); });
          out.innerHTML = tiles([['Forecast peak', fmt(peak) + ' m³/s', 'median of the model runs'],
            ['Flood status', passed ? '⚠️ Above the ' + passed.T + '-year flood' : '✅ Below the 2-year flood'],
            ['Largest in record', fmt(Math.max.apply(null, maxima)) + ' m³/s']]) +
            card('Flow forecast, next days', 'c1') + card('Largest flow each year', 'c2') +
            '<div class="tcard"><h2>Flood frequency (daily peaks)</h2>' + table(['Return period', 'Gumbel (m³/s)', 'Log-Pearson III (m³/s)'], levels.list.map(function (l) { return [l.T.toLocaleString('en-US') + ' years', fmt(l.q), fmt(l.lp)]; })) +
            '<p class="thint">1,000 and 10,000-year values stretch ' + levels.gumbel.n + ' years of data far beyond what it can show. Use them only for screening, never for dam or spillway design.</p>' +
            '<p><button class="tbtn" type="button" id="hl-showflood">Show satellite flood map</button></p></div>' +
            source('GEOGLOWS v2 forecast of ' + f.datetime[0].slice(0, 10) + ' and ' + levels.gumbel.n + ' years of modelled annual peaks. Not an official warning: in Nepal follow DHM (hydrology.gov.np).');
          var when = idx.map(function (i) { return f.datetime[i]; });
          chart($('c1'), { title: 'Flow forecast', x: when.map(function (d) { return d.slice(5, 10); }), xFull: when.map(function (d) { return d.slice(0, 13).replace('T', ' ') + 'h UTC'; }),
            series: [{ name: 'Median', values: med }], bands: [{ name: 'Full range', low: pick(f.flow_min), high: pick(f.flow_max) }, { name: 'Middle half', low: pick(f.flow_25p), high: pick(f.flow_75p) }],
            unit: 'm³/s', marks: levels.list[0].q < Math.max.apply(null, pick(f.flow_max)) * 1.5 ? [{ value: levels.list[0].q, label: '2-year flood' }] : [] });
          chart($('c2'), { title: 'Annual peak flow', x: levels.years.map(function (y) { return y.year; }), series: [{ name: 'Peak', values: maxima, kind: 'bar' }], unit: 'm³/s',
            marks: [{ value: levels.list[2].q, label: '10-year flood' }] });
          $('hl-showflood').onclick = function () { $('hl-layer').value = 'flood'; overlay(); $('hl-map').scrollIntoView({ behavior: 'smooth' }); };
        };
      });
    },
    rain: function (out) {
      return Promise.all([climate(), weather()]).then(function (r) {
        var c = r[0], w = r[1];
        return function () {
          var rain = { dates: c.time, values: c.precipitation_sum }, years = RS.years(rain), x = years.map(function (y) { return y.year; });
          var totals = years.map(function (y) { return RS.sum(y.values); }), maxima = years.map(function (y) { return Math.max.apply(null, y.values); });
          var g = RS.gumbel(maxima), et = RS.monthly({ dates: c.time, values: c.et0_fao_evapotranspiration }, true), p = RS.monthly(rain, true);
          var temp = RS.years({ dates: c.time, values: c.temperature_2m_mean }), dry = RS.drought(rain);
          var recent = RS.sum(w.precipitation_sum.slice(0, 30)), coming = RS.sum(w.precipitation_sum.slice(30));
          out.innerHTML = tiles([['Rain per year', fmt(RS.mean(totals)) + ' mm'], ['Last 30 days', fmt(recent) + ' mm'], ['Next 10 days', fmt(coming) + ' mm', 'forecast'],
            ['Wettest-day, 100-year', fmt(g.value(100)) + ' mm'], ['Rain trend', trendText(RS.trend(x, totals), 'mm')],
            ['Temperature trend', trendText(RS.trend(temp.map(function (y) { return y.year; }), temp.map(function (y) { return RS.mean(y.values); })), '°C')]]) +
            card('Daily rain: last 30 days and next 10', 'c1') + card('Monthly rain and evaporation demand', 'c2') + card('Yearly rain', 'c3') +
            card('Drought index (12-month rain anomaly)', 'c4') +
            '<div class="tcard"><h2>Heaviest daily rain</h2>' + table(['Return period', 'Rain in one day (mm)'], PERIODS.map(function (T) { return [T.toLocaleString('en-US') + ' years', fmt(g.value(T))]; })) +
            '<button class="tbtn" type="button" id="hl-csv">Download daily climate (CSV)</button></div>' +
            source('ERA5 reanalysis and weather forecast through Open-Meteo, for the grid cell at this point (not a rain gauge). Below −1 on the drought index is dry, above +1 is wet.');
          chart($('c1'), { title: 'Daily rain', x: w.time.map(function (d) { return d.slice(5); }), series: [{ name: 'Rain', values: w.precipitation_sum, kind: 'bar' }], unit: 'mm' });
          chart($('c2'), { title: 'Monthly rain and evapotranspiration', x: MONTHS, series: [{ name: 'Rain', values: p, kind: 'bar', color: 1 }, { name: 'Evaporation demand (ET0)', values: et, kind: 'bar', color: 2 }], unit: 'mm' });
          chart($('c3'), { title: 'Yearly rain', x: x, series: [{ name: 'Rain', values: totals, kind: 'bar' }], unit: 'mm' });
          chart($('c4'), { title: 'Drought index', x: dry.map(function (d) { return d.month.slice(0, 4); }), xFull: dry.map(function (d) { return d.month; }), series: [{ name: 'Anomaly', values: dry.map(function (d) { return d.z; }) }], unit: 'standard deviations' });
          $('hl-csv').onclick = function () {
            download('climate-' + key() + '.csv', ['date,rain_mm,snow_cm,temp_c,et0_mm'].concat(c.time.map(function (d, i) {
              return [d, c.precipitation_sum[i], c.snowfall_sum[i], c.temperature_2m_mean[i], c.et0_fao_evapotranspiration[i]].join(',');
            })));
          };
        };
      });
    },
    snow: function (out) {
      return Promise.all([climate(), weather()]).then(function (r) {
        var c = r[0], w = r[1];
        return function () {
          var snow = { dates: c.time, values: c.snowfall_sum }, years = RS.years(snow), x = years.map(function (y) { return y.year; });
          var totals = years.map(function (y) { return RS.sum(y.values); });
          var frost = RS.years({ dates: c.time, values: c.temperature_2m_mean }).map(function (y) { return y.values.filter(function (v) { return v < 0; }).length; });
          out.innerHTML = tiles([['Snowfall per year', fmt(RS.mean(totals)) + ' cm'], ['Next 10 days', fmt(RS.sum(w.snowfall_sum.slice(30))) + ' cm', 'forecast'],
            ['Days below 0 °C a year', fmt(RS.mean(frost))], ['Snowfall trend', trendText(RS.trend(x, totals), 'cm')]]) +
            '<div class="tcard"><p><button class="tbtn tbtn--primary" type="button" id="hl-showsnow">Show satellite snow cover on the map</button></p></div>' +
            card('Snowfall by month', 'c1') + card('Snowfall by year', 'c2') +
            source('ERA5 snowfall at this point (lowland sites get none: tap a high mountain point). The map layer is VIIRS snow cover; clouds hide the ground on some days.');
          chart($('c1'), { title: 'Monthly snowfall', x: MONTHS, series: [{ name: 'Snowfall', values: RS.monthly(snow, true), kind: 'bar' }], unit: 'cm' });
          chart($('c2'), { title: 'Yearly snowfall', x: x, series: [{ name: 'Snowfall', values: totals, kind: 'bar' }], unit: 'cm' });
          $('hl-showsnow').onclick = function () { $('hl-layer').value = 'snow'; overlay(); $('hl-map').scrollIntoView({ behavior: 'smooth' }); };
        };
      });
    },
    swot: function (out) {
      if (!reachesLoaded) return reachesReady.then(function () { return VIEWS.swot(out); });
      var reach = nearestReach();
      if (!reach) {
        return Promise.resolve(function () {
          out.innerHTML = '<div class="tcard"><p>No SWOT river reach within 5 km. Tap one of the blue river lines on the map (available for Nepal’s larger rivers).</p></div>';
        });
      }
      return swot(reach.id).then(function (all) {
        /* drop levels far from the reach's reference level (radar errors, common in steep valleys) */
        var list = typeof reach.level === 'number' ? all.filter(function (r) { return Math.abs(r.wse - reach.level) <= 20; }) : all;
        return function () {
          if (!list.length) { out.innerHTML = '<div class="tcard"><p>SWOT has no believable observation of this reach' + (all.length ? ' (' + all.length + ' readings were far off the river level)' : ' yet') + '. Try another stretch of the river.</p></div>'; return; }
          var last = list[list.length - 1], when = list.map(function (r) { return r.time.slice(0, 10); });
          out.innerHTML = tiles([['River', reach.name === 'River' ? 'Unnamed reach' : reach.name, 'reach ' + reach.id], ['Latest water level', last.wse.toFixed(2) + ' m', last.time.slice(0, 10)],
            ['Latest width', fmt(last.width) + ' m'],
            ['Change since previous pass', list.length > 1 ? (last.wse - list[list.length - 2].wse >= 0 ? '+' : '') + (last.wse - list[list.length - 2].wse).toFixed(2) + ' m' : '–'],
            ['Level range seen', (Math.max.apply(null, list.map(function (r) { return r.wse; })) - Math.min.apply(null, list.map(function (r) { return r.wse; }))).toFixed(2) + ' m', 'lowest to highest'],
            ['Observations', String(list.length), 'since 2023' + (all.length > list.length ? ', ' + (all.length - list.length) + ' rejected' : '')]]) +
            card('Water surface height seen by SWOT', 'c1') + card('River width seen by SWOT', 'c2') +
            '<div class="tcard"><button class="tbtn" type="button" id="hl-csv">Download SWOT observations (CSV)</button></div>' +
            source('NASA/CNES SWOT satellite via PO.DAAC Hydrocron. Observations marked bad are removed; suspect ones remain, so look for outliers. Narrow mountain rivers are measured poorly.');
          chart($('c1'), { title: 'Water surface elevation', x: when.map(function (d) { return d.slice(0, 7); }), xFull: when, series: [{ name: 'Height', values: list.map(function (r) { return r.wse - Math.floor(Math.min.apply(null, list.map(function (z) { return z.wse; }))); }), kind: 'dot' }],
            unit: 'm above ' + Math.floor(Math.min.apply(null, list.map(function (z) { return z.wse; }))) + ' m' });
          chart($('c2'), { title: 'River width', x: when.map(function (d) { return d.slice(0, 7); }), xFull: when, series: [{ name: 'Width', values: list.map(function (r) { return r.width; }), kind: 'dot' }], unit: 'm' });
          $('hl-csv').onclick = function () { download('swot-' + reach.id + '.csv', ['time,wse_m,width_m,slope,quality'].concat(list.map(function (r) { return [r.time, r.wse, r.width, r.slope, r.quality].join(','); }))); };
        };
      });
    }
  };

  function show() {
    var out = $('hl-out'), mine = ++token;
    if (tab !== 'live' && gaugeLayer) { map.removeLayer(gaugeLayer); gaugeLayer = null; }
    Array.prototype.forEach.call(root.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === tab); });
    out.innerHTML = '<div class="tcard"><p id="hl-wait">⏳ Getting data…</p></div>';
    var holder = document.createElement('div'), started = Date.now(), tick = setInterval(function () {
      var w = $('hl-wait');
      if (!w || mine !== token) { clearInterval(tick); return; }
      var secs = Math.round((Date.now() - started) / 1000);
      w.textContent = '⏳ Getting data… ' + secs + ' s' + (secs > 6 ? '. The free river-data service takes about 15 seconds for a river it has not read recently. This device remembers it afterwards, so the next visit is instant.' : '');
    }, 1000);
    VIEWS[tab](out).then(function (draw) { clearInterval(tick); if (mine === token) draw(); })
      .catch(function (e) {
        clearInterval(tick);
        if (mine !== token) return;
        holder.textContent = e && e.message ? e.message : 'Something went wrong.';
        out.innerHTML = '<div class="tcard"><p>Could not get this data. ' + holder.innerHTML + '</p><button class="tbtn" type="button" id="hl-retry">Try again</button></div>';
        $('hl-retry').onclick = show;
      });
  }

  function site() {
    var reach = nearestReach();
    $('hl-site').innerHTML = '<h2></h2><p>' + here.lat.toFixed(4) + '°, ' + here.lon.toFixed(4) + '°' + (reach ? ' · SWOT reach: ' + (reach.name === 'River' ? 'unnamed' : reach.name) : '') + '</p>';
    $('hl-site').firstChild.textContent = here.name || 'Selected point';
    var asked = key();
    river().then(function (r) {
      if (asked === key()) $('hl-site').insertAdjacentHTML('beforeend', '<p><b>Model river ' + r.id + '</b> · drains about ' + fmt(r.area) + ' km²</p>');
    }).catch(function () {});
  }
  function go(lat, lon, name, zoom) {
    here = { lat: lat, lon: lon, name: name };
    T.store.set('hydrolab-place', here);
    if (shedLayers) { map.removeLayer(shedLayers); shedLayers = null; }
    if (map) { marker.setLatLng([lat, lon]); if (zoom) map.setView([lat, lon], zoom); }
    site();
    show();
  }

  /* ---- map ---- */
  var LAYERS = {
    flood: ['VIIRS_Combined_Flood_2-Day', 9, 'png', 'Red and orange: flood water. Blue: usual water.'],
    water: ['OPERA_L3_Dynamic_Surface_Water_Extent-Sentinel-1', 12, 'png', 'Surface water seen by radar, through cloud. Zoom in; coverage varies by date.'],
    snow: ['VIIRS_NOAA20_NDSI_Snow_Cover', 8, 'png', 'Snow cover. Zoom out to see the Himalaya; grey is cloud.'],
    rain: ['IMERG_Precipitation_Rate', 6, 'png', 'Rainfall intensity measured from satellites.'],
    soil: ['SMAP_L4_Analyzed_Root_Zone_Soil_Moisture', 6, 'png', 'Root-zone soil moisture. Latest data is a few days old.'],
    photo: ['VIIRS_NOAA20_CorrectedReflectance_TrueColor', 9, 'jpg', 'Daily satellite picture.']
  };
  var current = null;
  function overlay() {
    if (!map) return;
    var pick = LAYERS[$('hl-layer').value];
    if (current) map.removeLayer(current);
    current = null;
    $('hl-key').textContent = pick ? pick[3] + ' Source: NASA GIBS.' : 'Tap a river to analyse it. Blue lines are reaches measured by SWOT.';
    if (!pick) return;
    current = window.L.tileLayer('https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/' + pick[0] + '/default/' + $('hl-date').value + '/GoogleMapsCompatible_Level' + pick[1] + '/{z}/{y}/{x}.' + pick[2],
      { maxNativeZoom: pick[1], maxZoom: 18, opacity: 0.75, attribution: 'NASA GIBS' }).addTo(map);
  }
  function startMap() {
    var L = window.L;
    var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap contributors' });
    var topo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: '&copy; OpenStreetMap, SRTM · OpenTopoMap (CC-BY-SA)' });
    map = L.map('hl-map', { layers: [topo], preferCanvas: true }).setView([here.lat, here.lon], 8);
    L.control.layers({ 'Topographic': topo, 'Street map': osm }).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);
    marker = L.circleMarker([here.lat, here.lon], { radius: 8, color: '#fff', weight: 3, fillColor: '#b3122e', fillOpacity: 1 }).addTo(map);
    map.on('click', function (e) { var w = e.latlng.wrap(); go(w.lat, w.lng, 'Selected point'); });
    overlay();
  }
  function drawReaches() {
    if (!map) return;
    reaches.forEach(function (r) {
      window.L.polyline(r[4], { color: '#1769c9', weight: 3, opacity: 0.75, bubblingMouseEvents: false }).addTo(map).bindTooltip(RENAMED[r[0]] || r[1])
        .on('click', function (e) { go(e.latlng.lat, e.latlng.lng, (RENAMED[r[0]] || r[1]) + ' river'); });
    });
    marker.bringToFront();
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (b) { tab = b.getAttribute('data-tab'); show(); }
  });
  $('hl-place').addEventListener('change', function (e) {
    var p = PLACES[e.target.value];
    if (p) go(p[1], p[2], p[0], 10);
  });
  $('hl-from').addEventListener('change', show);
  $('hl-print').addEventListener('click', function () { window.print(); });
  $('hl-layer').addEventListener('change', overlay);
  $('hl-date').addEventListener('change', overlay);
  $('hl-find').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('hl-q').value.trim();
    if (!q) return;
    var at = window.parseCoords(q);
    if (at) { go(at[0], at[1], 'Coordinates ' + at[0].toFixed(5) + ', ' + at[1].toFixed(5), 13); return; }
    json('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(q)).then(function (list) {
      if (list.length) go(+list[0].lat, +list[0].lon, list[0].display_name.split(',')[0], 11);
      else $('hl-key').textContent = 'No place found for that search.';
    }).catch(function () { $('hl-key').textContent = 'Search is not reachable right now.'; });
  });

  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; css.crossOrigin = '';
  var js = document.createElement('script');
  js.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  js.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; js.crossOrigin = '';
  var mapReady = new Promise(function (resolve) {
    js.onload = function () { startMap(); resolve(); };
    js.onerror = function () { $('hl-key').textContent = 'The map could not load. The river sites above still work.'; resolve(); };
  });
  document.head.appendChild(css);
  document.head.appendChild(js);

  /* the satellite river list (about 300 KB) loads beside the first view instead of before it */
  reachesReady = fetch('/data/swot-reaches-nepal.json').then(function (r) { return r.json(); }).catch(function () { return []; }).then(function (list) {
    reaches = list; reachesLoaded = true;
    return list;
  });
  site();
  show();
  reachesReady.then(function () { site(); return mapReady; }).then(drawReaches);
})();
