+++
title = "Cavitation index on a spillway chute"
description = "Water racing down a steep chute can reach such speeds that a small bump in the concrete drops the local pressure to vapour pressure. Free design calculator with graphs."
url = "/learn/design/cavitation-index-on-a-spillway-chute/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 82
weight = 83
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water racing down a steep chute can reach such speeds that a small bump in the concrete drops the local pressure to vapour pressure. Bubbles form and collapse like tiny hammers, and can gouge holes metres deep.</p><p>Engineers watch the <b>cavitation index</b>. Where it falls below about 0.2, they cut aerator slots that mix air into the underside of the flow.</p>
<p class="hd-eq">σ = (p_a/γ − p_v/γ + h) / (V² / 2g)</p>
<p class="hd-eq">p_a/γ ≈ 10.3 m at sea level (less at altitude), p_v/γ ≈ 0.25 m</p>
<p class="hd-eq">Aeration usually needed if σ &lt; 0.2</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow speed (m/s): 30</li><li>Water depth (m): 1.5</li><li>Site elevation (m): 800</li></ul><h3>Results</h3><ul><li>Atmospheric pressure head: <b>9.39 m</b></li><li>Velocity head: <b>45.9 m</b></li><li>Cavitation index: <b>0.23</b></li></ul><h3>Step by step</h3><ol><li>p_a/γ at 800 m = 9.39 m.</li><li>σ = (9.39 − 0.25 + 1.5) / (30² / 19.62) = 0.2321.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Cavitation index against speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Does a high mountain site make cavitation more or less likely?</p></div>
</article>
