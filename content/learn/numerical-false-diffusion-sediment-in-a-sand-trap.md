+++
title = "False diffusion: sediment in a sand trap"
description = "Sediment released at the surface settles while the water carries it along. Free online calculator with graphs and a worked example."
url = "/learn/numerical/false-diffusion-sediment-in-a-sand-trap/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 3
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Sediment released at the surface settles while the water carries it along. With no turbulence it should stay a sharp band. A <b>first-order upwind</b> grid spreads it anyway: this error looks like diffusion and is called false (numerical) diffusion. It is worst when flow crosses the grid at an angle.</p>
<p class="hd-eq">c_P = (a_W c_W + a_N c_N) / (a_W + a_N)</p>
<p class="hd-eq">a_W = U Δy,  a_N = w Δx</p>
<p class="hd-eq">False diffusivity ≈ U Δx Δy sin 2θ / [4 (Δy sin³θ + Δx cos³θ)]</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Water velocity U (m/s): 0.3</li>
<li>Fall velocity w (m/s): 0.06</li>
<li>Cell length Δx (m): 5</li>
<li>Cell height Δy (m): 1</li>
<li>Cells along: 6</li>
<li>Cells down: 5</li>
<li>Grid refinement: none</li>
</ul><h3>Results</h3><ul>
<li>Highest concentration in the bottom row: <b>0.14</b></li>
<li>Without false diffusion it would be: <b>1.00</b></li>
<li>Estimated false diffusivity: <b>0.03 m²/s</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Concentration along the bottom row</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Refine the grid 16 times. How much of the smearing goes away, and how many more cells did it take?</p></div>
</article>
