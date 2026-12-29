+++
title = "Unit hydrograph from a storm"
description = "The unit hydrograph is the river’s response to 1 cm of excess rain falling evenly in a set time. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/unit-hydrograph-from-a-storm/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 5
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>unit hydrograph</b> is the river’s response to 1 cm of excess rain falling evenly in a set time. Subtract baseflow from a measured flood, find the depth of what is left, and divide the ordinates by that depth.</p>
<p class="hd-eq">Depth (cm) = Σ DRH × Δt / area</p>
<p class="hd-eq">UH ordinate = DRH ordinate / depth</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="mMmzhQtRPmo" title="4-Hour Unit Hydrograph Derivation - Complex Storm Hydrograph Numerical Explained #civilengineering" >}}

<p class="flow-cap">4-Hour Unit Hydrograph Derivation - Complex Storm Hydrograph Numerical Explained #civilengineering, by Class 1 to B.Tech(Civil)  on YouTube (6:25)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Measured flood, each time step (m³/s): 20, 20, 55, 130, 185, 160, 115, 80, 52, 34, 24, 20</li>
<li>Baseflow (m³/s): 20</li>
<li>Time step (h): 3</li>
<li>Catchment area (km²): 250</li>
</ul><h3>Results</h3><ul>
<li>Direct runoff depth: <b>2.83 cm</b></li>
<li>Peak of unit hydrograph: <b>58.3 m³/s per cm</b></li>
<li>Time to peak: <b>12.0 h</b></li>
<li>Base time: <b>27.0 h</b></li>
</ul>
<h3>Step by step</h3><ol><li>Take 20 m³/s off every reading to get direct runoff; its ordinates add to 655 m³/s.</li><li>Volume = 655 × 3 h × 3600 = 7,074,000 m³.</li><li>Depth over 250 km² = 2.83 cm.</li><li>Divide each direct ordinate by 2.83 to get the 1 cm unit hydrograph.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood and unit hydrograph</li></ul></div>
</article>
