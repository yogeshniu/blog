+++
title = "Pump and system curve"
description = "A pump works where its own curve (head falls as flow rises) meets the system curve (static lift plus losses that rise with flow squared)."
url = "/learn/hydraulics/pump-and-system-curve/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 23
weight = 24
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A pump works where its own curve (head falls as flow rises) meets the <b>system curve</b> (static lift plus losses that rise with flow squared). Two pumps in parallel add flow; in series they add head. Suction must keep enough <b>NPSH</b> to avoid cavitation.</p>
<p class="hd-eq">H_system = H_static + K Q²</p>
<p class="hd-eq">H_pump = H₀ − a Q²</p>
<p class="hd-eq">Power = ρ g Q H / η</p>
<p class="hd-eq">NPSH available = p_atm/γ − h_suction − losses − p_vapour/γ</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="K_-44C_l4UU" title="Centrifugal Pumps: Pump Curve vs System Curve Explained - Operating Point, Throttling &amp; VFD" >}}

<p class="flow-cap">Centrifugal Pumps: Pump Curve vs System Curve Explained - Operating Point, Throttling &amp; VFD, by Beyond the P&amp;ID on YouTube (3:05)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Static lift (m): 30</li>
<li>System loss coefficient K (s²/m⁵): 400</li>
<li>Pump shut-off head (m): 50</li>
<li>Pump curve coefficient a: 600</li>
<li>Pump efficiency: 0.75</li>
<li>Pump above suction water (m): 3</li>
<li>Suction pipe losses (m): 0.8</li>
</ul><h3>Results</h3><ul>
<li>Operating discharge: <b>0.14 m³/s</b></li>
<li>Operating head: <b>38.0 m</b></li>
<li>Shaft power: <b>70.3 kW</b></li>
<li>Two pumps in parallel: <b>0.19 m³/s</b></li>
<li>Two pumps in series: <b>0.21 m³/s</b></li>
<li>NPSH available (sea level, 20 °C): <b>6.29 m</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Pump and system curves</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the system very steep (large K). Does a second pump in parallel still help much? What about in series?</p></div>
</article>
