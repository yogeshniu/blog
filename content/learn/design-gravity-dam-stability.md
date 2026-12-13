+++
title = "Gravity dam stability"
description = "A gravity dam stands by its own weight. Free design calculator with graphs."
url = "/learn/design/gravity-dam-stability/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/designlearn"]
subject = "design"
lesson = true
practice = true
part = 3
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>A gravity dam stands by its own weight. Two things could go wrong: it could <b>slide</b> along its base, or it could <b>tip over</b> about its toe. The water pushing sideways and the water pushing up under the base (uplift) both work against the weight.</p>
<p class="hd-eq">Weight W = ½ B H γ_c;  water push P = ½ γ_w H_w²;  uplift U = ½ k γ_w H_w B</p>
<p class="hd-eq">Sliding safety = (μ (W − U) + c B) / P</p>
<p class="hd-eq">Overturning safety = restoring moment / overturning moment, about the toe</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul><li>Height of the dam (m): 60</li><li>Width of the base (m): 48</li><li>Water depth against the dam (m): 56</li><li>Unit weight of concrete (kN/m³): 24</li><li>Friction coefficient μ at the base: 0.75</li><li>Cohesion at the base (kPa): 100</li><li>Uplift factor k (1 with no drains, about 0.67 with drains): 0.67</li></ul><h3>Results</h3><ul><li>Sliding safety factor: <b>1.57</b></li><li>Overturning safety factor: <b>2.87</b></li><li>Stress at the toe: <b>748 kPa</b></li><li>Stress at the heel: <b>324 kPa</b></li><li>Weight of the dam: <b>34,560 kN per m</b></li><li>Water push: <b>15,382 kN per m</b></li><li>Uplift: <b>8,834 kN per m</b></li></ul><h3>Step by step</h3><ol><li>Weight W = 0.5 × 48 × 60 × 24 = 34,560 kN per metre.</li><li>Water push P = 0.5 × 9.81 × 56² = 15,382 kN; uplift U = 0.5 × 0.67 × 9.81 × 56 × 48 = 8,834 kN.</li><li>Sliding safety = (0.75 × 25,726 + 100 × 48) / 15,382 = 1.57.</li><li>Moments about the toe: restoring (W − U) × 2B/3 = 823,241, overturning P × H_w/3 = 287,132, ratio 2.87.</li></ol></div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Safety against base width</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Set the uplift factor to 1 (no drains). Which safety factor suffers most?</p></div>
</article>
