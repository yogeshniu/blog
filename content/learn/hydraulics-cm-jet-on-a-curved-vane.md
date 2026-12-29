+++
title = "Flow laws 19: curved vane"
description = "A jet turned smoothly through an angle: the two components of the force."
url = "/learn/hydraulics/cm-jet-on-a-curved-vane/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 45
weight = 45
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **vane** is a curved surface that turns a jet smoothly. Turbine blades work this way.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 400 180" role="img" aria-label="A jet turned upwards and back by a curved vane" fill="none" stroke="currentColor" stroke-width="2"><path d="M200 150Q300 150 290 40" stroke-width="6"/><path d="M30 136H200Q285 136 276 40" stroke="#1c7ed6" stroke-width="4"/><path d="M266 55L276 37L287 55" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="50" y="125">jet in</text><text x="200" y="35">jet out</text><text x="310" y="110">vane</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="RwzeXVqM1ZM" title="Momentum Equation - Impact Of Jet On Curved Vane" >}}

<p class="flow-cap">Momentum Equation - Impact Of Jet On Curved Vane, by SOSEngSolutions on YouTube (1:20)</p>

</div>

<div class="tcard">

## Step by step
The water enters along x at V. It leaves at the same speed V (smooth vane), turned by θ. So the outlet parts are V cos θ and V sin θ.

In x: force on water = ρQ(V cos θ − V). In y: force on water = ρQ(V sin θ − 0).

Reverse both to get the force on the vane:

<p class="hd-eq">F_x = ρQV (1 − cos θ),  F_y = ρQV sin θ (opposite to the turn)</p>

</div>

<div class="tcard">

## Worked example
Q = 30 L/s, V = 25 m/s, θ = 120°.


<p class="out-label">Results</p>

```text
ρQV = 750 N
Fx = 750 × (1 + 0.5) = 1125 N
Fy = 750 × 0.866 = 650 N
total = 1299 N at 30° to the jet
```

</div>

<div class="tcard">

## How the angle changes the force

<p class="out-label">Results</p>

```text
θ =  30°: Fx =    100 N
θ =  60°: Fx =    375 N
θ =  90°: Fx =    750 N
θ = 120°: Fx =   1125 N
θ = 150°: Fx =   1400 N
θ = 180°: Fx =   1500 N
```

The push along the jet grows with the angle and is greatest at 180°.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 90° vane takes 0.02 m³/s at 18 m/s. Find Fx, Fy and the total.</summary>


<p class="out-label">Results</p>

```text
Fx = 360 N, Fy = 360 N, total = 509 N at 45°
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using θ as the angle left between the two jets. θ is how much the jet **turns**.
- Forgetting the y force, which also loads the support.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For a flat plate at right angles, the jet turns through…</p><button type="button" data-ok>90°</button><button type="button">180°</button><p class="quiz-why" hidden>Then F_x = ρQV, as in lesson 17.</p></div>

<div class="quiz-q"><p>The largest F_x for a given jet is at…</p><button type="button" data-ok>180°</button><button type="button">90°</button><p class="quiz-why" hidden>The jet is sent straight back.</p></div>

<div class="quiz-q"><p>On a smooth vane the water leaves with…</p><button type="button" data-ok>Nearly the same speed</button><button type="button">Zero speed</button><p class="quiz-why" hidden>Only its direction changes.</p></div>

</div>

<div class="tcard">

## In short
- F_x = ρQV(1 − cos θ), F_y = ρQV sin θ.
- Bigger turn, bigger push.

</div>

</article>
