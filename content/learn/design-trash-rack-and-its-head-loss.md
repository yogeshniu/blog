+++
title = "Trash rack and its head loss"
description = "A trash rack is a grid of steel bars that stops logs, leaves and stones from entering the canal or the penstock. Free design calculator with graphs."
url = "/learn/design/trash-rack-and-its-head-loss/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 16
weight = 17
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>trash rack</b> is a grid of steel bars that stops logs, leaves and stones from entering the canal or the penstock. The water speed through it is kept low, so that rubbish does not stick hard and the loss of head stays small.</p><p>A clean rack loses very little head. A <b>blocked</b> rack can lose a great deal, so it needs to be raked regularly, especially in the monsoon.</p>
<p class="hd-eq">Kirschmer: h = β (t / b)^(4/3) sin θ · V² / 2g</p>
<p class="hd-eq">Gross rack area = (Q / V) × (b + t) / b</p>
<p class="hd-eq">β = 2.42 rectangular bars, 1.79 rounded, 1.67 round</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow through the rack (m³/s): 0.45</li><li>Approach speed (m/s; about 0.6 for a coarse rack): 0.6</li><li>Bar thickness (mm): 8</li><li>Clear gap between bars (mm): 75</li><li>Angle of the rack to the horizontal θ (degrees): 70</li><li>Bar shape: Rectangular (2.42)</li><li>Water depth at the rack (m): 0.8</li></ul><h3>Results</h3><ul><li>Head lost through a clean rack: <b>2.11 mm</b></li><li>Gross rack area: <b>0.83 m²</b></li><li>Rack width needed: <b>0.97 m</b></li><li>Head lost if half blocked: <b>8.44 mm</b></li></ul><h3>Step by step</h3><ol><li>h = 2.42 × (8/75)^(4/3) × sin 70° × 0.6² / (2 × 9.81) = 2.11 mm.</li><li>Gross area = (0.45 / 0.6) × (75 + 8) / 75 = 0.83 m².</li><li>Width = area / sloping length 0.8513 m = 0.9749 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Loss rises with the square of the speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Use a fine rack with 20 mm gaps before the penstock. How does the loss change?</p></div>
</article>
