+++
title = "Section properties"
description = "The stiffness and strength of a beam depend on its cross-section. Find the centroid, second moment of area and section modulus of rectangles, I-sections and T-sections."
url = "/learn/structures/section-properties/"
layout = "tool"
tool = "sectiontool"
scripts = []
subject = "structures"
lesson = true
practice = true
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<script>window.SECTION_PRESET='isec';</script>
<div class="tcard"><p>Two beams with the same area can differ greatly in strength. What counts is <b>how far the material is from the neutral axis</b>. Three numbers describe a section:</p><ul>
<li><b>Centroid</b> (ȳ): the balance point of the area. Bending happens about the horizontal axis through it (the neutral axis).</li>
<li><b>Second moment of area I</b> (mm⁴): resistance to bending and deflection. Rectangle: bh³/12. Circle: πd⁴/64.</li>
<li><b>Section modulus S = I / c</b> (mm³): strength in bending, where c is the distance from the neutral axis to the outer fibre.</li>
</ul>
<h3>Composite shapes</h3><p>Split the section into rectangles. The centroid is the area-weighted average of their centroids. The <b>parallel axis theorem</b> moves each rectangle's own I to the common axis:</p><p class="hd-eq">ȳ = Σ A<sub>i</sub> y<sub>i</sub> / Σ A<sub>i</sub>,      I = Σ ( b<sub>i</sub> h<sub>i</sub>³ / 12 + A<sub>i</sub> d<sub>i</sub>² )</p>
<p>For a hole (a box or the space between the flanges of an I-beam), subtract its area and its I.</p></div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>T-section: flange 300 × 60 mm on top of a stem 40 mm wide; overall depth 250 mm</li>
</ul>
<h3>Results</h3><ul>
<li>Stem: 40 × 190 = 7 600 mm² with its centre 95 mm above the bottom; flange: 300 × 60 = 18 000 mm² with its centre 220 mm above the bottom</li>
<li>Area = <b>25 600 mm²</b>; centroid <b>ȳ = 182.89 mm</b> from the bottom</li>
<li>I = 40×190³/12 + 7 600×(95 − 182.89)² + 300×60³/12 + 18 000×(220 − 182.89)² = <b>111.76 × 10⁶ mm⁴</b></li>
<li>Section moduli: bottom 611 × 10³ mm³, top 1 665 × 10³ mm³ (the stem side is much weaker)</li>
<li>For comparison, an I-section 150 × 300 with 12 mm flanges and an 8 mm web has I = <b>88.7 × 10⁶ mm⁴</b> and S = 591 × 10³ mm³ with only 5 808 mm² of steel</li>
</ul>
</div>
<div class="tcard"><h2>What you will see in the calculator below</h2><ul>
<li>The section drawn to scale with the centroid line</li>
<li>A table of A, ȳ, I, S, r and the plastic modulus</li>
<li>Change the shape in the list (rectangle, circle, box, pipe, I, T, angle, or your own rectangles)</li>
</ul>
</div>
<div class="tcard"><h2>Try this</h2><p>Choose “Composite of rectangles” and build the T-section above. Then compare a 200 × 400 rectangle with a 200 × 200 one: halving the depth divides S by 4 and I by 8. That is why deep, narrow beams are so much stiffer.</p></div>
</article>
