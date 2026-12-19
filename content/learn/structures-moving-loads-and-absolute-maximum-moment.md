+++
title = "Moving loads and maximum moment"
description = "A truck or crane is a train of wheel loads. Find the worst shear and moment it can cause, where to place it, and the absolute maximum moment in a simply supported beam."
url = "/learn/structures/moving-loads-and-absolute-maximum-moment/"
layout = "tool"
tool = "influencetool"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 19
weight = 19
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.IL_PRESET={type:'simple',L:24,q:'M',x:12,w:0,train:[{P:20,gap:0},{P:60,gap:4},{P:40,gap:6}],both:true,env:true};</script>
<div class="tcard"><p>Real vehicles have several axles. With an influence line the largest effect is found by sliding the whole train and adding <b>P × ordinate</b> for every wheel on the span:</p><p class="hd-eq">effect = Σ P<sub>i</sub> · y<sub>i</sub>   (y<sub>i</sub> = influence ordinate under wheel i)</p>
<h3>Where is the worst position?</h3><ul>
<li><b>Maximum shear</b> (simply supported beam): the heaviest wheels as close as possible to a support, with all wheels on the span.</li>
<li><b>Maximum moment at a given section:</b> one of the heavy wheels is over the section; try each wheel in turn.</li>
<li><b>Absolute maximum moment:</b> it happens under one of the wheels, when <b>that wheel and the resultant of all the loads on the span are the same distance on either side of the centre of the beam</b>. Try the heaviest wheel first, then the others, and check that every wheel really stands on the span.</li>
</ul>
<p>The <b>envelope</b> is the largest and smallest value of shear or moment at every section from all positions of the train. Bridges are designed for the envelope, not for one picture of the load. The tool also lets the train travel in either direction.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Simply supported beam, L = 24 m; wheel loads 20 kN, 60 kN and 40 kN, with 4 m between the first and second and 6 m between the second and third</li>
</ul>
<h3>Results</h3><ul>
<li>Total load R = 120 kN. The resultant is at (20 × 0 + 60 × 4 + 40 × 10) / 120 = <b>5.333 m</b> from the first wheel</li>
<li>Try the 60 kN wheel: it sits 1.333 m to the left of the resultant, so place the wheel at 12 − 0.667 = <b>11.333 m</b> from A and the resultant at 12.667 m. The wheels are then at 7.333 m, 11.333 m and 17.333 m: all on the span ✓</li>
<li>R<sub>A</sub> = 120 × (24 − 12.667) / 24 = 56.667 kN, so M under the 60 kN wheel = 56.667 × 11.333 − 20 × 4 = <b>562.2 kN·m</b>. The 20 kN wheel gives only 435.6 and the 40 kN wheel 467.2, so <b>M<sub>max</sub> = 562.2 kN·m</b></li>
<li>Maximum shear (at a support): put the train with the 40 kN wheel nearest A, travelling in the reverse direction: V<sub>max</sub> = 40 + 60 × (1 − 6/24) + 20 × (1 − 10/24) = <b>96.7 kN</b> (the forward direction gives only 93.3 kN)</li>
<li>Compare with the midspan moment when the 60 kN wheel is at the centre: this is a bit less than the absolute maximum, which is not at midspan</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The influence line of the moment at midspan with the wheels placed at the worst position</li>
<li>The envelope diagrams: the largest sagging moment, 562.2 kN·m at about x = 11.3 m, and the largest shears, 96.7 kN at the supports</li>
<li>Untick “either direction” to see how much the answer depends on which way the vehicle faces</li>
<li>Choose “Shear force” and a section near the support to see the jump at the section</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Change the middle wheel from 60 to 100 kN. Where does the absolute maximum moment move? Then add a fourth wheel of 40 kN, 6 m behind the third, and watch the span: with a short span only some wheels fit, and the critical wheel changes.</p></div>
</article>
