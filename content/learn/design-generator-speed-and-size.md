+++
title = "Generator speed and size"
description = "A generator must turn at a speed fixed by the number of magnetic poles and the grid frequency. Free design calculator with graphs."
url = "/learn/design/generator-speed-and-size/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 6
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A generator must turn at a speed fixed by the number of magnetic poles and the grid frequency. So the turbine speed is chosen to match a whole number of pole pairs. The generator is rated in apparent power (kVA), which is larger than the real power because of the power factor.</p>
<p class="hd-eq">Synchronous speed n = 120 f / p  (rpm, p = number of poles)</p>
<p class="hd-eq">Apparent power S = P_turbine × η_generator / power factor</p>
<p class="hd-eq">Runaway speed = ratio × synchronous speed</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Grid frequency (Hz): 50</li><li>Speed the turbine would like (rpm): 430</li><li>Turbine power (MW): 30</li><li>Generator efficiency: 0.97</li><li>Power factor: 0.9</li><li>Runaway speed ratio (Francis about 1.8, Kaplan up to 2.6, Pelton about 1.8): 1.8</li></ul><h3>Results</h3><ul><li>Number of poles: <b>14.0</b></li><li>Speed the generator turns: <b>429 rpm</b></li><li>Runaway speed: <b>771 rpm</b></li><li>Rated power of the generator: <b>32.3 MVA</b></li><li>Electric power out: <b>29.1 MW</b></li></ul><h3>Step by step</h3><ol><li>Poles wanted = 120 × 50 / 430 = 13.95, rounded to an even number: 14.</li><li>Speed = 120 × 50 / 14 = 428.6 rpm.</li><li>S = 30 × 0.97 / 0.9 = 32.33 MVA.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Speed of the generator against poles</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Ask for 150 rpm, as a Pelton turbine might. How many poles does the generator need?</p></div>
</article>
