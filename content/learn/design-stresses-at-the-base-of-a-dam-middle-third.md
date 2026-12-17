+++
title = "Stresses at the base of a dam (middle third)"
description = "The weight of a dam and the push of the water combine into one force on the foundation. Free design calculator with graphs."
url = "/learn/design/stresses-at-the-base-of-a-dam-middle-third/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 73
weight = 74
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The weight of a dam and the push of the water combine into one force on the foundation. If it lands in the <b>middle third</b> of the base, the whole base stays pressed against the rock. Outside it, one edge lifts and cracks open.</p><p>Water then enters the crack, uplift grows, and the trouble feeds itself. Masons knew the middle third rule long before reinforced concrete.</p>
<p class="hd-eq">x = (M_resisting − M_overturning) / ΣV</p>
<p class="hd-eq">Eccentricity e = B/2 − x</p>
<p class="hd-eq">Stress = (ΣV / B)(1 ± 6e / B)</p>
<p class="hd-eq">No tension if |e| ≤ B/6</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Total downward force ΣV (kN per m): 30000</li><li>Resisting moment about the toe (kN·m): 1000000</li><li>Overturning moment about the toe (kN·m): 420000</li><li>Base width (m): 48</li></ul><h3>Results</h3><ul><li>Position of the resultant from the toe: <b>19.3 m</b></li><li>Eccentricity: <b>4.67 m</b></li><li>Stress at the toe: <b>990 kPa</b></li><li>Stress at the heel: <b>260 kPa</b></li><li>Safety against overturning: <b>2.38</b></li></ul><h3>Step by step</h3><ol><li>x = (1000000 − 420000) / 30000 = 19.33 m.</li><li>e = 48/2 − 19.33 = 4.67 m.</li><li>Stresses = 625 × (1 ± 6 × 4.67 / 48).</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Edge stresses against overturning moment</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the overturning moment by 30 %. Does the heel go into tension?</p></div>
</article>
