+++
title = "Stress in a concrete tunnel lining"
description = "A pressure tunnel tries to burst its lining. Free design calculator with graphs."
url = "/learn/design/stress-in-a-concrete-tunnel-lining/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 51
weight = 52
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A pressure tunnel tries to burst its lining. Concrete is strong when squeezed but weak when stretched, so an unreinforced lining cracks at a fairly small water pressure. The stretch is greatest at the <b>inside face</b>.</p><p>Good rock around the tunnel carries much of the pressure, and pressure grouting squeezes the lining beforehand. The sum below ignores that help, so it shows the worst case.</p>
<p class="hd-eq">Thick cylinder, inner face: σ = p (b² + a²) / (b² − a²)</p>
<p class="hd-eq">a = inner radius, b = outer radius</p>
<p class="hd-eq">p = ρ g H</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Inside diameter (m): 4</li><li>Lining thickness (mm): 350</li><li>Water head in the tunnel (m): 30</li><li>Tensile strength of the concrete (MPa): 2.5</li></ul><h3>Results</h3><ul><li>Water pressure: <b>0.29 MPa</b></li><li>Hoop tension at the inside face: <b>1.84 MPa</b></li><li>Head at which it would crack: <b>40.7 m</b></li></ul><h3>Step by step</h3><ol><li>a = 2 m, b = 2.35 m.</li><li>p = 1000 × 9.81 × 30 = 0.2943 MPa.</li><li>σ = 0.2943 × (2.35² + 2²) / (2.35² − 2²) = 1.84 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A thicker lining helps only slowly</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Double the thickness. Does the stress halve?</p></div>
</article>
