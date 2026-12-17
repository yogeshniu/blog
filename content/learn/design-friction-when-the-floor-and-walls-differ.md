+++
title = "Friction when the floor and walls differ"
description = "Many Himalayan tunnels are not lined all round. Free design calculator with graphs."
url = "/learn/design/friction-when-the-floor-and-walls-differ/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 66
weight = 67
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Many Himalayan tunnels are not lined all round. The floor is concreted so vehicles can pass, while walls and roof are sprayed concrete or bare rock. Each surface has its own roughness.</p><p>An <b>equivalent n</b> weighs each surface by its length around the section. It shows how much head a smoother floor really buys, which is often less than people hope.</p>
<p class="hd-eq">n_e = [ Σ (P_i n_i^1.5) / Σ P_i ]^(2/3)</p>
<p class="hd-eq">h_f = L V² n_e² / R^(4/3)</p>
<p class="hd-eq">R = area / wetted perimeter</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 40</li><li>Width of D shaped tunnel (m): 4.5</li><li>n of the floor (concrete 0.014): 0.014</li><li>n of walls and roof (shotcrete 0.022, rock 0.033): 0.025</li><li>Length (m): 3000</li></ul><h3>Results</h3><ul><li>Equivalent n: <b>0.0222</b></li><li>Water speed: <b>2.21 m/s</b></li><li>Head loss: <b>6.19 m</b></li><li>Head loss if fully lined with the floor material: <b>2.46 m</b></li><li>Head loss if the floor were like the walls: <b>7.85 m</b></li></ul><h3>Step by step</h3><ol><li>Floor perimeter 4.5 m, walls and roof 11.57 m.</li><li>n_e = 0.0222.</li><li>R = 18.08 / 16.07 = 1.13 m, then Manning gives the head loss.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Head loss against wall roughness</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which saves more head: smoothing the floor or smoothing the walls?</p></div>
</article>
