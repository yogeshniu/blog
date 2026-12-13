+++
title = "Seepage under a dam: Jacobi, Gauss-Seidel, SOR"
description = "Steady seepage obeys the Laplace equation. Free online calculator with graphs and a worked example."
url = "/learn/numerical/seepage-under-a-dam-jacobi-gauss-seidel-sor/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 1
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Steady seepage obeys the <b>Laplace equation</b>. On a grid, each head is the average of its neighbours, so we sweep the grid until nothing changes. How the sweep uses new values decides how fast it converges.</p>
<p class="hd-eq">∂²h/∂x² + ∂²h/∂z² = 0</p>
<p class="hd-eq">h_P = [(h_W + h_E)/Δx² + (h_N + h_S)/Δz²] / (2/Δx² + 2/Δz²)</p>
<p class="hd-eq">SOR: h = h_old + ω (h_new − h_old),  1 &lt; ω &lt; 2</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Water head upstream H (m): 10</li>
<li>Dam base width B (m): 20</li>
<li>Depth of the permeable layer D (m): 12</li>
<li>Permeability k (m/day): 2</li>
<li>Method: SOR</li>
<li>SOR factor ω: 1.8</li>
</ul><h3>Results</h3><ul>
<li>Seepage per metre of dam: <b>6.52 m³/day</b></li>
<li>Uplift force per metre: <b>973 kN</b></li>
<li>Sweeps: Jacobi: <b>1339</b></li>
<li>Sweeps: Gauss-Seidel: <b>880</b></li>
<li>Sweeps: SOR: <b>169</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Uplift pressure head along the base</li><li>Convergence of the chosen method</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Try ω = 1.0, 1.5, 1.8 and 1.95. Which needs the fewest sweeps?</p></div>
</article>
