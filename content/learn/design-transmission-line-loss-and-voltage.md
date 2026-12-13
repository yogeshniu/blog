+++
title = "Transmission line loss and voltage"
description = "Sending power far costs energy. Free design calculator with graphs."
url = "/learn/design/transmission-line-loss-and-voltage/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 7
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Sending power far costs energy. The loss grows with the <b>square of the current</b>. Raising the voltage cuts the current for the same power, so a higher-voltage line wastes much less. That is why long lines use very high voltages.</p>
<p class="hd-eq">Current I = P / (√3 V cos φ)</p>
<p class="hd-eq">Loss = 3 I² R L</p>
<p class="hd-eq">Voltage drop (%) ≈ 100 P L (R + X tan φ) / V²  (P in MW, V in kV)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Power sent (MW): 60</li><li>Line voltage (kV): 132</li><li>Power factor: 0.95</li><li>Line length (km): 60</li><li>Resistance of the conductor (ohm per km): 0.07</li><li>Reactance of the line (ohm per km): 0.4</li></ul><h3>Results</h3><ul><li>Current in each wire: <b>276 A</b></li><li>Power lost: <b>0.96 MW</b></li><li>Share of the power lost: <b>1.60 %</b></li><li>Voltage drop: <b>4.16 %</b></li></ul><h3>Step by step</h3><ol><li>I = 60 × 10⁶ / (√3 × 132 × 10³ × 0.95) = 276.2 A.</li><li>Loss = 3 × 276.2² × 0.07 × 60 = 0.9615 MW.</li><li>That is 1.6 % of the power sent.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Loss against voltage for the same power and distance</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the voltage. By what factor does the loss fall?</p></div>
</article>
