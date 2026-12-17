+++
title = "Floods in a Nepal river with no gauge (WECS/DHM)"
description = "Most small rivers in Nepal have never been measured. Free design calculator with graphs."
url = "/learn/design/floods-in-a-nepal-river-with-no-gauge-wecs-dhm/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 34
weight = 35
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Most small rivers in Nepal have never been measured. The Water and Energy Commission Secretariat and the Department of Hydrology and Meteorology (<b>WECS/DHM</b>) studied the gauged rivers and found that the flood peak depends mainly on the catchment area <b>below 3000 m</b>, where the heavy monsoon rain falls.</p><p>Two equations give the 2 year and the 100 year floods; a normal-variate factor S gives any other return period. These are regional estimates: check them against flood marks on the banks and what villagers remember. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.</p>
<p class="hd-eq">Q₂ = 1.8767 (A₃₀₀₀ + 1)^0.8783</p>
<p class="hd-eq">Q₁₀₀ = 14.630 (A₃₀₀₀ + 1)^0.7342</p>
<p class="hd-eq">Q_T = e^(ln Q₂ + S σ),  σ = ln(Q₁₀₀ / Q₂) / 2.326</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Catchment area below 3000 m (km²): 97.7</li><li>Return period: 20 years</li></ul><h3>Results</h3><ul><li>Flood for the chosen return period: <b>283 m³/s</b></li><li>2 year flood: <b>106 m³/s</b></li><li>100 year flood: <b>426 m³/s</b></li><li>Chance of being exceeded in any year: <b>5.00 %</b></li></ul><h3>Step by step</h3><ol><li>Q₂ = 1.8767 × (97.7 + 1)^0.8783 = 105.9 m³/s.</li><li>Q₁₀₀ = 14.630 × (97.7 + 1)^0.7342 = 426.1 m³/s.</li><li>σ = ln(426.1 / 105.9) / 2.326 = 0.5984.</li><li>Q_T = e^(ln 105.9 + 1.645 × 0.5984) = 283.5 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood against return period</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the area. Does the flood double?</p></div>
</article>
