+++
title = "Stress around a round tunnel (Kirsch)"
description = "Cutting a hole forces the stress to flow around it, like water around a bridge pier. Free design calculator with graphs."
url = "/learn/design/stress-around-a-round-tunnel-kirsch/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 96
weight = 97
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Cutting a hole forces the stress to flow around it, like water around a bridge pier. It crowds at two points of the wall and can even turn into tension at the other two.</p><p>Ernst Kirsch solved this for a circular hole in 1898. The result explains why the roof may spall in one tunnel and the walls in another.</p>
<p class="hd-eq">Greatest hoop stress σ_max = 3σ₁ − σ₃ (where the wall is parallel to σ₁)</p>
<p class="hd-eq">Least σ_min = 3σ₃ − σ₁</p>
<p class="hd-eq">Compare σ_max with the rock strength</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Larger stress σ₁ (MPa): 15</li><li>Smaller stress σ₃ (MPa): 9</li><li>Rock compressive strength (MPa): 60</li></ul><h3>Results</h3><ul><li>Greatest hoop stress: <b>36.0 MPa</b></li><li>Least hoop stress: <b>12.0 MPa</b></li><li>Stress to strength ratio: <b>0.60</b></li></ul><h3>Step by step</h3><ol><li>σ_max = 3 × 15 − 9 = 36 MPa.</li><li>σ_min = 3 × 9 − 15 = 12 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Hoop stress around the wall</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What ratio σ₁/σ₃ first puts part of the wall into tension?</p></div>
</article>
