+++
title = "Method of characteristics (open channel)"
description = "The two Saint-Venant equations can be turned into ordinary equations along two moving paths, the characteristics, travelling at V + c and V − c."
url = "/learn/hydraulics/method-of-characteristics-open-channel/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 25
weight = 26
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The two Saint-Venant equations can be turned into ordinary equations along two moving paths, the <b>characteristics</b>, travelling at V + c and V − c. Along them V ± 2c changes only through slope and friction (the Riemann invariants). Here a gate at the downstream end changes the flow and the waves travel upstream. This solution uses fixed grid points (specified intervals).</p>
<p class="hd-eq">Along dx/dt = V + c:  d(V + 2c)/dt = g (S₀ − S_f)</p>
<p class="hd-eq">Along dx/dt = V − c:  d(V − 2c)/dt = g (S₀ − S_f)</p>
<p class="hd-eq">c = √(g y); stable when Δt ≤ Δx / (|V| + c)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="YAv5a3Cls-E" title="Characteristic Curves in PDEs - Mach Cones, Wave Propagation &amp; Discontinuities" >}}

<p class="flow-cap">Characteristic Curves in PDEs - Mach Cones, Wave Propagation &amp; Discontinuities, by Sciwords on YouTube (5:14)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Starting depth (m): 2</li>
<li>Starting velocity (m/s): 1</li>
<li>Channel length (m): 1000</li>
<li>Manning n (0 for frictionless): 0</li>
<li>Bed slope: 0</li>
<li>Gate: final velocity as a share of the start: 0.2</li>
<li>Gate moving time (s): 30</li>
<li>Time to simulate (s): 350</li>
</ul><h3>Results</h3><ul>
<li>Wave speed upstream, c − V: <b>3.43 m/s</b></li>
<li>Time for the wave to reach the upstream end: <b>292 s</b></li>
<li>Highest depth at the gate: <b>2.38 m</b></li>
<li>Lowest depth at the gate: <b>2.00 m</b></li>
<li>Surge height by momentum (instant): <b>0.38 m</b></li>
</ul>
<h3>Step by step</h3><ol><li>Celerity c = √(g y) = 4.429 m/s, so the characteristics move at V + c = 5.429 m/s and V − c = -3.429 m/s.</li><li>At the gate the C+ path brings V + 2c = 9.859 (flat, frictionless case).</li><li>When the gate sets V = 0.2 m/s there: 2c = 9.859 − 0.2, so c = 4.829 m/s.</li><li>Depth at the gate y = c²/g = 2.378 m.</li><li>Inside the channel each point is found where a C+ and a C− path meet.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>The wave travelling up the channel</li><li>Depth over time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Open the gate instead (share = 1.5) and play the animation: the wave front spreads rather than staying sharp.</p></div>
</article>
