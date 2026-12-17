+++
title = "Pressure wave speed and Joukowsky rise"
description = "A pressure wave in a pipe travels more slowly than sound in open water, because the pipe wall stretches. Free design calculator with graphs."
url = "/learn/design/pressure-wave-speed-and-joukowsky-rise/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 134
weight = 135
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A pressure wave in a pipe travels more slowly than sound in open water, because the pipe wall stretches. A thin or plastic pipe is “soft” and slows the wave a great deal.</p><p>Joukowsky showed in 1898 that a sudden stop raises the head by the wave speed times the lost velocity, divided by g.</p>
<p class="hd-eq">a = √( (K/ρ) / (1 + K D / (E t)) )</p>
<p class="hd-eq">ΔH = a ΔV / g</p>
<p class="hd-eq">K water ≈ 2.1 GPa; E steel 200, ductile iron 170, GRP 20, HDPE about 1 GPa</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Diameter (m): 1</li><li>Wall thickness (mm): 12</li><li>Pipe material: Steel</li><li>Velocity suddenly stopped (m/s): 3</li></ul><h3>Results</h3><ul><li>Wave speed: <b>1,058 m/s</b></li><li>Head rise if stopped suddenly: <b>324 m</b></li><li>Pressure rise: <b>3.17 MPa</b></li></ul><h3>Step by step</h3><ol><li>K D / (E t) = 0.875.</li><li>a = √(2.1×10⁶ / (1 + that)) = 1,058.3 m/s.</li><li>ΔH = a × 3 / 9.81 = 323.6 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Wave speed against thickness</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Why can a plastic pipe suffer less water hammer than steel?</p></div>
</article>
