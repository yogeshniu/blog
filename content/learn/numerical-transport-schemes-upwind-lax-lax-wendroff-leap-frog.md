+++
title = "Transport schemes: upwind, Lax, Lax-Wendroff, leap-frog"
description = "A shape carried by a steady current should arrive unchanged. Free online calculator with graphs and a worked example."
url = "/learn/numerical/transport-schemes-upwind-lax-lax-wendroff-leap-frog/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
part = 5
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A shape carried by a steady current should arrive unchanged. Each scheme damages it differently: first-order ones <b>flatten</b> it, second-order ones leave <b>ripples</b>. All explicit ones need a Courant number no larger than 1.</p>
<p class="hd-eq">∂u/∂t + V ∂u/∂x = 0</p>
<p class="hd-eq">Courant number C = V Δt / Δx ≤ 1</p>
<p class="hd-eq">Lax-Wendroff: u − (C/2)(u_E − u_W) + (C²/2)(u_E − 2u + u_W)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Scheme: Upwind</li>
<li>Starting shape: Square block</li>
<li>Courant number: 0.8</li>
<li>Grid points: 100</li>
<li>Distance travelled (channel lengths): 1</li>
</ul><h3>Results</h3><ul>
<li>Time steps: <b>125</b></li>
<li>Highest value left: <b>0.98</b></li>
<li>Lowest value: <b>1.34e-26</b></li>
<li>Average error: <b>0.07</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Watch the shape travel</li><li>Computed and exact</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Set the Courant number to exactly 1 with the upwind scheme. What happens to the error, and why?</p></div>
</article>
