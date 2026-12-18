+++
title = "Inverted siphon: head lost under a stream"
description = "Where a canal meets a gully, it can dip under it through a pressure pipe and come up on the other side. Free design calculator with graphs."
url = "/learn/design/inverted-siphon-head-lost-under-a-stream/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 150
weight = 151
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Where a canal meets a gully, it can dip under it through a <b>pressure pipe</b> and come up on the other side. The pipe is an inverted siphon. It is cheaper than a bridge, but water must be lost to push through it.</p><p>The loss is the friction along the pipe plus small losses at the entrance, the bends and the exit. The canal level on the far side must be lower by that amount.</p>
<p class="hd-eq">D = √(4Q / (π V))</p>
<p class="hd-eq">Head loss h = (K_in + K_bends + K_out + f L / D) V² / 2g</p>
<p class="hd-eq">Keep V about 1.5 to 3 m/s so that silt does not settle</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 4</li><li>Chosen water speed (m/s): 2.2</li><li>Pipe length (m): 120</li><li>Friction factor f: 0.02</li><li>Entrance loss coefficient: 0.5</li><li>Bend loss coefficients, total: 0.4</li><li>Exit loss coefficient: 1</li></ul><h3>Results</h3><ul><li>Pipe diameter: <b>1.52 m</b></li><li>Velocity head: <b>0.25 m</b></li><li>Friction loss: <b>0.39 m</b></li><li>Total head loss: <b>0.86 m</b></li></ul><h3>Step by step</h3><ol><li>D = √(4 × 4 / (π × 2.2)) = 1.52 m.</li><li>Velocity head = 0.2467 m.</li><li>Loss = (1.9 + 1.58) × 0.2467 = 0.8578 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Head loss against chosen speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Pick a higher speed of 3 m/s. How much smaller is the pipe and how much more head is lost?</p></div>
</article>
