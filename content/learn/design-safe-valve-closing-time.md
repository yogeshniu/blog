+++
title = "Safe valve closing time"
description = "Close a valve suddenly and the moving water column slams into it: water hammer. Free design calculator with graphs."
url = "/learn/design/safe-valve-closing-time/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 133
weight = 134
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Close a valve suddenly and the moving water column slams into it: <b>water hammer</b>. Close it slowly and the pressure rise is modest.</p><p>A simple estimate, good when the closure is much slower than the time for a pressure wave to go and return, treats the water as a rigid column.</p>
<p class="hd-eq">Rigid column rise ΔH = L V / (g T) (uniform slowing)</p>
<p class="hd-eq">Michaud’s upper value for linear valve closure ΔH = 2 L V / (g T)</p>
<p class="hd-eq">Valid when T is well above 2L/a</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Penstock length (m): 800</li><li>Water speed (m/s): 4</li><li>Closing time (s): 20</li><li>Static head (m): 250</li><li>Wave speed (m/s): 1000</li></ul><h3>Results</h3><ul><li>Wave return time 2L/a: <b>1.60 s</b></li><li>Pressure rise (Michaud): <b>32.6 m</b></li><li>As a share of static head: <b>13.0 %</b></li><li>Closing time for a 20 % rise: <b>13.0 s</b></li></ul><h3>Step by step</h3><ol><li>2L/a = 1.6 s.</li><li>ΔH = 2 × 800 × 4 / (9.81 × 20) = 32.62 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rise against closing time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How long must closure be to keep the rise under 20 % of the static head?</p></div>
</article>
