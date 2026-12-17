+++
title = "Rock mass strength (Hoek–Brown)"
description = "A drill core is strong. Free design calculator with graphs."
url = "/learn/design/rock-mass-strength-hoek-brown/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 93
weight = 94
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A drill core is strong. The mountain it came from is far weaker, because it is cut by joints. Evert Hoek and E. T. Brown gave a way to step down from the laboratory sample to the <b>rock mass</b> using the Geological Strength Index, GSI.</p><p>GSI is judged by eye from how blocky the rock is and how rough its joints are.</p>
<p class="hd-eq">m_b = m_i e^((GSI − 100)/(28 − 14D))</p>
<p class="hd-eq">s = e^((GSI − 100)/(9 − 3D))</p>
<p class="hd-eq">a = ½ + (e^(−GSI/15) − e^(−20/3))/6</p>
<p class="hd-eq">Mass compressive strength = σ_ci s^a</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Intact strength σ_ci (MPa): 60</li><li>Intact constant m_i: 10</li><li>GSI (10 to 90): 45</li><li>Blast damage D (0 careful, 1 heavy): 0</li></ul><h3>Results</h3><ul><li>m_b: <b>1.40</b></li><li>s: <b>0.00222</b></li><li>a: <b>0.51</b></li><li>Rock mass compressive strength: <b>2.69 MPa</b></li><li>Share of the core strength: <b>4.48 %</b></li></ul><h3>Step by step</h3><ol><li>m_b = 1.4, s = 0.00222, a = 0.5081.</li><li>σ_c,mass = 60 × s^a = 2.69 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Mass strength against GSI</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Careless blasting gives D = 0.8. How much strength is lost?</p></div>
</article>
