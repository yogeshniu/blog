+++
title = "Pipe network (Hardy Cross)"
description = "In a looped network the flows must satisfy two rules: what enters a junction leaves it, and the head losses round every loop add to zero."
url = "/learn/hydraulics/pipe-network-hardy-cross/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 22
weight = 23
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>In a looped network the flows must satisfy two rules: what enters a junction leaves it, and the head losses round every loop add to zero. <b>Hardy Cross</b> starts from flows that satisfy the first rule and corrects each loop until the second is met. This is a two-loop network: water enters at A and is drawn at B, C and D.</p>
<p class="hd-eq">h = r Q|Q|,  r = 8 f L / (g π² D⁵)</p>
<p class="hd-eq">Loop correction ΔQ = −Σ h / Σ (2 r |Q|)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="pxCWxGHKo2M" title="Hardy Cross Method" >}}

<p class="flow-cap">Hardy Cross Method, by Kenneth Lamb on YouTube (7:33)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Inflow at A (L/s): 100</li>
<li>Demand at B (L/s): 30</li>
<li>Demand at C (L/s): 40</li>
<li>Length of each outer pipe (m): 500</li>
<li>Outer pipe diameter (mm): 250</li>
<li>Diagonal pipe A–C diameter (mm); its length is 1.41 × outer: 200</li>
<li>Friction factor: 0.02</li>
</ul><h3>Results</h3><ul>
<li>A to B: <b>40.1 L/s</b></li>
<li>B to C: <b>10.1 L/s</b></li>
<li>A to C: <b>19.9 L/s</b></li>
<li>A to D: <b>40.1 L/s</b></li>
<li>D to C: <b>10.1 L/s</b></li>
<li>Head loss A to C: <b>1.44 m</b></li>
<li>Iterations: <b>13.0</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>How fast the correction shrinks</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the middle pipe very small. Which route takes over its flow?</p></div>
</article>
