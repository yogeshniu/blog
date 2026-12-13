+++
title = "Dispersion and false diffusion"
description = "A pollutant or sediment cloud is carried by the flow and spreads by diffusion. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/dispersion-and-false-diffusion/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 14
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A pollutant or sediment cloud is carried by the flow and spreads by diffusion. A <b>first-order upwind</b> scheme adds artificial spreading (false diffusion); a <b>second-order</b> scheme smears much less but can overshoot. Both are compared with the exact Gaussian solution.</p>
<p class="hd-eq">∂C/∂t + U ∂C/∂x = D ∂²C/∂x²</p>
<p class="hd-eq">False diffusion D_f ≈ U Δx (1 − Cr) / 2, Cr = U Δt/Δx</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Velocity U (m/s): 1</li>
<li>Diffusion coefficient D (m²/s): 0.5</li>
<li>Reach length (m): 400</li>
<li>Grid spacing Δx (m): 4</li>
<li>Time step Δt (s): 2</li>
<li>Time (s): 200</li>
<li>Initial cloud width σ (m): 10</li>
</ul><h3>Results</h3><ul>
<li>Courant number: <b>0.50</b></li>
<li>Diffusion number: <b>0.06</b></li>
<li>False diffusion (first order): <b>1.00 m²/s</b></li>
<li>Exact peak: <b>0.58</b></li>
<li>First-order peak: <b>0.38</b></li>
<li>Second-order peak: <b>0.56</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Concentration along the reach</li></ul></div>
</article>
