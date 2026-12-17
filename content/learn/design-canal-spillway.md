+++
title = "Canal spillway"
description = "In a flood the intake lets in more water than the canal can carry. Free design calculator with graphs."
url = "/learn/design/canal-spillway/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 27
weight = 28
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>In a flood the intake lets in more water than the canal can carry. A <b>spillway</b> is a lowered length of the canal wall that lets the extra flow back to the river safely. Without it the canal overtops, and the water cuts the hillside below, often the start of a landslide.</p><p>Spillways are placed just after the intake, and again at the forebay, where the whole design flow must be able to escape if the turbine stops.</p>
<p class="hd-eq">Q = C_w L h^(3/2)</p>
<p class="hd-eq">so L = Q / (C_w h^(3/2))</p>
<p class="hd-eq">h = height of water over the spillway lip</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow entering in a flood (m³/s): 1.9</li><li>Design flow that continues down the canal (m³/s): 0.45</li><li>Spillway coefficient C_w: 1.6</li><li>Head over the spillway lip (m): 0.2</li></ul><h3>Results</h3><ul><li>Flow to spill: <b>1.45 m³/s</b></li><li>Spillway length: <b>10.1 m</b></li><li>Length if the turbine stops too: <b>13.3 m</b></li></ul><h3>Step by step</h3><ol><li>Extra flow = 1.9 − 0.45 = 1.45 m³/s.</li><li>L = 1.45 / (1.6 × 0.2^1.5) = 10.13 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A higher head needs a shorter lip, but higher walls</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the head over the lip. How much longer must the spillway be?</p></div>
</article>
