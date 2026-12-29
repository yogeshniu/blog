+++
title = "Flow laws 18: inclined plate"
description = "A jet on a sloping plate: the normal force and how the discharge splits."
url = "/learn/hydraulics/cm-jet-on-an-inclined-plate/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 44
weight = 44
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Now tilt the plate. Let θ be the angle between the jet and the plate. θ = 90° is the case of lesson 17.

</div>

<div class="tcard">

## The key idea
A smooth plate can only push **at right angles** to its surface. It cannot drag the water along. So we choose our axes along the plate and across it.

<svg class="em-svg" viewBox="0 0 400 190" role="img" aria-label="A jet striking a sloping plate and splitting into two unequal streams" fill="none" stroke="currentColor" stroke-width="2"><path d="M150 175L330 25" stroke-width="6"/><path d="M20 100H225" stroke="#1c7ed6" stroke-width="7"/><path d="M225 100L305 33" stroke="#1c7ed6" stroke-width="5"/><path d="M225 100L180 138" stroke="#1c7ed6" stroke-width="2"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="85">Q, V</text><text x="315" y="55">Q₁</text><text x="135" y="145">Q₂</text><text x="245" y="115">θ</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="b7oBHRGr9eY" title="Force Exerted by a Jet on a Stationary Flat Inclined Plate" >}}

<p class="flow-cap">Force Exerted by a Jet on a Stationary Flat Inclined Plate, by TutorialsPoint on YouTube (4:03)</p>

</div>

<div class="tcard">

## Across the plate
The jet has a velocity V sin θ towards the plate. After striking, none is left in that direction.

<p class="hd-eq">F_n = ρ Q V sin θ</p>

</div>

<div class="tcard">

## Along the plate
No force acts along the plate, so momentum along it does not change. The water leaves at speed V (friction neglected):

<p class="hd-eq">ρ Q V cos θ = ρ Q₁ V − ρ Q₂ V</p>

With continuity, Q = Q₁ + Q₂. Solving the two:

<p class="hd-eq">Q₁ = Q (1 + cos θ)/2,  Q₂ = Q (1 − cos θ)/2</p>

This is a neat example of both laws working together.

</div>

<div class="tcard">

## Worked example
Q = 40 L/s, V = 15 m/s, θ = 60°.


<p class="out-label">Results</p>

```text
normal force Fn = 520 N
part along the jet, Fn sin θ = 450 N
part across the jet, Fn cos θ = 260 N
Q1 = 30 L/s,  Q2 = 10 L/s
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>At θ = 30°, what share of the water goes each way?</summary>


<p class="out-label">Results</p>

```text
forward along the plate: 93 %
backward: 7 %
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the angle between the jet and the **normal** in place of the angle with the plate.
- Saying the force is along the jet. It is normal to the plate.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>At θ = 90° the flow splits…</p><button type="button" data-ok>Equally</button><button type="button">All one way</button><p class="quiz-why" hidden>cos 90° = 0.</p></div>

<div class="quiz-q"><p>A smooth plate gives a force…</p><button type="button" data-ok>Only at right angles to its surface</button><button type="button">Along the jet</button><p class="quiz-why" hidden>Without friction it cannot push along itself.</p></div>

<div class="quiz-q"><p>As θ becomes very small, most water goes…</p><button type="button" data-ok>Forward along the plate</button><button type="button">Backward</button><p class="quiz-why" hidden>The jet just glides on.</p></div>

</div>

<div class="tcard">

## In short
- F_n = ρQV sin θ.
- The flow splits unequally, more going forward.

</div>

</article>
