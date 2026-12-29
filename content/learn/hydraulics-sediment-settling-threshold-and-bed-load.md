+++
title = "Sediment: settling, threshold and bed load"
description = "A grain starts to move when the flow’s shear exceeds the Shields threshold. Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/sediment-settling-threshold-and-bed-load/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 21
weight = 22
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A grain starts to move when the flow’s shear exceeds the <b>Shields</b> threshold. Above it, grains roll along the bed (<b>bed load</b>) or, when the shear velocity is large compared with the fall velocity, travel in suspension.</p>
<p class="hd-eq">θ = τ₀ / ((ρ_s − ρ) g d)</p>
<p class="hd-eq">Meyer-Peter and Müller: q_b / √((s − 1) g d³) = 8 (θ − 0.047)^1.5</p>
<p class="hd-eq">Rouse number w / (κ u*)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="oH41JmzIJz4" title="Bedload and suspended load in a sustained flow. Flume experiment explained. GCS Geology" >}}

<p class="flow-cap">Bedload and suspended load in a sustained flow. Flume experiment explained. GCS Geology, by G.C.S Argentina on YouTube (1:18)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Grain size d (mm): 2</li>
<li>Flow depth (m): 2</li>
<li>Bed slope: 0.002</li>
<li>River width (m): 40</li>
<li>Specific gravity of grains: 2.65</li>
</ul><h3>Results</h3><ul>
<li>Fall velocity: <b>0.20 m/s</b></li>
<li>Shields number: <b>1.10</b></li>
<li>Critical Shields number: <b>0.04</b></li>
<li>Bed load: <b>28,567 t/day</b></li>
<li>Shear velocity: <b>0.19 m/s</b></li>
<li>Rouse number: <b>2.54</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Bed load against slope</li></ul></div>
</article>
