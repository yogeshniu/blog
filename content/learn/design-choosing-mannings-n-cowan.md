+++
title = "Choosing Manning’s n (Cowan)"
description = "Manning’s formula is only as good as the roughness n you feed it, and n cannot be measured with a ruler. Free design calculator with graphs."
url = "/learn/design/choosing-mannings-n-cowan/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 24
weight = 25
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Manning’s formula is only as good as the roughness n you feed it, and n cannot be measured with a ruler. <b>Cowan’s method</b>, used in the US Geological Survey guide, builds n from parts you can see: the bed material, then corrections for irregular banks, changing shape, obstructions, plants and bends.</p><p>A common mistake is to copy a textbook value for a clean canal and use it for a boulder river: the computed flow can then be twice the real one.</p>
<p class="hd-eq">n = (n_b + n_1 + n_2 + n_3 + n_4) × m</p>
<p class="hd-eq">n_b base value for the material; m for meandering</p>
<p class="hd-eq">Flow check: Q = A R^(2/3) √S / n</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Bed material n_b: Coarse gravel (0.030)</li><li>Irregular banks and bed n_1: Moderate (0.008)</li><li>Changing cross-section n_2: Alternating sometimes (0.003)</li><li>Obstructions n_3: Minor (0.010)</li><li>Vegetation n_4: Small (0.005)</li><li>Meandering m: Nearly straight (1.00)</li><li>Channel width (m): 10</li><li>Water depth (m): 1.5</li><li>Slope: 0.002</li></ul><h3>Results</h3><ul><li>Manning’s n: <b>0.056</b></li><li>Discharge: <b>13.2 m³/s</b></li><li>Mean speed: <b>0.88 m/s</b></li><li>Flow if only the bed material were counted: <b>24.6 m³/s</b></li></ul><h3>Step by step</h3><ol><li>n = (0.03 + 0.008 + 0.003 + 0.01 + 0.005) × 1 = 0.056.</li><li>A = 15 m², R = 1.15 m.</li><li>Q = A R^(2/3) √S / n = 13.18 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>The flow you compute depends strongly on n</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Clear the vegetation in your channel. How much more water can it carry?</p></div>
</article>
