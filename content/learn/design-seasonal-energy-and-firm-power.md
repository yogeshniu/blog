+++
title = "Seasonal energy and firm power"
description = "A river-based plant makes lots of energy in the monsoon and little in the dry season, while people need power all year. Free design calculator with graphs."
url = "/learn/design/seasonal-energy-and-firm-power/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 10
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A river-based plant makes lots of energy in the monsoon and little in the dry season, while people need power all year. <b>Firm energy</b> is what the plant can promise even in the driest month. The gap between demand and the plant’s output has to be filled by storage, imports or thermal plants.</p>
<p class="hd-eq">Monthly energy = 9.81 × η × H × flow used × hours in the month</p>
<p class="hd-eq">Flow used = river flow minus the release left in the river, limited to the design flow</p>
<p class="hd-eq">Firm energy = energy of the driest month</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Average river flow in each month, Jan to Dec (m³/s): 10, 8, 7, 9, 20, 60, 150, 190, 100, 40, 20, 13</li><li>Head (m): 200</li><li>Efficiency: 0.88</li><li>Design flow (m³/s): 90</li><li>Release left in the river (m³/s): 3</li><li>Demand each month as a share of the plant’s average month (%): 100</li></ul><h3>Results</h3><ul><li>Energy in a year: <b>545 GWh</b></li><li>Firm energy (driest month): <b>5.14 GWh per month</b></li><li>Share made in the dry months (Nov to Apr): <b>11.3 %</b></li><li>Gap to fill with other sources: <b>235 GWh</b></li><li>Plant runs at: <b>40.0 % of full power</b></li></ul><h3>Step by step</h3><ol><li>For August the river gives 190 m³/s. Take away the 3 m³/s left in the river: 187 m³/s, limited to the design flow: 90 m³/s.</li><li>Energy = 9.81 × 0.88 × 200 × 90 × 744 hours = 115.6 GWh.</li><li>Add up the twelve months, and find the smallest month for the firm energy.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Energy made each month</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the design flow to 190. How much does the dry-season share change?</p></div>
</article>
