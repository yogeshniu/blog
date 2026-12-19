+++
title = "Bending and shear stress"
description = "Turn a bending moment and a shear force into stresses: the flexure formula σ = My/I and the shear formula τ = VQ/(Ib), with diagrams for any cross-section."
url = "/learn/structures/bending-and-shear-stress/"
layout = "tool"
tool = "sectiontool"
scripts = []
subject = "structures"
lesson = true
practice = true
part = 7
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.SECTION_PRESET='rect';</script>
<div class="tcard"><p>The moment and shear you read from the diagrams must be turned into <b>stresses</b> to check that the material can carry them.</p><p class="hd-eq">Bending (flexure) formula:   σ = M y / I</p>
<p class="hd-eq">Shear formula:   τ = V Q / (I b)</p>
<ul>
<li>y is the distance from the neutral axis. The stress is <b>zero at the neutral axis</b> and largest at the outer fibre: σ<sub>max</sub> = M / S.</li>
<li>For a sagging moment the top is in <b>compression</b> and the bottom in <b>tension</b>.</li>
<li>Q is the first moment about the neutral axis of the area beyond the level you look at; b is the width there. The shear stress is <b>largest at the neutral axis</b> and zero at the top and bottom faces.</li>
<li>Rectangle: τ<sub>max</sub> = 1.5 V / A. Circle: 4V / 3A. For an I-beam the web carries almost all the shear: τ ≈ V / (web area).</li>
</ul>
<p>Design check: σ<sub>max</sub> must stay below the allowable stress (or yield stress with a safety factor), and the same for τ.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Rectangular beam 200 mm wide × 400 mm deep</li>
<li>M = 80 kN·m (sagging) and V = 60 kN at the same section</li>
</ul>
<h3>Results</h3><ul>
<li>I = 200 × 400³ / 12 = <b>1.0667 × 10⁹ mm⁴</b>; S = I / 200 = 5.333 × 10⁶ mm³</li>
<li>Bending stress at the top and bottom: σ = 80 × 10⁶ × 200 / 1.0667 × 10⁹ = <b>15.0 N/mm²</b> (compression at the top, tension at the bottom)</li>
<li>Shear stress at the neutral axis: τ = 1.5 × 60 000 / (200 × 400) = <b>1.125 N/mm²</b></li>
<li>The average shear stress V/A is only 0.75 N/mm²: the true maximum is 1.5 times larger</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The cross-section with the neutral axis</li>
<li>The bending stress diagram: a straight line through zero at the neutral axis</li>
<li>The shear stress diagram: a parabola for a rectangle, with its peak at the neutral axis</li>
<li>Type your own M and V and see every number change</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Switch to the I-section. With the same M and V, the maximum bending stress is much lower for the same amount of steel, and the shear stress is concentrated in the thin web (the diagram jumps where the width changes). Then switch to a pipe and compare it with a solid circle.</p></div>
</article>
