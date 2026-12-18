+++
title = "Sluice gate discharge: free and submerged"
description = "A sluice gate lets water pass under a raised leaf. Free design calculator with graphs."
url = "/learn/design/sluice-gate-discharge-free-and-submerged/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 151
weight = 152
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A sluice gate lets water pass under a raised leaf. Just beyond the gate the jet <b>contracts</b> to about 0.6 of the opening. If the water downstream is low, the jet shoots out freely. If the tailwater is deep, it drowns the jet and the flow drops.</p><p>The same simple formula, with the correct head, covers both cases and gives the discharge for any opening.</p>
<p class="hd-eq">Free: Q = C_d b a √(2 g y₁),  C_d = C_c / √(1 + C_c a / y₁),  C_c = 0.61</p>
<p class="hd-eq">Contracted depth y_c = C_c a; the jump needs y₂ = (y_c/2)(√(1+8F²) − 1)</p>
<p class="hd-eq">Submerged when the tailwater y₃ is above y₂: use head (y₁ − y₃)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water depth upstream (m): 3</li><li>Gate opening (m): 0.5</li><li>Gate width (m): 2</li><li>Water depth downstream (m, 0 if free): 0.8</li></ul><h3>Results</h3><ul><li>Free-flow discharge: <b>4.46 m³/s</b></li><li>Contracted depth: <b>0.30 m</b></li><li>Froude number at the contraction: <b>4.23 </b></li><li>Depth needed to drown the jet: <b>1.68 m</b></li><li>Discharge to use: <b>4.46 m³/s</b></li></ul><h3>Step by step</h3><ol><li>C_d = 0.61 / √(1 + 0.61 × 0.5 / 3) = 0.5812.</li><li>Q free = 0.5812 × 2 × 0.5 × √(2 × 9.81 × 3) = 4.46 m³/s.</li><li>Jump depth y₂ = 1.68 m; tailwater 0.8 m is not above it, so the flow is free.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Free discharge against gate opening</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the tailwater to 2.2 m. By how much does the discharge fall?</p></div>
</article>
