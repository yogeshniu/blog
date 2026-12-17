+++
title = "Friction forces on piers and the anchor"
description = "As an exposed penstock warms and cools, it slides over its support piers. Free design calculator with graphs."
url = "/learn/design/friction-forces-on-piers-and-the-anchor/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 129
weight = 130
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>As an exposed penstock warms and cools, it slides over its support piers. Each sliding point resists, and these friction forces add up along the pipe and arrive at the anchor block.</p><p>Low friction bearings, such as steel on a greased plate or rubber, cut the load sharply.</p>
<p class="hd-eq">Force per pier = μ × W × L_s cos θ</p>
<p class="hd-eq">W = weight of pipe and water per metre, L_s = pier spacing</p>
<p class="hd-eq">Anchor receives the sum of all piers in that length</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Weight of pipe and water (kN/m): 10</li><li>Pier spacing (m): 6</li><li>Number of piers: 15</li><li>Friction coefficient: 0.25</li><li>Pipe slope (degrees): 30</li></ul><h3>Results</h3><ul><li>Vertical-plane load on each pier: <b>52.0 kN</b></li><li>Friction at each pier: <b>13.0 kN</b></li><li>Total on the anchor: <b>195 kN</b></li><li>Weight component down the slope: <b>450 kN</b></li></ul><h3>Step by step</h3><ol><li>Load per pier = 10 × 6 × cos 30° = 51.96 kN.</li><li>Friction = μ × that = 12.99 kN.</li><li>Times 15 piers = 194.9 kN.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Anchor load against friction</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What if the piers have bearings with μ = 0.1?</p></div>
</article>
