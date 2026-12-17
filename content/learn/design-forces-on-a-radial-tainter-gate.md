+++
title = "Forces on a radial (Tainter) gate"
description = "A radial gate has a curved face that turns about two pins, the trunnions. Free design calculator with graphs."
url = "/learn/design/forces-on-a-radial-tainter-gate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 64
weight = 65
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>radial gate</b> has a curved face that turns about two pins, the trunnions. Water pressure always acts at right angles to the face, so every bit of it points at the centre of the curve, straight through the trunnion.</p><p>That is the clever part: the water has no turning effect about the pin, so a small hoist can lift a very large gate. The trunnions and their anchors must carry the whole push.</p>
<p class="hd-eq">Horizontal force F_h = ½ ρ g b h²</p>
<p class="hd-eq">Vertical force F_v = ρ g b × (area between the curved face and the vertical line through the sill), upward</p>
<p class="hd-eq">Resultant F = √(F_h² + F_v²), through the trunnion</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Gate width (m): 10</li><li>Water depth above the sill (m): 8</li><li>Radius of the gate face (m): 10</li><li>Trunnion height above the sill (m): 6</li></ul><h3>Results</h3><ul><li>Horizontal force: <b>3,139 kN</b></li><li>Vertical force (upward): <b>1,181 kN</b></li><li>Resultant on the two trunnions: <b>3,354 kN</b></li><li>Angle of the resultant above horizontal: <b>20.6 degrees</b></li></ul><h3>Step by step</h3><ol><li>F_h = ½ × 9.81 × 10 × 8² = 3,139.2 kN.</li><li>Find the area between the curved face and the vertical through the sill, by adding thin horizontal strips.</li><li>F_v = 9.81 × 10 × that area, upward.</li><li>Combine the two; the line of the resultant passes through the trunnion.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Trunnion load as the water rises</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Lower the trunnion to 3 m. How does the vertical force change?</p></div>
</article>
