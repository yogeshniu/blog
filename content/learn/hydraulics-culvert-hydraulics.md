+++
title = "Culvert hydraulics"
description = "A culvert is limited either at its entrance (inlet control, acting like a weir or an orifice) or by the whole barrel and tailwater (outlet control)."
url = "/learn/hydraulics/culvert-hydraulics/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 13
weight = 14
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A culvert is limited either at its entrance (<b>inlet control</b>, acting like a weir or an orifice) or by the whole barrel and tailwater (<b>outlet control</b>). The design headwater is the larger of the two. This is a simplified box-culvert check.</p>
<p class="hd-eq">Inlet, submerged: Q = C_d B H √(2g (HW − H/2))</p>
<p class="hd-eq">Outlet: HW = TW + (1 + K_e + 2 g n² L / R^(4/3)) V²/2g − S₀ L</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="jyOb9fkYN1M" title="2022-03 - Inlet and Outlet Control of Culvert" >}}

<p class="flow-cap">2022-03 - Inlet and Outlet Control of Culvert, by Eddy Lau on YouTube (1:06)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Discharge (m³/s): 12</li>
<li>Barrel width (m): 2.5</li>
<li>Barrel height (m): 2</li>
<li>Length (m): 30</li>
<li>Barrel slope: 0.01</li>
<li>Manning n: 0.015</li>
<li>Entrance loss coefficient: 0.5</li>
<li>Tailwater depth (m): 1</li>
</ul><h3>Results</h3><ul>
<li>Headwater depth: <b>2.14 m</b></li>
<li>Inlet control gives: <b>2.14 m</b></li>
<li>Outlet control gives: <b>1.89 m</b></li>
<li>Barrel velocity (full): <b>2.40 m/s</b></li>
<li>Headwater ÷ height: <b>1.07</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Headwater rating</li></ul></div>
</article>
