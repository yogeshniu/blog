+++
title = "Sizing a micro-hydro scheme for a village"
description = "A micro-hydro plant (up to about 100 kW) can light a village far from the grid. Free design calculator with graphs."
url = "/learn/design/sizing-a-micro-hydro-scheme-for-a-village/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 25
weight = 26
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>micro-hydro</b> plant (up to about 100 kW) can light a village far from the grid. It is sized on the water that is there <b>most of the year</b>, not on the monsoon flood, so that the lights stay on in the dry months. Some water must stay in the stream and for irrigation.</p><p>Small machines lose more than large ones: an overall efficiency of about 50 to 60 % is a sensible planning figure.</p>
<p class="hd-eq">Design flow = dependable flow − water left for others</p>
<p class="hd-eq">P (kW) = 9.81 × η × Q × H_net</p>
<p class="hd-eq">Households = P / power per household</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow available most of the year (m³/s): 0.25</li><li>Water left for irrigation and the stream (m³/s): 0.05</li><li>Gross head (m): 45</li><li>Head lost in the pipe and canal (%): 10</li><li>Overall efficiency: 0.55</li><li>Power per household (W): 100</li></ul><h3>Results</h3><ul><li>Design flow: <b>0.20 m³/s</b></li><li>Net head: <b>40.5 m</b></li><li>Power: <b>43.7 kW</b></li><li>Households that can be served: <b>437</b></li><li>Energy a year at half load: <b>191 MWh</b></li></ul><h3>Step by step</h3><ol><li>Design flow = 0.25 − 0.05 = 0.2 m³/s.</li><li>Net head = 45 × (1 − 10 %) = 40.5 m.</li><li>P = 9.81 × 0.55 × 0.2 × 40.5 = 43.7 kW, enough for 437 households at 100 W.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A higher drop serves more homes</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What happens if households want 300 W each instead of 100 W?</p></div>
</article>
