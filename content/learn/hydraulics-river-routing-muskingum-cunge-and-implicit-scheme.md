+++
title = "River routing: Muskingum-Cunge and implicit scheme"
description = "Muskingum-Cunge takes the routing constants from the channel itself and behaves like a diffusion wave. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/river-routing-muskingum-cunge-and-implicit-scheme/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 20
weight = 21
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p><b>Muskingum-Cunge</b> takes the routing constants from the channel itself and behaves like a diffusion wave. The <b>Preissmann scheme</b> solves the full Saint-Venant equations implicitly, with Newton iteration, so large time steps stay stable. The downstream boundary is uniform flow.</p>
<p class="hd-eq">K = Δx/c,  X = ½ (1 − q / (S₀ c Δx))</p>
<p class="hd-eq">Preissmann: values weighted by θ between time levels (0.55 to 1)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="aUdExHpePOY" title="L 9 d Muskingum Cunge Routing Method" >}}

<p class="flow-cap">L 9 d Muskingum Cunge Routing Method, by HEC-HMS on YouTube (5:40)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel width (m): 50</li>
<li>Manning n: 0.035</li>
<li>Bed slope: 0.0008</li>
<li>Reach length (km): 30</li>
<li>Base flow (m³/s): 100</li>
<li>Peak flow (m³/s): 600</li>
<li>Time to peak (h): 6</li>
<li>Flood duration (h): 18</li>
<li>Preissmann θ: 0.65</li>
</ul><h3>Results</h3><ul>
<li>Outflow peak, full equations: <b>553 m³/s</b></li>
<li>Time of that peak: <b>8.88 h</b></li>
<li>Outflow peak, Muskingum-Cunge: <b>564 m³/s</b></li>
<li>Time of that peak: <b>9.00 h</b></li>
<li>Largest upstream depth: <b>5.38 m</b></li>
<li>Wave celerity: <b>3.19 m/s</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Hydrographs at the downstream end</li><li>Water depth</li></ul></div>
</article>
