+++
title = "The force (flexibility) method"
description = "Solve an indeterminate beam by removing a redundant, finding how far the beam moves there, and applying the force that puts it back. A worked propped cantilever."
url = "/learn/structures/force-method-flexibility/"
layout = "tool"
tool = "beamstudio"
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
<script>window.BEAM_PRESET='cantilever-udl-6';</script>
<div class="tcard"><p>The force method turns an indeterminate problem into determinate ones by superposition:</p><ul>
<li><b>1. Choose a redundant</b> and remove it, leaving a stable determinate beam (the <i>released structure</i>).</li>
<li><b>2.</b> Find the displacement Δ at the released point caused by the real loads.</li>
<li><b>3.</b> Apply a unit force at the same point and find the displacement f it causes (the <b>flexibility</b>).</li>
<li><b>4. Compatibility:</b> the redundant force X must bring the total displacement to what it really is (zero at a rigid support): Δ + f X = 0, so X = −Δ / f.</li>
<li><b>5.</b> Add the effect of X to the determinate solution to get the reactions, shear and moment.</li>
</ul>
<p class="hd-eq">X = − Δ / f</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Propped cantilever, L = 6 m, w = 10 kN/m, EI = 20 000 kN·m². Redundant: the roller reaction R<sub>B</sub> at the free end</li>
</ul>
<h3>Results</h3><ul>
<li>Released structure: a cantilever with the load. Tip deflection Δ = w L⁴ / (8 E I) = 10 × 1296 / 160 000 = <b>0.081 m = 81 mm</b> downward</li>
<li>A unit upward force at the tip lifts it by f = L³ / (3 E I) = 216 / 60 000 = <b>0.0036 m per kN</b></li>
<li>Compatibility: the tip must not move, so R<sub>B</sub> × 0.0036 = 0.081, giving <b>R<sub>B</sub> = 22.5 kN</b> (= 3wL/8 ✓)</li>
<li>Then M<sub>A</sub> = −(10 × 6 × 3) + 22.5 × 6 = −180 + 135 = <b>−45 kN·m</b> and R<sub>A</sub> = 60 − 22.5 = <b>37.5 kN</b></li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>This page opens the released structure: a cantilever with the uniform load. Read the tip deflection: 81 mm</li>
<li>Pick “Cantilever 6 m, 22.5 kN load at the tip” (the unit-force case scaled): the same 81 mm but upward</li>
<li>Pick “Cantilever 6 m with the prop force 22.5 kN pushing up at the tip”: the tip deflection is zero and M<sub>A</sub> = −45 kN·m, the answer to the indeterminate beam</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Put a point load of 30 kN at the middle of the cantilever (instead of the uniform load) and repeat the three steps: find the tip deflection Δ = 5PL³/(48EI), then X = −Δ / f. You should get R<sub>B</sub> = 5P/16 = 9.375 kN. Check with the “Propped cantilever, point load” example.</p></div>
</article>
