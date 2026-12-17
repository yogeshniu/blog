+++
title = "Wheel loads on a fixed wheel gate"
description = "A large vertical gate rides on wheels in slots, so that it can be moved under full water pressure with little friction. Free design calculator with graphs."
url = "/learn/design/wheel-loads-on-a-fixed-wheel-gate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 140
weight = 141
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A large vertical gate rides on <b>wheels</b> in slots, so that it can be moved under full water pressure with little friction. The water force is shared among the wheels and then passed into the concrete through steel tracks.</p><p>Wheels are placed at depths chosen so that each takes a similar load.</p>
<p class="hd-eq">Total force F = ½ ρ g b (h₂² − h₁²)</p>
<p class="hd-eq">Load per wheel = F / number of wheels × unevenness factor</p>
<p class="hd-eq">Rolling resistance ≈ F × 2(f + μ r) / D</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Gate width (m): 6</li><li>Water depth at gate top (m): 4</li><li>Water depth at gate bottom (m): 10</li><li>Number of wheels: 8</li><li>Unevenness factor: 1.2</li><li>Wheel diameter (mm): 600</li><li>Rolling friction arm f (mm): 1</li><li>Bearing friction: 0.015</li><li>Bearing radius (mm): 75</li></ul><h3>Results</h3><ul><li>Water force on the gate: <b>2,472 kN</b></li><li>Design load per wheel: <b>371 kN</b></li><li>Rolling resistance while moving: <b>17.5 kN</b></li><li>Friction if it slid on bronze (0.3): <b>742 kN</b></li></ul><h3>Step by step</h3><ol><li>F = ½ × 9.81 × 6 × (10² − 4²) = 2,472.1 kN.</li><li>Per wheel = F/8 × 1.2 = 370.8 kN.</li><li>Rolling = F × 2(1 + 0.015 × 75)/600 = 17.51 kN.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Load per wheel against number</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What is the advantage over sliding pads?</p></div>
</article>
