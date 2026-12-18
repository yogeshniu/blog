+++
title = "Bed load in a river (Meyer-Peter and Müller)"
description = "A steep river rolls stones along its bed in floods. Free design calculator with graphs."
url = "/learn/design/bed-load-in-a-river-meyer-peter-and-m-ller/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 158
weight = 159
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A steep river rolls stones along its bed in floods. This <b>bed load</b> fills settling basins, raises the river bed at the intake and wears the weir. Meyer-Peter and Müller found that stones move only when the bed shear stress passes a threshold, and then the rate grows quickly.</p><p>In steep Himalayan rivers the formula is best used as a guide to the order of magnitude, and a field measurement should be used where possible.</p>
<p class="hd-eq">Shear stress τ = ρ g y S</p>
<p class="hd-eq">Shields number θ = τ / ((ρ_s − ρ) g d)</p>
<p class="hd-eq">Transport q* = 8 (θ − 0.047)^1.5 (zero below 0.047)</p>
<p class="hd-eq">q_b = q* √((s − 1) g d³) per metre of width, s = 2.65</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>River slope (m per m): 0.005</li><li>Flow depth (m): 1.5</li><li>Median stone size (mm): 60</li><li>Width of the flow (m): 30</li><li>Days a year at this flow: 40</li></ul><h3>Results</h3><ul><li>Bed shear stress: <b>73.6 Pa</b></li><li>Shields number: <b>0.08 </b></li><li>Bed load per metre of width: <b>2.31 L/s per m</b></li><li>Bed load, whole width: <b>0.07 m³/s</b></li><li>Bed load per year: <b>239,176 m³</b></li></ul><h3>Step by step</h3><ol><li>τ = 9810 × 1.5 × 0.005 = 73.58 Pa.</li><li>θ = 73.58 / (1.65 × 9810 × 0.06) = 0.0758.</li><li>q* = 8 × (0.0758 − 0.047)^1.5, q_b = q* × √(1.65 × 9.81 × 0.06³) = 0.0023 m³/s per m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Bed load against flow depth</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the flood 50 % deeper. How much faster do the stones move?</p></div>
</article>
