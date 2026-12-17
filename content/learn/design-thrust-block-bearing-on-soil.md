+++
title = "Thrust block bearing on soil"
description = "A buried pipe under pressure tries to push apart at every bend. Free design calculator with graphs."
url = "/learn/design/thrust-block-bearing-on-soil/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 123
weight = 124
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A buried pipe under pressure tries to push apart at every bend. A <b>thrust block</b> of concrete spreads that push onto the undisturbed soil behind it.</p><p>The block works only if it bears against firm, natural ground. Backfill behind it will simply give way.</p>
<p class="hd-eq">Thrust T = 2 P A sin(θ/2)</p>
<p class="hd-eq">Bearing area = T × SF / soil bearing capacity</p>
<p class="hd-eq">A = pipe cross-section</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design pressure (kPa): 1200</li><li>Outside diameter (m): 0.6</li><li>Bend angle (degrees): 45</li><li>Safe horizontal soil bearing (kPa): 150</li><li>Safety factor: 1.5</li></ul><h3>Results</h3><ul><li>Thrust at the bend: <b>260 kN</b></li><li>Thrust at a dead end: <b>339 kN</b></li><li>Bearing area needed: <b>2.60 m²</b></li><li>Block face if twice as wide as high: <b>1.14 m high × 2.28 m wide</b></li></ul><h3>Step by step</h3><ol><li>A = 0.2827 m².</li><li>T = 2 × 1200 × 0.2827 × sin(45/2) = 259.7 kN.</li><li>Area = 259.7 × 1.5 / 150 = 2.6 m².</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Thrust against bend angle</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which is worse, a 90° bend or a dead end?</p></div>
</article>
