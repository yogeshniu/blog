+++
title = "Settling basin (Vetter)"
description = "Sand in the water wears out turbine runners quickly, especially in the Himalaya. Free design calculator with graphs."
url = "/learn/design/settling-basin-vetter/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 17
weight = 18
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Sand in the water wears out turbine runners quickly, especially in the Himalaya. A <b>settling basin</b> is a wide, slow pool: the water moves so slowly that the sand has time to sink before it leaves.</p><p>In a perfect still basin the area would be simply flow ÷ fall velocity. Real water is turbulent and keeps grains up, so <b>Vetter’s formula</b> asks for more area the higher the trapping you want.</p>
<p class="hd-eq">Ideal plan area A₀ = Q / w</p>
<p class="hd-eq">Vetter: trapped share η = 1 − e^(−w A / Q), so A = −ln(1 − η) Q / w</p>
<p class="hd-eq">Length / width usually 4 to 10</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 0.45</li><li>Smallest grain to trap (mm; 0.2 to 0.3 is usual): 0.3</li><li>Share of those grains to trap (%): 90</li><li>Length divided by width: 6</li><li>Water depth in the settling zone (m): 1</li><li>Sediment in the river in the monsoon (kg per m³): 2</li><li>Hours between flushing: 12</li></ul><h3>Results</h3><ul><li>Fall velocity of the grain: <b>0.040 m/s</b></li><li>Plan area needed: <b>25.7 m²</b></li><li>Length: <b>12.4 m</b></li><li>Width: <b>2.07 m</b></li><li>Flow speed in the basin: <b>0.22 m/s</b></li><li>Sediment to store between flushes: <b>23.3 m³</b></li></ul><h3>Step by step</h3><ol><li>A grain of 0.3 mm falls at w = 0.0403 m/s.</li><li>A = −ln(1 − 0.9) × 0.45 / 0.0403 = 25.68 m².</li><li>With length = 6 × width: width = √(A / 6) = 2.07 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Finer grains need much larger basins</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Ask for 99 % instead of 90 %. How much bigger must the basin be?</p></div>
</article>
