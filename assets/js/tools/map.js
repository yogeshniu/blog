/* Web version of the Yogi Map app (without its hydrology parts): map layers, search, survey points, lines and areas,
 * GPS and track recording, import and export, coordinate formats, elevation profile, routes, weather and earthquakes.
 * Everything you draw is kept on this device. Needs common.js, coords.js, geoconv.js, hchart.js; loads Leaflet from a CDN.
 */
(function () {
  var T = window.T, G = window.GEO, root = T.root;
  var COLORS = ['#b3122e', '#0b3a75', '#1b8a4b', '#d98400', '#7a2fb0'];
  var store = T.store.get('map2', null);
  if (!store) {
    store = { features: [], layers: { base: 'Street', over: [] }, xyz: [] };
    var old = T.store.get('map-data', null);       /* points and path saved by the earlier, simpler map */
    if (old) {
      (old.points || []).forEach(function (p, i) { store.features.push({ type: 'point', name: 'P' + (i + 1), note: '', color: COLORS[0], pts: [p] }); });
      if ((old.path || []).length > 1) store.features.push({ type: 'line', name: 'L1', note: '', color: COLORS[1], pts: old.path });
    }
  }
  var mode = 'pan', drawing = null, selected = null, tab = 'info', clicked = null;
  var gps = { watch: null, last: null, track: null, averaging: null };
  var map, shapes, helpers, route = [];

  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function persist() { T.store.set('map2', store); }
  function metres(v) { return v < 1000 ? v.toFixed(1) + ' m' : (v / 1000).toFixed(3) + ' km'; }
  function say(text) { $('m-msg').textContent = text; }
  function download(name, type, text) {
    var url = URL.createObjectURL(new Blob([text], { type: type })), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function json(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error('Service answered ' + r.status); return r.json(); }); }

  root.innerHTML =
    '<form class="map-find" id="m-find"><input class="tinput" id="m-q" placeholder="Place, or lat, lon (27.7895, 85.8995)" aria-label="Search a place or enter coordinates">' +
    '<button class="tbtn" type="submit">Search</button><button class="tbtn" type="button" id="m-me">📍 My location</button><button class="tbtn" type="button" id="m-full">⛶ Full screen</button></form>' +
    '<div class="map-modes" role="group" aria-label="Map mode">' + [['pan', '✋ Move'], ['point', '📌 Point'], ['line', '📏 Line'], ['area', '⬛ Area'], ['route', '🧭 Route']].map(function (m) {
      return '<button class="tbtn" type="button" data-mode="' + m[0] + '">' + m[1] + '</button>';
    }).join('') + '<button class="tbtn" type="button" id="m-undo">Undo</button><button class="tbtn" type="button" id="m-done">Finish</button></div>' +
    '<div id="m-wrap"><div id="m-map" class="map-box" role="application" aria-label="Map"></div><span class="map-cross" aria-hidden="true">+</span></div>' +
    '<div class="tresult" id="m-msg" aria-live="polite">Loading map…</div><p class="thint" id="m-pos"></p>' +
    '<div class="map-modes" role="group" aria-label="Panels">' + [['info', 'Coordinates'], ['features', 'My features'], ['gps', 'GPS and track'], ['files', 'Import / export'], ['layers', 'Layers'], ['place', 'Place data']].map(function (t) {
      return '<button class="tbtn" type="button" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div><div id="m-panel"></div>';

  /* ---- drawing ---- */
  function describe(f) {
    if (f.type === 'point') return f.pts[0][0].toFixed(6) + ', ' + f.pts[0][1].toFixed(6);
    if (f.type === 'line' || f.pts.length < 3) {
      return metres(G.length(f.pts)) + (f.pts.length === 2 ? ' · bearing ' + G.bearing(f.pts[0], f.pts[1]).toFixed(1) + '°' : '');
    }
    var a = G.area(f.pts);
    return (a < 1e6 ? a.toFixed(1) + ' m²' : (a / 1e6).toFixed(3) + ' km²') + ' · ' + (a / 1e4).toFixed(4) + ' ha · ropani ' + G.ropani(a) + ' · bigha ' + G.bigha(a) +
      ' · perimeter ' + metres(G.length(f.pts.concat([f.pts[0]])));
  }
  function next(type) {
    var letter = type === 'point' ? 'P' : type === 'line' ? 'L' : 'A', n = 1;
    while (store.features.some(function (f) { return f.name === letter + n; })) n++;
    return letter + n;
  }
  function draw() {
    if (!map) return;
    var L = window.L;
    shapes.clearLayers();
    store.features.forEach(function (f, i) {
      var on = f === selected || f === drawing, layer;
      if (f.type === 'point') layer = L.circleMarker(f.pts[0], { radius: on ? 10 : 7, color: '#fff', weight: 2, fillColor: f.color, fillOpacity: 1 });
      else layer = (f.type === 'area' && f.pts.length > 2 ? L.polygon : L.polyline)(f.pts.map(function (p) { return [p[0], p[1]]; }), { color: f.color, weight: on ? 5 : 3 });
      layer.addTo(shapes).bindTooltip(esc(f.name));
      layer.on('click', function (e) {
        if (mode !== 'pan') return;
        L.DomEvent.stopPropagation(e);
        selected = store.features[i]; tab = 'features'; draw(); panel(); say(selected.name + ': ' + describe(selected));
      });
      if (f === drawing) f.pts.forEach(function (p) { L.circleMarker([p[0], p[1]], { radius: 4, color: f.color, fillColor: '#fff', fillOpacity: 1 }).addTo(shapes); });
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-mode]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === mode); });
    persist();
  }
  function addVertex(p) {
    if (mode === 'point') {
      var f = { type: 'point', name: next('point'), note: '', color: COLORS[0], pts: [p] };
      store.features.push(f); selected = f;
      say(f.name + ' saved at ' + describe(f));
    } else if (mode === 'line' || mode === 'area') {
      if (!drawing) {
        drawing = { type: mode, name: next(mode), note: '', color: mode === 'line' ? COLORS[1] : COLORS[2], pts: [] };
        store.features.push(drawing); selected = drawing;
      }
      drawing.pts.push(p);
      say(drawing.pts.length < 2 ? 'Add more points.' : drawing.name + ': ' + describe(drawing));
    }
    draw();
    if (tab === 'features') panel();
  }
  function finish() {
    if (drawing && drawing.pts.length < (drawing.type === 'area' ? 3 : 2)) store.features.splice(store.features.indexOf(drawing), 1);
    drawing = null;
    mode = 'pan';
    draw(); panel();
  }

  /* ---- route between two points (OpenStreetMap demo routing server) ---- */
  function routeClick(p) {
    var L = window.L;
    if (route.length === 2) { route = []; helpers.clearLayers(); }
    route.push(p);
    L.circleMarker(p, { radius: 8, color: '#fff', fillColor: route.length === 1 ? '#1b8a4b' : '#b3122e', fillOpacity: 1 }).addTo(helpers);
    if (route.length < 2) { say('Now tap the destination.'); return; }
    say('Finding the road route…');
    json('https://routing.openstreetmap.de/routed-car/route/v1/driving/' + route[0][1] + ',' + route[0][0] + ';' + route[1][1] + ',' + route[1][0] + '?overview=full&geometries=geojson')
      .then(function (d) {
        var r = d.routes && d.routes[0];
        if (!r) { say('No road route found between these points.'); return; }
        L.geoJSON(r.geometry, { style: { color: '#7a2fb0', weight: 5 } }).addTo(helpers);
        say('By road: ' + metres(r.distance) + ', about ' + (r.duration > 5400 ? (r.duration / 3600).toFixed(1) + ' h' : Math.round(r.duration / 60) + ' min') +
          ' · straight line ' + metres(G.distance(route[0], route[1])) + ', bearing ' + G.bearing(route[0], route[1]).toFixed(0) + '°');
      }).catch(function () { say('The routing service is not reachable right now.'); });
  }

  /* ---- GPS ---- */
  function gpsStart() {
    if (gps.watch !== null) return;
    if (!navigator.geolocation) { say('This browser has no location service.'); return; }
    gps.watch = navigator.geolocation.watchPosition(function (pos) {
      var c = pos.coords;
      gps.last = { p: [c.latitude, c.longitude, c.altitude === null ? undefined : Math.round(c.altitude * 10) / 10], acc: c.accuracy, speed: c.speed, heading: c.heading, time: pos.timestamp };
      if (gps.track && c.accuracy <= 50) {
        var prev = gps.track.pts[gps.track.pts.length - 1];
        if (!prev || G.distance(prev, gps.last.p) >= 3) { gps.track.pts.push(gps.last.p); draw(); }
      }
      if (gps.averaging && c.accuracy <= 30) gps.averaging.readings.push(gps.last);
      me(c.latitude, c.longitude, c.accuracy);
      if (tab === 'gps') panel();
    }, function () { say('Your location could not be read. Check the browser permission.'); gpsStop(); }, { enableHighAccuracy: true, maximumAge: 1000 });
  }
  function gpsStop() { if (gps.watch !== null) navigator.geolocation.clearWatch(gps.watch); gps.watch = null; gps.track = null; gps.averaging = null; }
  var meLayer;
  function me(lat, lon, acc) {
    if (!map) return;
    var L = window.L;
    meLayer.clearLayers();
    L.circle([lat, lon], { radius: acc, weight: 1, interactive: false }).addTo(meLayer);
    L.circleMarker([lat, lon], { radius: 7, color: '#fff', fillColor: '#1d6fe0', fillOpacity: 1, interactive: false }).addTo(meLayer);
  }
  /* stand still: readings are weighted by their accuracy */
  function average(seconds) {
    gpsStart();
    gps.averaging = { readings: [] };
    say('Averaging for ' + seconds + ' s. Stand still…');
    setTimeout(function () {
      var r = gps.averaging && gps.averaging.readings;
      gps.averaging = null;
      if (!r || !r.length) { say('No usable GPS readings were received.'); return; }
      var w = 0, lat = 0, lon = 0, alt = 0, altW = 0;
      r.forEach(function (x) {
        var k = 1 / (x.acc * x.acc);
        w += k; lat += x.p[0] * k; lon += x.p[1] * k;
        if (isFinite(x.p[2])) { alt += x.p[2] * k; altW += k; }
      });
      var p = [lat / w, lon / w, altW ? Math.round(alt / altW * 10) / 10 : undefined];
      var f = { type: 'point', name: next('point'), note: r.length + ' GPS readings, accuracy about ' + Math.round(1 / Math.sqrt(w / r.length)) + ' m', color: COLORS[0], pts: [p] };
      store.features.push(f); selected = f; draw(); panel(); say(f.name + ' saved: ' + f.note);
    }, seconds * 1000);
  }

  /* ---- panels ---- */
  function rows(list) { return '<dl class="pt-rows">' + list.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>'; }
  var PANELS = {
    info: function () {
      var p = clicked || (map ? [map.getCenter().wrap().lat, map.getCenter().wrap().lng] : [27.7, 85.3]);
      return '<div class="tcard"><h2>' + (clicked ? 'Selected point' : 'Map centre (+)') + '</h2>' + rows(G.formats(p[0], p[1])) +
        '<div class="map-modes"><button class="tbtn" type="button" id="m-copy">Copy coordinates</button><button class="tbtn" type="button" id="m-keep">Save as point</button>' +
        '<a class="tbtn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + p[0].toFixed(6) + ',' + p[1].toFixed(6) + '">Open in Google Maps</a>' +
        '<a class="tbtn" target="_blank" rel="noopener" href="https://earth.google.com/web/search/' + p[0].toFixed(6) + ',' + p[1].toFixed(6) + '">Open in Google Earth</a></div></div>' +
        '<div class="tcard"><h2>Ground</h2><div id="d-ground"><p>Loading…</p></div></div>' +
        '<div class="tcard"><h2>Land and address</h2><div id="d-land"><p>Loading…</p></div></div>' +
        '<div class="tcard"><h2>Weather and sun</h2><div id="d-weather"><p>Loading…</p></div></div>' +
        '<div class="tcard"><h2>Time series for this point</h2><div class="map-find"><select class="tinput" id="s-what" aria-label="Time series">' +
        '<option value="">Choose a series…</option><optgroup label="Recent and coming days (hourly)"><option value="h:temperature_2m">Temperature</option><option value="h:relative_humidity_2m">Humidity</option>' +
        '<option value="h:precipitation">Rain</option><option value="h:wind_speed_10m">Wind speed</option><option value="h:surface_pressure">Air pressure</option><option value="h:soil_moisture_0_to_7cm">Soil moisture</option></optgroup>' +
        '<optgroup label="Last 10 years (monthly)"><option value="y:precipitation_sum">Rainfall</option><option value="y:temperature_2m_mean">Mean temperature</option><option value="y:relative_humidity_2m_mean">Mean humidity</option></optgroup>' +
        '<optgroup label="Nearest river (model)"><option value="r:forecast">River flow forecast</option><option value="r:year">River flow, last 2 years</option></optgroup></select></div>' +
        '<div id="s-chart"></div></div>';
    },
    features: function () {
      if (!store.features.length) return '<div class="tcard"><p>Nothing saved yet. Choose Point, Line or Area and tap the map.</p></div>';
      var edit = selected && store.features.indexOf(selected) !== -1 ? '<div class="tcard"><h2>Edit ' + esc(selected.name) + '</h2><p>' + describe(selected) + '</p>' +
        '<div class="map-find"><input class="tinput" id="f-name" value="' + esc(selected.name) + '" aria-label="Name"><input class="tinput" id="f-note" value="' + esc(selected.note) + '" placeholder="Code or note" aria-label="Note"></div>' +
        '<div class="map-modes">' + COLORS.map(function (c) { return '<button type="button" class="map-colour" data-colour="' + c + '" style="background:' + c + '" aria-label="Colour ' + c + '"></button>'; }).join('') +
        '<button class="tbtn" type="button" id="f-zoom">Zoom to</button>' + (selected.type === 'point' ? '' : '<button class="tbtn" type="button" id="f-profile">Height profile</button>') +
        '<button class="tbtn" type="button" id="f-delete">Delete</button></div><div id="f-chart"></div></div>' : '';
      return edit + '<div class="tcard"><h2>My features (' + store.features.length + ')</h2><ul class="pt-list">' + store.features.map(function (f, i) {
        return '<li><span><b style="color:' + f.color + '">●</b> ' + esc(f.name) + '<small>' + describe(f) + '</small></span><button class="tbtn" type="button" data-open="' + i + '">Open</button></li>';
      }).join('') + '</ul><button class="tbtn" type="button" id="f-clear">Delete all</button></div>';
    },
    gps: function () {
      var g = gps.last;
      return '<div class="tcard"><h2>GPS</h2>' + (g ? rows(G.formats(g.p[0], g.p[1]).concat([['Accuracy', '± ' + Math.round(g.acc) + ' m'],
        ['Height', isFinite(g.p[2]) ? g.p[2] + ' m' : 'not given'], ['Speed', g.speed === null || !isFinite(g.speed) ? '–' : (g.speed * 3.6).toFixed(1) + ' km/h'],
        ['Heading', g.heading === null || !isFinite(g.heading) ? '–' : Math.round(g.heading) + '°']])) : '<p>Press Start GPS. A phone outdoors gives the best readings; a laptop only estimates its position.</p>') +
        '<div class="map-modes"><button class="tbtn" type="button" id="g-start">' + (gps.watch === null ? 'Start GPS' : 'Stop GPS') + '</button>' +
        '<button class="tbtn" type="button" id="g-add">Add point here</button><button class="tbtn" type="button" id="g-avg">Average 15 s</button>' +
        '<button class="tbtn" type="button" id="g-track">' + (gps.track ? 'Stop track' : 'Record track') + '</button></div>' +
        (gps.track ? '<p><b>Recording ' + esc(gps.track.name) + ':</b> ' + metres(G.length(gps.track.pts)) + ', ' + gps.track.pts.length + ' points. Keep this page open and the screen on.</p>' : '') + '</div>';
    },
    files: function () {
      return '<div class="tcard"><h2>Import</h2><p>KML, GPX, GeoJSON or CSV (latitude, longitude, name).</p><input type="file" id="m-file" accept=".kml,.gpx,.geojson,.json,.csv,.txt" aria-label="File to import"></div>' +
        '<div class="tcard"><h2>Export ' + store.features.length + ' feature(s)</h2><div class="map-modes">' +
        [['kml', 'KML (Google Earth)'], ['geojson', 'GeoJSON (QGIS)'], ['csv', 'CSV with UTM and MUTM'], ['dxf', 'DXF (AutoCAD)'], ['gpx', 'GPX']].map(function (x) {
          return '<button class="tbtn" type="button" data-export="' + x[0] + '">' + x[1] + '</button>';
        }).join('') + '</div><p class="thint">DXF coordinates are UTM metres in the zone of the first feature. Heights are 0 unless a feature has them.</p></div>';
    },
    layers: function () {
      return '<div class="tcard"><h2>Layers</h2><p>Use the layer button at the top right of the map to switch base maps and overlays.</p>' +
        '<h2>Add your own map</h2><div class="map-find"><input class="tinput" id="x-name" placeholder="Name" aria-label="Layer name"><input class="tinput" id="x-url" placeholder="https://…/{z}/{x}/{y}.png" aria-label="Tile address">' +
        '<button class="tbtn" type="button" id="x-add">Add</button></div>' + (store.xyz.length ? '<ul class="pt-list">' + store.xyz.map(function (x, i) {
          return '<li><span>' + esc(x.name) + '</span><button class="tbtn" type="button" data-xyz="' + i + '">Remove</button></li>';
        }).join('') + '</ul>' : '') + '<p class="thint">Only add maps whose terms allow it.</p></div>';
    },
    place: function () {
      return '<div class="tcard"><h2>Weather here</h2><div id="w-out"><p>Loading…</p></div></div>' +
        '<div class="tcard"><h2>Recent earthquakes</h2><p><button class="tbtn" type="button" id="q-show">Show the last 30 days on the map</button></p><div id="q-out"></div></div>';
    }
  };
  var LAND = { 1: 'Water', 2: 'Trees (forest)', 4: 'Flooded vegetation', 5: 'Crops', 7: 'Built-up area', 8: 'Bare ground', 9: 'Snow and ice', 10: 'Cloud (not seen)', 11: 'Rangeland and shrubs' };
  var SKY = { 0: 'clear', 1: 'mainly clear', 2: 'partly cloudy', 3: 'overcast', 45: 'fog', 48: 'fog', 51: 'drizzle', 53: 'drizzle', 55: 'drizzle', 61: 'light rain', 63: 'rain', 65: 'heavy rain', 71: 'light snow', 73: 'snow', 75: 'heavy snow', 80: 'showers', 81: 'showers', 82: 'heavy showers', 95: 'thunderstorm', 96: 'thunderstorm with hail', 99: 'thunderstorm with hail' };
  var asked = '';
  function fill(id, tag, html) { var e = $(id); if (e && tag === asked) e.innerHTML = html; }
  function details(p) {
    var tag = asked = p[0].toFixed(5) + ',' + p[1].toFixed(5);
    /* height at the point and 90 m around it gives slope and the way the ground faces */
    var dLat = 90 / 111320, dLon = dLat / Math.cos(p[0] * Math.PI / 180);
    var around = [p, [p[0] + dLat, p[1]], [p[0] - dLat, p[1]], [p[0], p[1] + dLon], [p[0], p[1] - dLon]];
    json('https://api.open-meteo.com/v1/elevation?latitude=' + around.map(function (q) { return q[0].toFixed(6); }).join(',') + '&longitude=' + around.map(function (q) { return q[1].toFixed(6); }).join(','))
      .then(function (d) {
        var z = d.elevation, dzdy = (z[1] - z[2]) / 180, dzdx = (z[3] - z[4]) / 180, slope = Math.atan(Math.sqrt(dzdx * dzdx + dzdy * dzdy));
        var facing = (Math.atan2(-dzdx, -dzdy) * 180 / Math.PI + 360) % 360, names = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
        fill('d-ground', tag, rows([['Height above sea level', Math.round(z[0]) + ' m (' + Math.round(z[0] * 3.28084) + ' ft)'],
          ['Slope', (slope * 180 / Math.PI).toFixed(1) + '° (' + (Math.tan(slope) * 100).toFixed(0) + ' %)'],
          ['Faces', slope < 0.02 ? 'nearly flat' : names[Math.round(facing / 45) % 8] + ' (' + Math.round(facing) + '°)']]) + '<p class="thint">From a 90 m elevation model.</p>');
      }).catch(function () { fill('d-ground', tag, '<p>Height is not available right now.</p>'); });

    var cover = json('https://ic.imagery1.arcgis.com/arcgis/rest/services/Sentinel2_10m_LandCover/ImageServer/identify?geometry=' +
      encodeURIComponent(JSON.stringify({ x: p[1], y: p[0], spatialReference: { wkid: 4326 } })) + '&geometryType=esriGeometryPoint&returnGeometry=false&returnCatalogItems=false&f=json')
      .then(function (d) { return LAND[parseInt(d.value, 10)] || 'not classified'; }).catch(function () { return 'not available'; });
    var place = json('https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&accept-language=en&lat=' + p[0] + '&lon=' + p[1])
      .catch(function () { return null; });
    Promise.all([cover, place]).then(function (r) {
      var list = [['Land cover (satellite, 10 m)', esc(r[0])]], d = r[1], ad = d && d.address;
      if (d && d.type && d.category) list.push(['Mapped feature here', esc((d.name ? d.name + ' · ' : '') + d.category + ': ' + d.type).replace(/_/g, ' ')]);
      if (ad) {
        [['Road', ad.road], ['Village or area', ad.neighbourhood || ad.suburb || ad.village || ad.hamlet], ['City or municipality', ad.city || ad.town || ad.municipality],
          ['Ward', ad.city_district], ['District', ad.county || ad.state_district], ['Province', ad.state], ['Postcode', ad.postcode], ['Country', ad.country]].forEach(function (x) {
          if (x[1]) list.push([x[0], esc(x[1])]);
        });
      }
      fill('d-land', tag, rows(list) + '<p class="thint">Land cover: Esri / Sentinel-2. Address: OpenStreetMap contributors.</p>');
    });

    json('https://api.open-meteo.com/v1/forecast?latitude=' + p[0].toFixed(4) + '&longitude=' + p[1].toFixed(4) +
      '&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,surface_pressure,cloud_cover,wind_speed_10m,wind_direction_10m' +
      '&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset,uv_index_max&forecast_days=3&timezone=auto').then(function (d) {
        var c = d.current, day = d.daily;
        fill('d-weather', tag, rows([['Now', c.temperature_2m + ' °C, ' + (SKY[c.weather_code] || 'weather code ' + c.weather_code)], ['Feels like', c.apparent_temperature + ' °C'],
          ['Humidity', c.relative_humidity_2m + ' %'], ['Rain now', c.precipitation + ' mm'], ['Wind', c.wind_speed_10m + ' km/h from ' + c.wind_direction_10m + '°'],
          ['Cloud cover', c.cloud_cover + ' %'], ['Air pressure', Math.round(c.surface_pressure) + ' hPa']].concat(day.time.map(function (t, i) {
            return [i === 0 ? 'Today' : t.slice(5), day.temperature_2m_min[i] + ' to ' + day.temperature_2m_max[i] + ' °C, rain ' + day.precipitation_sum[i] + ' mm'];
          }), [['Sunrise / sunset', day.sunrise[0].slice(11) + ' / ' + day.sunset[0].slice(11)], ['UV index (max)', String(day.uv_index_max[0])], ['Time zone', esc(d.timezone)]])));
      }).catch(function () { fill('d-weather', tag, '<p>Weather is not available right now (the free service limits requests each hour).</p>'); });
  }

  /* time series for the selected point: weather (Open-Meteo) and the nearest modelled river (GEOGLOWS) */
  var GEO = 'https://geoglows.ecmwf.int/api/v2/';
  var NAMES = { temperature_2m: ['Temperature', '°C'], relative_humidity_2m: ['Humidity', '%'], precipitation: ['Rain', 'mm per hour'], wind_speed_10m: ['Wind speed', 'km/h'],
    surface_pressure: ['Air pressure', 'hPa'], soil_moisture_0_to_7cm: ['Soil moisture', 'm³/m³'], precipitation_sum: ['Rainfall', 'mm per month'], temperature_2m_mean: ['Mean temperature', '°C'], relative_humidity_2m_mean: ['Mean humidity', '%'] };
  var seriesToken = 0;
  function nearestRiver(p) {
    function near(d) {
      return json('https://livefeeds3.arcgis.com/arcgis/rest/services/GEOGLOWS/GlobalWaterModel_Medium/MapServer/0/query?geometry=' + [p[1] - d, p[0] - d, p[1] + d, p[0] + d].join(',') +
        '&geometryType=esriGeometryEnvelope&inSR=4326&spatialRel=esriSpatialRelIntersects&where=' + encodeURIComponent('comid IS NOT NULL AND upstreamarea IS NOT NULL') +
        '&outFields=comid,upstreamarea&orderByFields=' + encodeURIComponent('upstreamarea DESC') + '&returnGeometry=false&resultRecordCount=1&f=json').then(function (r) {
          var f = (r.features || [])[0];
          return f ? { id: f.attributes.comid, area: f.attributes.upstreamarea / 1e6 } : null;
        });
    }
    return near(0.015).then(function (a) { return a || near(0.05); });
  }
  function series(value) {
    var box = $('s-chart'), p = here(), mine = ++seriesToken, kind = value.split(':')[0], what = value.split(':')[1];
    if (!value) { box.innerHTML = ''; return; }
    box.innerHTML = '<p>Loading…' + (kind === 'r' ? ' river data can take up to half a minute.' : '') + '</p>';
    var at = 'latitude=' + p[0].toFixed(4) + '&longitude=' + p[1].toFixed(4), year = new Date().getUTCFullYear() - 1, job;
    if (kind === 'h') {
      job = json('https://api.open-meteo.com/v1/forecast?' + at + '&hourly=' + what + '&past_days=7&forecast_days=7&timezone=auto').then(function (d) {
        return { x: d.hourly.time.map(function (t) { return t.slice(5, 10); }), full: d.hourly.time.map(function (t) { return t.replace('T', ' '); }), y: d.hourly[what], name: NAMES[what][0], unit: NAMES[what][1], label: 'date (7 days back, 7 ahead)', note: 'Open-Meteo weather model.' };
      });
    } else if (kind === 'y') {
      job = json('https://archive-api.open-meteo.com/v1/archive?' + at + '&start_date=' + (year - 9) + '-01-01&end_date=' + year + '-12-31&daily=' + what + '&timezone=auto').then(function (d) {
        var sum = {}, count = {};
        d.daily.time.forEach(function (t, i) { var k = t.slice(0, 7), v = d.daily[what][i]; if (v === null) return; sum[k] = (sum[k] || 0) + v; count[k] = (count[k] || 0) + 1; });
        var keys = Object.keys(sum).sort();
        return { x: keys.map(function (k) { return k.slice(0, 4); }), full: keys, y: keys.map(function (k) { return what === 'precipitation_sum' ? sum[k] : sum[k] / count[k]; }), name: NAMES[what][0], unit: NAMES[what][1], label: 'year', note: 'ERA5 reanalysis through Open-Meteo.' };
      });
    } else {
      job = nearestRiver(p).then(function (river) {
        if (!river) throw new Error('No river within about 5 km of this point.');
        var note = 'GEOGLOWS model river ' + river.id + ' draining about ' + Math.round(river.area).toLocaleString('en-US') + ' km². Not a gauge reading.';
        if (what === 'year') {
          var from = new Date(Date.now() - 730 * 86400000).toISOString().slice(0, 10).replace(/-/g, '');
          return json(GEO + 'retrospectivedaily/' + river.id + '?format=json&start_date=' + from).then(function (d) {
            return { x: d.datetime.map(function (t) { return t.slice(0, 7); }), full: d.datetime.map(function (t) { return t.slice(0, 10); }), y: d[String(river.id)], name: 'River flow', unit: 'm³/s', label: 'date', note: note };
          });
        }
        function run(back) {
          var url = GEO + 'forecaststats/' + river.id + '?format=json' + (back ? '&date=' + new Date(Date.now() - back * 86400000).toISOString().slice(0, 10).replace(/-/g, '') : '');
          return json(url).catch(function (e) { if (back >= 3) throw e; return run(back + 1); });
        }
        return run(0).then(function (f) {
          var idx = [];
          f.datetime.forEach(function (t, i) { if (typeof f.flow_med[i] === 'number') idx.push(i); });
          return { x: idx.map(function (i) { return f.datetime[i].slice(5, 10); }), full: idx.map(function (i) { return f.datetime[i].slice(0, 13).replace('T', ' ') + 'h'; }),
            y: idx.map(function (i) { return f.flow_med[i]; }), low: idx.map(function (i) { return f.flow_25p[i]; }), high: idx.map(function (i) { return f.flow_75p[i]; }), name: 'River flow', unit: 'm³/s', label: 'date', note: note };
        });
      });
    }
    job.then(function (d) {
      if (mine !== seriesToken || !$('s-chart')) return;
      box = $('s-chart');
      window.HChart(box, { title: d.name, x: d.x, xFull: d.full, series: [{ name: d.name, values: d.y }], bands: d.low ? [{ name: 'Middle half', low: d.low, high: d.high }] : [], unit: d.unit, xLabel: d.label });
      var csv = document.createElement('button');
      csv.type = 'button'; csv.className = 'tbtn'; csv.textContent = 'Download CSV';
      csv.onclick = function () { download('series.csv', 'text/csv', ['time,' + d.name + ' (' + d.unit + ')'].concat(d.full.map(function (t, i) { return t + ',' + (d.y[i] === null ? '' : d.y[i]); })).join('\r\n')); };
      box.insertAdjacentHTML('beforeend', '<p class="thint">' + d.note + '</p>');
      box.appendChild(csv);
    }).catch(function (e) {
      if (mine !== seriesToken || !$('s-chart')) return;
      $('s-chart').innerHTML = '<p>' + esc(/river/i.test(e.message || '') ? e.message : 'This series is not available right now. The free data services limit requests each hour.') + '</p>';
    });
  }

  function here() { if (clicked) return clicked; var c = map.getCenter().wrap(); return [c.lat, c.lng]; }
  function panel() {
    $('m-panel').innerHTML = PANELS[tab]();
    Array.prototype.forEach.call(root.querySelectorAll('[data-tab]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === tab); });
    if (tab === 'info' && map) details(here());
    if (tab === 'place' && map) {
      var q = here();
      json('https://api.open-meteo.com/v1/forecast?latitude=' + q[0].toFixed(4) + '&longitude=' + q[1].toFixed(4) +
        '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset&forecast_days=5&timezone=auto').then(function (d) {
          if (!$('w-out')) return;
          var c = d.current;
          $('w-out').innerHTML = '<p><b>' + c.temperature_2m + ' °C</b>, humidity ' + c.relative_humidity_2m + ' %, wind ' + c.wind_speed_10m + ' km/h, rain ' + c.precipitation + ' mm. ' +
            'Sunrise ' + d.daily.sunrise[0].slice(11) + ', sunset ' + d.daily.sunset[0].slice(11) + '.</p>' + rows(d.daily.time.map(function (t, i) {
              return [t.slice(5), d.daily.temperature_2m_min[i] + ' to ' + d.daily.temperature_2m_max[i] + ' °C, ' + d.daily.precipitation_sum[i] + ' mm'];
            }));
        }).catch(function () { if ($('w-out')) $('w-out').innerHTML = '<p>Weather is not available right now.</p>'; });
    }
  }
  function profile(f) {
    var path = f.type === 'area' ? f.pts.concat([f.pts[0]]) : f.pts, total = G.length(path), n = 80, pts = [], dist = [], i, j = 1, run = 0;
    for (i = 0; i <= n; i++) {
      var d = total * i / n;
      while (j < path.length - 1 && run + G.distance(path[j - 1], path[j]) < d) { run += G.distance(path[j - 1], path[j]); j++; }
      var seg = G.distance(path[j - 1], path[j]) || 1, t = Math.max(0, Math.min(1, (d - run) / seg));
      pts.push([path[j - 1][0] + (path[j][0] - path[j - 1][0]) * t, path[j - 1][1] + (path[j][1] - path[j - 1][1]) * t]);
      dist.push(d);
    }
    $('f-chart').innerHTML = '<p>Getting heights…</p>';
    json('https://api.open-meteo.com/v1/elevation?latitude=' + pts.map(function (p) { return p[0].toFixed(5); }).join(',') + '&longitude=' + pts.map(function (p) { return p[1].toFixed(5); }).join(','))
      .then(function (d) {
        var z = d.elevation, up = 0, k;
        for (k = 1; k < z.length; k++) up += Math.max(0, z[k] - z[k - 1]);
        window.HChart($('f-chart'), { title: 'Height profile', x: dist.map(function (v) { return total > 5000 ? (v / 1000).toFixed(1) : Math.round(v); }), series: [{ name: 'Height', values: z }], unit: 'm', xLabel: 'distance (' + (total > 5000 ? 'km' : 'm') + ')' });
        $('f-chart').insertAdjacentHTML('beforeend', '<p class="thint">Lowest ' + Math.round(Math.min.apply(null, z)) + ' m, highest ' + Math.round(Math.max.apply(null, z)) + ' m, total climb ' + Math.round(up) + ' m (90 m elevation model).</p>');
      }).catch(function () { $('f-chart').innerHTML = '<p>Heights are not available right now. Try again later.</p>'; });
  }
  function quakes() {
    var L = window.L;
    $('q-out').innerHTML = '<p>Loading…</p>';
    var p = here();
    json('https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&minmagnitude=3&orderby=time&limit=40&maxradiuskm=500&latitude=' + p[0].toFixed(3) + '&longitude=' + p[1].toFixed(3) +
      '&starttime=' + new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10)).then(function (d) {
        helpers.clearLayers();
        d.features.forEach(function (f) {
          L.circleMarker([f.geometry.coordinates[1], f.geometry.coordinates[0]], { radius: 3 + f.properties.mag * 2, color: '#b3122e', fillOpacity: .4 }).addTo(helpers)
            .bindTooltip('M' + f.properties.mag + ' · ' + esc(f.properties.place));
        });
        $('q-out').innerHTML = d.features.length ? '<ul class="pt-list">' + d.features.slice(0, 10).map(function (f) {
          return '<li><span>M' + f.properties.mag + ' · ' + esc(f.properties.place) + '<small>' + new Date(f.properties.time).toLocaleString() + ' · depth ' + Math.round(f.geometry.coordinates[2]) + ' km</small></span></li>';
        }).join('') + '</ul><p class="thint">USGS, magnitude 3 and above within 500 km.</p>' : '<p>No earthquakes of magnitude 3 or more within 500 km in the last 30 days.</p>';
      }).catch(function () { $('q-out').innerHTML = '<p>The earthquake service is not reachable right now.</p>'; });
  }

  function start() {
    var L = window.L;
    function tiles(url, options) { return L.tileLayer(url, options); }
    var osmCredit = '&copy; OpenStreetMap contributors';
    var base = {
      'Street': tiles('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: osmCredit }),
      'Topographic (contours)': tiles('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', { maxZoom: 17, attribution: osmCredit + ', SRTM · OpenTopoMap (CC-BY-SA)' }),
      'Cycle': tiles('https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png', { maxZoom: 19, attribution: osmCredit + ' · CyclOSM' }),
      'Humanitarian': tiles('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', { maxZoom: 19, attribution: osmCredit + ' · HOT' }),
      'Satellite (Sentinel-2)': tiles('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2023_3857/default/g/{z}/{y}/{x}.jpg', { maxZoom: 18, maxNativeZoom: 15, attribution: '<a href="https://s2maps.eu">Sentinel-2 cloudless</a> by EOX (Copernicus Sentinel data 2023), CC BY-NC-SA 4.0' }),
      'NASA Blue Marble': tiles('https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_ShadedRelief_Bathymetry/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg', { maxZoom: 18, maxNativeZoom: 8, attribution: 'NASA GIBS' }),
      'Earth at night': tiles('https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png', { maxZoom: 18, maxNativeZoom: 8, attribution: 'NASA GIBS' })
    };
    var over = {
      'Hiking routes': tiles('https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png', { maxZoom: 18, attribution: 'waymarkedtrails.org (CC-BY-SA)' }),
      'Railways': tiles('https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png', { maxZoom: 19, attribution: 'OpenRailwayMap (CC-BY-SA)' }),
      'Terrain shading': tiles('https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/ASTER_GDEM_Greyscale_Shaded_Relief/default/GoogleMapsCompatible_Level12/{z}/{y}/{x}.jpg', { maxZoom: 18, maxNativeZoom: 12, opacity: .35, attribution: 'NASA ASTER' })
    };
    store.xyz.forEach(function (x) { base[x.name] = tiles(x.url, { maxZoom: 19, attribution: esc(x.name) }); });
    map = L.map('m-map', { layers: [base[store.layers.base] || base.Street] }).setView(store.view ? store.view[0] : [28.2, 84.1], store.view ? store.view[1] : 7);
    (store.layers.over || []).forEach(function (n) { if (over[n]) over[n].addTo(map); });
    L.control.layers(base, over).addTo(map);
    L.control.scale({ imperial: false }).addTo(map);
    shapes = L.layerGroup().addTo(map); helpers = L.layerGroup().addTo(map); meLayer = L.layerGroup().addTo(map);
    map.on('baselayerchange', function (e) { store.layers.base = e.name; persist(); });
    map.on('overlayadd overlayremove', function () { store.layers.over = Object.keys(over).filter(function (n) { return map.hasLayer(over[n]); }); persist(); });
    map.on('click', function (e) {
      var w = e.latlng.wrap(), p = [w.lat, w.lng];
      if (mode === 'route') routeClick(p);
      else if (mode === 'pan') {
        clicked = p; helpers.clearLayers();
        L.circleMarker(p, { radius: 8, color: '#fff', weight: 3, fillColor: '#b3122e', fillOpacity: 1, interactive: false }).addTo(helpers);
        if (tab !== 'place') tab = 'info';
        panel();
        say(p[0].toFixed(6) + ', ' + p[1].toFixed(6) + ' · full details below the map.');
      }
      else addVertex(p);
    });
    function position(e) {
      var c = (e && e.latlng ? e.latlng : map.getCenter()).wrap(), u = G.utm(c.lat, c.lng);
      $('m-pos').textContent = c.lat.toFixed(6) + ', ' + c.lng.toFixed(6) + ' · UTM ' + u.zone + u.hemi + ' ' + u.e.toFixed(0) + ' E ' + u.n.toFixed(0) + ' N';
    }
    map.on('mousemove move', position);
    map.on('moveend', function () { store.view = [[map.getCenter().lat, map.getCenter().lng], map.getZoom()]; persist(); });
    position();
    draw(); panel();
    say('Tap the map for coordinates, or choose Point, Line, Area or Route.');
  }

  root.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !map) return;
    var id = b.id;
    if (b.hasAttribute('data-mode')) {
      var m = b.getAttribute('data-mode');
      if (drawing) finish();
      mode = m; route = []; helpers.clearLayers(); draw();
      say({ pan: 'Tap the map for coordinates.', point: 'Tap the map to save a point.', line: 'Tap the map to add points, then Finish.', area: 'Tap the corners, then Finish.', route: 'Tap the start point.' }[m]);
    } else if (b.hasAttribute('data-tab')) { tab = b.getAttribute('data-tab'); panel(); }
    else if (id === 'm-undo') {
      var f = drawing || selected;
      if (!f || store.features.indexOf(f) === -1) f = store.features[store.features.length - 1];
      if (!f) return;
      f.pts.pop();
      if (!f.pts.length) { store.features.splice(store.features.indexOf(f), 1); if (f === drawing) drawing = null; if (f === selected) selected = null; }
      draw(); panel();
    }
    else if (id === 'm-done') finish();
    else if (id === 'm-me') map.locate({ setView: true, maxZoom: 17, enableHighAccuracy: true }).once('locationfound', function (x) { me(x.latlng.lat, x.latlng.lng, x.accuracy); say('You are within about ' + Math.round(x.accuracy) + ' m of the blue dot.'); })
      .once('locationerror', function () { say('Your location could not be read. Check the browser permission.'); });
    else if (id === 'm-full') { var box = $('m-wrap'); if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen().then(function () { map.invalidateSize(); }); }
    else if (id === 'm-keep') {
      var at = here().slice(), f = { type: 'point', name: next('point'), note: '', color: COLORS[0], pts: [at] };
      store.features.push(f); selected = f; draw(); say(f.name + ' saved.');
    }
    else if (id === 'm-copy') { var p = here(); if (navigator.clipboard) navigator.clipboard.writeText(p[0].toFixed(6) + ', ' + p[1].toFixed(6)).then(function () { b.textContent = 'Copied'; }); }
    else if (b.hasAttribute('data-open')) { selected = store.features[+b.getAttribute('data-open')]; draw(); panel(); $('m-panel').scrollIntoView(); }
    else if (b.hasAttribute('data-colour') && selected) { selected.color = b.getAttribute('data-colour'); draw(); panel(); }
    else if (id === 'f-zoom' && selected) { if (selected.type === 'point') map.setView(selected.pts[0], 17); else map.fitBounds(selected.pts.map(function (q) { return [q[0], q[1]]; }), { padding: [30, 30] }); $('m-wrap').scrollIntoView(); }
    else if (id === 'f-profile' && selected && selected.pts.length > 1) profile(selected);
    else if (id === 'f-delete' && selected) { store.features.splice(store.features.indexOf(selected), 1); if (selected === drawing) drawing = null; selected = null; draw(); panel(); }
    else if (id === 'f-clear') { if (window.confirm('Delete all ' + store.features.length + ' features saved on this device?')) { store.features = []; selected = drawing = null; draw(); panel(); } }
    else if (id === 'g-start') { if (gps.watch === null) gpsStart(); else gpsStop(); panel(); }
    else if (id === 'g-add') {
      if (!gps.last) { gpsStart(); say('Waiting for the first GPS reading…'); return; }
      var keep = mode;
      if (mode !== 'line' && mode !== 'area') mode = 'point';
      addVertex(gps.last.p.slice());
      mode = keep === 'line' || keep === 'area' ? keep : 'pan'; draw();
    }
    else if (id === 'g-avg') average(15);
    else if (id === 'g-track') {
      if (gps.track) { if (gps.track.pts.length < 2) store.features.splice(store.features.indexOf(gps.track), 1); gps.track = null; draw(); }
      else { gpsStart(); gps.track = { type: 'line', name: 'Track ' + new Date().toISOString().slice(5, 16).replace('T', ' '), note: 'recorded track', color: COLORS[4], pts: [] }; store.features.push(gps.track); }
      panel();
    }
    else if (b.hasAttribute('data-export')) {
      var list = store.features.filter(function (x) { return x.pts.length; });
      if (!list.length) { say('Save a point, line or area first.'); return; }
      var kind = b.getAttribute('data-export'), types = { kml: 'application/vnd.google-earth.kml+xml', geojson: 'application/geo+json', csv: 'text/csv', dxf: 'application/dxf', gpx: 'application/gpx+xml' };
      download('map.' + kind, types[kind], G[kind](list));
    }
    else if (id === 'x-add') {
      var name = $('x-name').value.trim(), url = $('x-url').value.trim();
      if (!name || !/^https:\/\/.*\{z\}.*/.test(url)) { say('Give a name and an https address containing {z}, {x} and {y}.'); return; }
      store.xyz.push({ name: name, url: url }); store.layers.base = name; persist(); window.location.reload();
    }
    else if (b.hasAttribute('data-xyz')) { store.xyz.splice(+b.getAttribute('data-xyz'), 1); persist(); window.location.reload(); }
    else if (id === 'q-show') quakes();
  });
  root.addEventListener('change', function (e) {
    if (e.target.id === 's-what') series(e.target.value);
    else if (e.target.id === 'f-name' && selected) { selected.name = e.target.value.trim() || selected.name; draw(); }
    else if (e.target.id === 'f-note' && selected) { selected.note = e.target.value; persist(); }
    else if (e.target.id === 'm-file' && e.target.files[0]) {
      var file = e.target.files[0], reader = new FileReader();
      reader.onload = function () {
        var list;
        try { list = G.parse(String(reader.result), file.name); } catch (err) { say('That file could not be read.'); return; }
        if (!list.length) { say('No points, lines or areas were found in that file.'); return; }
        list.forEach(function (f) { f.color = COLORS[f.type === 'point' ? 0 : f.type === 'line' ? 1 : 2]; f.name = f.name || next(f.type); store.features.push(f); });
        draw(); panel();
        var all = [];
        list.forEach(function (f) { f.pts.forEach(function (p) { all.push([p[0], p[1]]); }); });
        map.fitBounds(all, { padding: [30, 30], maxZoom: 16 });
        say('Imported ' + list.length + ' feature(s) from ' + file.name + '.');
      };
      reader.readAsText(file);
    }
  });
  $('m-find').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('m-q').value.trim();
    if (!q || !map) return;
    function go(lat, lon, zoom, label) {
      clicked = [lat, lon]; map.setView(clicked, zoom); helpers.clearLayers();
      window.L.circleMarker(clicked, { radius: 9, color: '#fff', weight: 3, fillColor: '#b3122e', fillOpacity: 1, interactive: false }).addTo(helpers);
      say(label); tab = 'info'; panel();
    }
    var at = window.parseCoords(q);
    if (at) { go(at[0], at[1], 15, 'Showing ' + at[0].toFixed(6) + ', ' + at[1].toFixed(6)); return; }
    json('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(q)).then(function (list) {
      if (list.length) go(+list[0].lat, +list[0].lon, 14, list[0].display_name);
      else say('No place found for that search.');
    }).catch(function () { say('Search is not reachable right now.'); });
  });
  document.addEventListener('fullscreenchange', function () { if (map) setTimeout(function () { map.invalidateSize(); }, 200); });

  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
  css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; css.crossOrigin = '';
  var js = document.createElement('script');
  js.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
  js.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; js.crossOrigin = '';
  js.onload = start;
  js.onerror = function () { say('The map could not load. Check your internet connection.'); };
  document.head.appendChild(css);
  document.head.appendChild(js);
})();
