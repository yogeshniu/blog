+++
title = "Temperature movement and expansion joints"
description = "An exposed steel penstock grows on a hot day and shrinks on a cold night. Free design calculator with graphs."
url = "/learn/design/temperature-movement-and-expansion-joints/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 62
weight = 63
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>An exposed steel penstock grows on a hot day and shrinks on a cold night. A long pipe can move several centimetres. An <b>expansion joint</b> just below each anchor block lets it slide.</p><p>If the pipe is held at both ends instead, it cannot move and the steel is stressed: the force can be hundreds of tonnes, enough to shift a badly designed anchor.</p>
<p class="hd-eq">Movement ΔL = α L ΔT,  α = 12 × 10⁻⁶ per °C for steel</p>
<p class="hd-eq">Stress if held σ = E α ΔT</p>
<p class="hd-eq">Force = σ × π D t</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Length between anchor blocks (m): 120</li><li>Temperature change (°C): 30</li><li>Pipe diameter (m): 1</li><li>Wall thickness (mm): 8</li></ul><h3>Results</h3><ul><li>Free movement of the pipe: <b>43.2 mm</b></li><li>Stress if it is held at both ends: <b>72.0 MPa</b></li><li>Force on the anchors if held: <b>1,810 kN</b></li></ul><h3>Step by step</h3><ol><li>ΔL = 12×10⁻⁶ × 120 × 30 = 43.2 mm.</li><li>Held: σ = 200000 × 12×10⁻⁶ × 30 = 72 MPa.</li><li>Force = σ × π × 1 × 0.008 = 1,809.6 kN.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Movement against temperature change</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Why does an empty penstock in the sun move more than a full one?</p></div>
</article>
