+++
title = "Lined canal: best section, speed and freeboard"
description = "A headrace canal carries the water along the hillside. Free design calculator with graphs."
url = "/learn/design/lined-canal-best-section-speed-and-freeboard/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 149
weight = 150
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A headrace canal carries the water along the hillside. A trapezoid section has a <b>best hydraulic shape</b>: for a given slope and roughness it carries the most water for the least digging and lining. In that shape the hydraulic radius is half the depth.</p><p>The water speed must stay below what the lining can bear, and a freeboard above the water keeps waves and a flood surge inside.</p>
<p class="hd-eq">Best section: b = 2y(√(1+m²) − m), R = y/2</p>
<p class="hd-eq">A = y²(2√(1+m²) − m)</p>
<p class="hd-eq">y = [ Q n 2^(2/3) / ((2√(1+m²) − m) √S) ]^(3/8)</p>
<p class="hd-eq">Freeboard from the discharge table of the Nepal design guideline</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 6</li><li>Side slope (horizontal per 1 vertical): 1</li><li>Manning n of the lining: 0.015</li><li>Bed slope (m per m): 0.0005</li><li>Concrete cube strength (kg/cm²): 210</li></ul><h3>Results</h3><ul><li>Water depth: <b>1.60 m</b></li><li>Bottom width: <b>1.32 m</b></li><li>Water speed: <b>1.28 m/s</b></li><li>Speed allowed by the lining: <b>7.40 m/s</b></li><li>Froude number: <b>0.40 </b></li><li>Freeboard (guideline table): <b>0.35 m</b></li><li>Lined depth: <b>1.95 m</b></li></ul><h3>Step by step</h3><ol><li>k = 2√(1 + 1²) − 1 = 1.83.</li><li>y = [6 × 0.015 × 1.587 / (1.83 × √0.0005)]^(3/8) = 1.6 m.</li><li>b = 1.32 m, A = 4.67 m², V = 1.28 m/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Depth against bed slope</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the bed slope. Does the canal become shallower or deeper, and is the speed still allowed?</p></div>
</article>
