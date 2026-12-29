+++
title = "Snyder’s synthetic unit hydrograph"
description = "For a river with no flood records, Snyder estimates the unit hydrograph from the length of the river and two coefficients borrowed from similar gauged basins."
url = "/learn/hydrology/snyders-synthetic-unit-hydrograph/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydrolearn"]
subject = "hydrology"
lesson = true
practice = true
part = 8
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>For a river with no flood records, <b>Snyder</b> estimates the unit hydrograph from the length of the river and two coefficients borrowed from similar gauged basins.</p>
<p class="hd-eq">t_p = C_t (L · L_c)^0.3  (h, km)</p>
<p class="hd-eq">Q_p = 2.78 C_p A / t_p  (m³/s per cm, A km²)</p>
<p class="hd-eq">Storm duration t_r = t_p / 5.5</p>
<p class="hd-eq">W50 = 2.14 / q^1.08,  W75 = 1.22 / q^1.08,  q = Q_p/A</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="ZuSj53-H8eY" title="L 7 e Snyder Unit Hydrograph" >}}

<p class="flow-cap">L 7 e Snyder Unit Hydrograph, by HEC-HMS on YouTube (4:13)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Catchment area (km²): 300</li>
<li>Main river length L (km): 40</li>
<li>Distance to the centre of the basin L_c (km): 20</li>
<li>Coefficient C_t (about 1.35 to 1.65): 1.5</li>
<li>Coefficient C_p (about 0.56 to 0.69): 0.62</li>
</ul><h3>Results</h3><ul>
<li>Basin lag t_p: <b>11.1 h</b></li>
<li>Storm duration t_r: <b>2.03 h</b></li>
<li>Peak: <b>46.4 m³/s per cm</b></li>
<li>Width at 50 % of peak: <b>16.1 h</b></li>
<li>Width at 75 % of peak: <b>9.16 h</b></li>
<li>Base time: <b>36.3 h</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Synthetic unit hydrograph</li></ul></div>
</article>
