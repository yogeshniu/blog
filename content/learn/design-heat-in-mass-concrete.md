+++
title = "Heat in mass concrete"
description = "When cement hardens it gives off heat. Free design calculator with graphs."
url = "/learn/design/heat-in-mass-concrete/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 5
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When cement hardens it gives off heat. In a thick dam block the heat cannot escape, so the middle warms by tens of degrees. When it later cools it shrinks, and if the temperature drop is too large it <b>cracks</b>. Designers limit the cement, choose low-heat cement, or cool the mix.</p>
<p class="hd-eq">Adiabatic rise ΔT = C H_c / (ρ c)</p>
<p class="hd-eq">Peak temperature = placing temperature + ΔT × (1 − heat lost)</p>
<p class="hd-eq">Drop to stable temperature = peak − stable temperature</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Cement in the mix (kg per m³): 250</li><li>Heat given by the cement (kJ per kg; low-heat about 250, ordinary about 400): 300</li><li>Temperature of the concrete when placed (°C): 22</li><li>Final stable temperature of the dam (°C): 15</li><li>Share of heat lost during setting (0 to 0.5): 0.2</li><li>Allowed drop to the stable temperature (°C): 20</li></ul><h3>Results</h3><ul><li>Temperature rise if no heat escapes: <b>32.9 °C</b></li><li>Peak temperature of the concrete: <b>48.3 °C</b></li><li>Drop to the stable temperature: <b>33.3 °C</b></li><li>Most cement allowed for the limit: <b>124 kg per m³</b></li><li>Pre-cooling needed: <b>13.3 °C</b></li></ul><h3>Step by step</h3><ol><li>ρ c = 2400 × 0.95 = 2,280 kJ per m³ per °C.</li><li>ΔT = 250 × 300 / 2,280 = 32.89 °C if no heat escapes.</li><li>After the share lost: 26.32 °C, so the peak is 48.32 °C.</li><li>The block later cools from that peak to the stable 15 °C.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Temperature of the block over time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Switch to low-heat cement (250 kJ/kg). How much cement can you use now?</p></div>
</article>
