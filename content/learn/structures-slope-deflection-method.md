+++
title = "The slope-deflection method"
description = "The slope-deflection equations give each end moment from the joint rotations. Solve a continuous beam with one equilibrium equation per joint."
url = "/learn/structures/slope-deflection-method/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 11
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='continuous-2';</script>
<div class="tcard"><p>The <b>slope-deflection method</b> is the first displacement method. Instead of choosing forces as unknowns, we choose <b>joint rotations</b>. For a member from i to j (end moments and rotations clockwise positive):</p><p class="hd-eq">M<sub>ij</sub> = (2EI/L) ( 2θ<sub>i</sub> + θ<sub>j</sub> − 3ψ ) + FEM<sub>ij</sub></p>
<ul>
<li>θ<sub>i</sub>, θ<sub>j</sub> are the end rotations; ψ = Δ/L is the chord rotation if one end settles (ψ = 0 if the supports stay level).</li>
<li>FEM is the <b>fixed-end moment</b> from the loads: uniform load w: −wL²/12 at the left end, +wL²/12 at the right end.</li>
<li>For a member whose far end is a pin or a roller (M = 0 there) use the shorter form M<sub>ij</sub> = (3EI/L)(θ<sub>i</sub> − ψ) + FEM<sup>pinned</sup>.</li>
</ul>
<p>Procedure: write M for both ends of every member; require <b>the moments at each joint to add to zero</b> (and each free end to have zero moment); solve for the rotations; substitute back.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Two equal spans of 5 m, EI = 20 000 kN·m², w = 12 kN/m, simple supports at A, B and C</li>
</ul>
<h3>Results</h3><ul>
<li>Unknowns θ<sub>A</sub>, θ<sub>B</sub>, θ<sub>C</sub>. By symmetry θ<sub>B</sub> = 0 and θ<sub>C</sub> = −θ<sub>A</sub></li>
<li>End A is free to turn: M<sub>AB</sub> = (2EI/L)(2θ<sub>A</sub>) − wL²/12 = 0, so θ<sub>A</sub> = wL³ / (48EI) = 12 × 125 / 960 000 = <b>0.0015625 rad (clockwise)</b></li>
<li>Joint B: M<sub>BA</sub> = (2EI/L)(θ<sub>A</sub>) + wL²/12 = 8 000 × 0.0015625 + 25 = <b>37.5 kN·m</b>, and M<sub>BC</sub> = −37.5; their sum is 0 ✓</li>
<li>So the moment over the middle support is <b>−37.5 kN·m</b> (hogging) = −wL²/8, the textbook result</li>
<li>Reactions: R<sub>A</sub> = R<sub>C</sub> = 22.5 kN and R<sub>B</sub> = 75 kN</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The two-span beam: the moment at the middle support is −37.5 kN·m</li>
<li>Hover over the beam at x = 0: the slope θ is −1.5625 milli-radians (the calculator uses anticlockwise as positive, so a clockwise rotation shows as negative)</li>
<li>The reactions: 22.5, 75 and 22.5 kN</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Make the second span carry no load (delete its load and add a load on the first span only). The rotation at B is no longer zero. Write the joint equation M<sub>BA</sub> + M<sub>BC</sub> = 0 with the correct FEM values and solve for θ<sub>B</sub> by hand, then compare with the calculator.</p></div>
</article>
