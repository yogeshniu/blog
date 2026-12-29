+++
title = "Time-area and Clark routing"
description = "Water from near the outlet arrives first. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/time-area-and-clark-routing/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 10
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water from near the outlet arrives first. The <b>time-area</b> histogram says how much of the catchment contributes in each hour (pure translation). <b>Clark</b> then passes it through one linear reservoir to add storage.</p>
<p class="hd-eq">O_t = C I_t + (1 − C) O_(t−1)</p>
<p class="hd-eq">C = Δt / (R + Δt/2),  I_t = average inflow of the step</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="5q0ULBwi9OI" title="Solving IUH with Clark's Method - IOE 2074 Aswin - Hydrology" >}}

<p class="flow-cap">Solving IUH with Clark&#x27;s Method - IOE 2074 Aswin - Hydrology, by Hydropower on YouTube (5:18)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Area between isochrones, nearest first (km²): 15, 40, 55, 30, 10</li>
<li>Excess rain in each time step (cm): 1</li>
<li>Time step (h): 2</li>
<li>Storage constant R (h): 4</li>
</ul><h3>Results</h3><ul>
<li>Peak without storage: <b>76.4 m³/s</b></li>
<li>Peak after the reservoir: <b>46.9 m³/s</b></li>
<li>Routing coefficient C: <b>0.40</b></li>
<li>Catchment area: <b>150 km²</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Translation and Clark hydrographs</li></ul></div>
</article>
