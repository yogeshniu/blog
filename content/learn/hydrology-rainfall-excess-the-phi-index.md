+++
title = "Rainfall excess: the φ index"
description = "To turn a storm into a flood we need the part that runs off. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/rainfall-excess-the-phi-index/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 2
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>To turn a storm into a flood we need the part that runs off. The <b>φ index</b> is a constant loss rate chosen so that the rain above it equals the measured direct runoff.</p>
<p class="hd-eq">Σ max(P_i − φ Δt, 0) = direct runoff depth</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="kCXQmelwjjk" title="Infiltration - Part 1: Phi Index Method" >}}

<p class="flow-cap">Infiltration - Part 1: Phi Index Method, by HydroMohsen on YouTube (4:06)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Rain in each time step (mm): 6, 14, 28, 20, 9, 3</li>
<li>Time step (h): 1</li>
<li>Measured direct runoff (mm): 38</li>
</ul><h3>Results</h3><ul>
<li>φ index: <b>8.25 mm/h</b></li>
<li>Total rain: <b>80.0 mm</b></li>
<li>Losses: <b>42.0 mm</b></li>
<li>Duration of excess rain: <b>4.00 h</b></li>
</ul>
<h3>Step by step</h3><ol><li>Total rain = 80 mm, direct runoff = 38 mm.</li><li>Guess a loss per step, subtract it from every step (never below zero) and add what is left.</li><li>The loss that leaves exactly 38 mm is 8.25 mm per step, so φ = 8.25 mm/h.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rain and rainfall excess</li></ul></div>
</article>
