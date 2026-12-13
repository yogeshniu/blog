+++
title = "Water entering dry soil: Richards equation"
description = "Flow in partly saturated soil: both the conductivity and the stored water depend on the pressure head, so the equation is strongly nonlinear."
url = "/learn/numerical/water-entering-dry-soil-richards-equation/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 7
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Flow in partly saturated soil: both the conductivity and the stored water depend on the pressure head, so the equation is strongly <b>nonlinear</b>. It is solved implicitly, iterating within each time step, with van Genuchten soil curves (saturated from 2 cm of suction).</p>
<p class="hd-eq">∂θ/∂t = ∂/∂z [K(h)(∂h/∂z − 1)]  (z downward)</p>
<p class="hd-eq">θ(h) = θ_r + (θ_s − θ_r)[1 + |αh|ⁿ]^(−m),  m = 1 − 1/n</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Soil: Loam</li>
<li>Column depth (m): 1</li>
<li>Starting pressure head (m, negative): -3</li>
<li>Head at the surface (m): 0</li>
<li>Time (hours): 6</li>
</ul><h3>Results</h3><ul>
<li>Water taken in: <b>93.5 mm</b></li>
<li>Depth of the wetting front: <b>0.38 m</b></li>
<li>Saturated conductivity: <b>1.04 cm/h</b></li>
<li>Mass balance error: <b>0.000262 %</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>The wetting front moving down</li><li>Moisture with depth at the end</li><li>Water taken in over time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Compare sand and clay loam for the same six hours.</p></div>
</article>
