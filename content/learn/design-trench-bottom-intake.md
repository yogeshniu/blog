+++
title = "Trench (bottom) intake"
description = "Steep mountain streams roll boulders that would wreck a weir or a side intake. Free design calculator with graphs."
url = "/learn/design/trench-bottom-intake/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 46
weight = 47
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Steep mountain streams roll boulders that would wreck a weir or a side intake. A <b>trench intake</b>, also called a Tyrolean intake, is a channel sunk across the stream bed and covered with sloping bars. Water falls through the bars; boulders roll over the top.</p><p>Small stones do get through, so a gravel trap and settling basin must follow. Bars clog with leaves and pebbles, so the rack is made longer than the clean-water sum needs.</p>
<p class="hd-eq">Q = μ p b L √(2 g h₀)</p>
<p class="hd-eq">L = Q / (μ p b √(2 g h₀)), then multiply by a clogging allowance</p>
<p class="hd-eq">p = clear gap / (gap + bar width)</p>
<p class="hd-eq">μ about 0.45 to 0.65; h₀ = energy head of the stream above the rack</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Flow to take (m³/s): 1.2</li><li>Width of the intake across the stream (m): 4</li><li>Clear gap between bars (mm): 15</li><li>Bar width (mm): 30</li><li>Coefficient μ: 0.5</li><li>Energy head above the rack h₀ (m): 0.3</li><li>Clogging allowance (times): 1.5</li></ul><h3>Results</h3><ul><li>Open share of the rack: <b>33.3 %</b></li><li>Rack length for clean bars: <b>0.74 m</b></li><li>Rack length to build: <b>1.11 m</b></li><li>Flow taken per metre of width: <b>0.30 m²/s</b></li></ul><h3>Step by step</h3><ol><li>p = 15 / (15 + 30) = 0.3333.</li><li>L = 1.2 / (0.5 × 0.3333 × 4 × √(2 × 9.81 × 0.3)) = 0.7419 m.</li><li>With the clogging allowance: 0.7419 × 1.5 = 1.11 m.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>A wider intake needs a shorter rack</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Narrow the gaps to 8 mm to keep out more stones. What must the length become?</p></div>
</article>
