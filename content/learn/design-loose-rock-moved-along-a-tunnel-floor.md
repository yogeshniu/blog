+++
title = "Loose rock moved along a tunnel floor"
description = "Water drags on the floor of a tunnel with a shear stress. Free design calculator with graphs."
url = "/learn/design/loose-rock-moved-along-a-tunnel-floor/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 109
weight = 110
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Water drags on the floor of a tunnel with a <b>shear stress</b>. If it is strong enough, stones left after construction begin to roll towards the turbine.</p><p>This is why unlined tunnels are cleaned before filling, and why the floor is often concreted where speeds are high.</p>
<p class="hd-eq">τ = γ R S_f, with S_f = V² n² / R^(4/3)</p>
<p class="hd-eq">Largest stone just moved d = τ / (0.047 (γ_s − γ))</p>
<p class="hd-eq">Shields value 0.047 for coarse material</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Water speed (m/s): 2</li><li>Hydraulic radius (m): 1.2</li><li>Manning n: 0.033</li><li>Rock specific gravity: 2.7</li></ul><h3>Results</h3><ul><li>Shear stress on the floor: <b>40.2 Pa</b></li><li>Largest stone that moves: <b>51.3 mm</b></li></ul><h3>Step by step</h3><ol><li>τ = 1000 × 9.81 × 2² × 0.033² / 1.2^(1/3) = 40.21 Pa.</li><li>d = τ / (0.047 × (2.7 − 1) × 9810) = 51.3 mm.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Stone size against speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>How much larger a stone moves at 3 m/s?</p></div>
</article>
