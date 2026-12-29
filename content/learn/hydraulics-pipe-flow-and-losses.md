+++
title = "Pipe flow and losses"
description = "Head is lost along a pipe by wall friction and at fittings. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/pipe-flow-and-losses/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 9
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Head is lost along a pipe by wall friction and at fittings. The friction factor depends on the <b>Reynolds number</b> and relative roughness: 64/Re in laminar flow, the Colebrook-White equation in turbulent flow.</p>
<p class="hd-eq">h_f = f (L/D) V²/2g</p>
<p class="hd-eq">1/√f = −2 log(k/3.7D + 2.51/(Re √f))</p>
<p class="hd-eq">Minor loss h_m = K V²/2g</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="6V3Ctem6hdM" title="What is Head Loss? Pressure Drop? Pressure Loss? ( Fluid Animation)" >}}

<p class="flow-cap">What is Head Loss? Pressure Drop? Pressure Loss? ( Fluid Animation), by NiLTime on YouTube (5:16)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Find: Head loss from discharge</li>
<li>Discharge (m³/s): 0.5</li>
<li>Available head (m): 10</li>
<li>Diameter (m): 0.6</li>
<li>Length (m): 500</li>
<li>Roughness k (mm): 0.15</li>
<li>Sum of minor loss coefficients: 3</li>
<li>Viscosity (×10⁻⁶ m²/s): 1.1</li>
</ul><h3>Results</h3><ul>
<li>Discharge: <b>0.50 m³/s</b></li>
<li>Total head loss: <b>2.50 m</b></li>
<li>Friction loss: <b>2.02 m</b></li>
<li>Minor losses: <b>0.48 m</b></li>
<li>Velocity: <b>1.77 m/s</b></li>
<li>Reynolds number: <b>964,575</b></li>
<li>Friction factor: <b>0.02</b></li>
</ul>
<h3>Step by step</h3><ol><li>V = 4Q/(πD²) = 1.768 m/s.</li><li>Re = VD/ν = 964,575; relative roughness k/D = 0.00025.</li><li>Iterate Colebrook-White: f = 0.01522.</li><li>h_f = f (L/D) V²/2g = 0.01522 × 833.3 × 0.15939 = 2.022 m.</li><li>Fittings K V²/2g = 0.47816 m. Total = 2.5 m.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>System curve</li><li>Friction factor against Reynolds number</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the diameter. How many times larger is the head loss? Compare that with doubling the length.</p></div>
</article>
