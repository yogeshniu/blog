+++
title = "Bolts for a penstock flange or manhole cover"
description = "A manhole cover or flanged valve is held by a circle of bolts that must resist the whole pressure force and still keep the seal tight.Bolts are… Free design calculator with graphs."
url = "/learn/design/bolts-for-a-penstock-flange-or-manhole-cover/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 128
weight = 129
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A manhole cover or flanged valve is held by a circle of bolts that must resist the whole pressure force and still keep the seal tight.</p><p>Bolts are pre-tightened, evenly and in a cross pattern. A leak often comes from uneven tightening, not from weak bolts.</p>
<p class="hd-eq">Force F = p π d² / 4</p>
<p class="hd-eq">Bolts N = F × factor / (bolt area × allowable stress), round up to a multiple of 4</p>
<p class="hd-eq">d = seal diameter</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Pressure (MPa): 2</li><li>Seal diameter (mm): 650</li><li>Bolt stress area (mm²; M24 = 353, M30 = 561): 353</li><li>Allowable bolt stress (MPa): 160</li><li>Factor for gasket seating: 1.3</li></ul><h3>Results</h3><ul><li>Pressure force on the cover: <b>664 kN</b></li><li>Capacity of one bolt: <b>56.5 kN</b></li><li>Bolts to use: <b>16</b></li></ul><h3>Step by step</h3><ol><li>F = 2 × π × 650² / 4 = 663.7 kN.</li><li>One bolt = 56.48 kN.</li><li>N = F × 1.3 / bolt, rounded up to a multiple of 4 = 16.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Bolts against pressure</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How many M30 bolts would replace the M24 ones?</p></div>
</article>
