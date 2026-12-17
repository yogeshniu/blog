+++
title = "Blast vibration near houses"
description = "Each blast shakes the ground, and nearby homes feel it. Free design calculator with graphs."
url = "/learn/design/blast-vibration-near-houses/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 113
weight = 114
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Each blast shakes the ground, and nearby homes feel it. The usual measure is <b>peak particle velocity</b>, the greatest speed at which the ground moves.</p><p>It rises with the charge fired at one instant and falls with distance. Delay detonators split a large blast into many small ones.</p>
<p class="hd-eq">PPV = K (D / √W)^(−β)  in mm/s</p>
<p class="hd-eq">D = distance (m), W = largest charge per delay (kg)</p>
<p class="hd-eq">K and β come from trial blasts on site</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Distance to the house (m): 100</li><li>Charge per delay (kg): 12</li><li>Site constant K: 1100</li><li>Site exponent β: 1.6</li><li>Limit at the house (mm/s): 10</li></ul><h3>Results</h3><ul><li>Peak particle velocity: <b>5.07 mm/s</b></li><li>Largest safe charge per delay: <b>28.1 kg</b></li><li>Within limit?: <b>yes</b></li></ul><h3>Step by step</h3><ol><li>PPV = 1100 × (100/√12)^(−1.6) = 5.07 mm/s.</li><li>For 10 mm/s the charge may be 28.07 kg.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Vibration against distance</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>What charge per delay is safe at 50 m?</p></div>
</article>
