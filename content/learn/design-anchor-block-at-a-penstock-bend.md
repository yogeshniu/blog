+++
title = "Anchor block at a penstock bend"
description = "Where a penstock changes direction, the water pressure pushes outward on the bend. Free design calculator with graphs."
url = "/learn/design/anchor-block-at-a-penstock-bend/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 22
weight = 23
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Where a penstock changes direction, the water pressure pushes outward on the bend. The force can be many tonnes. An <b>anchor block</b> of concrete holds the pipe so that it cannot creep or burst.</p><p>This first estimate uses the pressure force alone. A full design also adds pipe weight, friction at supports, expansion joint forces and water momentum, and checks overturning and the ground pressure.</p>
<p class="hd-eq">Pressure thrust F = 2 ρ g H A sin(θ / 2)</p>
<p class="hd-eq">Block weight needed W ≥ SF × F / μ (sliding)</p>
<p class="hd-eq">Concrete volume = W / γ_c</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Pressure head at the bend, with water hammer (m): 120</li><li>Pipe diameter (m): 0.6</li><li>Change of direction θ (degrees): 20</li><li>Friction between block and ground μ: 0.5</li><li>Safety factor on sliding: 1.5</li><li>Unit weight of the block (kN/m³): 22</li></ul><h3>Results</h3><ul><li>Thrust at the bend: <b>116 kN</b></li><li>Block weight needed: <b>347 kN</b></li><li>Block volume: <b>15.8 m³</b></li><li>Side of a cube of that volume: <b>2.51 m</b></li></ul><h3>Step by step</h3><ol><li>Pipe area A = 0.2827 m².</li><li>F = 2 × 9.81 × 120 × 0.2827 × sin(20°/2) = 115.6 kN.</li><li>W = 1.5 × 115.6 / 0.5 = 346.8 kN, that is 15.76 m³ of concrete.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Sharper bends need bigger blocks</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Two bends of 10 degrees instead of one of 20: what happens to each block?</p></div>
</article>
