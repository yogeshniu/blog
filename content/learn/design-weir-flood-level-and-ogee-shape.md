+++
title = "Weir flood level and ogee shape"
description = "A weir raises the river a little so that water reaches the intake even in the dry season. Free design calculator with graphs."
url = "/learn/design/weir-flood-level-and-ogee-shape/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 19
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>weir</b> raises the river a little so that water reaches the intake even in the dry season. In a flood, all the water passes over its crest, and the level rises by a head H above it. That level decides how high the walls, the intake and the village banks must be.</p><p>The <b>ogee</b> shape follows the path a free jet of water would take, so the water stays in contact with the concrete and does not suck it (cavitation) or bounce off.</p>
<p class="hd-eq">Q = C L H^(3/2), so H = (Q / (C L))^(2/3)</p>
<p class="hd-eq">C ≈ 1.7 broad crested, ≈ 2.18 ogee at its design head</p>
<p class="hd-eq">Ogee downstream face: y = x^1.85 / (2 H^0.85)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design flood (m³/s): 120</li><li>Length of the crest (m): 30</li><li>Crest type: Ogee (2.18)</li><li>Crest height above the river bed (m): 1.5</li></ul><h3>Results</h3><ul><li>Head over the crest: <b>1.50 m</b></li><li>Water depth above the river bed: <b>3.00 m</b></li><li>Flow per metre of crest: <b>4.00 m²/s</b></li><li>Speed near the foot (no losses): <b>7.67 m/s</b></li></ul><h3>Step by step</h3><ol><li>H = (120 / (2.18 × 30))^(2/3) = 1.5 m.</li><li>Water depth above the bed = 1.5 + 1.5 = 3 m.</li><li>At x = 1 m downstream the ogee face is 0.3545 m below the crest.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Shape of the ogee face (drop below the crest)</li><li>Flood level rises with the flood</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the crest twice as long. By how much does the head fall?</p></div>
</article>
