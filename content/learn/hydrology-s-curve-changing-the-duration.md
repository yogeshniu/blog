+++
title = "S-curve: changing the duration"
description = "To get a unit hydrograph for a different storm duration, first add it to itself again and again (the S-curve: endless rain at 1 cm per D hours), then…"
url = "/learn/hydrology/s-curve-changing-the-duration/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
part = 7
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>To get a unit hydrograph for a different storm duration, first add it to itself again and again (the <b>S-curve</b>: endless rain at 1 cm per D hours), then subtract an S-curve shifted by the new duration and rescale.</p>
<p class="hd-eq">S(t) = U(t) + U(t − D) + U(t − 2D) + …</p>
<p class="hd-eq">U_new(t) = [S(t) − S(t − D′)] × D / D′</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="wSvFrX48JOo" title="S-Hydrograph" >}}

<p class="flow-cap">S-Hydrograph, by Seema Shah-Fairbank on YouTube (5:41)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Unit hydrograph ordinates at the time step (m³/s): 0, 20, 60, 82, 70, 47, 30, 17, 8, 2, 0</li>
<li>Time step of the ordinates (h): 2</li>
<li>Its duration D (h): 4</li>
<li>New duration D′ (h): 2</li>
</ul><h3>Results</h3><ul>
<li>S-curve levels off near: <b>168 m³/s</b></li>
<li>New peak: <b>84.0 m³/s per cm</b></li>
<li>Old peak: <b>82.0 m³/s per cm</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>S-curve</li><li>Old and new unit hydrographs</li></ul></div>
</article>
