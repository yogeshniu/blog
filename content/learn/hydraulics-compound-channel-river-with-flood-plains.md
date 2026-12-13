+++
title = "Compound channel (river with flood plains)"
description = "Above bank level a river spreads onto its flood plains, which are shallower and rougher. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/compound-channel-river-with-flood-plains/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 15
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Above bank level a river spreads onto its flood plains, which are shallower and rougher. Treating the whole section as one gives wrong answers, so it is divided into parts whose <b>conveyances</b> are added. The velocity-head coefficient α then rises above 1.</p>
<p class="hd-eq">K = Σ (1/n_i) A_i R_i^(2/3),  Q = K √S</p>
<p class="hd-eq">Equivalent n = [Σ P_i n_i^1.5 / ΣP_i]^(2/3)</p>
<p class="hd-eq">α = Σ(K_i³/A_i²) / (K³/A²)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Main channel width (m): 30</li>
<li>Bank height (m): 3</li>
<li>Left flood plain width (m): 60</li>
<li>Right flood plain width (m): 60</li>
<li>n of main channel: 0.03</li>
<li>n of flood plains: 0.06</li>
<li>Bed slope: 0.001</li>
<li>Water depth in main channel (m): 4.5</li>
</ul><h3>Results</h3><ul>
<li>Discharge: <b>466 m³/s</b></li>
<li>Mean velocity: <b>1.48 m/s</b></li>
<li>Share carried by main channel: <b>73.7 %</b></li>
<li>Velocity-head coefficient α: <b>2.24</b></li>
<li>Equivalent Manning n: <b>0.05</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Rating curve with flood plains</li></ul></div>
</article>
