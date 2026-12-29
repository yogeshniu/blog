+++
title = "Nash’s cascade of reservoirs"
description = "Picture the catchment as n equal linear reservoirs in a row. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/nashs-cascade-of-reservoirs/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 9
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Picture the catchment as <b>n equal linear reservoirs</b> in a row. Rain entering the first appears at the outlet as a smooth curve: the instantaneous unit hydrograph. More reservoirs delay and flatten it.</p>
<p class="hd-eq">u(t) = (1 / (K Γ(n))) (t/K)^(n−1) e^(−t/K)</p>
<p class="hd-eq">From data: n K = lag of runoff centroid behind rain centroid</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="2S6nVNAMAMU" title="Nash Unit Hydrograph Model: Cascade of Linear Reservoirs" >}}

<p class="flow-cap">Nash Unit Hydrograph Model: Cascade of Linear Reservoirs, by Amro Mohamed Elfeki on YouTube (1:35)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Number of reservoirs n: 3</li>
<li>Storage constant K (h): 4</li>
<li>Catchment area (km²): 200</li>
<li>Storm duration for the unit hydrograph (h): 3</li>
</ul><h3>Results</h3><ul>
<li>Time to peak of the instantaneous response: <b>8.00 h</b></li>
<li>Lag n K: <b>12.0 h</b></li>
<li>Peak of the 3-hour unit hydrograph: <b>37.2 m³/s per cm</b></li>
<li>Share of volume drawn: <b>99.9 %</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Instantaneous unit hydrograph</li><li>3-hour unit hydrograph</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Compare n = 1 with n = 6 keeping n × K the same.</p></div>
</article>
