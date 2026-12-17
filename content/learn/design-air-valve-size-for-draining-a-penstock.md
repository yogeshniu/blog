+++
title = "Air valve size for draining a penstock"
description = "When a penstock is drained, or bursts, water leaves and air must take its place. Free design calculator with graphs."
url = "/learn/design/air-valve-size-for-draining-a-penstock/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 131
weight = 132
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>When a penstock is drained, or bursts, water leaves and air must take its place. If it cannot, the pressure inside drops and the pipe can be crushed by the atmosphere.</p><p>An <b>air valve</b> or vent pipe at the top lets air in. It must be sized for the fastest draining that can happen.</p>
<p class="hd-eq">Air flow needed = water outflow</p>
<p class="hd-eq">Orifice: Q = C A √(2 Δp / ρ_air)</p>
<p class="hd-eq">Keep Δp small (for example 10 to 30 kPa) within the pipe’s buckling strength</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water outflow (m³/s): 5</li><li>Allowed pressure drop (kPa): 15</li><li>Orifice coefficient: 0.6</li><li>Air density (kg/m³): 1.1</li></ul><h3>Results</h3><ul><li>Air speed through the valve: <b>99.1 m/s</b></li><li>Opening area: <b>0.05 m²</b></li><li>Opening diameter: <b>253 mm</b></li></ul><h3>Step by step</h3><ol><li>Effective speed = 0.6 × √(2 × 15000 / 1.1) = 99.09 m/s.</li><li>A = 5 / 99.09 = 0.0505 m².</li><li>d = 253.5 mm.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Vent size against outflow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Why must vents be protected from freezing?</p></div>
</article>
