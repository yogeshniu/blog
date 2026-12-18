+++
title = "Powerhouse crane: capacity and hoist motor"
description = "One overhead crane lifts every heavy part of the machines, once during erection and again at every overhaul. Free design calculator with graphs."
url = "/learn/design/powerhouse-crane-capacity-and-hoist-motor/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 142
weight = 143
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>One overhead crane lifts every heavy part of the machines, once during erection and again at every overhaul. Its size is set by the <b>heaviest single lift</b>, usually the generator rotor with its shaft, or sometimes the main transformer or the turbine runner.</p><p>The hook, the lifting beam and a margin go on top of that weight. Then the next standard crane size is chosen, and the hoist motor is sized from the weight and the hoisting speed.</p>
<p class="hd-eq">Lifted load = heaviest part + lifting beam and hook</p>
<p class="hd-eq">Rating = load × (1 + margin), then the next standard size</p>
<p class="hd-eq">Hoist power P = F v / η, with F = rating × g</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Heaviest part to lift (tonnes): 110</li><li>Lifting beam and hook (tonnes): 8</li><li>Margin on the load (%): 10</li><li>Hoisting speed (m per minute): 1.5</li><li>Hoist efficiency (%): 85</li><li>Lifting height (m): 22</li></ul><h3>Results</h3><ul><li>Lifted load: <b>118 t</b></li><li>Rating with margin: <b>130 t</b></li><li>Standard crane to choose: <b>160 t</b></li><li>Hoist motor power: <b>37.5 kW</b></li><li>Time for one lift: <b>14.7 min</b></li></ul><h3>Step by step</h3><ol><li>Load = 110 + 8 = 118 t.</li><li>With margin: 118 × 1.1 = 129.8 t.</li><li>Force = 129.8 × 9.81 = 1,273.3 kN.</li><li>P = 1,273.3 × 0.025 / 0.85 = 37.45 kW.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Hoist power against speed</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Use a rotor that is 30 tonnes heavier. Does the crane move up one standard size?</p></div>
</article>
