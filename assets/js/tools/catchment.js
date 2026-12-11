/* Catchment shape, time of concentration, a design-storm hydrograph and a simple water balance. Pure functions, window.CATCH.
 * Standard textbook methods (Gravelius, Horton, Kirpich, Giandotti, SCS curve number, Fu-Budyko).
 */
(function () {
  function km(a, b) {   /* a, b are [lon, lat] */
    var dy = (b[1] - a[1]) * 111.2, dx = (b[0] - a[0]) * 111.2 * Math.cos((a[1] + b[1]) * Math.PI / 360);
    return Math.sqrt(dx * dx + dy * dy);
  }
  function length(line) {
    var s = 0, i;
    for (i = 1; i < line.length; i++) s += km(line[i - 1], line[i]);
    return s;
  }

  /* longest route through the river network, starting at the segment end nearest the outlet [lon, lat] */
  function mainRiver(features, outlet) {
    var nodes = {}, start = null, near = Infinity;
    function id(p) { return p[0].toFixed(4) + ',' + p[1].toFixed(4); }
    features.forEach(function (f) {
      var c = f.geometry.coordinates, a = id(c[0]), b = id(c[c.length - 1]), d = length(c);
      nodes[a] = nodes[a] || { at: c[0], to: [] };
      nodes[b] = nodes[b] || { at: c[c.length - 1], to: [] };
      nodes[a].to.push([b, d]); nodes[b].to.push([a, d]);
    });
    Object.keys(nodes).forEach(function (k) { var d = km(nodes[k].at, outlet); if (d < near) { near = d; start = k; } });
    if (!start) return null;
    var best = { km: 0, head: nodes[start].at }, seen = {}, stack = [[start, 0]];
    seen[start] = true;
    while (stack.length) {
      var item = stack.pop(), node = nodes[item[0]];
      if (item[1] > best.km) best = { km: item[1], head: node.at };
      node.to.forEach(function (n) { if (!seen[n[0]]) { seen[n[0]] = true; stack.push([n[0], item[1] + n[1]]); } });
    }
    return { km: best.km, head: best.head, outlet: nodes[start].at };
  }

  function shape(areaKm2, perimeterKm, lengthKm, riverKm) {
    return {
      compactness: 0.2821 * perimeterKm / Math.sqrt(areaKm2),
      formFactor: areaKm2 / (lengthKm * lengthKm),
      elongation: 2 * Math.sqrt(areaKm2 / Math.PI) / lengthKm,
      density: riverKm / areaKm2
    };
  }

  /* hours. L: main river length (km), S: average slope (m/m), A: km², H: mean height above the outlet (m) */
  function concentration(L, S, A, H) {
    return {
      kirpich: 0.01947 * Math.pow(L * 1000, 0.77) * Math.pow(S, -0.385) / 60,
      giandotti: (4 * Math.sqrt(A) + 1.5 * L) / (0.8 * Math.sqrt(Math.max(1, H)))
    };
  }

  /* SCS curve-number runoff and triangular unit hydrograph for a storm lasting as long as the time of concentration */
  function storm(rain24, tc, area, cn) {
    var duration = Math.max(0.25, Math.min(24, tc));
    var rain = rain24 * Math.pow(duration / 24, 1 / 3);
    var S = 25400 / cn - 254, runoff = rain > 0.2 * S ? Math.pow(rain - 0.2 * S, 2) / (rain + 0.8 * S) : 0;
    var tp = duration / 2 + 0.6 * tc, base = 2.67 * tp, peak = 0.208 * area * runoff / tp;
    var time = [], flow = [], i, t;
    for (i = 0; i <= 40; i++) {
      t = base * i / 40;
      time.push(t);
      flow.push(t <= tp ? peak * t / tp : peak * Math.max(0, (base - t) / (base - tp)));
    }
    return { duration: duration, rain: rain, runoff: runoff, peak: peak, timeToPeak: tp, time: time, flow: flow };
  }

  /* long-term actual evaporation from rainfall P and potential evaporation PET (Fu's form of the Budyko curve) */
  function actualEvaporation(P, PET, w) {
    var r = PET / P;
    w = w || 2.6;
    return P * (1 + r - Math.pow(1 + Math.pow(r, w), 1 / w));
  }

  window.CATCH = { length: length, mainRiver: mainRiver, shape: shape, concentration: concentration, storm: storm, actualEvaporation: actualEvaporation };
})();
