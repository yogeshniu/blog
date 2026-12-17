+++
title = "Steel liner and rock sharing the pressure"
description = "Inside a mountain a steel tunnel liner does not have to hold the water pressure alone. Free design calculator with graphs."
url = "/learn/design/steel-liner-and-rock-sharing-the-pressure/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 60
weight = 61
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Inside a mountain a steel tunnel liner does not have to hold the water pressure alone. As it swells it presses on the concrete and the rock, and <b>good rock takes a large share</b>. That can save a great deal of steel in a high head pressure shaft.</p><p>Steel first has to close the tiny gap left by shrinkage and cooling. Until it touches, the rock does nothing. Designers therefore grout the gap and use rock sharing only where the rock cover is ample and tests support it.</p>
<p class="hd-eq">Steel expansion u = p_s r² / (E_s t)</p>
<p class="hd-eq">Rock expansion = gap + p_r r (1 + ν) / E_r</p>
<p class="hd-eq">Both are equal, and p = p_s + p_r</p>
<p class="hd-eq">Hoop stress σ = p_s r / t</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Design head with water hammer (m): 400</li><li>Liner inside diameter (m): 2.5</li><li>Liner thickness (mm): 22</li><li>Rock deformation modulus (GPa): 10</li><li>Gap between steel and concrete (mm): 0.3</li><li>Poisson ratio of rock: 0.25</li></ul><h3>Results</h3><ul><li>Internal pressure: <b>3.92 MPa</b></li><li>Pressure carried by the steel: <b>1.79 MPa</b></li><li>Share taken by the rock: <b>54.5 %</b></li><li>Hoop stress in the liner: <b>101 MPa</b></li><li>Stress if the steel stood alone: <b>223 MPa</b></li></ul><h3>Step by step</h3><ol><li>p = 3.92 MPa.</li><li>Make the two expansions equal and solve for the steel share p_s = 1.79 MPa.</li><li>Rock takes 54.49 %.</li><li>σ = 1.79 × 1.25 / 0.022 = 101.5 MPa.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Better rock relieves the steel</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Poor grouting leaves a 2 mm gap. What happens to the rock share?</p></div>
</article>
