+++
title = "Penstock support pier spacing"
description = "Between anchor blocks, an exposed penstock rests on support piers. Free design calculator with graphs."
url = "/learn/design/penstock-support-pier-spacing/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 29
weight = 30
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Between anchor blocks, an exposed penstock rests on <b>support piers</b>. The pipe full of water is heavy and spans from pier to pier like a beam. Piers too far apart make it bend too much or overstress the wall; piers too close waste money.</p><p>Two limits are checked: the bending stress, and the sag in the middle of the span.</p>
<p class="hd-eq">Weight per metre w = steel + water</p>
<p class="hd-eq">Stress limit: L = √(8 σ Z / w),  Z = π D² t / 4</p>
<p class="hd-eq">Sag limit L/360: L = (384 E I / (5 × 360 w))^(1/3),  I = π D³ t / 8</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Pipe diameter (m): 0.5</li><li>Wall thickness (mm): 4</li><li>Bending stress allowed for the span (MPa): 40</li><li>Steel modulus (GPa): 200</li></ul><h3>Results</h3><ul><li>Weight of pipe and water: <b>2.41 kN per m</b></li><li>Longest span by stress: <b>10.2 m</b></li><li>Longest span by sag: <b>15.1 m</b></li><li>Pier spacing to use (the smaller): <b>10.2 m</b></li></ul><h3>Step by step</h3><ol><li>w = steel 0.4877 + water 1.93 = 2.41 kN/m.</li><li>Stress span = √(8 × 40 MPa × Z / w) = 10.2 m.</li><li>Sag span = 15.14 m. Use the smaller.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Thicker walls allow longer spans</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the pipe twice as wide with the same wall. Does the span grow or shrink?</p></div>
</article>
