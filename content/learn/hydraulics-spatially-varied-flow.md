+++
title = "Spatially varied flow"
description = "Discharge changes along the channel. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/spatially-varied-flow/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 5
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Discharge changes along the channel. <b>Increasing</b> flow (side-channel spillway, roof gutter): the entering water has no downstream momentum, which doubles the momentum term. <b>Decreasing</b> flow (side weir): water leaves as it goes. Both are integrated here from the downstream end.</p>
<p class="hd-eq">Inflow: dy/dx = (S₀ − S_f − 2 Q q / (g A²)) / (1 − Fr²)</p>
<p class="hd-eq">Side weir: dQ/dx = −(2/3) C_d √(2g) (y − p)^1.5</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="sbFKlGNFRfE" title="Earth dam model with side channel spillway" >}}

<p class="flow-cap">Earth dam model with side channel spillway, by Yaseen Aziz on YouTube (1:49)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Case: Side-channel spillway (inflow)</li>
<li>Channel width (m): 5</li>
<li>Manning n: 0.015</li>
<li>Bed slope: 0.002</li>
<li>Length (m): 40</li>
<li>Inflow per metre (m²/s, spillway case): 1</li>
<li>Discharge at downstream end (m³/s): 40</li>
<li>Depth at downstream end (m): 3</li>
<li>Side weir crest height (m): 2.5</li>
<li>Side weir coefficient: 0.6</li>
</ul><h3>Results</h3><ul>
<li>Depth at upstream end: <b>3.59 m</b></li>
<li>Discharge at upstream end: <b>0.00 m³/s</b></li>
<li>Total inflow: <b>40.0 m³/s</b></li>
<li>Depth at downstream end: <b>3.00 m</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Depth along the channel</li><li>Discharge along the channel</li></ul></div>
</article>
