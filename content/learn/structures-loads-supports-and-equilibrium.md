+++
title = "Loads, supports and equilibrium"
description = "Every structure is held still by its supports. Learn the kinds of load and support, and use the three equations of equilibrium to find the reactions of a beam."
url = "/learn/structures/loads-supports-and-equilibrium/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 1
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='simple-point';</script>
<div class="tcard"><p>A structure that is standing still has <b>no net force and no net turning effect</b> on it. That single idea finds the forces at the supports (the <b>reactions</b>) and is the start of all structural analysis. Before drawing any diagram, always find the reactions.</p><h3>Kinds of support (in a plane structure)</h3><ul>
<li><b>Roller:</b> stops movement across the surface only. One reaction, perpendicular to the surface.</li>
<li><b>Pin (hinge):</b> stops movement in any direction but lets the member turn. Two reactions, horizontal and vertical.</li>
<li><b>Fixed end:</b> stops movement and turning. Three reactions: horizontal, vertical and a moment.</li>
</ul>
<h3>Kinds of load</h3><ul>
<li><b>Point load</b> P (kN).</li>
<li><b>Uniform load</b> w (kN/m): for equilibrium it acts as one force w × L at the middle of its length.</li>
<li><b>Triangular load</b> rising from 0 to w: one force ½ w L acting one third of the length from the big end.</li>
<li><b>Moment</b> M (kN·m), for example from a bracket or a rigid joint.</li>
</ul>
<h3>Equilibrium</h3><p class="hd-eq">ΣFx = 0,   ΣFy = 0,   ΣM = 0 about any point</p>
<p>A beam with vertical loads only needs two of these (the horizontal one has nothing in it). If the number of unknown reactions <i>r</i> equals the number of equations (3 in general), the structure is <b>statically determinate</b>: the reactions follow from equilibrium alone. If r is bigger it is <b>indeterminate</b>, and we need deformations too (lessons 9 to 12).</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Beam length L = 6 m, simply supported at A (x = 0) and B (x = 6 m)</li>
<li>One point load P = 20 kN at 2 m from A (so b = 4 m from B)</li>
</ul>
<h3>Results</h3><ul>
<li>Take moments about B: R<sub>A</sub> × 6 = 20 × 4, so <b>R<sub>A</sub> = 13.333 kN</b></li>
<li>Take moments about A: R<sub>B</sub> × 6 = 20 × 2, so <b>R<sub>B</sub> = 6.667 kN</b></li>
<li>Check: 13.333 + 6.667 = 20 kN, equal to the load ✓</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The beam with its load and supports drawn to scale</li>
<li>The reactions table and the check that reactions balance the load</li>
<li>Shear, moment and deflection diagrams (the next lessons explain them)</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Slide the load to the middle (x = 3). Both reactions become 10 kN. Now add a third support: the calculator says the beam is indeterminate to degree 1, because equilibrium alone no longer gives the three reactions. Then add a fixed end instead of a pin and watch the moment reaction appear.</p></div>
</article>
