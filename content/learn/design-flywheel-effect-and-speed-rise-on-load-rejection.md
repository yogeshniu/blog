+++
title = "Flywheel effect and speed rise on load rejection"
description = "If the grid trips, the generator suddenly loses its load while the water is still pushing the runner. Free design calculator with graphs."
url = "/learn/design/flywheel-effect-and-speed-rise-on-load-rejection/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 145
weight = 146
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>If the grid trips, the generator suddenly loses its load while the water is still pushing the runner. The machine <b>speeds up</b> until the gates close. The heavier the rotating parts, the less the speed rises.</p><p>The rotating mass is described by its inertia, or by the flywheel effect GD². Designers keep the speed rise below a limit, often about 40 to 45 %, to protect the generator.</p>
<p class="hd-eq">Inertia J = GD² / 4 and ω = 2πN / 60</p>
<p class="hd-eq">Inertia constant H = J ω² / (2 P)</p>
<p class="hd-eq">(n_max / n)² = 1 + T_c / (2H)  for a straight-line gate closing</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Rated output (MW): 50</li><li>Speed (rpm): 300</li><li>Flywheel effect GD² of generator and turbine (t·m²): 1300</li><li>Gate closing time (s): 8</li><li>Speed rise allowed (%): 40</li></ul><h3>Results</h3><ul><li>Inertia constant H: <b>3.21 s</b></li><li>Speed rise: <b>49.9 %</b></li><li>Highest speed: <b>450 rpm</b></li><li>GD² needed for the limit: <b>1,689 t·m²</b></li></ul><h3>Step by step</h3><ol><li>J = 1300 × 1000 / 4 = 325,000 kg·m², ω = 31.42 rad/s.</li><li>H = J ω² / (2P) = 3.21 s.</li><li>n_max / n = √(1 + 8 / (2 × 3.21)) = 1.5.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Speed rise against closing time</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Close the gates twice as fast. How much does the speed rise fall, and what gets worse?</p></div>
</article>
