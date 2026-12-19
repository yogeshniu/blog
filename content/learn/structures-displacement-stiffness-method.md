+++
title = "The stiffness method for beams"
description = "The method behind every structural program: stiffness matrices, assembly, supports and solving. Follow it on a small beam with every number shown."
url = "/learn/structures/displacement-stiffness-method/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 15
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='cantilever-point';</script>
<div class="tcard"><p>The <b>displacement (or stiffness) method</b> is slope-deflection written as matrices so a computer can do it for any structure. Each node of a beam has two unknowns: the <b>deflection v</b> and the <b>rotation θ</b>.</p><h3>The steps</h3><ul>
<li><b>1. Divide</b> the beam into elements between nodes (put nodes at supports, loads and changes of section).</li>
<li><b>2. Element stiffness matrix</b> (4 × 4) for length l:</li>
<li><b>3. Assemble</b> the elements into the global matrix K, adding the entries that share a node.</li>
<li><b>4. Loads:</b> point loads at nodes go straight into F; loads on members are replaced by equivalent nodal loads (fixed-end forces with the sign reversed).</li>
<li><b>5. Supports:</b> remove the rows and columns of the displacements that are held at zero.</li>
<li><b>6. Solve</b> K<sub>ff</sub> d<sub>f</sub> = F<sub>f</sub>.</li>
<li><b>7. Reactions</b> R = K d − F at the held displacements, then the end forces and diagrams of each element.</li>
</ul>
<p class="hd-eq">k = (EI / l³) ×<br>[ 12 &nbsp; 6l &nbsp; −12 &nbsp; 6l ]<br>[ 6l &nbsp; 4l² &nbsp; −6l &nbsp; 2l² ]<br>[ −12 &nbsp; −6l &nbsp; 12 &nbsp; −6l ]<br>[ 6l &nbsp; 2l² &nbsp; −6l &nbsp; 4l² ]</p><p>The columns follow the order v<sub>1</sub>, θ<sub>1</sub>, v<sub>2</sub>, θ<sub>2</sub>. Every entry has a meaning: the 12 EI/l³ is the force needed at node 1 to move it 1 unit while everything else is held.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Cantilever, L = 4 m, EI = 20 000 kN·m², one element, tip load P = 15 kN downward</li>
<li>Node 1 (fixed): v<sub>1</sub> = θ<sub>1</sub> = 0. Node 2 (free tip): unknowns v<sub>2</sub> and θ<sub>2</sub></li>
</ul>
<h3>Results</h3><ul>
<li>EI / L³ = 20 000 / 64 = 312.5. Removing the fixed rows and columns leaves <b>K<sub>ff</sub> = 312.5 × [ 12, −24 ; −24, 64 ] = [ 3750, −7500 ; −7500, 20 000 ]</b></li>
<li>Load vector F<sub>f</sub> = [ −15 ; 0 ] (downward is negative)</li>
<li>Solving: <b>v<sub>2</sub> = −0.016 m</b> (16 mm down) and <b>θ<sub>2</sub> = −0.006 rad</b>, which agree with PL³/3EI and PL²/2EI ✓</li>
<li>Reactions at node 1: V = 312.5 × (−12 × (−0.016) + 24 × (−0.006)) = <b>15 kN</b> and M = 312.5 × (−24 × (−0.016) + 32 × (−0.006)) = <b>60 kN·m</b>, the equilibrium answers ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Press “Show how the stiffness (displacement) method solved it” at the end of the results: it prints the element matrix, the load vector, the reduced matrix and the solved displacements for your own beam</li>
<li>The diagrams are produced exactly from the end forces of each element</li>
<li>Use any example: the same seven steps solve fixed ends, continuous beams and springs</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Open the stiffness-method panel for the two-span beam (example “Two equal spans”). It has three nodes, so K is 6 × 6; after removing the three held deflections K<sub>ff</sub> is 3 × 3. Identify which entry is the stiffness of the joint rotation at the middle support (it equals 4EI/L + 4EI/L).</p></div>
</article>
