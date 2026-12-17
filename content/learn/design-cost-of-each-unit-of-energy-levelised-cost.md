+++
title = "Cost of each unit of energy (levelised cost)"
description = "To compare a hydro plant with solar, wind or diesel, work out what each kilowatt-hour really costs over the plant’s whole life. Free design calculator with graphs."
url = "/learn/design/cost-of-each-unit-of-energy-levelised-cost/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 57
weight = 58
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>To compare a hydro plant with solar, wind or diesel, work out what each kilowatt-hour really costs over the plant’s whole life. This is the <b>levelised cost of energy</b>: every cost, spread fairly over every unit produced.</p><p>Hydro costs almost nothing to run, so its price is set by the cost of building it and the interest rate. Cheap long-term money makes hydropower cheap.</p>
<p class="hd-eq">CRF = r(1+r)^N / ((1+r)^N − 1)</p>
<p class="hd-eq">LCOE = (capital × CRF + yearly running cost) / yearly energy</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Installed capacity (MW): 50</li><li>Cost of building (US$ per kW): 2000</li><li>Plant factor: 0.6</li><li>Running cost (% of capital a year): 1.5</li><li>Interest or discount rate: 0.1</li><li>Life (years): 40</li></ul><h3>Results</h3><ul><li>Capital cost: <b>100 million US$</b></li><li>Energy a year: <b>263 GWh</b></li><li>Cost per kilowatt-hour: <b>4.46 US cents</b></li><li>Share of that due to running costs: <b>12.8 %</b></li></ul><h3>Step by step</h3><ol><li>CRF = 0.1023.</li><li>Yearly cost = 100 million × (0.1023 + 0.015) = 11.73 million US$.</li><li>Divide by 262.8 GWh to get 4.46 US cents per kWh.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Interest rate matters enormously</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Compare 5 % and 15 % interest for the same plant.</p></div>
</article>
