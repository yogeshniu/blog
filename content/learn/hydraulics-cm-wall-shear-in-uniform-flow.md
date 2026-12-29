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

In a long straight canal, the water soon settles to one depth and one speed. This is **uniform flow**. Water is not speeding up, so the forces must balance.

</div>

<div class="tcard">

## What balances
- Momentum in equals momentum out, so the momentum term is zero.
- The depth is the same at both ends, so the two pressure forces cancel.
- Left over: the **weight** pulling down the slope and the **friction** of the walls.

<svg class="em-svg" viewBox="0 0 420 160" role="img" aria-label="Weight and friction balancing on a sloping channel" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 90L400 140"/><path d="M20 30L400 80" stroke="#1c7ed6"/><path d="M180 90L250 99M236 90L252 100L234 104" stroke="#e8590c" stroke-width="3"/><path d="M260 128L190 119M204 128L188 118L206 114" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="255" y="90">weight along slope</text><text x="80" y="135">friction τ₀</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="4veqCRM-zY8" title="Expression for Shear Stress on Boundary of Channel" >}}

<p class="flow-cap">Expression for Shear Stress on Boundary of Channel, by Hydropower on YouTube (5:19)</p>

</div>

<div class="tcard">

## Step by step
Weight along the slope = γ × A × L × sin α. Friction = τ₀ × P × L. Set them equal:

<p class="hd-eq">τ₀ = γ R S,  where  R = A/P</p>

P is the **wetted perimeter**: the length of wall touching water. R is the **hydraulic radius**. S is the small bed slope.

</div>

<div class="tcard">

## Worked example
A 3 m wide rectangular channel, 1 m deep, on a slope of 0.001.


<p class="out-label">Results</p>

```text
A = 3 × 1 = 3 m²
P = 3 + 2 × 1 = 5 m
R = A/P = 0.60 m
τ0 = 9810 × 0.60 × 0.001 = 5.89 N/m²
```

</div>

<div class="tcard">

## A full pipe
For a level pipe running full, the pressure drop plays the part of the weight:

<p class="hd-eq">τ₀ = Δp D / (4L)</p>


<p class="out-label">Results</p>

```text
Δp 20 kPa over 100 m of 200 mm pipe: τ0 = 10 N/m²
```

Chezy's and Manning's formulas link τ₀ to velocity: see [uniform and critical flow](/learn/hydraulics/uniform-and-critical-flow/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>A very wide river is 2 m deep on a slope of 0.0004. Estimate the bed shear.</summary>

For a very wide channel R is about equal to the depth.

<p class="out-label">Results</p>

```text
τ0 = 9810 × 2 × 0.0004 = 7.8 N/m²
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Including the water surface in the wetted perimeter.
- Using this simple formula where the depth is changing quickly.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In uniform flow, momentum out minus momentum in is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the weight</button><p class="quiz-why" hidden>The velocity is the same.</p></div>

<div class="quiz-q"><p>The slope doubles at the same depth. The mean shear…</p><button type="button" data-ok>Doubles</button><button type="button">Stays the same</button><p class="quiz-why" hidden>τ₀ is proportional to S.</p></div>

<div class="quiz-q"><p>The wetted perimeter includes…</p><button type="button" data-ok>The bed and wet sides</button><button type="button">The water surface</button><p class="quiz-why" hidden>Only solid walls cause this friction.</p></div>

</div>

<div class="tcard">

## In short
- Uniform flow: weight along the slope = friction.
- τ₀ = γRS.

</div>

</article>
