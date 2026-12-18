+++
title = "Transformer size and losses"
description = "A step-up transformer raises the generator voltage to the line voltage. Free design calculator with graphs."
url = "/learn/design/transformer-size-and-losses/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 148
weight = 149
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A step-up transformer raises the generator voltage to the line voltage. It is chosen from the plant output and power factor, then rounded <b>up to a standard size</b>. Every transformer wastes a little energy all the time (the core, or no-load loss) and more when it is loaded (the winding, or load loss).</p><p>Over a long life those losses cost real money, so a slightly larger, more efficient unit can pay back.</p>
<p class="hd-eq">S = P / power factor, plus a margin</p>
<p class="hd-eq">Losses = P₀ + P_k x², with x = load / rating</p>
<p class="hd-eq">Efficiency = output / (output + losses)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Plant output (MW): 50</li><li>Power factor: 0.9</li><li>Margin on the size (%): 5</li><li>No-load loss (kW): 35</li><li>Load loss at full rating (kW): 170</li><li>Hours per year at this output: 6500</li><li>Value of one kWh: 8</li></ul><h3>Results</h3><ul><li>MVA needed: <b>58.3 MVA</b></li><li>Standard size: <b>63.0 MVA</b></li><li>Loading at full output: <b>88.2 %</b></li><li>Losses at full output: <b>167 kW</b></li><li>Efficiency: <b>99.7 %</b></li><li>Energy lost in a year: <b>1,166 MWh</b></li><li>Value of the lost energy: <b>9,327,063 </b></li></ul><h3>Step by step</h3><ol><li>S = 50 / 0.9 × 1.05 = 58.33 MVA, so choose 63 MVA.</li><li>x = 55.56 / 63 = 0.8818.</li><li>Losses = 35 + 170 × 0.7776 = 167.2 kW.</li><li>Annual energy = (35 × 8760 + 170 × 0.7776 × 6500) / 1000 = 1,165.9 MWh.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Losses against loading</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Choose a transformer one size larger with the same losses. Is the annual loss smaller or larger?</p></div>
</article>
