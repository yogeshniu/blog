+++
title = "Shear and moment diagrams"
description = "Draw the shear force and bending moment diagrams in four steps, with a worked example and a calculator to check your own diagrams."
url = "/learn/structures/shear-force-and-bending-moment-diagrams/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 2
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='simple-two';</script>
<div class="tcard"><p>Cut a beam anywhere. The part on one side pushes and turns the part on the other side. The vertical push is the <b>shear force V</b>; the turning effect is the <b>bending moment M</b>. Plotting V and M along the beam gives the two diagrams every engineer draws. The beam must be designed for the largest values.</p><h3>Sign rules used here</h3><ul>
<li><b>V is positive</b> when the part on the left pushes <i>up</i> on the cut (an upward force on the left of the cut).</li>
<li><b>M is positive</b> when it makes the beam sag (tension at the bottom).</li>
</ul>
<h3>Four steps</h3><ul>
<li><b>1. Reactions</b> from equilibrium.</li>
<li><b>2. Shear diagram:</b> start from zero at the left end. Jump <i>up</i> by an upward force and <i>down</i> by a downward force. Between loads, V is flat if there is no distributed load, or slopes down by w for every metre of uniform load.</li>
<li><b>3. Moment diagram:</b> start from zero at a free or simply supported end. The change in M between two points equals the <b>area under the shear diagram</b> between them.</li>
<li><b>4. Check:</b> the shear must return to zero at the right end and the moment too (unless there is a fixed end or an applied moment).</li>
</ul>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>L = 8 m, simply supported at both ends</li>
<li>Point loads: 15 kN at x = 2 m and 25 kN at x = 5 m</li>
</ul>
<h3>Results</h3><ul>
<li>Reactions: R<sub>A</sub> = (15 × 6 + 25 × 3) / 8 = <b>20.625 kN</b>, R<sub>B</sub> = 40 − 20.625 = <b>19.375 kN</b></li>
<li>Shear: 20.625 for 0 < x < 2; then 20.625 − 15 = <b>5.625</b> for 2 < x < 5; then 5.625 − 25 = <b>−19.375</b> for 5 < x < 8, which returns to zero at B when R<sub>B</sub> is added ✓</li>
<li>Moment at x = 2: 20.625 × 2 = <b>41.25 kN·m</b></li>
<li>Moment at x = 5: 41.25 + 5.625 × 3 = <b>58.125 kN·m</b> (the maximum, where V changes sign)</li>
<li>Moment at B: 58.125 − 19.375 × 3 = 0 ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Shear diagram with the jumps at each load</li>
<li>Moment diagram: straight lines between point loads, the slope of each line equal to the shear</li>
<li>Hover over the diagrams to read V, M and the deflection at any x</li>
<li>The “How to read these diagrams” list that explains each jump</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Add a third point load of your own and predict where the new jump in V will be and what the new maximum moment will be before you look at the result. Then press “+ Moment” and apply a moment at the middle: the moment diagram now has a <i>jump</i>, not a corner.</p></div>
</article>
