+++
title = "Reservoir routing (level pool)"
description = "A reservoir stores part of a flood and releases it later. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/reservoir-routing-level-pool/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 19
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A reservoir stores part of a flood and releases it later. With a flat water surface, storage depends only on level, so <b>inflow minus outflow equals the rate of storage</b>. The outflow here is over an ungated spillway.</p>
<p class="hd-eq">A_s dh/dt = I(t) − C L h^1.5</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="vs1H-MBVOyg" title="Dam Reservoir Routing: Puls Method with Animation" >}}

<p class="flow-cap">Dam Reservoir Routing: Puls Method with Animation, by Amro Mohamed Elfeki on YouTube (5:06)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Reservoir surface area (ha): 150</li>
<li>Spillway length (m): 40</li>
<li>Spillway coefficient: 2</li>
<li>Base inflow (m³/s): 50</li>
<li>Flood peak (m³/s): 800</li>
<li>Time to peak (h): 6</li>
<li>Flood duration (h): 18</li>
</ul><h3>Results</h3><ul>
<li>Outflow peak: <b>669 m³/s</b></li>
<li>Flood peak reduced by: <b>16.4 %</b></li>
<li>Delay of the peak: <b>2.10 h</b></li>
<li>Highest water above crest: <b>4.12 m</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Inflow and outflow</li><li>Water above the crest</li></ul></div>
</article>
