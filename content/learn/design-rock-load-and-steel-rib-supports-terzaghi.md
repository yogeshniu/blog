+++
title = "Rock load and steel rib supports (Terzaghi)"
description = "When a tunnel is cut, some rock above it loses its support and hangs. Free design calculator with graphs."
url = "/learn/design/rock-load-and-steel-rib-supports-terzaghi/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 67
weight = 68
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When a tunnel is cut, some rock above it loses its support and hangs. Karl Terzaghi described how high that loosened block reaches for different kinds of rock. Solid rock puts almost no load on a support; crushed or squeezing rock puts a great deal.</p><p>Curved <b>steel ribs</b> at regular spacing carry the load down to the floor. The Indian tunnel code still refers to this classification when better measurements are missing.</p>
<p class="hd-eq">Rock load height H_p = k × (B + H_t)</p>
<p class="hd-eq">Pressure p = γ H_p</p>
<p class="hd-eq">Thrust in each rib leg ≈ p B s / 2</p>
<p class="hd-eq">Steel area = thrust / allowable stress</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Tunnel width (m): 4.5</li><li>Tunnel height (m): 4.5</li><li>Rock condition: Moderately blocky and seamy</li><li>Rock unit weight (kN/m³): 26</li><li>Rib spacing (m): 1</li><li>Allowable steel stress (MPa): 165</li></ul><h3>Results</h3><ul><li>Rock load height: <b>3.15 m</b></li><li>Pressure on the supports: <b>81.9 kPa</b></li><li>Thrust in each rib leg: <b>184 kN</b></li><li>Steel area needed for thrust: <b>11.2 cm²</b></li></ul><h3>Step by step</h3><ol><li>H_p = 0.35 × (4.5 + 4.5) = 3.15 m.</li><li>p = 26 × 3.15 = 81.9 kPa.</li><li>Thrust = 81.9 × 4.5 × 1 / 2 = 184.3 kN.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Wider rib spacing, heavier ribs</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>The rock turns from blocky to crushed. How many times heavier is the load?</p></div>
</article>
