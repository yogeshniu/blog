+++
title = "Scour depth at a structure (Lacey)"
description = "A river in flood digs into its own bed. Free design calculator with graphs."
url = "/learn/design/scour-depth-at-a-structure-lacey/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 79
weight = 80
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A river in flood digs into its own bed. Around weirs and bridge piers it digs deeper still. Cutoff walls and foundations must reach below that depth or they will be undermined.</p><p>Gerald Lacey’s formula, fitted to sandy rivers of the Indian plains, gives the <b>regime scour depth</b> below flood level. It does not apply to boulder rivers in the hills.</p>
<p class="hd-eq">Silt factor f = 1.76 √d (d in mm)</p>
<p class="hd-eq">Regime depth R = 1.35 (q² / f)^(1/3)</p>
<p class="hd-eq">Design scour = factor × R (1.25 upstream, 1.5 downstream of a weir)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flood flow per metre width (m²/s): 10</li><li>Mean bed grain size (mm): 0.32</li><li>Location factor: 1.5</li></ul><h3>Results</h3><ul><li>Silt factor: <b>1.00</b></li><li>Regime scour depth R: <b>6.28 m</b></li><li>Design scour depth below flood level: <b>9.41 m</b></li></ul><h3>Step by step</h3><ol><li>f = 1.76 × √0.32 = 0.9956.</li><li>R = 1.35 × (10² / 0.9956)^(1/3) = 6.28 m.</li><li>Design depth = 1.5 × 6.28.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Scour against flow per metre</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make the bed material coarse gravel. What happens to the scour?</p></div>
</article>
