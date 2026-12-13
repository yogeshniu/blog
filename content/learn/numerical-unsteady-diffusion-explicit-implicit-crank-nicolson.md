+++
title = "Unsteady diffusion: explicit, implicit, Crank-Nicolson"
description = "Heat in a rod, or pollutant in still water, evolves in time. Free online calculator with graphs and a worked example."
url = "/learn/numerical/unsteady-diffusion-explicit-implicit-crank-nicolson/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 4
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Heat in a rod, or pollutant in still water, evolves in time. An <b>explicit</b> step is cheap but blows up if the step is too large; an <b>implicit</b> step solves all points together and stays stable; <b>Crank-Nicolson</b> averages the two for second-order accuracy.</p>
<p class="hd-eq">∂u/∂t = α ∂²u/∂x²  (here α = 1, length 1)</p>
<p class="hd-eq">r = α Δt / Δx²</p>
<p class="hd-eq">Explicit is stable only for r ≤ ½</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Scheme: Explicit</li>
<li>Number of intervals: 30</li>
<li>r = Δt/Δx²: 0.45</li>
<li>Time: 0.02</li>
</ul><h3>Results</h3><ul>
<li>Time steps: <b>40</b></li>
<li>Largest error: <b>0.00320</b></li>
<li>Stable?: <b>yes</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Watch it evolve</li><li>Result and exact solution</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Run the explicit scheme with r = 0.45, then r = 0.55, and play the animation.</p></div>
</article>
