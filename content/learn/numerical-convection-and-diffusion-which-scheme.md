+++
title = "Convection and diffusion: which scheme?"
description = "When flow carries something that also spreads, the Peclet number says which effect wins. Free online calculator with graphs and a worked example."
url = "/learn/numerical/convection-and-diffusion-which-scheme/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 2
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When flow carries something that also spreads, the <b>Peclet number</b> says which effect wins. Central differencing is accurate but wiggles when the cell Peclet number exceeds 2; upwind never wiggles but smears. Hybrid and power law switch between them.</p>
<p class="hd-eq">d(ρuφ)/dx = d(Γ dφ/dx)/dx</p>
<p class="hd-eq">F = ρu,  D = Γ/Δx,  Pe = F/D</p>
<p class="hd-eq">Exact: (φ−φ₀)/(φ_L−φ₀) = (e^(ρux/Γ) − 1) / (e^(ρuL/Γ) − 1)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Velocity u (m/s): 2.5</li>
<li>Diffusion coefficient Γ (kg/m·s): 0.1</li>
<li>Density ρ (kg/m³): 1</li>
<li>Length (m): 1</li>
<li>Number of cells: 5</li>
<li>φ at the left end: 1</li>
<li>φ at the right end: 0</li>
</ul><h3>Results</h3><ul>
<li>Cell Peclet number: <b>5.00</b></li>
<li>Largest error: central: <b>1.55</b></li>
<li>Largest error: upwind: <b>0.20</b></li>
<li>Largest error: hybrid: <b>0.20</b></li>
<li>Largest error: power law: <b>0.20</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Schemes against the exact solution</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Set u = 0.1 (central is nearly exact), then 2.5 with 5 cells and with 20 cells.</p></div>
</article>
