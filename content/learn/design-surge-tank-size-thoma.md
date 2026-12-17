+++
title = "Surge tank size (Thoma)"
description = "A surge tank calms the pressure swings when a plant changes load. Free design calculator with graphs."
url = "/learn/design/surge-tank-size-thoma/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 52
weight = 53
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A surge tank calms the pressure swings when a plant changes load. If the tank is too <b>narrow</b>, the water level can swing wider and wider instead of dying down, because the governor keeps opening the gates to hold the power while the head falls.</p><p>Thoma showed in 1910 that there is a smallest tank area for stable swings. Designers take a margin of about one and a half times that area.</p>
<p class="hd-eq">Thoma area A_th = V² L A_t / (2 g h_f H)</p>
<p class="hd-eq">V = tunnel speed, h_f = tunnel head loss, H = net head</p>
<p class="hd-eq">Design area ≈ 1.5 × A_th</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 40</li><li>Tunnel diameter (m): 4.5</li><li>Tunnel length to the surge tank (m): 4000</li><li>Manning n: 0.014</li><li>Net head on the turbine (m): 180</li><li>Safety factor on area: 1.5</li></ul><h3>Results</h3><ul><li>Tunnel head loss: <b>4.24 m</b></li><li>Thoma area: <b>26.9 m²</b></li><li>Tank area to provide: <b>40.3 m²</b></li><li>Tank diameter: <b>7.17 m</b></li></ul><h3>Step by step</h3><ol><li>Tunnel area = 15.9 m², speed = 2.52 m/s, loss = 4.24 m.</li><li>A_th = 2.52² × 4000 × 15.9 / (2 × 9.81 × 4.24 × 180) = 26.88 m².</li><li>With factor 1.5: 40.33 m².</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A bigger tunnel needs a much bigger tank</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>A higher head plant: does it need a larger or smaller surge tank?</p></div>
</article>
