+++
title = "Filter material for an earth dam (Terzaghi)"
description = "Water seeping through an earth core tries to carry fine particles into the coarser shell. Free design calculator with graphs."
url = "/learn/design/filter-material-for-an-earth-dam-terzaghi/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 90
weight = 91
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water seeping through an earth core tries to carry fine particles into the coarser shell. A <b>filter</b> is a layer of graded sand that lets water through but holds the soil. It is what saves many embankment dams.</p><p>Terzaghi’s two rules: the filter must be fine enough to catch the soil, and coarse enough to drain it.</p>
<p class="hd-eq">Retention: D15 of filter ≤ 4 to 5 × D85 of soil</p>
<p class="hd-eq">Drainage: D15 of filter ≥ 4 to 5 × D15 of soil</p>
<p class="hd-eq">D15 = size that 15 % of the material is finer than</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Soil D15 (mm): 0.01</li><li>Soil D85 (mm): 0.1</li><li>Proposed filter D15 (mm): 0.2</li></ul><h3>Results</h3><ul><li>Smallest D15 allowed: <b>0.05 mm</b></li><li>Largest D15 allowed: <b>0.50 mm</b></li><li>Retention ratio D15f / D85s: <b>2.00</b></li><li>Drainage ratio D15f / D15s: <b>20.0</b></li><li>Verdict: <b>suitable</b></li></ul><h3>Step by step</h3><ol><li>Drainage: D15f ≥ 5 × 0.01 = 0.05 mm.</li><li>Retention: D15f ≤ 5 × 0.1 = 0.5 mm.</li><li>Proposed 0.2 mm is inside the window.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Allowed window against soil D85</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Why can one filter layer be not enough between clay and rockfill?</p></div>
</article>
