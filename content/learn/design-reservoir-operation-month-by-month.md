+++
title = "Reservoir operation month by month"
description = "Once a reservoir is built, someone must decide how much to release each month. Free design calculator with graphs."
url = "/learn/design/reservoir-operation-month-by-month/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 43
weight = 44
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Once a reservoir is built, someone must decide how much to release each month. The simplest rule, the <b>standard operating policy</b>, says: give the full demand if there is enough water, give all there is if not, and spill what will not fit.</p><p>Running this rule through the inflows shows when the demand fails and how much water is wasted over the spillway. Better rules save a little in good months to soften the bad ones.</p>
<p class="hd-eq">Water available = storage + inflow − evaporation</p>
<p class="hd-eq">Release = min(demand, available)</p>
<p class="hd-eq">Spill = what is left above full capacity</p>
<p class="hd-eq">Reliability = months fully met / all months</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>12 monthly inflows, January first (million m³): 40, 32, 28, 30, 45, 160, 420, 500, 380, 170, 85, 55</li><li>Live storage (million m³): 300</li><li>Monthly demand (million m³): 120</li><li>Storage on 1 January (million m³): 200</li><li>Evaporation loss each month (million m³): 2</li></ul><h3>Results</h3><ul><li>Months the demand is fully met: <b>9 of 12</b></li><li>Reliability: <b>75.0 %</b></li><li>Total shortage in the year: <b>239 million m³</b></li><li>Water spilled in the year: <b>720 million m³</b></li><li>Storage at the end of December: <b>196 million m³</b></li></ul><h3>Step by step</h3><ol><li>January: available = 200 + 40 − 2 = 238 million m³.</li><li>Release the smaller of the demand (120) and the water available.</li><li>Keep what fits in 300 million m³ and spill the rest, then repeat for each month.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Storage through the year</li><li>Inflow and release</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the storage. Which months fail first?</p></div>
</article>
