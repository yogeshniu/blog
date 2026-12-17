+++
title = "Freeboard of a dam: wind waves"
description = "A dam crest must stand above the highest water level by a margin called freeboard, so that wind waves do not wash over it. Free design calculator with graphs."
url = "/learn/design/freeboard-of-a-dam-wind-waves/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 23
weight = 24
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A dam crest must stand above the highest water level by a margin called <b>freeboard</b>, so that wind waves do not wash over it. Waves grow with the wind speed and with the <b>fetch</b>, the open length of lake the wind blows along.</p><p>The wind also pushes the water and tilts the lake slightly (wind setup). Settlement of an earth dam adds more margin.</p>
<p class="hd-eq">Molitor–Stevenson wave height H_w = 0.032 √(U F) + 0.763 − 0.271 F^(1/4)  (F ≤ 32 km)</p>
<p class="hd-eq">Wind setup S = U² F / (62000 d)</p>
<p class="hd-eq">Freeboard ≈ run-up factor × H_w + S + margin</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Wind speed (km/h): 120</li><li>Fetch (km): 5</li><li>Average depth along the fetch (m): 20</li><li>Run-up factor (about 1.33 to 1.5): 1.5</li><li>Extra margin for settlement and flood surprises (m): 0.5</li></ul><h3>Results</h3><ul><li>Wave height: <b>1.14 m</b></li><li>Wind setup: <b>0.06 m</b></li><li>Freeboard needed: <b>2.27 m</b></li></ul><h3>Step by step</h3><ol><li>H_w = 0.032 × √(120 × 5) + 0.763 − 0.271 × 5^0.25 = 1.14 m.</li><li>S = 120² × 5 / (62000 × 20) = 0.0581 m.</li><li>Freeboard = 1.5 × 1.14 + 0.0581 + 0.5 = 2.27 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Waves grow with the fetch</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>A long narrow reservoir aligned with the wind: what happens to the freeboard?</p></div>
</article>
