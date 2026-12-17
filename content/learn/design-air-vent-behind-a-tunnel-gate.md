+++
title = "Air vent behind a tunnel gate"
description = "When a gate is partly open in a tunnel, the fast jet drags air away with it. Free design calculator with graphs."
url = "/learn/design/air-vent-behind-a-tunnel-gate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 107
weight = 108
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When a gate is partly open in a tunnel, the fast jet drags air away with it. If air cannot get in, a partial vacuum forms that shakes the gate and can collapse a steel liner.</p><p>An <b>air vent</b> just downstream supplies the air. The demand grows with the Froude number of the jet.</p>
<p class="hd-eq">Air demand β = Q_air / Q_water = 0.03 (F − 1)^1.06</p>
<p class="hd-eq">F = V / √(g y)</p>
<p class="hd-eq">Vent area = Q_air / allowed air speed (about 30 to 45 m/s)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Jet speed under the gate (m/s): 25</li><li>Jet depth (m): 1</li><li>Jet width (m): 3</li><li>Air speed allowed in the vent (m/s): 40</li></ul><h3>Results</h3><ul><li>Froude number: <b>7.98</b></li><li>Water flow: <b>75.0 m³/s</b></li><li>Air demand: <b>17.7 m³/s</b></li><li>Vent area: <b>0.44 m²</b></li><li>Vent diameter: <b>0.75 m</b></li></ul><h3>Step by step</h3><ol><li>F = 25 / √(9.81 × 1) = 7.98.</li><li>β = 0.03 × (F − 1)^1.06 = 0.2354.</li><li>Q_air = β × 75 = 17.65 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Air demand against jet speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which gate opening needs the most air: small or half?</p></div>
</article>
