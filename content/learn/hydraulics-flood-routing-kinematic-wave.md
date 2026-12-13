+++
title = "Flood routing (kinematic wave)"
description = "On steep channels friction and gravity dominate, and the momentum equation reduces to uniform flow: the kinematic wave."
url = "/learn/hydraulics/flood-routing-kinematic-wave/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 8
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>On steep channels friction and gravity dominate, and the momentum equation reduces to uniform flow: the <b>kinematic wave</b>. In the non-linear form deeper water travels faster, so the flood front steepens; the linear form moves the wave at one speed. Here it is solved by an explicit upwind scheme.</p>
<p class="hd-eq">∂A/∂t + ∂Q/∂x = 0, Q = α A^(5/3)</p>
<p class="hd-eq">Wave celerity c = dQ/dA = (5/3) V</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel width (m): 50</li>
<li>Manning n: 0.035</li>
<li>Bed slope: 0.005</li>
<li>Reach length (km): 20</li>
<li>Base flow (m³/s): 50</li>
<li>Peak flow (m³/s): 500</li>
<li>Time to peak (h): 3</li>
<li>Flood duration (h): 9</li>
</ul><h3>Results</h3><ul>
<li>Peak at the downstream end: <b>495 m³/s</b></li>
<li>Time of that peak: <b>3.90 h</b></li>
<li>Travel time of the peak: <b>0.90 h</b></li>
<li>Wave celerity: <b>5.03 m/s</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood hydrographs</li></ul></div>
</article>
