+++
title = "Economic penstock diameter"
description = "A narrow penstock saves steel but loses head, and lost head is lost sales every year for fifty years. Free design calculator with graphs."
url = "/learn/design/economic-penstock-diameter/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 49
weight = 50
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A narrow penstock saves steel but loses head, and lost head is lost sales every year for fifty years. A wide one does the opposite. Adding the yearly cost of steel to the yearly value of lost energy gives a curve with a lowest point: the <b>economic diameter</b>.</p><p>The curve is flat near the bottom, so a diameter a little smaller than the optimum costs little extra and saves money today.</p>
<p class="hd-eq">Friction loss h_f = 10.29 n² Q² L / D^(16/3)</p>
<p class="hd-eq">Wall t = larger of pρD/(2σ) + allowance and (D + 800)/400 mm</p>
<p class="hd-eq">Yearly cost = CRF × steel cost + 9.81 η Q h_f × hours × tariff</p>
<p class="hd-eq">CRF = r(1+r)^N / ((1+r)^N − 1)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 20</li><li>Penstock length (m): 600</li><li>Design head with water hammer (m): 250</li><li>Full-load hours a year: 5000</li><li>Value of energy (US$ per kWh): 0.07</li><li>Installed steel cost (US$ per kg): 4</li><li>Discount rate: 0.1</li><li>Life (years): 40</li></ul><h3>Results</h3><ul><li>Economic diameter: <b>2.57 m</b></li><li>Water speed: <b>3.86 m/s</b></li><li>Wall thickness: <b>24.8 mm</b></li><li>Head lost: <b>2.32 m</b></li><li>Lowest yearly cost: <b>530 thousand US$</b></li></ul><h3>Step by step</h3><ol><li>Capital recovery factor = 0.1023, which turns the steel cost into a yearly cost.</li><li>For a trial diameter: find wall thickness, steel mass, friction loss and the value of lost energy.</li><li>Repeat for many diameters and keep the one with the lowest total.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>The two costs and their total</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the price of energy. Should the pipe grow or shrink?</p></div>
</article>
