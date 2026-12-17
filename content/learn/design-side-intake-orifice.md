+++
title = "Side intake orifice"
description = "A side intake takes water from the bank of a river through a rectangular opening (an orifice) without a high dam. Free design calculator with graphs."
url = "/learn/design/side-intake-orifice/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 15
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>side intake</b> takes water from the bank of a river through a rectangular opening (an orifice) without a high dam. It is the cheapest headworks for small and micro hydro. The opening is sized so that the design flow passes with only a small drop in water level.</p><p><b>The catch:</b> in a flood the river stands much higher than usual, and the same opening lets in far more water than you want. That extra water must be spilled back to the river, or it will overtop the canal and wash the hillside away.</p>
<p class="hd-eq">Q = C A √(2g (h_r − h_h))</p>
<p class="hd-eq">A = width × height of the opening</p>
<p class="hd-eq">C ≈ 0.6 for rough sharp edges, about 0.8 for a smooth finish</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow to divert, including flushing water (m³/s): 0.42</li><li>Height of the opening (m): 0.25</li><li>Discharge coefficient C: 0.7</li><li>Water level difference river to canal in normal flow (m): 0.05</li><li>Water level difference in a flood (m): 1</li></ul><h3>Results</h3><ul><li>Orifice width: <b>2.42 m</b></li><li>Water speed through the opening: <b>0.69 m/s</b></li><li>Flood flow entering: <b>1.88 m³/s</b></li><li>Water to spill back: <b>1.46 m³/s</b></li><li>Flood flow is this many times the design: <b>4.47</b></li></ul><h3>Step by step</h3><ol><li>Speed V = 0.7 × √(2 × 9.81 × 0.05) = 0.6933 m/s.</li><li>Width = 0.42 / (0.6933 × 0.25) = 2.42 m.</li><li>In a flood: Q = 0.7 × 2.42 × 0.25 × √(2 × 9.81 × 1) = 1.88 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>More water comes in as the river rises</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Put a lower, wider opening in place of a tall one. What happens to the flood inflow?</p></div>
</article>
