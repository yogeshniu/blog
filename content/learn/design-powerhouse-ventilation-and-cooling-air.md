+++
title = "Powerhouse ventilation and cooling air"
description = "Generators, transformers and pumps turn some of their power into heat, and an underground or closed powerhouse has nowhere to put it. Free design calculator with graphs."
url = "/learn/design/powerhouse-ventilation-and-cooling-air/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 146
weight = 147
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Generators, transformers and pumps turn some of their power into heat, and an underground or closed powerhouse has nowhere to put it. <b>Moving air</b> carries the heat away. The more heat, and the smaller the temperature rise you allow, the more air is needed.</p><p>Air changes per hour tell you whether the hall is being refreshed enough for the people working in it.</p>
<p class="hd-eq">Air flow Q = heat / (ρ c_p ΔT)</p>
<p class="hd-eq">ρ = 1.2 kg/m³ and c_p = 1.005 kJ/(kg·K)</p>
<p class="hd-eq">Fan power = Q Δp / η</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Generator and exciter losses (kW): 600</li><li>Other heat: transformers, pumps, lights (kW): 150</li><li>Allowed air temperature rise (°C): 8</li><li>Volume of the hall (m³): 12000</li><li>Fan pressure (Pa): 400</li><li>Fan efficiency (%): 60</li></ul><h3>Results</h3><ul><li>Total heat to remove: <b>750 kW</b></li><li>Air flow needed: <b>77.7 m³/s</b></li><li>Air changes per hour: <b>23.3 1/h</b></li><li>Fan power: <b>51.8 kW</b></li></ul><h3>Step by step</h3><ol><li>Heat = 600 + 150 = 750 kW.</li><li>Q = 750 / (1.2 × 1.005 × 8) = 77.74 m³/s.</li><li>Changes per hour = 77.74 × 3600 / 12000 = 23.32.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Air flow against the allowed temperature rise</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Allow a 4 °C rise instead of 8 °C. What happens to the air flow and the fan power?</p></div>
</article>
