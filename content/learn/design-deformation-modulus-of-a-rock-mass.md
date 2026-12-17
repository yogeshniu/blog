+++
title = "Deformation modulus of a rock mass"
description = "How much will the tunnel walls move? Free design calculator with graphs."
url = "/learn/design/deformation-modulus-of-a-rock-mass/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 94
weight = 95
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>How much will the tunnel walls move? That depends on the stiffness of the rock mass, which is very hard to test directly. Hoek and Diederichs fitted a curve to many field measurements linking it to GSI and blast damage.</p><p>This modulus also decides how much of the water pressure the rock can take from a steel or concrete lining.</p>
<p class="hd-eq">E_rm = 100 000 (1 − D/2) / (1 + e^((75 + 25D − GSI)/11))  MPa</p>
<p class="hd-eq">GSI = Geological Strength Index</p>
<p class="hd-eq">D = disturbance from blasting</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>GSI: 45</li><li>Disturbance D (0 to 1): 0</li></ul><h3>Results</h3><ul><li>Rock mass modulus: <b>6.14 GPa</b></li><li>With careful blasting (D = 0): <b>6.14 GPa</b></li></ul><h3>Step by step</h3><ol><li>E = 100 × (1 − 0/2) / (1 + e^((75 + 25×0 − 45)/11)) = 6.14 GPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Modulus against GSI</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Compare GSI 30 with GSI 70.</p></div>
</article>
