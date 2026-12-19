+++
title = "Trusses: joints and sections"
description = "A truss carries load by pulling and pushing its members. Find tension and compression in every member with the method of joints, and check it with a calculator."
url = "/learn/structures/trusses-method-of-joints-and-sections/"
layout = "tool"
tool = "trussstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 20
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.TRUSS_PRESET='triangle';</script>
<div class="tcard"><p>A <b>truss</b> is a framework of straight bars joined at pins and loaded only at the joints. Each bar then carries <b>axial force only</b>: it is either in <b>tension</b> (pulled, T) or <b>compression</b> (pushed, C). That is why trusses are light: a bar loaded along its axis uses all its material.</p><h3>Is it solvable by statics?</h3><p class="hd-eq">m + r = 2 j   ( statically determinate )</p>
<p>m members, r support reactions and j joints. If m + r is more, the truss is indeterminate; if less, it is a mechanism and will collapse.</p><h3>Method of joints</h3><p>Every joint is in equilibrium: ΣFx = 0 and ΣFy = 0. Start at a joint with only two unknown members, solve, and move on. Assume every member is in tension: a negative answer means compression.</p><h3>Method of sections</h3><p>Cut through three members at once and apply ΣM = 0 about the point where two of them meet. This finds one force directly, which is ideal for a member in the middle of a long truss.</p><h3>Zero-force members</h3><ul>
<li>A joint with two members that are not in line, and no load: both are zero-force.</li>
<li>A joint with three members, two in line and no load: the third is zero-force.</li>
</ul>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Triangle: base 4 m (joints 1 and 2), apex 3 m above the middle (joint 3); pin at joint 1, roller at joint 2; load 20 kN downward at the apex</li>
</ul>
<h3>Results</h3><ul>
<li>m + r = 3 + 3 = 6 = 2j ✓. By symmetry the reactions are <b>10 kN</b> each</li>
<li>Joint 1: the inclined member has length √(2² + 3²) = 3.606 m, so the vertical part of its force is 10 = F × 3 / 3.606, giving <b>F = 12.02 kN in compression</b></li>
<li>The horizontal part, 12.02 × 2 / 3.606 = 6.667, is balanced by the bottom bar, which carries <b>6.667 kN in tension</b></li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Member forces on the drawing: blue for tension, red for compression, grey dashed for zero force; the thickness shows the size</li>
<li>A table of every member, its force and whether it is T or C</li>
<li>The check m + r − 2j, the reactions and an equilibrium check</li>
<li>Switch to the Pratt, Howe or Warren examples to compare how the diagonals work</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Open the Pratt truss. The bottom chord is in tension (30 kN) and the top chord in compression (40 kN) with a 3 m panel and 3 m height. Check the top chord by the method of sections: take moments about the joint at the bottom of the cut, and compare with the calculator.</p></div>
</article>
