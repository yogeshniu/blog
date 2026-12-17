+++
title = "Installed capacity from a flow duration curve"
description = "How big should the plant be? Free design calculator with graphs."
url = "/learn/design/installed-capacity-from-a-flow-duration-curve/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 40
weight = 41
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>How big should the plant be? A river’s flow changes all year. A small plant runs nearly full all year but lets the monsoon water pass; a big plant catches more water but its extra machines sit idle for months.</p><p>The <b>flow duration curve</b> answers this. Cut it off at the design flow, take away the water that must stay in the river, and the area underneath is the energy. Each step up in size adds less energy than the step before.</p>
<p class="hd-eq">Flow used = min(river flow − environmental flow, design flow)</p>
<p class="hd-eq">Power = 9.81 η Q H (kW); zero below the turbine’s smallest flow</p>
<p class="hd-eq">Energy = average power over the curve × 8760 h</p>
<p class="hd-eq">Plant factor = energy / (capacity × 8760)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flows exceeded 0, 10, 20 … 100 % of the time (m³/s): 180, 105, 72, 48, 33, 25, 20, 16, 13, 11, 8</li><li>Design flow (m³/s): 33</li><li>Flow left in the river (m³/s): 1.5</li><li>Net head (m): 100</li><li>Overall efficiency: 0.86</li><li>Smallest turbine flow (% of design): 20</li></ul><h3>Results</h3><ul><li>Installed capacity: <b>27.8 MW</b></li><li>Energy in an average year: <b>169 GWh</b></li><li>Plant factor: <b>69.2 %</b></li><li>Extra energy from 10 % more design flow: <b>8.09 GWh</b></li><li>Energy from each extra MW of that: <b>2.91 GWh</b></li></ul><h3>Step by step</h3><ol><li>Capacity = 9.81 × 0.86 × 33 × 100 / 1000 = 27.84 MW.</li><li>At each point of the curve take away 1.5 m³/s, cap the flow at 33, and drop it if below 20 % of design.</li><li>Average the power over the whole curve and multiply by 8760 hours.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Energy against design flow</li><li>Flow duration curve and design flow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the design flow. Does the energy double?</p></div>
</article>
