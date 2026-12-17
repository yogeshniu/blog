+++
title = "Plastic zone around a tunnel"
description = "If the wall stress exceeds what the rock can bear, a ring of broken rock forms around the opening. Free design calculator with graphs."
url = "/learn/design/plastic-zone-around-a-tunnel/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 99
weight = 100
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>If the wall stress exceeds what the rock can bear, a ring of broken rock forms around the opening. The ring still helps, but it swells and moves inward.</p><p>Support pressing outward on the wall makes the ring smaller. This interaction between ground and support is the heart of modern tunnelling.</p>
<p class="hd-eq">k = (1 + sin φ)/(1 − sin φ), σ_cm = 2c cos φ/(1 − sin φ)</p>
<p class="hd-eq">Critical pressure p_cr = (2p₀ − σ_cm)/(1 + k)</p>
<p class="hd-eq">R_p = a [2(p₀(k − 1) + σ_cm) / ((1 + k)((k − 1)p_i + σ_cm))]^(1/(k − 1))</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>In-situ stress p₀ (MPa): 8</li><li>Cohesion of the mass (MPa): 0.8</li><li>Friction angle (degrees): 30</li><li>Tunnel radius (m): 3</li><li>Support pressure (MPa): 0.3</li></ul><h3>Results</h3><ul><li>Rock mass strength: <b>2.77 MPa</b></li><li>Support pressure that keeps it elastic: <b>3.31 MPa</b></li><li>Plastic zone radius: <b>5.01 m</b></li><li>Broken ring thickness: <b>2.01 m</b></li></ul><h3>Step by step</h3><ol><li>k = 3, σ_cm = 2.77 MPa.</li><li>p_cr = (2 × 8 − 2.77)/(1 + 3) = 3.31 MPa.</li><li>With p_i = 0.3 MPa, R_p = 5.01 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Plastic radius against support pressure</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How much support stops any plastic zone forming?</p></div>
</article>
