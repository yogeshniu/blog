+++
title = "Uniform and critical flow"
description = "In uniform flow depth and velocity stay the same along the channel: gravity balances friction, so the energy slope equals the bed slope."
url = "/learn/hydraulics/uniform-and-critical-flow/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 0
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>In <b>uniform flow</b> depth and velocity stay the same along the channel: gravity balances friction, so the energy slope equals the bed slope. <b>Critical flow</b> has the least specific energy for a discharge (Froude number 1). Below it flow is slow and controlled from downstream; above it flow is fast and controlled from upstream.</p>
<p class="hd-eq">Q = (1/n) A R^(2/3) S₀^(1/2)</p>
<p class="hd-eq">Critical: Q² T / (g A³) = 1</p>
<p class="hd-eq">Fr = V / √(g A/T)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="n_u5fPoQDQY" title="Uniform flow in an open channel" >}}

<p class="flow-cap">Uniform flow in an open channel, by Fluids Explained on YouTube (8:42)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel shape: Trapezium</li>
<li>Bed width b (m): 5</li>
<li>Side slope z (H per 1 V): 1.5</li>
<li>Pipe diameter (circular only, m): 2</li>
<li>Discharge Q (m³/s): 20</li>
<li>Manning n: 0.015</li>
<li>Bed slope S₀: 0.001</li>
</ul><h3>Results</h3><ul>
<li>Normal depth: <b>1.37 m</b></li>
<li>Critical depth: <b>1.05 m</b></li>
<li>Velocity at normal depth: <b>2.07 m/s</b></li>
<li>Froude number: <b>0.64</b></li>
<li>Critical slope: <b>0.00258</b></li>
<li>Bed shear stress: <b>9.54 N/m²</b></li>
</ul>
<h3>Step by step</h3><ol><li>Guess a depth and repeat until Manning gives Q = 20 m³/s. It converges at y = 1.37 m.</li><li>Area A = 9.665 m², wetted perimeter P = 9.94 m, so R = A/P = 0.97241 m.</li><li>Check: (1/0.015) × 9.665 × 0.97241^(2/3) × √0.001 = 20 m³/s.</li><li>Velocity V = Q/A = 2.069 m/s; hydraulic depth D = A/T = 1.061 m; Fr = V/√(gD) = 0.64139.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rating curve</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the slope and watch the normal depth fall. Then make the channel rougher (n = 0.03). Which changes the depth more?</p></div>
</article>
