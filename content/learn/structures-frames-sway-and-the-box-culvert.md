+++
title = "Frames, sway and the box culvert"
description = "In a frame the joints are rigid, so beams and columns share moments. Study a portal frame and a concrete box culvert loaded by water and earth pressure."
url = "/learn/structures/frames-sway-and-the-box-culvert/"
layout = "tool"
tool = "framestudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 16
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.FRAME_PRESET='culvert-water-in';</script>
<div class="tcard"><p>A <b>rigid frame</b> has joints that stay at fixed angles, so the moment passes from the beam into the columns. Each member carries <b>three</b> things: an axial force N, a shear V and a moment M. Beams and columns share the work, which makes frames more economical than a beam on pinned columns.</p><h3>Sway</h3><p>A frame loaded sideways (wind, earthquake) or unevenly loaded can <b>sway</b>: the joints move sideways as well as turn. The columns then bend in double curvature. Sway is why a frame is stiffer than the columns alone.</p><h3>Box culverts and tanks</h3><p>A closed box (culvert, tunnel lining, water tank) is a rigid frame loaded by <b>pressure</b>: water, earth or both. Pressure acts perpendicular to the wall and usually varies with depth:</p><p class="hd-eq">p = γ · K · depth     (γ = 9.81 kN/m³ for water, K = 1; for earth use K<sub>0</sub> ≈ 0.5)</p>
<p>Analyse a one-metre strip. Draw the frame through the <b>centre-lines</b> of the walls and slabs. Check that the loads balance with the support reactions (the weight of the water goes to the ground).</p><h3>A neat closed-form check</h3><p>A square ring loaded by a uniform internal pressure p on every side bends like four fixed-ended beams: <b>N = pL/2</b> (tension), <b>corner moment = −pL²/12</b>, <b>mid-wall moment = +pL²/24</b>.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Box culvert: clear size 3 m × 3 m, walls and slabs 0.5 m thick (centre-line 3.5 m × 3.5 m), concrete E = 25 GPa</li>
<li>Full of water: head 10 m at the bottom, 6.5 m at the top (the pressure falls 9.81 kN/m² for each metre up)</li>
</ul>
<h3>Results</h3><ul>
<li>Pressure: bottom slab 98.1 kN/m², top slab 63.8 kN/m²; walls vary linearly between them</li>
<li>Net vertical load on the supports = the weight of the water in the box: 9.81 × 3.5 × 3.5 / 2 = <b>60.1 kN</b> at each support ✓ (the calculator gives 60.086)</li>
<li>Largest bending moment: <b>96.5 kN·m</b> per metre of culvert, at the bottom corners, hogging (tension on the inside)</li>
<li>Largest axial force: <b>159.6 kN</b> tension in the walls and slabs</li>
<li>Concrete in tension is the design problem: the reinforcement must carry it, and the wall thickness is checked for crack width</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Bending moment, shear, axial and deformed-shape views for the same frame: press the buttons above the drawing</li>
<li>Loads and supports with the pressure arrows</li>
<li>A table of end moments, shears and axial forces for each member, and the reactions</li>
<li>Examples: culvert with water inside, culvert with water outside, buried culvert, portal frames, two-storey frame, open tank, bracket</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Switch to “Empty box culvert with 10 m of water outside”: now the loads squeeze the culvert (axial force becomes compression) and the reactions are negative, which is the uplift (buoyancy) that the weight of the culvert and its backfill must resist. Then try the “Portal frame, fixed bases” example and change the base from fixed to pinned: the column moments redistribute and the beam moment grows.</p></div>
</article>
