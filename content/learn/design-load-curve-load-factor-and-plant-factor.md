+++
title = "Load curve, load factor and plant factor"
description = "Demand for electricity is never steady. Free design calculator with graphs."
url = "/learn/design/load-curve-load-factor-and-plant-factor/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 41
weight = 42
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Demand for electricity is never steady. In Nepal it climbs in the early morning and again, higher, in the evening. The graph of demand through a day is the <b>load curve</b>, and plants must be able to meet its highest point, not its average.</p><p>The <b>load factor</b> tells how flat the demand is. The <b>plant factor</b> tells how busy a plant is compared with what it could do. Plants with storage serve the peaks; run-of-river plants give the base.</p>
<p class="hd-eq">Load factor = average load / peak load</p>
<p class="hd-eq">Plant factor = average load / installed capacity</p>
<p class="hd-eq">Reserve = installed capacity − peak load</p>
<p class="hd-eq">Daily energy = sum of the hourly loads</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>24 hourly loads, midnight first (MW): 40, 36, 34, 34, 38, 55, 82, 90, 78, 66, 62, 60, 58, 56, 57, 62, 75, 105, 130, 128, 110, 85, 62, 48</li><li>Installed capacity (MW): 150</li></ul><h3>Results</h3><ul><li>Peak load: <b>130 MW</b></li><li>Average load: <b>68.8 MW</b></li><li>Energy in the day: <b>1,651 MWh</b></li><li>Load factor: <b>52.9 %</b></li><li>Plant factor: <b>45.9 %</b></li><li>Reserve capacity: <b>20.0 MW</b></li></ul><h3>Step by step</h3><ol><li>Energy = sum of the 24 loads = 1,651 MWh.</li><li>Average = 1,651 / 24 = 68.79 MW.</li><li>Load factor = 68.79 / 130 = 52.92 %.</li><li>Plant factor = 68.79 / 150 = 45.86 %.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Daily load curve</li><li>Load duration curve</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Move 20 MW from the evening peak to midnight. What happens to the load factor?</p></div>
</article>
