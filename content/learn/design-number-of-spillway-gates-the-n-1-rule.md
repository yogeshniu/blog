+++
title = "Number of spillway gates (the N − 1 rule)"
description = "Gates let a reservoir be kept high and still pass great floods. Free design calculator with graphs."
url = "/learn/design/number-of-spillway-gates-the-n-1-rule/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 86
weight = 87
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Gates let a reservoir be kept high and still pass great floods. But a gate can jam, lose power or be under repair exactly when the flood arrives.</p><p>Good practice is to check that the design flood still passes, even with a higher water level, when <b>one gate stays shut</b>.</p>
<p class="hd-eq">One gate: Q = C b H^(3/2)</p>
<p class="hd-eq">Gates needed N = flood / Q (round up)</p>
<p class="hd-eq">N − 1 check: H = (flood / ((N − 1) C b))^(2/3)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design flood (m³/s): 6000</li><li>Width of each gate (m): 12</li><li>Head on the crest at design flood (m): 10</li><li>Coefficient: 2</li></ul><h3>Results</h3><ul><li>Flow through one gate: <b>759 m³/s</b></li><li>Gates needed: <b>8</b></li><li>Total flow with all open: <b>6,072 m³/s</b></li><li>Head needed with one gate shut: <b>10.84 m</b></li><li>Water rises by: <b>0.845 m</b></li></ul><h3>Step by step</h3><ol><li>q = 2 × 12 × 10^1.5 = 758.9 m³/s.</li><li>N = 6000 / 758.9, rounded up = 8.</li><li>With one shut the other gates need H = 10.84 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Gates needed against flood</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Would fewer, wider gates be safer or less safe if one fails?</p></div>
</article>
