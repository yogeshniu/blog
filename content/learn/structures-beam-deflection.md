+++
title = "Beam deflection"
description = "A beam must be stiff as well as strong. Find the slope and deflection by integrating the moment equation twice, and learn the standard formulas that save time."
url = "/learn/structures/beam-deflection/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 8
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='simple-udl';</script>
<div class="tcard"><p>A beam that does not break can still be unusable if it sags too much (cracked plaster, ponding of water, a bouncy floor). Codes limit deflection, often to <b>span/250 to span/360</b>.</p><p>The curved beam obeys the <b>differential equation of the elastic curve</b>. With v the upward deflection and M the sagging moment:</p><p class="hd-eq">E I d²v/dx² = M(x)</p>
<p>Integrating once gives the <b>slope θ = dv/dx</b>, and integrating again gives the <b>deflection v</b>. The two constants of integration come from the supports: v = 0 at a pin or roller, and v = 0 and θ = 0 at a fixed end.</p><h3>Standard results (EI constant)</h3><ul>
<li>Simply supported, uniform load w: δ<sub>max</sub> = 5 w L⁴ / (384 E I) at midspan</li>
<li>Simply supported, central point load P: δ<sub>max</sub> = P L³ / (48 E I)</li>
<li>Cantilever, tip load P: δ<sub>tip</sub> = P L³ / (3 E I)</li>
<li>Cantilever, uniform load w: δ<sub>tip</sub> = w L⁴ / (8 E I)</li>
<li>Fixed at both ends, uniform load: δ<sub>max</sub> = w L⁴ / (384 E I)</li>
</ul>
<p>Notice that deflection grows with L⁴ for a distributed load: doubling the span makes the deflection 16 times larger. Several loads can be added: the <b>principle of superposition</b>.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Simply supported, L = 6 m, w = 10 kN/m, EI = 20 000 kN·m²</li>
</ul>
<h3>Results</h3><ul>
<li>δ<sub>max</sub> = 5 × 10 × 6⁴ / (384 × 20 000) = 64 800 / 7 680 000 = <b>0.0084375 m = 8.44 mm</b> at midspan</li>
<li>Allowable at span/360: 6000 / 360 = 16.7 mm, so the beam passes ✓</li>
<li>End slope: θ = w L³ / (24 E I) = 10 × 216 / 480 000 = <b>4.5 milli-radians</b></li>
<li>To get EI from a section: for E = 25 GPa and a 300 × 500 mm rectangle, I = 3.125 × 10⁹ mm⁴ and EI = 78 125 kN·m² (the calculator can work it out for you)</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The deflection diagram with its maximum, in millimetres</li>
<li>Lessons 9 to 11 find the same deflections by three other routes: the moment-area theorems, virtual work and energy</li>
<li>Hover to read the slope θ and the deflection at any point</li>
<li>The exact solution, not a formula picture: it also works for load patterns that have no handbook formula</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Change EI to 40 000 and check that the deflection halves. Then change the span to 8 m: the deflection grows by (8/6)⁴ = 3.16 times. Finally try the section helper: enter b = 300, h = 500 and E = 25 GPa and press “Use this EI”.</p></div>
</article>
