+++
title = "The moment-area theorems"
description = "Find slopes and deflections from the area of the M/EI diagram: two theorems, a cantilever and a simply supported beam worked by hand, and a calculator to check."
url = "/learn/structures/moment-area-theorems/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 9
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='cantilever-udl';</script>
<div class="tcard"><p>Double integration (lesson 8) is exact but long. The <b>moment-area method</b> reads slopes and deflections straight from the <b>M/EI diagram</b>, because the curvature of a beam is M/EI.</p><h3>Theorem 1: change of slope</h3><p>The change in slope between two points A and B equals the <b>area of the M/EI diagram</b> between them.</p><p class="hd-eq">θ<sub>B</sub> − θ<sub>A</sub> = ∫ (M / EI) dx = area of the M/EI diagram between A and B</p>
<h3>Theorem 2: tangential deviation</h3><p>The vertical distance of a point A from the tangent drawn to the elastic curve at B equals the <b>moment, about A, of the M/EI area</b> between A and B.</p><p class="hd-eq">t<sub>A/B</sub> = (area of M/EI between A and B) × (distance from A to the centroid of that area)</p>
<h3>How to use them</h3><ul>
<li>Draw the moment diagram and divide it by EI.</li>
<li>Pick a point where the tangent is known: a fixed end (slope zero) or the middle of a symmetrical beam (slope zero).</li>
<li>The deflection is the tangential deviation measured from that horizontal tangent.</li>
<li>Handy shapes: a rectangle has its centroid at the middle; a triangle one third of the base from the tall side; the area under a parabola that touches zero at its end is ⅓ × base × height, with its centroid ¼ of the base from the tall side.</li>
</ul>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Cantilever, L = 3 m, uniform load w = 8 kN/m, EI = 20 000 kN·m², fixed at the left end</li>
<li>At the fixed end the tangent is horizontal, so the tip deflection is the tangential deviation of the tip from that tangent</li>
</ul>
<h3>Results</h3><ul>
<li>M(x) = −w (L − x)² / 2: a parabola from −36 kN·m at the wall to zero at the tip (it touches zero there)</li>
<li>Area of the M/EI diagram: ⅓ × 3 m × (36 / 20 000) = <b>0.0018 rad</b>, so the tip slope is <b>−0.0018 rad</b> (the beam tips downward)</li>
<li>The centroid of this parabola lies ¼ of the length from the wall side, that is <b>3L/4 = 2.25 m from the tip</b></li>
<li>Tip deflection = 0.0018 × 2.25 = <b>0.00405 m = 4.05 mm</b> downward, equal to wL⁴ / 8EI ✓</li>
</ul>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Simply supported beam, L = 6 m, w = 10 kN/m, EI = 20 000 kN·m². By symmetry the slope at midspan C is zero, so the midspan deflection equals the tangential deviation of A from the horizontal tangent at C</li>
</ul>
<h3>Results</h3><ul>
<li>M(x) = 5x (6 − x). From A to C (0 to 3 m): area of M/EI = ∫ 5x(6 − x) dx / 20 000 = 90 / 20 000 = <b>0.0045 rad</b>: this is the slope at A ✓ (= wL³ / 24EI)</li>
<li>Moment of that area about A: ∫ x · 5x(6 − x) dx / 20 000 = 168.75 / 20 000 = <b>0.0084375 m = 8.44 mm</b></li>
<li>That is the midspan deflection 5wL⁴ / (384EI) ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The cantilever on this page shows the tip deflection of 4.05 mm and tip slope of −1.8 milli-radians in the node table</li>
<li>Pick “Simply supported, uniform load” to read the 8.44 mm midspan deflection</li>
<li>Hover along the beam to read the slope at any point</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Use the example “Simply supported, one point load” (P = 20 kN at 2 m, EI = 20 000). Draw the M/EI triangle by hand, find the slope at the left end from the area, and compare it with the slope the calculator gives at x = 0.</p></div>
</article>
