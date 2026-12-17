+++
title = "Daily pondage for peaking"
description = "In the dry season a run-of-river plant may only have enough water to run part of its machines all day. Free design calculator with graphs."
url = "/learn/design/daily-pondage-for-peaking/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 45
weight = 46
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>In the dry season a run-of-river plant may only have enough water to run part of its machines all day. With a small pond it can hold the water through the night and release it in the evening, when power is worth most. This is <b>peaking run-of-river</b>.</p><p>The pond only needs to hold a day’s difference between what arrives and what is used, far less than a storage reservoir. Sudden releases change the river level downstream, so warnings and limits are needed.</p>
<p class="hd-eq">Peak flow = river flow × 24 / peaking hours</p>
<p class="hd-eq">Pond volume = river flow × (24 − hours) × 3600</p>
<p class="hd-eq">Peak power = 9.81 η Q_peak H</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Dry season river flow available (m³/s): 15</li><li>Hours of peaking a day: 6</li><li>Net head (m): 250</li><li>Overall efficiency: 0.86</li></ul><h3>Results</h3><ul><li>Peak flow: <b>60.0 m³/s</b></li><li>Pond volume needed: <b>972,000 m³</b></li><li>Peak power: <b>127 MW</b></li><li>Power without a pond: <b>31.6 MW</b></li><li>Energy a day (same either way): <b>759 MWh</b></li></ul><h3>Step by step</h3><ol><li>Peak flow = 15 × 24 / 6 = 60 m³/s.</li><li>Pond = 15 × (24 − 6) × 3600 = 972,000 m³.</li><li>Peak power = 9.81 × 0.86 × 60 × 250 / 1000 = 126.5 MW.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Shorter peak, more power</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Peak for 4 hours instead of 6. What must change?</p></div>
</article>
