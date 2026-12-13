+++
title = "Best maintenance interval"
description = "Replacing a part too early wastes its remaining life. Free design calculator with graphs."
url = "/learn/design/best-maintenance-interval/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
part = 11
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Replacing a part too early wastes its remaining life. Replacing it too late risks a failure that costs far more. For parts that wear out (the failure rate rises with age) there is a <b>best age</b> to replace them, where the cost per year is lowest.</p>
<p class="hd-eq">Reliability R(t) = e^(−(t/η)^β)  (Weibull)</p>
<p class="hd-eq">Cost per year = [C_p R(T) + C_f (1 − R(T))] / ∫₀ᵀ R(t) dt</p>
<p class="hd-eq">Run to failure: C_f / (η Γ(1 + 1/β))</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Wear-out shape β (above 1 means it wears out; 3 is typical): 3</li><li>Typical life η (years): 25</li><li>Cost of planned replacement (million US$): 0.8</li><li>Cost if it fails first (million US$): 4</li></ul><h3>Results</h3><ul><li>Best age to replace: <b>12.5 years</b></li><li>Cost per year at that age: <b>0.10 million US$</b></li><li>Cost per year if run to failure: <b>0.18 million US$</b></li><li>Saving: <b>45.9 %</b></li></ul><h3>Step by step</h3><ol><li>Typical failure time: η Γ(1 + 1/β) = 22.32 years.</li><li>Run to failure costs 4 / 22.32 = 0.1792 million US$ a year.</li><li>Try ages from 0.25 years upward; the cost per year is lowest at 12.5 years: 0.097 million US$ a year.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Cost per year against replacement age</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Make a failure cost 20 million. Should you replace earlier or later?</p></div>
</article>
