+++
title = "Pumped storage: a water battery"
description = "Solar panels make power at noon; homes want it at night. Free design calculator with graphs."
url = "/learn/design/pumped-storage-a-water-battery/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 59
weight = 60
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Solar panels make power at noon; homes want it at night. <b>Pumped storage</b> uses cheap surplus power to pump water up to a high pond, then lets it fall through turbines when power is scarce. It is the largest way of storing electricity in the world.</p><p>It loses energy on the round trip, typically returning 70 to 80 %, so it earns only if the selling price is well above the buying price.</p>
<p class="hd-eq">Energy stored = ρ g V H × η_generating</p>
<p class="hd-eq">Energy to pump = ρ g V H / η_pumping</p>
<p class="hd-eq">Round trip efficiency = η_pumping × η_generating</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water volume moved each day (million m³): 2</li><li>Head between the ponds (m): 300</li><li>Pumping efficiency: 0.88</li><li>Generating efficiency: 0.89</li><li>Hours of generating: 6</li><li>Price paid for pumping (US$ per kWh): 0.04</li><li>Price earned at peak (US$ per kWh): 0.09</li></ul><h3>Results</h3><ul><li>Energy given back: <b>1,455 MWh</b></li><li>Energy used to pump: <b>1,858 MWh</b></li><li>Round trip efficiency: <b>78.3 %</b></li><li>Generating power: <b>243 MW</b></li><li>Earning a day: <b>56,645 US$</b></li><li>Selling price needed to break even: <b>0.051 US$ per kWh</b></li></ul><h3>Step by step</h3><ol><li>ρgVH = 1,635 MWh.</li><li>Given back = 1,635 × 0.89 = 1,455.2 MWh; used = 1,635 / 0.88 = 1,858 MWh.</li><li>Earning = (1,455.2 × 0.09 − 1,858 × 0.04) × 1000 US$.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Daily earning against peak price</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>At what price difference does it stop earning?</p></div>
</article>
