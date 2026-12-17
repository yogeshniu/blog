+++
title = "Silt pressure against a dam"
description = "Over the years a reservoir fills with silt against the dam face. Free design calculator with graphs."
url = "/learn/design/silt-pressure-against-a-dam/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 74
weight = 75
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Over the years a reservoir fills with silt against the dam face. Wet silt pushes harder than water alone, because its grains add their own sideways pressure to the water in the pores.</p><p>Designers add an <b>active earth pressure</b> from the submerged silt on top of the full water pressure.</p>
<p class="hd-eq">Kₐ = tan²(45° − φ/2)</p>
<p class="hd-eq">P_silt = ½ Kₐ γ_sub h²</p>
<p class="hd-eq">γ_sub = saturated unit weight − 9.81</p>
<p class="hd-eq">Acts at h/3 above the base</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Depth of silt (m): 15</li><li>Saturated unit weight of silt (kN/m³): 18</li><li>Friction angle of silt (degrees): 30</li><li>Water depth (m): 60</li></ul><h3>Results</h3><ul><li>Active pressure coefficient: <b>0.33</b></li><li>Extra push from the silt: <b>307 kN per m</b></li><li>Water push: <b>17,658 kN per m</b></li><li>Silt adds: <b>1.74 %</b></li></ul><h3>Step by step</h3><ol><li>Kₐ = tan²(45 − 30/2) = 0.3333.</li><li>P = ½ × 0.3333 × (18 − 9.81) × 15² = 307.1 kN per metre.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Silt push against silt depth</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How much larger is the total push when the silt is 30 m deep?</p></div>
</article>
