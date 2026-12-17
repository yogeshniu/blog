+++
title = "Spacing the girders of a vertical gate"
description = "Water pressure grows with depth, so horizontal girders spread evenly would leave the bottom one overloaded. Free design calculator with graphs."
url = "/learn/design/spacing-the-girders-of-a-vertical-gate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 138
weight = 139
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water pressure grows with depth, so horizontal girders spread evenly would leave the bottom one overloaded. Instead they are placed <b>closer near the bottom</b>, so that each carries the same share.</p><p>Then all girders can be made from the same section, which is cheaper to build.</p>
<p class="hd-eq">Divide the pressure triangle into n equal areas: depth of division k = H √(k/n)</p>
<p class="hd-eq">Girder depth (centroid of part k) y_k = (2H / (3√n)) [k^1.5 − (k−1)^1.5]</p>
<p class="hd-eq">Load on each = ρ g H² b / (2n)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water depth on the gate (m): 6</li><li>Gate width (m): 5</li><li>Number of girders: 4</li></ul><h3>Results</h3><ul><li>Depth of girder 1: <b>2.00 m</b></li><li>Depth of girder 2: <b>3.66 m</b></li><li>Depth of girder 3: <b>4.74 m</b></li><li>Depth of girder 4: <b>5.61 m</b></li><li>Load on each girder: <b>221 kN</b></li></ul><h3>Step by step</h3><ol><li>Total force = ½ × 9.81 × 6² × 5 = 882.9 kN.</li><li>Share per girder = total / 4.</li><li>Depths from the formula for y_k; the top girder is at 2 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Girder depths</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How does the load on each girder change with five girders?</p></div>
</article>
