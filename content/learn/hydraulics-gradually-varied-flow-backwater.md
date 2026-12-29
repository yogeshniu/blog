+++
title = "Gradually varied flow (backwater)"
description = "Where depth changes slowly, as behind a weir or before a free fall, the surface follows one differential equation."
url = "/learn/hydraulics/gradually-varied-flow-backwater/"
layout = "tool"
tool = "hydraulics"
scripts = ["tools/hydraulib", "tools/numlib", "tools/hchart", "tools/hydraextra"]
subject = "hydraulics"
lesson = true
part = 2
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">
<div class="tcard"><p>Where depth changes slowly, as behind a weir or before a free fall, the surface follows one differential equation. The bed slope and the zone of the starting depth give the profile type (M1, M2, S1 …). Subcritical profiles are computed <b>upstream</b> from the control; supercritical ones <b>downstream</b>.</p>
<p class="hd-eq">dy/dx = (S₀ − S_f) / (1 − Fr²)</p>
<p class="hd-eq">Direct step: Δx = ΔE / (S₀ − S̄_f)</p>
<p class="hd-eq">Standard step: E₂ = E₁ + (S₀ − S̄_f) Δx, solved for y₂</p>
</div>
<div class="tcard"><h2>Watch</h2>

{{< youtube id="AxFTCY7-Fwk" title="Gradually Varied Flow: Mild and Steep Slopes and the Surface Profiles - Hydraulics 45" >}}

<p class="flow-cap">Gradually Varied Flow: Mild and Steep Slopes and the Surface Profiles - Hydraulics 45, by It is Soft Info on YouTube (5:17)</p>
</div>
<div class="tcard"><h2>Worked example</h2><h3>Given</h3><ul>
<li>Channel shape: Trapezium</li>
<li>Bed width b (m): 5</li>
<li>Side slope z (H per 1 V): 1.5</li>
<li>Pipe diameter (circular only, m): 2</li>
<li>Discharge Q (m³/s): 20</li>
<li>Manning n: 0.015</li>
<li>Bed slope S₀: 0.001</li>
<li>Depth at the control section (m): 3</li>
<li>Distance to compute (m): 2000</li>
<li>Number of steps: 100</li>
<li>Method: Standard step</li>
</ul><h3>Results</h3><ul>
<li>Profile type: <b>M1</b></li>
<li>Normal depth: <b>1.37 m</b></li>
<li>Critical depth: <b>1.05 m</b></li>
<li>Distance covered: <b>2,000 m</b></li>
<li>Depth at the far end: <b>1.44 m</b></li>
</ul>
<h3>Step by step</h3><ol><li>Class: compare the control depth with normal and critical depth: M1.</li><li>First standard step, Δx = 20 m: at the control E₁ = 3.025 m, S_f1 = 0.00005.</li><li>Try depths y₂ until E₂ = E₁ + (S₀ − (S_f1 + S_f2)/2) Δx.</li><li>Result: y₂ = 2.981 m, E₂ = 3.006 m, S_f2 = 0.00005. Check: 3.006 m.</li><li>Repeat from the new point to the end of the reach.</li></ol>
</div>
<div class="tcard"><h2>Graphs in the calculator</h2><ul><li>Water surface depth</li><li>Water surface above the control bed level</li></ul></div>
<div class="tcard"><h2>Try this</h2><p>Switch the method between Euler and standard step with only 5 steps. Then set the slope to 0.01 and a control depth of 2.5 m to see a steep-slope S1 profile.</p></div>
</article>
