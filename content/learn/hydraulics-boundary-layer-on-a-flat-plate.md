+++
title = "Boundary layer on a flat plate"
description = "Water touching a surface does not move; the thin region where the velocity recovers is the boundary… Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/boundary-layer-on-a-flat-plate/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 24
weight = 25
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water touching a surface does not move; the thin region where the velocity recovers is the <b>boundary layer</b>. It grows along the surface and turns turbulent at a Reynolds number of about 5 × 10⁵, after which it is thicker and drags more.</p>
<p class="hd-eq">Re_x = U x / ν</p>
<p class="hd-eq">Laminar (Blasius): δ = 5 x / √Re_x,  C_f = 0.664 / √Re_x</p>
<p class="hd-eq">Turbulent: δ = 0.37 x / Re_x^(1/5),  C_f = 0.059 / Re_x^(1/5)</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="hL19PH9UGWY" title="Boundary Layer Animated Over Flat Plate" >}}

<p class="flow-cap">Boundary Layer Animated Over Flat Plate, by Tidepodious on YouTube (1:02)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Free-stream velocity (m/s): 1</li>
<li>Distance from the leading edge (m): 2</li>
<li>Viscosity (×10⁻⁶ m²/s): 1</li>
</ul><h3>Results</h3><ul>
<li>Reynolds number: <b>2,000,000</b></li>
<li>Layer thickness δ: <b>40.6 mm</b></li>
<li>Local drag coefficient: <b>0.00324</b></li>
<li>Wall shear stress: <b>1.62 N/m²</b></li>
<li>Transition distance: <b>0.50 m</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Boundary layer growth</li><li>Velocity across the layer</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Find the distance where the flow turns turbulent, then double the velocity.</p></div>
</article>
