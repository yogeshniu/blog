+++
title = "Reservoir sedimentation and useful life"
description = "Rivers carry soil and rock as well as water. Free design calculator with graphs."
url = "/learn/design/reservoir-sedimentation-and-useful-life/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 44
weight = 45
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Rivers carry soil and rock as well as water. In a reservoir the water slows and drops its load, so storage is slowly lost. In the Himalaya, with young mountains and heavy monsoon rain, this is one of the most serious problems a storage project faces.</p><p>The share trapped depends on how large the reservoir is compared with the yearly inflow. A tiny pond lets most silt pass; a big lake keeps nearly all of it. Sluicing and flushing through low gates can extend the life.</p>
<p class="hd-eq">Brown–Dendy: trap efficiency = 100 × 0.97^(0.19^log₁₀(C/I)) %</p>
<p class="hd-eq">Trapped volume a year = TE × sediment load / density</p>
<p class="hd-eq">Capacity shrinks year by year; TE falls as it does</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Reservoir capacity (million m³): 300</li><li>Inflow in a year (million m³): 2000</li><li>Catchment area (km²): 1500</li><li>Sediment yield (tonnes per km² per year): 2500</li><li>Density of the deposit (t/m³): 1.2</li><li>Life ends when this share of capacity is lost (%): 50</li></ul><h3>Results</h3><ul><li>Trap efficiency when new: <b>88.7 %</b></li><li>Storage lost in the first year: <b>2.77 million m³</b></li><li>Years until 50 % is lost: <b>56</b></li><li>Sediment arriving each year: <b>3.75 million tonnes</b></li></ul><h3>Step by step</h3><ol><li>C/I = 300 / 2000 = 0.15, so trap efficiency = 88.72 %.</li><li>Sediment load = 2500 × 1500 = 3.75 million tonnes a year.</li><li>First year loss = 0.8872 × 3.75 / 1.2 = 2.77 million m³.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Capacity left as the years pass</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the reservoir ten times larger. Does its life grow ten times?</p></div>
</article>
