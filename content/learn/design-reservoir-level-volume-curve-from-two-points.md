+++
title = "Reservoir level–volume curve from two points"
description = "The water stored in a reservoir changes with its level in a smooth, curved way. Free design calculator with graphs."
url = "/learn/design/reservoir-level-volume-curve-from-two-points/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 160
weight = 161
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The water stored in a reservoir changes with its level in a smooth, curved way. In a V-shaped valley the volume grows roughly as a <b>power of the depth</b>: V = a d^b, with b between 2 and 4. Two surveyed points are enough to fit the curve.</p><p>The curve gives the volume at any level, the lake area at that level, and the level for any wanted volume.</p>
<p class="hd-eq">V = a d^b</p>
<p class="hd-eq">b = ln(V₂ / V₁) / ln(d₂ / d₁), a = V₁ / d₁^b</p>
<p class="hd-eq">Area = dV / dd = a b d^(b−1)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>First depth above the river bed (m): 20</li><li>Volume at the first depth (million m³): 5</li><li>Second depth (m): 50</li><li>Volume at the second depth (million m³): 40</li><li>Minimum operating depth (m): 30</li><li>Full supply depth (m): 50</li></ul><h3>Results</h3><ul><li>Shape exponent b: <b>2.27 </b></li><li>Volume at full supply: <b>40.0 million m³</b></li><li>Lake area at full supply: <b>182 ha</b></li><li>Live storage: <b>27.5 million m³</b></li><li>Dead storage: <b>12.5 million m³</b></li></ul><h3>Step by step</h3><ol><li>b = ln(40 / 5) / ln(50 / 20) = 2.27.</li><li>a = 5 / 20^2.27 = 0.0056.</li><li>Live storage = V(50) − V(30) = 40 − 12.55 = 27.45 million m³.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Volume against depth</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Set the full supply depth to 45 m. How much live storage is lost?</p></div>
</article>
