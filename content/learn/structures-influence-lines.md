+++
title = "Influence lines"
description = "An influence line shows how a reaction, shear or moment changes as a unit load crosses a beam. Draw them and use them to place loads."
url = "/learn/structures/influence-lines/"
layout = "tool"
tool = "influencetool"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 18
weight = 18
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.IL_PRESET={type:'simple',L:12,q:'M',x:3,w:10,train:[{P:50,gap:0}],both:false,env:false};</script>
<div class="tcard"><p>The shear and moment diagrams show the effect of <b>fixed</b> loads at <b>every</b> section. A bridge or a crane girder carries loads that <b>move</b>. For that we need the opposite picture: the effect at <b>one</b> section as a load moves along the whole beam. That is an <b>influence line</b>.</p><h3>How to build one</h3><p>Put a 1 kN load at distance x, find the quantity (a reaction, V or M at a chosen section), and plot it against x.</p><ul>
<li><b>Reaction at A</b> (simply supported, length L): R<sub>A</sub> = 1 − x / L, a straight line from 1 at A to 0 at B.</li>
<li><b>Shear at a section c</b> (distance a from A): V = −x / L when the load is left of c, V = 1 − x / L when it is right of c. The line <b>jumps by 1</b> at c.</li>
<li><b>Moment at c:</b> M = x (L − a) / L left of c and M = a (L − x) / L right of c: a triangle with its peak a (L − a) / L under c.</li>
</ul>
<h3>How to use it</h3><ul>
<li>A point load P at x gives an effect <b>P × ordinate</b> of the line under it.</li>
<li>A uniform live load w gives <b>w × area</b>. To get the largest positive effect, load only the parts where the line is positive; for the largest negative effect, the parts where it is negative.</li>
<li>The largest effect from a single moving load is where the influence line is largest.</li>
</ul>
<p><b>Müller-Breslau principle:</b> the influence line of a reaction, shear or moment has the shape of the beam deflected when that restraint is removed and given a unit displacement. In a determinate beam that shape is straight segments; in a continuous beam it is curved.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Simply supported beam, L = 12 m, section c at a = 3 m</li>
</ul>
<h3>Results</h3><ul>
<li>R<sub>A</sub>: 1.0 at A falling to 0 at B</li>
<li>V<sub>c</sub>: −0.25 just left of c and <b>+0.75</b> just right of c (a jump of 1)</li>
<li>M<sub>c</sub>: peak <b>a (L − a) / L = 3 × 9 / 12 = 2.25</b> under the section; the area of the whole line is ½ × 12 × 2.25 = <b>13.5</b></li>
<li>A 50 kN load at x = 8 m gives M<sub>c</sub> = 50 × 0.25 × (12 − 8) = <b>50 kN·m</b></li>
<li>A uniform load of 10 kN/m over the whole span gives M<sub>c</sub> = 10 × 13.5 = <b>135 kN·m</b> (= w x (L − x) / 2 at x = 3 ✓)</li>
<li>For V<sub>c</sub>, load only the right part: 10 × ½ × 9 × 0.75 = <b>33.75 kN</b> (largest upward shear); only the left part: 10 × ½ × 3 × (−0.25) = −3.75 kN</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The influence line of the quantity you choose, with the section marked</li>
<li>The areas above and below the zero line and the effect of a uniform load</li>
<li>Choose “Two equal spans”, then the moment at the middle support: the line is a smooth curve with a negative area on both sides</li>
<li>Choose “Deflection at a point” to see Maxwell's theorem: the influence line of the deflection is the deflected shape under a unit load at that point</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Switch the beam to “Two equal spans”, L = 20 m, and ask for the moment at x = 5. Where must the live load stand for the largest sagging moment and where for the largest hogging moment? (Alternate spans: this is the live-load pattern of lesson 17.)</p></div>
</article>
