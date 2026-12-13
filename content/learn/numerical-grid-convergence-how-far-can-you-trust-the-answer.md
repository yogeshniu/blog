+++
title = "Grid convergence: how far can you trust the answer?"
description = "Run the same model on three grids, each finer by the same ratio. Free online calculator with graphs and a worked example."
url = "/learn/numerical/grid-convergence-how-far-can-you-trust-the-answer/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/numlearn"]
subject = "numerical"
lesson = true
practice = true
part = 6
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Run the same model on three grids, each finer by the same ratio. How the answer changes reveals the <b>observed order</b>, an estimate of the value on an infinitely fine grid, and an error band called the Grid Convergence Index.</p>
<p class="hd-eq">p = ln[(f₃ − f₂)/(f₂ − f₁)] / ln r</p>
<p class="hd-eq">f_exact ≈ f₁ + (f₁ − f₂)/(r^p − 1)</p>
<p class="hd-eq">GCI = 1.25 |(f₁ − f₂)/f₁| / (r^p − 1)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Result on the fine grid f₁: 0.9705</li>
<li>Result on the medium grid f₂: 0.96854</li>
<li>Result on the coarse grid f₃: 0.96178</li>
<li>Refinement ratio r: 2</li>
</ul><h3>Results</h3><ul>
<li>Observed order p: <b>1.79</b></li>
<li>Extrapolated value: <b>0.9713</b></li>
<li>GCI, fine grid: <b>0.10 %</b></li>
<li>GCI, medium grid: <b>0.36 %</b></li>
<li>Asymptotic check (near 1 is good): <b>1.00</b></li>
</ul>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Results approaching the limit</li></ul></div>
</article>
