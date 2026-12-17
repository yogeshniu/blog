+++
title = "Stilling basin below a spillway"
description = "Water dropping over a spillway arrives at the foot fast and shallow. Free design calculator with graphs."
url = "/learn/design/stilling-basin-below-a-spillway/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 20
weight = 21
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water dropping over a spillway arrives at the foot fast and shallow. Left alone it digs a <b>scour hole</b> that can undermine the structure. A <b>stilling basin</b> is a concrete floor where a hydraulic jump is made to happen and burn off the energy.</p><p>The jump stays in the basin only if the river below is deep enough. If the tailwater is too shallow, the jump is swept away downstream.</p>
<p class="hd-eq">Speed at the foot V₁ = φ √(2g Z), depth y₁ = q / V₁</p>
<p class="hd-eq">y₂ = (y₁ / 2)(√(1 + 8 F₁²) − 1)</p>
<p class="hd-eq">Basin length for a free jump ≈ 6 y₂ (shorter with blocks and sills)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow per metre of width (m²/s): 4</li><li>Drop from upstream water level to the basin floor (m): 3</li><li>Velocity coefficient φ (losses on the face): 0.95</li><li>Depth of the river just downstream (m): 2</li></ul><h3>Results</h3><ul><li>Jet depth at the foot: <b>0.55 m</b></li><li>Froude number: <b>3.14</b></li><li>Conjugate depth needed: <b>2.18 m</b></li><li>Basin length: <b>13.1 m</b></li><li>Energy burnt: <b>0.91 m</b></li></ul><h3>Step by step</h3><ol><li>V₁ = 0.95 × √(2 × 9.81 × 3) = 7.29 m/s, so y₁ = 4 / 7.29 = 0.5488 m.</li><li>F₁ = 3.14.</li><li>y₂ = 2.18 m. Compare with the river depth 2 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Depth needed against the flow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the drop Z. Does the basin need to be longer or deeper?</p></div>
</article>
