+++
title = "Design flood by convolution"
description = "Because the unit hydrograph is treated as linear, each burst of excess rain makes its own scaled and delayed copy of it."
url = "/learn/hydrology/design-flood-by-convolution/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 6
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Because the unit hydrograph is treated as <b>linear</b>, each burst of excess rain makes its own scaled and delayed copy of it. The flood is the sum of those copies plus baseflow.</p>
<p class="hd-eq">Q_n = Σ P_m · U_(n−m+1) + baseflow</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="mgYaHGN-RHA" title="Convolution" >}}

<p class="flow-cap">Convolution, by Seema Shah-Fairbank on YouTube (7:31)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Unit hydrograph (m³/s per cm): 0, 12, 40, 56, 47, 32, 20, 11, 5, 0</li>
<li>Excess rain in each step (cm): 1.5, 3, 0.8</li>
<li>Baseflow (m³/s): 20</li>
<li>Time step (h): 3</li>
</ul><h3>Results</h3><ul>
<li>Peak flood: <b>291 m³/s</b></li>
<li>Time of peak: <b>12.0 h</b></li>
<li>Excess rain: <b>5.30 cm</b></li>
<li>Flood volume above baseflow: <b>12.8 million m³</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood hydrograph</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Swap the order of the rain bursts. Does the peak change?</p></div>
</article>
