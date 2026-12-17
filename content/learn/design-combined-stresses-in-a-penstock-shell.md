+++
title = "Combined stresses in a penstock shell"
description = "The wall of a penstock is stretched in two directions at once: around the pipe by water pressure and along it by temperature and by being held. Free design calculator with graphs."
url = "/learn/design/combined-stresses-in-a-penstock-shell/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 63
weight = 64
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The wall of a penstock is stretched in two directions at once: <b>around</b> the pipe by water pressure and <b>along</b> it by temperature and by being held. Checking only one direction can miss a failure.</p><p>Steel designers combine them into one equivalent stress (the Hencky–Mises rule) and compare that with the allowable stress.</p>
<p class="hd-eq">Hoop σ₁ = p D / (2 t)</p>
<p class="hd-eq">Along, anchored pipe: σ₂ = ν σ₁ + E α ΔT (temperature drop positive)</p>
<p class="hd-eq">Equivalent σ = √(σ₁² + σ₂² − σ₁ σ₂)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Head with water hammer (m): 300</li><li>Diameter (m): 1.5</li><li>Thickness without corrosion allowance (mm): 18</li><li>Temperature drop from installation (°C): 20</li><li>Allowable stress (MPa): 160</li></ul><h3>Results</h3><ul><li>Hoop stress: <b>123 MPa</b></li><li>Stress along the pipe: <b>84.8 MPa</b></li><li>Equivalent stress: <b>109 MPa</b></li><li>Share of allowable used: <b>68.0 %</b></li></ul><h3>Step by step</h3><ol><li>σ₁ = 2.94 × 1.5 / (2 × 0.018) = 122.6 MPa.</li><li>σ₂ = 0.3 × 122.6 + 2.4 × 20 = 84.79 MPa.</li><li>Equivalent = 108.8 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Stress against wall thickness</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Add an expansion joint (ΔT effect removed). How much stress do you save?</p></div>
</article>
