+++
title = "Turbine model tests and affinity laws"
description = "No one builds a 100 MW turbine and hopes. Free design calculator with graphs."
url = "/learn/design/turbine-model-tests-and-affinity-laws/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 55
weight = 56
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>No one builds a 100 MW turbine and hopes. A small <b>model</b> is tested first, and the <b>affinity laws</b> scale its flow, head and power up to the real machine. The same laws tell what happens when a machine runs at a different speed.</p><p>Large machines are a little more efficient than their models, because friction matters relatively less. Moody’s formula estimates the gain.</p>
<p class="hd-eq">Q_p = Q_m (N_p/N_m) (D_p/D_m)³</p>
<p class="hd-eq">H_p = H_m (N_p/N_m)² (D_p/D_m)²</p>
<p class="hd-eq">P ∝ N³ D⁵</p>
<p class="hd-eq">Moody: (1 − η_p)/(1 − η_m) = (D_m/D_p)^0.2</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Model diameter (m): 0.4</li><li>Model speed (rpm): 1200</li><li>Model flow (m³/s): 0.45</li><li>Model test head (m): 20</li><li>Model efficiency: 0.9</li><li>Prototype diameter (m): 3.2</li><li>Prototype head (m): 120</li></ul><h3>Results</h3><ul><li>Prototype speed: <b>367 rpm</b></li><li>Prototype flow: <b>70.5 m³/s</b></li><li>Prototype efficiency: <b>93.4 %</b></li><li>Prototype power: <b>77.6 MW</b></li><li>Unit speed N D / √H: <b>107</b></li><li>Unit flow Q / (D² √H): <b>0.63</b></li></ul><h3>Step by step</h3><ol><li>Same flow pattern means N D / √H is the same: N_p = 1200 × √(120/20) / 8 = 367.4 rpm.</li><li>Q_p = 0.45 × (367.4/1200) × 8³ = 70.55 m³/s.</li><li>η_p = 1 − (1 − 0.9) × (1/8)^0.2 = 0.934.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Efficiency improves with size</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Run the same machine at 90 % speed. What happens to power?</p></div>
</article>
