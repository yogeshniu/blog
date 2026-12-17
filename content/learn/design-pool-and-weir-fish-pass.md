+++
title = "Pool-and-weir fish pass"
description = "A weir blocks fish that must swim upstream to breed, such as the Himalayan mahseer and snow trout. Free design calculator with graphs."
url = "/learn/design/pool-and-weir-fish-pass/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 88
weight = 89
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A weir blocks fish that must swim upstream to breed, such as the Himalayan mahseer and snow trout. A <b>fish pass</b> breaks the drop into small steps with resting pools between them.</p><p>Two limits matter: the speed at each step must be within what the fish can swim, and the pools must be large enough that the water is not too churned to rest in.</p>
<p class="hd-eq">Number of drops = total head / drop per pool</p>
<p class="hd-eq">Speed at a drop V = √(2 g Δh)</p>
<p class="hd-eq">Turbulence P = ρ g Q Δh / pool volume, keep below about 150 W/m³</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Height to climb (m): 4</li><li>Drop per pool (m): 0.2</li><li>Flow in the pass (m³/s): 0.3</li><li>Pool length (m): 2</li><li>Pool width (m): 1.5</li><li>Pool depth (m): 1</li></ul><h3>Results</h3><ul><li>Number of drops: <b>20</b></li><li>Speed at each drop: <b>1.98 m/s</b></li><li>Turbulence in each pool: <b>196 W/m³</b></li><li>Length of the pass: <b>40.0 m</b></li></ul><h3>Step by step</h3><ol><li>N = 4 / 0.2 = 20.</li><li>V = √(19.62 × 0.2) = 1.98 m/s.</li><li>P = 1000 × 9.81 × 0.3 × 0.2 / 3 = 196.2 W/m³.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Turbulence against drop per pool</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the drop per pool. What happens to speed, turbulence and length?</p></div>
</article>
