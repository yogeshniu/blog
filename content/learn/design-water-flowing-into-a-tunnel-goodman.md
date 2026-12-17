+++
title = "Water flowing into a tunnel (Goodman)"
description = "A tunnel below the water table behaves like a long drain. Free design calculator with graphs."
url = "/learn/design/water-flowing-into-a-tunnel-goodman/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 104
weight = 105
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A tunnel below the water table behaves like a long drain. Sudden inflows can flood the face, soften the rock and dry up village springs above.</p><p>A simple formula gives the steady inflow per metre from the rock permeability and the height of water above the tunnel. Reality is patchy: most water arrives from a few fracture zones.</p>
<p class="hd-eq">q = 2π k H / ln(2H / r)</p>
<p class="hd-eq">k = permeability, H = water table height above the tunnel, r = radius</p>
<p class="hd-eq">Grouting lowers k and so lowers the inflow</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Permeability k (m/s): 1e-7</li><li>Water head above tunnel (m): 100</li><li>Tunnel radius (m): 2.5</li><li>Length in wet rock (m): 1000</li></ul><h3>Results</h3><ul><li>Inflow per 100 m: <b>1.43 litres per second</b></li><li>Total inflow: <b>14.3 litres per second</b></li><li>Water in a day: <b>1,239 m³</b></li></ul><h3>Step by step</h3><ol><li>q = 2π × 1e-7 × 100 / ln(2×100/2.5) = 1.43e-5 m³/s per metre.</li><li>Over 1000 m: 14.34 litres per second.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Inflow against water head</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Grouting cuts k by ten. What happens to the pumping?</p></div>
</article>
