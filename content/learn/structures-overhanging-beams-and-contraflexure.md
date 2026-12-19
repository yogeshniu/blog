+++
title = "Overhanging beams and contraflexure"
description = "When a beam overhangs its support the moment changes sign. Find the maximum sagging and hogging moments and the points of contraflexure, where the curvature changes."
url = "/learn/structures/overhanging-beams-and-contraflexure/"
layout = "tool"
tool = "beamstudio"
scripts = ["tools/structlib"]
subject = "structures"
lesson = true
practice = true
part = 5
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.BEAM_PRESET='overhang';</script>
<div class="tcard"><p>A beam that extends past a support is an <b>overhanging beam</b>. The overhang bends like a cantilever (hogging, top in tension) while the span between supports usually sags. So the bending moment changes sign somewhere. A point where the moment is zero and changes sign is a <b>point of contraflexure</b> (or inflection point): the curvature of the beam changes from sagging to hogging there.</p><p>Why it matters: reinforcement or flanges must switch from the bottom to the top near that point, and bars must extend beyond it. It is also where a construction joint or a splice is often placed because the moment is small.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Supports at A (x = 0) and B (x = 6 m); the beam continues to x = 8 m</li>
<li>Uniform load 10 kN/m over the whole 8 m, and a 20 kN point load at the free end</li>
</ul>
<h3>Results</h3><ul>
<li>Moments about A: R<sub>B</sub> × 6 = 10 × 8 × 4 + 20 × 8 = 480, so <b>R<sub>B</sub> = 80 kN</b>; R<sub>A</sub> = 100 − 80 = <b>20 kN</b></li>
<li>Shear in the span: V = 20 − 10x, zero at x = 2 m</li>
<li>Maximum sagging moment: M(2) = 20 × 2 − 5 × 2² = <b>20 kN·m</b></li>
<li>Moment at B: −(10 × 2 × 1 + 20 × 2) = <b>−60 kN·m</b> (the largest, hogging)</li>
<li>Contraflexure where M = 20x − 5x² = 0: <b>x = 4 m</b></li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>Shear diagram with the big jump at support B</li>
<li>Moment diagram changing sides of the zero line at x = 4 m</li>
<li>Deflection curve: it lifts between A and B near the overhang, then falls at the tip</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Reduce the tip load to zero and see the contraflexure point move. Try the example “Beam with two overhangs” and find the two points of contraflexure. For a symmetrical beam with a uniform load, how long should the overhangs be so that the sagging and hogging moments are equal? (The answer is about 0.207 L.)</p></div>
</article>
