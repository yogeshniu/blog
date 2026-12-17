+++
title = "Reading tunnel convergence measurements"
description = "Pins are fixed in the tunnel wall and the distance between them is measured again and again. Free design calculator with graphs."
url = "/learn/design/reading-tunnel-convergence-measurements/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 120
weight = 121
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Pins are fixed in the tunnel wall and the distance between them is measured again and again. This <b>convergence monitoring</b> tells whether the rock is settling down or still on the move.</p><p>Movement that slows day by day is reassuring. Movement that keeps a steady rate, or speeds up, means act now.</p>
<p class="hd-eq">A settling curve: u(t) = u_final (1 − e^(−t/T))</p>
<p class="hd-eq">From readings at t and 2t: u_final = u₁² / (2u₁ − u₂)</p>
<p class="hd-eq">Strain = movement / tunnel diameter</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Time of first reading (days): 10</li><li>Convergence at that time (mm): 20</li><li>Convergence at twice the time (mm): 30</li><li>Tunnel diameter (m): 5</li></ul><h3>Results</h3><ul><li>Expected final convergence: <b>40.0 mm</b></li><li>Time constant: <b>14.4 days</b></li><li>Movement still to come after 2t: <b>10.0 mm</b></li><li>Final strain: <b>0.80 %</b></li></ul><h3>Step by step</h3><ol><li>u_final = 20² / (2×20 − 30) = 40 mm.</li><li>T = −t / ln(1 − u₁/u_final) = 14.43 days.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Fitted movement with time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What does it mean if the second reading is twice the first?</p></div>
</article>
