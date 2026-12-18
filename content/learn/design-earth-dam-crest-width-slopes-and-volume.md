+++
title = "Earth dam: crest width, slopes and volume"
description = "An earth dam is a big heap of soil with gentle slopes. Free design calculator with graphs."
url = "/learn/design/earth-dam-crest-width-slopes-and-volume/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 154
weight = 155
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>An earth dam is a big heap of soil with gentle slopes. Its crest must be wide enough for a road and for safe working, and its slopes must be flat enough for the soil to stand. A rule of thumb gives the crest width from the height.</p><p>The volume of fill sets the cost, and it grows <b>roughly with the square of the height</b>: a dam twice as high needs about four times the soil.</p>
<p class="hd-eq">Crest width W = H / 5 + 3 m (rule of thumb)</p>
<p class="hd-eq">Base width = W + (z_u + z_d) H</p>
<p class="hd-eq">Section area = H (W + (z_u + z_d) H / 2)</p>
<p class="hd-eq">Volume ≈ section area × crest length × valley factor</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Dam height (m): 35</li><li>Upstream slope (horizontal per 1 vertical): 3</li><li>Downstream slope (horizontal per 1 vertical): 2.5</li><li>Crest length (m): 400</li><li>Valley shape factor (0.3 to 0.6): 0.45</li></ul><h3>Results</h3><ul><li>Crest width: <b>10.0 m</b></li><li>Base width: <b>203 m</b></li><li>Section area: <b>3,719 m²</b></li><li>Volume of fill: <b>0.67 million m³</b></li><li>Volume if 10 m higher: <b>1.10 million m³</b></li></ul><h3>Step by step</h3><ol><li>W = 35 / 5 + 3 = 10 m.</li><li>Area = 35 × (10 + 5.5 × 35 / 2) = 3,718.8 m².</li><li>Volume = 3,718.8 × 400 × 0.45 = 669,375 m³.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Volume against dam height</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the dam by 10 m. By what factor does the volume grow?</p></div>
</article>
