+++
title = "The moment distribution method"
description = "Hardy Cross's moment distribution balances one joint at a time. Follow every cycle in a table and check it against the exact answer."
url = "/learn/structures/moment-distribution-method/"
layout = "tool"
tool = "momentdist"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 13
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.MD_PRESET='two';</script>
<div class="tcard"><p>Before computers, engineers solved continuous beams by <b>relaxation</b>: lock every joint so it cannot turn, then release them one at a time. <b>Moment distribution</b> does exactly that with a table and simple arithmetic.</p><ul>
<li><b>1. Fixed-end moments (FEM):</b> lock all joints and find the end moments of each span. Uniform load: ±wL²/12. Point load: Pab²/L² and Pa²b/L².</li>
<li><b>2. Distribution factors (DF):</b> at a joint with several members, the share taken by each is its stiffness over the total. With the far ends held, stiffness = 4EI/L. A simply supported end takes all (DF = 1), a fixed end none (DF = 0).</li>
<li><b>3. Balance a joint:</b> the unbalanced moment is the sum of the end moments there. Add the opposite amount, shared out by the DFs.</li>
<li><b>4. Carry over:</b> half of each balancing moment appears at the far end of the member.</li>
<li><b>5.</b> Repeat 3 and 4 for all joints until the carry-overs are negligible. <b>6.</b> Add each column for the final end moments.</li>
</ul>
<p class="hd-eq">DF<sub>ij</sub> = k<sub>ij</sub> / Σ k,      k = 4EI/L,      carry-over factor = ½</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Two equal spans of 5 m, uniform load 12 kN/m, simply supported ends, EI the same</li>
</ul>
<h3>Results</h3><ul>
<li>FEM = wL²/12 = 12 × 25 / 12 = <b>±25 kN·m</b> on each span</li>
<li>Joint A (simple end): DF = 1. Unbalanced −25, so balance <b>+25</b> and carry <b>+12.5</b> to B</li>
<li>Joint C is the same by symmetry: balance −25 and carry −12.5 to B</li>
<li>Joint B: end moments 25 + 12.5 = 37.5 and −25 − 12.5 = −37.5 add to zero, so it is already balanced</li>
<li>Final: M<sub>AB</sub> = 0, <b>M<sub>BA</sub> = 37.5</b>, <b>M<sub>BC</sub> = −37.5</b>, M<sub>CB</sub> = 0. The support moment is <b>−37.5 kN·m</b> (hogging) ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The full distribution table: fixed-end moments, then each balance and carry-over row, then the final moments</li>
<li>The distribution factors and stiffnesses at every joint</li>
<li>A check against the exact stiffness-method answer, for equal EI</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Choose “Unequal spans and stiffness”. Which joint needs the most cycles, and why? Then load only one span and watch the carry-over spread into the neighbouring spans and fade out with each cycle.</p></div>
</article>
