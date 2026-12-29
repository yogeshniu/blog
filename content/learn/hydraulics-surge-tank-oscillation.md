+++
title = "Surge tank oscillation"
description = "After a load change the water in the headrace tunnel cannot stop at once, so the level in the surge tank swings."
url = "/learn/hydraulics/surge-tank-oscillation/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 12
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>After a load change the water in the headrace tunnel cannot stop at once, so the level in the <b>surge tank</b> swings. Friction damps the swing. The two equations are solved with a fourth-order Runge-Kutta method.</p>
<p class="hd-eq">(L / g A_t) dQ/dt = −z − c Q|Q|</p>
<p class="hd-eq">A_s dz/dt = Q − Q_turbine</p>
<p class="hd-eq">Thoma area A_th = L A_t / (2 g β H)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="I2ZZoaoR83U" title="Surge tank Explained" >}}

<p class="flow-cap">Surge tank Explained, by Electrical Engineering XYZ on YouTube (1:38)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Tunnel length (m): 3500</li>
<li>Tunnel diameter (m): 5</li>
<li>Tank diameter (m): 10</li>
<li>Tunnel friction loss at full flow (m): 8</li>
<li>Turbine flow before (m³/s): 40</li>
<li>Turbine flow after (m³/s): 0</li>
<li>Net head on turbine (m): 190</li>
<li>Time to simulate (s): 900</li>
</ul><h3>Results</h3><ul>
<li>Highest level (above reservoir): <b>14.3 m</b></li>
<li>Lowest level: <b>-10.1 m</b></li>
<li>Period: <b>237 s</b></li>
<li>Frictionless amplitude: <b>19.2 m</b></li>
<li>Thoma area: <b>9.56 m²</b></li>
<li>Tank area ÷ Thoma: <b>8.21</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Surge tank in motion</li><li>Water level in the tank</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the tank diameter half as big, then play again. What happens to the swing and the period?</p></div>
</article>
