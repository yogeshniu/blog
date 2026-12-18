+++
title = "Powerhouse floor level above the flood"
description = "A powerhouse floor must stay dry in the worst flood. Free design calculator with graphs."
url = "/learn/design/powerhouse-floor-level-above-the-flood/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 143
weight = 144
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A powerhouse floor must stay dry in the worst flood. The tailwater at the powerhouse is simply the <b>river level</b> for that flood, so the first job is to find the depth of the river in the design flood.</p><p>For a prepared channel, <b>Manning’s equation</b> gives the depth. The floor goes above the flood level by a safety margin, because debris, waves and an uncertain flood estimate can all push the water higher.</p>
<p class="hd-eq">Q = (1/n) A R^(2/3) S^(1/2), solved for the depth y</p>
<p class="hd-eq">Flood level = river bed + y</p>
<p class="hd-eq">Floor level = flood level + safety margin</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design flood at the powerhouse (m³/s): 900</li><li>River bottom width (m): 25</li><li>Side slope (horizontal per 1 vertical): 2</li><li>River slope (m per m): 0.004</li><li>Manning n: 0.04</li><li>River bed level at the powerhouse (m): 1000</li><li>Safety margin (m): 1.5</li></ul><h3>Results</h3><ul><li>Flood depth: <b>5.91 m</b></li><li>Flood water level: <b>1,006 m</b></li><li>Water speed: <b>4.14 m/s</b></li><li>Froude number: <b>0.62 </b></li><li>Powerhouse floor level: <b>1,007 m</b></li></ul><h3>Step by step</h3><ol><li>Solve Q = (1/n) A R^(2/3) √S for y by trial: y = 5.91 m.</li><li>A = 217.6 m², V = 4.14 m/s.</li><li>Flood level = 1000 + 5.91 = 1,005.9 m.</li><li>Floor = flood level + 1.5 m = 1,007.4 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flood level against flood size</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the flood by 20 %. How far does the floor have to rise?</p></div>
</article>
