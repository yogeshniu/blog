+++
title = "Uplift pressure under a gravity dam"
description = "Water finds its way along the joint between a dam and its rock and pushes upward on the base. Free design calculator with graphs."
url = "/learn/design/uplift-pressure-under-a-gravity-dam/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 72
weight = 73
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water finds its way along the joint between a dam and its rock and pushes <b>upward</b> on the base. This uplift cancels part of the dam’s weight, the very thing that holds it in place.</p><p>A row of <b>drain holes</b> near the upstream face lets the water escape and lowers the pressure sharply. Keeping drains clean is one of the most important jobs in dam safety.</p>
<p class="hd-eq">No drains: pressure falls in a straight line from γH₁ at the heel to γH₂ at the toe</p>
<p class="hd-eq">At the drain line: h_d = H₂ + (1 − E)(h_line − H₂)</p>
<p class="hd-eq">E = drain efficiency (0 none, about 0.5 to 0.67 typical)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Upstream water depth (m): 60</li><li>Tailwater depth (m): 5</li><li>Base width (m): 48</li><li>Drain distance from the heel (m): 6</li><li>Drain efficiency (0 to 1): 0.5</li></ul><h3>Results</h3><ul><li>Pressure head at the drains: <b>29.1 m</b></li><li>Uplift force per metre of dam: <b>9,638 kN</b></li><li>Uplift with no drains: <b>15,304 kN</b></li><li>Saved by the drains: <b>5,665 kN</b></li></ul><h3>Step by step</h3><ol><li>Head on the drain line without drains is interpolated between 60 and 5 m.</li><li>With drains h_d = 29.06 m.</li><li>Add the two trapezoids of pressure: U = 9,638.3 kN per metre.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Uplift against drain efficiency</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Block the drains (E = 0). How much extra uplift appears?</p></div>
</article>
