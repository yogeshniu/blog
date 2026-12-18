+++
title = "Peak flood from a small catchment (rational method)"
description = "For a small catchment the rational method gives a quick peak flood: the peak flow is a share of the rain that falls on the catchment, at the rate… Free design calculator with graphs."
url = "/learn/design/peak-flood-from-a-small-catchment-rational-method/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 157
weight = 158
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>For a small catchment the <b>rational method</b> gives a quick peak flood: the peak flow is a share of the rain that falls on the catchment, at the rate it falls in the time the water needs to run from the farthest point to the outlet. That time is the <b>time of concentration</b>.</p><p>It suits catchments up to a few tens of square kilometres, such as the gullies that cross a canal or the slopes above a powerhouse.</p>
<p class="hd-eq">Q = C i A / 3.6  (i in mm/h, A in km², Q in m³/s)</p>
<p class="hd-eq">Kirpich: t_c = 0.0195 L^0.77 S^(−0.385) minutes (L in m, S in m/m)</p>
<p class="hd-eq">Rain rate for t_c hours: i = (P₂₄ / 24)(24 / t_c)^(2/3)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Catchment area (km²): 4</li><li>Runoff coefficient (0.2 to 0.9): 0.5</li><li>Longest flow path (km): 3.5</li><li>Fall along the path (m): 600</li><li>Design rain in 24 hours (mm): 150</li></ul><h3>Results</h3><ul><li>Slope of the path: <b>0.17 m/m</b></li><li>Time of concentration: <b>20.6 min</b></li><li>Rain rate: <b>106 mm/h</b></li><li>Peak flood: <b>58.9 m³/s</b></li></ul><h3>Step by step</h3><ol><li>S = 600 / 3500 = 0.1714.</li><li>t_c = 0.0195 × 3500^0.77 × 0.1714^(−0.385) = 20.6 min.</li><li>i = (150 / 24) × (24 / 0.3433)^(2/3) = 106.1 mm/h.</li><li>Q = 0.5 × 106.1 × 4 / 3.6 = 58.92 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Peak flood against runoff coefficient</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Clear the forest so that C rises from 0.5 to 0.7. How much does the peak flood grow?</p></div>
</article>
