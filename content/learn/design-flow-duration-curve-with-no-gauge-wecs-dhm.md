+++
title = "Flow duration curve with no gauge (WECS/DHM)"
description = "A flow duration curve says for what share of the year a river carries at least a given flow. Free design calculator with graphs."
url = "/learn/design/flow-duration-curve-with-no-gauge-wecs-dhm/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 35
weight = 36
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A <b>flow duration curve</b> says for what share of the year a river carries at least a given flow. A plant designer reads it to choose the design flow: a high flow is there only in the monsoon, a low flow almost all year.</p><p>Where there is no gauge, the WECS/DHM equations estimate points of the curve from the catchment area and the <b>monsoon wetness index</b>, roughly the June to September rainfall of the basin in millimetres, read from a map in the method report. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.</p>
<p class="hd-eq">ln Q = a + b ln(area) + c ln(wetness index)</p>
<p class="hd-eq">Q₄₀ means the flow equalled or exceeded 40 % of the time</p>
<p class="hd-eq">Small plants often design near Q₄₀ to Q₆₅</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Whole catchment area (km²): 330</li><li>Area below 5000 m (km²): 308.5</li><li>Monsoon wetness index (mm): 1500</li></ul><h3>Results</h3><ul><li>Q0 (exceeded 0 % of the time): <b>98.4 m³/s</b></li><li>Q5 (exceeded 5 % of the time): <b>59.3 m³/s</b></li><li>Q20 (exceeded 20 % of the time): <b>32.6 m³/s</b></li><li>Q40 (exceeded 40 % of the time): <b>9.47 m³/s</b></li><li>Q60 (exceeded 60 % of the time): <b>4.58 m³/s</b></li><li>Q80 (exceeded 80 % of the time): <b>3.00 m³/s</b></li><li>Q95 (exceeded 95 % of the time): <b>2.03 m³/s</b></li><li>Q100 (exceeded 100 % of the time): <b>1.78 m³/s</b></li></ul><h3>Step by step</h3><ol><li>ln(area) = 5.8, ln(area below 5000 m + 1) = 5.73, ln(wetness) = 7.31.</li><li>Q40: ln Q = −5.9543 + 1.0070 × 5.8 + 0.3231 × 7.31, so Q40 = 9.47 m³/s.</li><li>Q95: ln Q = −5.4716 + 1.0776 × 5.73, so Q95 = 2.03 m³/s.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Flow duration curve</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Which changes more with a wetter monsoon: the high flows or the low flows?</p></div>
</article>
