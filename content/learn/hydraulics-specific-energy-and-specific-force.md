+++
title = "Specific energy and specific force"
description = "Specific energy E (depth plus velocity head) shows the two possible depths for one energy: alternate… Free online calculator with graphs and a worked example."
url = "/learn/hydraulics/specific-energy-and-specific-force/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
practice = true
part = 1
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p><b>Specific energy</b> E (depth plus velocity head) shows the two possible depths for one energy: alternate depths. A step or a narrowing that needs more energy than is available <b>chokes</b> the flow. <b>Specific force</b> M stays equal across a hydraulic jump: the two depths with the same M are conjugate depths.</p>
<p class="hd-eq">E = y + Q² / (2 g A²)</p>
<p class="hd-eq">M = Q² / (g A) + A ȳ</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="OVFZZbju52U" title="Specific Energy" >}}

<p class="flow-cap">Specific Energy, by Kenneth Lamb on YouTube (5:59)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel shape: Trapezium</li>
<li>Bed width b (m): 5</li>
<li>Side slope z (H per 1 V): 1.5</li>
<li>Pipe diameter (circular only, m): 2</li>
<li>Discharge Q (m³/s): 20</li>
<li>Depth upstream (m): 2</li>
<li>Height of a smooth bed step (m): 0.2</li>
</ul><h3>Results</h3><ul>
<li>Specific energy: <b>2.08 m</b></li>
<li>Alternate depth: <b>0.63 m</b></li>
<li>Critical depth: <b>1.05 m</b></li>
<li>Minimum energy: <b>1.48 m</b></li>
<li>Conjugate (jump) depth: <b>0.45 m</b></li>
<li>Depth over the step: <b>1.77 m</b></li>
</ul>
<h3>Step by step</h3><ol><li>A = 16 m², V = Q/A = 1.25 m/s.</li><li>Velocity head V²/2g = 0.07964 m.</li><li>E = y + V²/2g = 2 + 0.07964 = 2.08 m.</li><li>Over the step the available energy is E − Δz = 1.88 m; the minimum possible is 1.478 m.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Specific energy</li><li>Specific force</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Raise the step until the flow chokes. Then try a shallow, fast approach depth: does the water over the step get deeper or shallower?</p></div>
</article>
