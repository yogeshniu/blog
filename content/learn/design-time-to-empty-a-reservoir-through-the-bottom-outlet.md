+++
title = "Time to empty a reservoir through the bottom outlet"
description = "In an emergency, or for repairs, a reservoir must be lowered. Free design calculator with graphs."
url = "/learn/design/time-to-empty-a-reservoir-through-the-bottom-outlet/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 89
weight = 90
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>In an emergency, or for repairs, a reservoir must be lowered. A <b>bottom outlet</b> does this. As the level falls the head falls too, so the flow slows and the last metres take longest.</p><p>Banks and earth dam faces can slide if the water is lowered too fast, so there is a speed limit as well.</p>
<p class="hd-eq">Q = C_d A √(2 g h)</p>
<p class="hd-eq">For a reservoir with constant surface area S: t = 2 S (√h₁ − √h₂) / (C_d A √(2g))</p>
<p class="hd-eq">Inflow is neglected here</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Surface area (km²): 0.5</li><li>Starting head above the outlet (m): 40</li><li>Final head (m): 10</li><li>Outlet diameter (m): 2.5</li><li>Coefficient: 0.6</li></ul><h3>Results</h3><ul><li>Flow at the start: <b>82.5 m³/s</b></li><li>Flow at the end: <b>41.3 m³/s</b></li><li>Time to lower the water: <b>2.81 days</b></li><li>Average fall of level: <b>10.7 m per day</b></li></ul><h3>Step by step</h3><ol><li>C_d A = 2.95 m².</li><li>t = 2 × 0.5×10⁶ × (√40 − √10) / (2.95 × √19.62) = 2.81 days.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Head left as days pass</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How much faster is it with two outlets?</p></div>
</article>
