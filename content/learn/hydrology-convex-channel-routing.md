+++
title = "Convex channel routing"
description = "The convex method says the next outflow lies between the present inflow and outflow. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/convex-channel-routing/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 11
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>convex method</b> says the next outflow lies between the present inflow and outflow. It is simple and always stable when the coefficient is between 0 and 1.</p>
<p class="hd-eq">O₂ = O₁ + C (I₁ − O₁)</p>
<p class="hd-eq">C = Δt / (K + …), roughly C = V / (V + 1.7) with V in ft/s</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="ctPJHQ95vrw" title="Flow Routing Explained: Hydrologic vs Hydraulic Routing" >}}

<p class="flow-cap">Flow Routing Explained: Hydrologic vs Hydraulic Routing, by Water Edu Hub on YouTube (3:46)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Inflow at each time step (m³/s): 50, 90, 180, 320, 410, 360, 270, 190, 130, 90, 65, 55, 50, 50, 50, 50</li>
<li>Convex coefficient C (0 to 1): 0.4</li>
<li>Time step (h): 1</li>
</ul><h3>Results</h3><ul>
<li>Inflow peak: <b>410 m³/s</b></li>
<li>Outflow peak: <b>313 m³/s</b></li>
<li>Delay of the peak: <b>2.00 h</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Inflow and outflow</li></ul></div>
</article>
