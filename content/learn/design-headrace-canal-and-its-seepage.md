+++
title = "Headrace canal and its seepage"
description = "The headrace carries water from the intake to the forebay along the hillside, on a very gentle slope. Free design calculator with graphs."
url = "/learn/design/headrace-canal-and-its-seepage/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 38
weight = 39
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>headrace</b> carries water from the intake to the forebay along the hillside, on a very gentle slope. It must be fast enough not to fill with silt and slow enough not to scour its own walls.</p><p>An earth canal leaks all along the way. Lost water is lost power, and on a steep hillside leaking water can start a landslide, so doubtful stretches are lined or replaced with pipe.</p>
<p class="hd-eq">Manning: Q = A R^(2/3) √S / n</p>
<p class="hd-eq">Trapezoid: A = y (b + z y), wetted perimeter P = b + 2y √(1 + z²)</p>
<p class="hd-eq">Seepage = rate × wetted area</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design flow (m³/s): 0.1</li><li>Bottom width (m): 0.6</li><li>Side slope z (horizontal for 1 up): 0.5</li><li>Canal slope (m per m): 0.002</li><li>Manning n (0.015 concrete, 0.02 stone masonry, 0.03 earth): 0.03</li><li>Canal length (m): 500</li><li>Soil (seepage, litres per second per 1000 m²): Sandy clay or gravelly loam (3.1)</li></ul><h3>Results</h3><ul><li>Water depth: <b>0.29 m</b></li><li>Water speed: <b>0.46 m/s</b></li><li>Seepage loss: <b>1.94 litres per second</b></li><li>Share of the flow lost: <b>1.94 %</b></li></ul><h3>Step by step</h3><ol><li>Try depths until Manning’s formula gives 0.1 m³/s: y = 0.29 m.</li><li>Wetted perimeter P = 1.25 m, so wetted area over 500 m is 624.2 m².</li><li>Seepage = 3.1 × 624.2 / 1000 = 1.94 litres per second.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A steeper canal is faster and shallower</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Line the canal with concrete (n = 0.015). What happens to depth and speed?</p></div>
</article>
