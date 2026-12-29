+++
title = "Flood frequency with your own data"
description = "Give the largest flow of each year and compare four probability distributions. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/flood-frequency-with-your-own-data/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 12
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Give the largest flow of each year and compare four <b>probability distributions</b>. They agree for common floods and drift apart for rare ones: the longer the return period, the less the data can say.</p>
<p class="hd-eq">x_T = mean + K_T × standard deviation</p>
<p class="hd-eq">Log forms use the logarithms of the flows</p>
<p class="hd-eq">Plotting position (Weibull) T = (n + 1) / rank</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="mEY64UpYj0M" title="100 year flood term explained" >}}

<p class="flow-cap">100 year flood term explained, by Horizons Regional Council on YouTube (3:19)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Annual maximum flows (m³/s): 420, 515, 380, 690, 445, 580, 360, 810, 505, 470, 640, 395, 725, 540, 430, 600, 485, 950, 410, 560</li>
<li>Return period of interest (years): 100</li>
</ul><h3>Results</h3><ul>
<li>Gumbel: <b>1,030 m³/s</b></li>
<li>Log-Pearson III: <b>1,091 m³/s</b></li>
<li>Log-normal: <b>972 m³/s</b></li>
<li>Normal: <b>905 m³/s</b></li>
<li>Years of data: <b>20.0</b></li>
<li>Skew of the logarithms: <b>0.61</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood against return period</li></ul></div>
</article>
