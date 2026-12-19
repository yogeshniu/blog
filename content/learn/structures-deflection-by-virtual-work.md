+++
title = "Deflection by virtual work"
description = "Find the deflection at any point with one unit load and one integral or sum. Worked for a cantilever and a truss, with a calculator to check."
url = "/learn/structures/deflection-by-virtual-work/"
layout = "tool"
tool = "trussstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 10
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.TRUSS_PRESET='triangle';window.TRUSS_VW=[3,'down'];</script>
<div class="tcard"><p>The <b>unit-load method</b> (the principle of virtual work) finds the deflection at <b>one chosen point</b>, in one chosen direction, for any structure that behaves elastically.</p><ul>
<li><b>1.</b> Find the real internal forces (M for a beam, F for a truss) caused by the real loads.</li>
<li><b>2.</b> Remove the real loads. Put a <b>unit load</b> at the point and in the direction of the deflection you want, and find the internal forces it causes (m for a beam, f for a truss).</li>
<li><b>3.</b> Add up the products:</li>
</ul>
<p class="hd-eq">Beams and frames:   Δ = ∫ M · m dx / EI</p>
<p class="hd-eq">Trusses:   Δ = Σ f · F · L / (E A)</p>
<p>A positive Δ means the point moves in the direction of the unit load. For a <b>rotation</b> use a unit <i>moment</i> instead of a unit force. The same method gives the effect of temperature, a support settling, or a fabrication error.</p><p>For beams, the integral is easy when M and m are straight lines or parabolas: use the table of integrals of two diagrams (the product of the areas and ordinates).</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Triangle truss from lesson 20: base 4 m, apex 3 m above the middle, load 20 kN down at the apex, EA = 100 000 kN for every member. Find the vertical deflection of the apex</li>
</ul>
<h3>Results</h3><ul>
<li>Real forces F: bottom bar <b>+6.667 kN</b> (tension, L = 4 m); each diagonal <b>−12.018 kN</b> (compression, L = 3.606 m)</li>
<li>Unit load of 1 kN down at the apex: f = <b>+0.3333</b> in the bottom bar and <b>−0.6009</b> in each diagonal (the real forces divided by 20)</li>
<li>Σ f F L = 0.3333 × 6.667 × 4 + 2 × (−0.6009)(−12.018)(3.606) = 8.889 + 52.08 = <b>60.97</b></li>
<li>Δ = 60.97 / 100 000 = <b>0.000610 m = 0.61 mm</b> downward, and the stiffness solution agrees ✓</li>
</ul>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Cantilever, L = 4 m, tip load P = 15 kN, EI = 20 000 kN·m² (the same as the calculator on the previous lessons)</li>
</ul>
<h3>Results</h3><ul>
<li>M = −P x and, for a unit load at the tip, m = −x</li>
<li>Δ = ∫0..L (P x)(x) dx / EI = P L³ / (3 E I) = 15 × 64 / 60 000 = <b>0.016 m = 16 mm</b> ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The “Deflection by virtual work” table under the truss: every member with its length L, real force F, unit-load force f and the term f·F·L/EA</li>
<li>The sum at the bottom, set against the direct stiffness solution</li>
<li>Change the joint number and the direction (downward or to the right) to get any joint movement</li>
<li>Change EA in the structure card to see that the deflection scales with 1/EA while the forces do not change</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Choose the Pratt truss and find the vertical deflection of the middle bottom joint (joint 3). Then ask for the horizontal movement of the roller joint 5. Which members contribute most to the sum, and why do the diagonals matter?</p></div>
</article>
