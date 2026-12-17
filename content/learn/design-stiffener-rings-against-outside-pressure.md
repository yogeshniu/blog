+++
title = "Stiffener rings against outside pressure"
description = "A thin liner can be made far stronger against buckling by welding rings around it. Free design calculator with graphs."
url = "/learn/design/stiffener-rings-against-outside-pressure/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 130
weight = 131
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A thin liner can be made far stronger against buckling by welding <b>rings</b> around it. The rings break the long tube into short drums that are much harder to crumple.</p><p>Closer rings mean a thinner shell but more welding, so there is a best spacing to find.</p>
<p class="hd-eq">Windenburg–Trilling: p_cr = 2.42 E (t/D)^2.5 / [(1 − ν²)^0.75 (L/D − 0.45 √(t/D))]</p>
<p class="hd-eq">L = ring spacing</p>
<p class="hd-eq">The rings themselves must also be checked</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Diameter (m): 2.5</li><li>Shell thickness (mm): 16</li><li>Ring spacing (m): 2</li><li>Outside pressure (MPa): 0.5</li><li>Safety factor: 1.5</li></ul><h3>Results</h3><ul><li>Buckling pressure with rings: <b>2.23 MPa</b></li><li>Safety factor: <b>4.46</b></li><li>Buckling pressure without rings: <b>0.12 MPa</b></li></ul><h3>Step by step</h3><ol><li>t/D = 0.00640.</li><li>p_cr = 2.23 MPa with rings every 2 m.</li><li>Compare with 1.5 × 0.5 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Strength against ring spacing</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the ring spacing. Does the strength double?</p></div>
</article>
