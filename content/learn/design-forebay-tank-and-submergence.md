+++
title = "Forebay tank and submergence"
description = "The forebay is the last tank before the penstock. Free design calculator with graphs."
url = "/learn/design/forebay-tank-and-submergence/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 18
weight = 19
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>The <b>forebay</b> is the last tank before the penstock. It settles the water, catches floating rubbish, holds a little storage for load changes, and keeps the pipe entrance well <b>under water</b>.</p><p>If the entrance is too shallow, a whirlpool drags air into the pipe. Air in a penstock shakes the pipe, cuts power and can damage the turbine.</p>
<p class="hd-eq">Simple rule: submergence ≥ 1.5 V² / 2g above the top of the pipe</p>
<p class="hd-eq">Gordon: S = C V √D (C = 0.545 straight entry, 0.724 side entry)</p>
<p class="hd-eq">Storage = flow × seconds of reserve</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow (m³/s): 0.45</li><li>Pipe diameter (m): 0.5</li><li>Entry shape: Straight approach (0.545)</li><li>Storage held, seconds of full flow: 120</li></ul><h3>Results</h3><ul><li>Pipe velocity: <b>2.29 m/s</b></li><li>Submergence by the simple rule: <b>0.40 m</b></li><li>Submergence by Gordon: <b>0.88 m</b></li><li>Submergence needed (the larger): <b>0.88 m</b></li><li>Storage volume: <b>54.0 m³</b></li></ul><h3>Step by step</h3><ol><li>V = 0.45 / (π × 0.5² / 4) = 2.29 m/s.</li><li>Simple rule: 1.5 × 2.29² / 19.62 = 0.4016 m.</li><li>Gordon: 0.545 × 2.29 × √0.5 = 0.8832 m. Use the larger.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A wider pipe needs less water above it</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Halve the pipe diameter. What happens to the submergence needed?</p></div>
</article>
