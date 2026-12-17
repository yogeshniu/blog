+++
title = "Power and energy from head and flow"
description = "Every hydropower plant turns falling water into electricity. Free design calculator with graphs."
url = "/learn/design/power-and-energy-from-head-and-flow/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 39
weight = 40
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Every hydropower plant turns falling water into electricity. Two things decide how much: the <b>head</b>, the height the water falls, and the <b>flow</b>, how much water falls each second. Power is what the plant can do right now; energy is power added up over time, and energy is what gets sold.</p><p>Not all of the fall is useful. Friction in the tunnel and pipe eats part of the head, and the turbine, generator and transformer each lose a little more. A good large plant turns about 85 to 90 % of the water’s energy into electricity.</p>
<p class="hd-eq">P = ρ g Q H_net η  (watts)</p>
<p class="hd-eq">H_net = H_gross − losses</p>
<p class="hd-eq">η = η_turbine × η_generator × η_transformer</p>
<p class="hd-eq">Energy a year = P × 8760 × plant factor</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 50</li><li>Gross head (m): 120</li><li>Head lost in the waterway (m): 6</li><li>Turbine efficiency: 0.92</li><li>Generator efficiency: 0.97</li><li>Transformer efficiency: 0.99</li><li>Plant factor: 0.6</li></ul><h3>Results</h3><ul><li>Net head: <b>114 m</b></li><li>Overall efficiency: <b>88.3 %</b></li><li>Power: <b>49.4 MW</b></li><li>Energy in a year: <b>260 GWh</b></li><li>Water used per kilowatt-hour: <b>3.64 m³</b></li></ul><h3>Step by step</h3><ol><li>H_net = 120 − 6 = 114 m.</li><li>η = 0.92 × 0.97 × 0.99 = 0.8835.</li><li>P = 1000 × 9.81 × 50 × 114 × 0.8835 = 49.4 MW.</li><li>Energy = 49.4 × 8760 × 0.6 / 1000 = 259.7 GWh.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Power against flow at this head</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which gains more power: 10 % more head or 10 % more flow?</p></div>
</article>
