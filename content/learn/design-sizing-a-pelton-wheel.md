+++
title = "Sizing a Pelton wheel"
description = "For high heads the water is turned into fast jets that strike bucket-shaped cups on a wheel, the Pelton turbine. Free design calculator with graphs."
url = "/learn/design/sizing-a-pelton-wheel/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 53
weight = 54
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>For high heads the water is turned into fast jets that strike bucket-shaped cups on a wheel, the <b>Pelton turbine</b>. Lester Pelton’s split bucket, from California gold country in the 1870s, turns the jet almost back on itself and takes nearly all its speed.</p><p>The wheel works best when the buckets move at a little under half the speed of the jet.</p>
<p class="hd-eq">Jet speed V = C_v √(2 g H),  C_v ≈ 0.98</p>
<p class="hd-eq">Jet diameter d = √(4 Q / (π z V))  for z jets</p>
<p class="hd-eq">Wheel diameter D = 60 u / (π N),  u ≈ 0.46 V</p>
<p class="hd-eq">Number of buckets ≈ 15 + D / (2 d)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 5</li><li>Net head (m): 400</li><li>Rotating speed (rpm): 500</li><li>Number of jets: 4</li></ul><h3>Results</h3><ul><li>Jet speed: <b>86.8 m/s</b></li><li>Jet diameter: <b>135 mm</b></li><li>Wheel pitch diameter: <b>1.53 m</b></li><li>Wheel to jet ratio: <b>11.3</b></li><li>Number of buckets: <b>21</b></li><li>Power: <b>17.5 MW</b></li></ul><h3>Step by step</h3><ol><li>V = 0.98 × √(2 × 9.81 × 400) = 86.82 m/s.</li><li>d = √(4 × 5 / (π × 4 × 86.82)) = 135.4 mm.</li><li>D = 60 × 0.46 × 86.82 / (π × 500) = 1.53 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>More jets, smaller jets</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the rotating speed. What happens to the wheel and the ratio?</p></div>
</article>
