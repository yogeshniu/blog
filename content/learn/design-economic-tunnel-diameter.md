+++
title = "Economic tunnel diameter"
description = "A bigger tunnel costs more to dig, but it wastes less head as friction. Free design calculator with graphs."
url = "/learn/design/economic-tunnel-diameter/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 0
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A bigger tunnel costs more to dig, but it wastes less head as friction. The <b>economic diameter</b> is the one where the yearly cost of building the tunnel plus the yearly value of the energy lost to friction is the smallest.</p>
<p class="hd-eq">Head loss (full circular tunnel): h_f = 10.29 n² Q² L / D^(16/3)</p>
<p class="hd-eq">Yearly cost = capital × recovery factor + energy lost × price</p>
<p class="hd-eq">Recovery factor = r (1 + r)^N / ((1 + r)^N − 1)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design flow Q (m³/s): 40</li><li>Tunnel length (m): 4000</li><li>Manning n (rough blasted rock about 0.035, smooth lining about 0.014): 0.033</li><li>Gross head (m): 300</li><li>Cost of excavation and support (US$ per m³ of rock): 800</li><li>Value of energy (US$ per kWh): 0.06</li><li>Hours of full flow each year: 5000</li><li>Discount rate: 0.09</li><li>Life of the tunnel (years): 50</li><li>Efficiency of the plant: 0.9</li></ul><h3>Results</h3><ul><li>Best tunnel diameter: <b>4.72 m</b></li><li>Water speed: <b>2.29 m/s</b></li><li>Head lost to friction: <b>18.3 m</b></li><li>Share of the gross head lost: <b>6.08 %</b></li><li>Yearly cost of the tunnel: <b>5.11 million US$</b></li><li>Yearly value of energy lost: <b>1.93 million US$</b></li></ul><h3>Step by step</h3><ol><li>Try many diameters. For D = 4.72 m the area is 17.5 m² and the tunnel costs 55.99 million US$ to build.</li><li>Spread over 50 years at 9 %, that is 5.11 million US$ a year.</li><li>Friction takes h_f = 10.29 × 0.033² × 40² × 4000 / 4.72^(16/3) = 18.25 m of head.</li><li>Over 5000 hours that loses energy worth 1.93 million US$ a year. The two costs together are smallest here.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Yearly cost against diameter</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the price of energy. Does the best tunnel get bigger or smaller?</p></div>
</article>
