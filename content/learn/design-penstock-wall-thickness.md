+++
title = "Penstock wall thickness"
description = "A steel penstock must resist the water pressure, including the extra pressure from water hammer. Free design calculator with graphs."
url = "/learn/design/penstock-wall-thickness/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 1
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A steel penstock must resist the water pressure, including the extra pressure from water hammer. The wall must also be stiff enough to be handled and welded, so the thickness is the larger of two requirements.</p>
<p class="hd-eq">Diameter from speed: D = √(4Q / (π v))</p>
<p class="hd-eq">Thickness for pressure: t = ρ g H D / (2 σ η) + corrosion allowance</p>
<p class="hd-eq">Smallest practical thickness: t_min = (D + 800) / 400  (D and t in mm)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow Q (m³/s): 12</li><li>Water speed (m/s): 4.5</li><li>Static head at this point (m): 400</li><li>Extra pressure from water hammer (%): 20</li><li>Allowable steel stress (MPa): 150</li><li>Weld efficiency: 0.9</li><li>Corrosion allowance (mm): 1.5</li></ul><h3>Results</h3><ul><li>Pipe diameter: <b>1.84 m</b></li><li>Design pressure head: <b>480 m</b></li><li>Design pressure: <b>47.1 bar</b></li><li>Thickness for pressure: <b>33.6 mm</b></li><li>Smallest practical thickness: <b>6.61 mm</b></li><li>Wall thickness to use: <b>33.6 mm</b></li><li>Steel weight: <b>1,556 kg per m</b></li></ul><h3>Step by step</h3><ol><li>Diameter D = √(4 × 12 / (π × 4.5)) = 1.84 m.</li><li>Design head = 400 × (1 + 20 / 100) = 480 m.</li><li>Thickness for pressure: 9810 × 480 × 1.84 / (2 × 150 MPa × 0.9) + 1.5 mm = 33.64 mm.</li><li>Smallest practical thickness (1,843 + 800) / 400 = 6.61 mm. Use the larger.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Thickness needed down the penstock</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Reduce the water speed to 3 m/s. How does the diameter and the steel weight change?</p></div>
</article>
