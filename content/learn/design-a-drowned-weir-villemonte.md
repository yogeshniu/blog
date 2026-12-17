+++
title = "A drowned weir (Villemonte)"
description = "A weir passes its full flow only while the water downstream stays below the crest. Free design calculator with graphs."
url = "/learn/design/a-drowned-weir-villemonte/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 81
weight = 82
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A weir passes its full flow only while the water downstream stays below the crest. When the tailwater rises above it, the weir is <b>submerged</b>, or drowned, and passes less for the same upstream level.</p><p>This matters in big floods, when the river downstream is high. Forgetting it can make the upstream flood level much higher than planned.</p>
<p class="hd-eq">Free flow Q_f = C L H₁^(3/2)</p>
<p class="hd-eq">Submerged Q = Q_f [1 − (H₂/H₁)^(3/2)]^0.385</p>
<p class="hd-eq">H₁, H₂ = upstream and downstream heads above the crest</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Weir coefficient: 1.7</li><li>Crest length (m): 20</li><li>Upstream head over crest (m): 2</li><li>Downstream head over crest (m): 1.2</li></ul><h3>Results</h3><ul><li>Flow if the weir were free: <b>96.2 m³/s</b></li><li>Submergence ratio: <b>0.60</b></li><li>Flow when drowned: <b>75.6 m³/s</b></li><li>Flow lost: <b>21.4 %</b></li></ul><h3>Step by step</h3><ol><li>Q_f = 1.7 × 20 × 2^1.5 = 96.17 m³/s.</li><li>S = 1.2 / 2 = 0.6.</li><li>Q = Q_f × (1 − S^1.5)^0.385 = 75.6 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flow against submergence</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How high can the tailwater be before the weir loses 10 %?</p></div>
</article>
