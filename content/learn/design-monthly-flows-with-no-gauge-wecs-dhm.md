+++
title = "Monthly flows with no gauge (WECS/DHM)"
description = "To plan a year of power or irrigation you need the flow month by month. Free design calculator with graphs."
url = "/learn/design/monthly-flows-with-no-gauge-wecs-dhm/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 36
weight = 37
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>To plan a year of power or irrigation you need the flow month by month. The WECS/DHM method gives each month its own equation. In the dry months the flow follows the <b>area</b> almost alone; from June the <b>monsoon wetness index</b> matters too.</p><p>Nepal’s rivers are extreme: August can carry fifteen times the water of March. <b>Use with caution:</b> hydrologists have reported serious weaknesses in this method, especially for low flows, so never rely on it without a measurement at the site.</p>
<p class="hd-eq">Q_month = C × A^a₁ × (A₅₀₀₀ + 1)^a₂ × (wetness index)^a₃</p>
<p class="hd-eq">C, a₁, a₂, a₃ differ for each month</p>
<p class="hd-eq">A power of 0 means that term drops out</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Whole catchment area (km²): 330</li><li>Area below 5000 m (km²): 308.5</li><li>Monsoon wetness index (mm): 1500</li></ul><h3>Results</h3><ul><li>January: <b>3.88 m³/s</b></li><li>February: <b>3.30 m³/s</b></li><li>March: <b>3.00 m³/s</b></li><li>April: <b>3.17 m³/s</b></li><li>May: <b>4.37 m³/s</b></li><li>June: <b>15.2 m³/s</b></li><li>July: <b>43.9 m³/s</b></li><li>August: <b>52.5 m³/s</b></li><li>September: <b>40.1 m³/s</b></li><li>October: <b>17.6 m³/s</b></li><li>November: <b>8.06 m³/s</b></li><li>December: <b>5.24 m³/s</b></li><li>Mean of the year: <b>16.7 m³/s</b></li><li>Wettest month divided by driest: <b>17.5</b></li></ul><h3>Step by step</h3><ol><li>March: Q = 0.009988 × (308.5 + 1)^0.9948 = 3 m³/s.</li><li>July: Q = 0.02123 × (308.5 + 1)^1.0093 × 1500^0.2523 = 43.86 m³/s.</li><li>July carries 14.62 times the March flow.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A year of flow</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Compare your dry month with the low flows on the duration curve lesson.</p></div>
</article>
