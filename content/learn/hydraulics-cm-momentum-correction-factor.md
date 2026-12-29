+++
title = "Flow laws 5: correction factor β"
description = "Using the mean velocity in the momentum equation needs a factor β when the velocity is uneven."
url = "/learn/hydraulics/cm-momentum-correction-factor/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 31
weight = 31
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In lesson 2 we replaced many velocities with one mean velocity V. For discharge this is exact. For momentum it is not, and we need a small correction.

</div>

<div class="tcard">

## Why a correction is needed
The momentum passing each second is mass per second × velocity. Mass per second itself grows with velocity. So momentum depends on velocity **squared**:

<p class="hd-eq">momentum per second = ρ ∫ u² dA</p>

u is the velocity at each point. The average of the squares is bigger than the square of the average. So ρQV is a little too small.

</div>

<div class="tcard">

## Watch

{{< youtube id="yOyeXZWL-SM" title="3.18.2 Momentum correction factor - ME404 -" >}}

<p class="flow-cap">3.18.2 Momentum correction factor - ME404 -, by RGPV Official on YouTube (3:58)</p>

</div>

<div class="tcard">

## The factor β
<p class="hd-eq">β = (∫ u² dA) / (V² A),  and momentum per second = β ρ Q V</p>

- β = 1 when every point has the same velocity.
- β is greater than 1 when the velocity is uneven.

| Flow | β |
|---|---|
| laminar flow in a round pipe | 4/3 |
| turbulent flow in a pipe | about 1.01 to 1.05 |
| river with flood plains | can be much larger |

</div>

<div class="tcard">

## Worked example
Half of a section flows at 1 m/s and half at 3 m/s.


<p class="out-label">Results</p>

```text
mean velocity V = 2 m/s
average of squares = 0.5×1² + 0.5×3² = 5
β = 5 / 2² = 1.25
with β = 1 we would miss 20 % of the momentum
```

</div>

<div class="tcard">

## When can we take β = 1?
In most pipe and channel problems the flow is turbulent and the profile is flat. Then β is close to 1 and we use 1. Write down that you did so.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A third of a section has u = 0 (dead water) and the rest has u = 3 m/s. Find V and β.</summary>


<p class="out-label">Results</p>

```text
V = 2.0 m/s
β = 1.50
```
Dead water makes β large.

</details>

</div>

<div class="tcard">

## Common mistakes
- Thinking β can be below 1. It cannot.
- Forgetting β in a very uneven flow, such as just after a sharp bend.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Can β be less than 1?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>The average of squares is never below the square of the average.</p></div>

<div class="quiz-q"><p>Which flow needs β most?</p><button type="button" data-ok>A very uneven profile</button><button type="button">A smooth jet from a nozzle</button><p class="quiz-why" hidden>A good nozzle gives an almost flat profile.</p></div>

<div class="quiz-q"><p>For a perfectly even profile β is…</p><button type="button" data-ok>1</button><button type="button">0</button><p class="quiz-why" hidden>No correction is needed.</p></div>

</div>

<div class="tcard">

## In short
- Momentum depends on velocity squared, so uneven flow needs β.
- In normal turbulent flow β is nearly 1.

</div>

</article>
