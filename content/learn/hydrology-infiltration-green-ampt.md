+++
title = "Infiltration: Green-Ampt"
description = "Rain soaks into soil as a wetting front moves down. Free online calculator with graphs and a worked example."
url = "/learn/hydrology/infiltration-green-ampt/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 0
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Rain soaks into soil as a <b>wetting front</b> moves down. At first the soil takes all the rain; once the surface saturates (<b>ponding</b>) the intake rate falls towards the saturated conductivity K, and the extra rain runs off.</p>
<p class="hd-eq">f = K (1 + ψ Δθ / F)</p>
<p class="hd-eq">Ponding time t_p = K ψ Δθ / (i (i − K))</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="gohZTrsKcRg" title="3 3 6 2 1 Introducing the Green and Ampt model" >}}

<p class="flow-cap">3 3 6 2 1 Introducing the Green and Ampt model, by Selker and Or: Soil Hydrology and Biophysics on YouTube (6:36)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Saturated conductivity K (cm/h): 1.09</li>
<li>Suction head ψ (cm): 11</li>
<li>Moisture deficit Δθ: 0.29</li>
<li>Rainfall intensity (cm/h): 4</li>
<li>Storm duration (h): 3</li>
</ul><h3>Results</h3><ul>
<li>Time to ponding: <b>0.30 h</b></li>
<li>Water infiltrated: <b>6.75 cm</b></li>
<li>Rate at the end: <b>1.61 cm/h</b></li>
<li>Rain fallen: <b>12.0 cm</b></li>
<li>Runoff: <b>5.25 cm</b></li>
</ul>
<h3>Step by step</h3><ol><li>ψΔθ = 11 × 0.29 = 3.19 cm.</li><li>Ponding when f equals the rain rate: F_p = Kψ Δθ/(i − K) = 1.19 cm, at t_p = F_p / i = 0.2987 h.</li><li>After ponding solve F − F_p − ψΔθ ln((ψΔθ + F)/(ψΔθ + F_p)) = K (t − t_p) by trial: F = 6.75 cm.</li><li>Rate at that time f = K(1 + ψΔθ/F) = 1.61 cm/h. Runoff = rain − F.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Infiltration rate</li><li>Cumulative depth</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Try a clay (K = 0.05, ψ = 30). How much sooner does water pond?</p></div>
</article>
