+++
title = "Seepage under a weir (Lane)"
description = "A weir on sand or gravel does not stop water underneath it. Free design calculator with graphs."
url = "/learn/design/seepage-under-a-weir-lane/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 21
weight = 22
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A weir on sand or gravel does not stop water underneath it. If the path under the structure is too short, seeping water carries soil away from the downstream end. A hollow grows backwards under the floor (<b>piping</b>) until the weir drops into it.</p><p>The cure is a longer path: an upstream apron, a longer floor, and vertical <b>cutoff walls</b>. Lane found that a vertical step protects about three times as well as the same length laid flat.</p>
<p class="hd-eq">Weighted creep length L_w = L_horizontal / 3 + L_vertical</p>
<p class="hd-eq">Safe if L_w / H ≥ C (Lane’s ratio for the soil)</p>
<p class="hd-eq">C: fine sand 7, coarse sand 5, gravel 3 to 4, boulders 2.5</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water level difference across the weir (m): 3</li><li>Flat length of floor and apron (m): 15</li><li>Total vertical length down and up the cutoffs (m): 8</li><li>Foundation soil: Coarse sand (5)</li></ul><h3>Results</h3><ul><li>Weighted creep length: <b>13.0 m</b></li><li>Creep ratio: <b>4.33</b></li><li>Ratio required: <b>5.00</b></li><li>Extra cutoff depth needed: <b>1.00 m each face pair</b></li></ul><h3>Step by step</h3><ol><li>L_w = 15 / 3 + 8 = 13 m.</li><li>Ratio L_w / H = 4.33.</li><li>Lane asks for at least 5 for this soil.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Path needed against the head</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Move 6 m of flat floor into a 3 m deep cutoff. Why does that help so much?</p></div>
</article>
