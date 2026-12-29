+++
title = "Dam break (Saint-Venant equations)"
description = "Unsteady open-channel flow obeys the Saint-Venant equations. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/dam-break-saint-venant-equations/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 7
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Unsteady open-channel flow obeys the <b>Saint-Venant equations</b>. For a dam that vanishes on a flat, frictionless bed there are exact answers: Ritter for a dry bed, Stoker for a wet bed. Comparing two explicit finite-difference schemes with them shows numerical smearing (Lax) and sharper but wiggle-prone fronts (MacCormack).</p>
<p class="hd-eq">∂h/∂t + ∂(hu)/∂x = 0</p>
<p class="hd-eq">∂(hu)/∂t + ∂(hu² + g h²/2)/∂x = g h (S₀ − S_f)</p>
<p class="hd-eq">Stability: Courant number (|u| + √(gh)) Δt/Δx ≤ 1</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="hmKLxoAPU1c" title="Dam-breach experiment: outburst flood from an overtopping lake (USGS)" >}}

<p class="flow-cap">Dam-breach experiment: outburst flood from an overtopping lake (USGS), by Daniel García-Castellanos on YouTube (1:55)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Water depth behind the dam (m): 10</li>
<li>Depth downstream (0 = dry, m): 2</li>
<li>Time after failure (s): 20</li>
<li>Grid cells: 200</li>
</ul><h3>Results</h3><ul>
<li>Depth at the dam site (exact): <b>5.08 m</b></li>
<li>Mean error, Lax: <b>0.12 m</b></li>
<li>Mean error, MacCormack: <b>0.03 m</b></li>
<li>Wave speed in still water: <b>9.90 m/s</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Watch the flood wave travel</li><li>Water depth after the break</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Set the downstream depth to 0 and compare the front speed with a wet bed.</p></div>
</article>
