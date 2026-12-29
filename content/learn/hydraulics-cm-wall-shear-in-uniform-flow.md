+++
title = "Flow laws 29: wall shear stress"
description = "In uniform flow the momentum does not change, so gravity and friction balance."
url = "/learn/hydraulics/cm-wall-shear-in-uniform-flow/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 55
weight = 55
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In uniform flow the depth and velocity do not change along the channel. Momentum in equals momentum out, the end pressures cancel, and only two forces remain: the weight component and the wall friction.

<p class="hd-eq">γ A L sin α = τ₀ P L</p>
<p class="hd-eq">τ₀ = γ R S,  R = A/P</p>

P is the wetted perimeter, R the hydraulic radius and S the small bed slope.

</div>

<div class="tcard">

## Worked example
A 3 m wide channel, 1 m deep, on a slope of 0.001.


<p class="out-label">Results</p>

```text
A = 3 m², P = 5 m, R = 0.60 m
mean boundary shear τ0 = γRS = 5.89 N/m²
```

The same balance gives τ₀ = ΔpD/(4L) for a level pipe running full. Chezy's and Manning's formulas link τ₀ to velocity: see [uniform and critical flow](/learn/hydraulics/uniform-and-critical-flow/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In uniform flow the net momentum flux out of a reach is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the weight</button><p class="quiz-why" hidden>Same velocity in and out.</p></div>

<div class="quiz-q"><p>Doubling the slope makes the mean shear…</p><button type="button" data-ok>Double (same depth)</button><button type="button">Unchanged</button><p class="quiz-why" hidden>τ₀ is proportional to S.</p></div>

</div>

</article>
