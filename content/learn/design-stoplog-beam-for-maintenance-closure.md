+++
title = "Stoplog beam for maintenance closure"
description = "Stoplogs are beams dropped into slots to close an opening so that a gate can be repaired. Free design calculator with graphs."
url = "/learn/design/stoplog-beam-for-maintenance-closure/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 137
weight = 138
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p><b>Stoplogs</b> are beams dropped into slots to close an opening so that a gate can be repaired. The lowest one carries the most water pressure and sets the size.</p><p>Each is a simple beam spanning the opening, checked for bending and for sag, since a bent log leaks.</p>
<p class="hd-eq">Load per metre w = ρ g H × h</p>
<p class="hd-eq">Moment M = w L² / 8</p>
<p class="hd-eq">Section modulus needed Z = M / σ</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water depth to the middle of the log (m): 6</li><li>Height of one log (m): 0.5</li><li>Span (m): 4</li><li>Allowable bending stress (MPa): 120</li></ul><h3>Results</h3><ul><li>Load on the log: <b>29.4 kN per m</b></li><li>Bending moment: <b>58.9 kN·m</b></li><li>Section modulus needed: <b>491 cm³</b></li><li>Load on each end: <b>58.9 kN</b></li></ul><h3>Step by step</h3><ol><li>w = 9.81 × 6 × 0.5 = 29.43 kN/m.</li><li>M = 29.43 × 4² / 8 = 58.86 kN·m.</li><li>Z = M / σ = 490.5 cm³.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Section needed against span</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Why are logs near the surface made the same size anyway?</p></div>
</article>
