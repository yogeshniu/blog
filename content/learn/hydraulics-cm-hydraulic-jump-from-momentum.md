+++
title = "Flow laws 27: the hydraulic jump"
description = "Deriving the conjugate depths of a jump from continuity and momentum."
url = "/learn/hydraulics/cm-hydraulic-jump-from-momentum/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 53
weight = 53
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Turn on a kitchen tap. In the sink the water spreads thin and fast, then suddenly rises in a ring. That step is a **hydraulic jump**.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="A hydraulic jump from shallow fast flow to deep slow flow" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 135H410"/><path d="M10 110H150C190 108 200 45 260 45H410" stroke="#1c7ed6"/><path d="M180 90Q205 70 215 90Q195 100 205 75" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="100">y₁, fast</text><text x="320" y="35">y₂, slow</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="7tjf8HWiR3Y" title="What is a Hydraulic Jump?" >}}

<p class="flow-cap">What is a Hydraulic Jump?, by Practical Engineering on YouTube (8:43)</p>

</div>

<div class="tcard">

## Why momentum
A jump loses much energy in its rolling water, and we do not know how much in advance. But the force balance is simple: on a level bed, with little friction, M₁ = M₂.

</div>

<div class="tcard">

## The derivation
<p class="hd-eq">q²/(g y₁) + y₁²/2 = q²/(g y₂) + y₂²/2</p>

Collect terms and divide by (y₂ − y₁):

<p class="hd-eq">q²/g = y₁ y₂ (y₁ + y₂)/2</p>

Using Fr₁ = V₁/√(g y₁):

<p class="hd-eq">y₂/y₁ = ½ (√(1 + 8 Fr₁²) − 1)</p>

**Fr** is the Froude number. Fr > 1 means fast, shallow flow.

</div>

<div class="tcard">

## Worked example
y₁ = 0.5 m and q = 3 m²/s.


<p class="out-label">Results</p>

```text
V1 = 6.0 m/s,  Fr1 = 2.71
y2 = 1.682 m,  V2 = 1.78 m/s
check: M1 = 1.960,  M2 = 1.960
```

The two M values agree, so the answer is correct.

</div>

<div class="tcard">

## Where jumps are used
Below spillways and gates, a jump is made on purpose in a **stilling basin**, to destroy energy before the water reaches the soft river bed. More on [types of jump](/learn/hydraulics/hydraulic-jump-rapidly-varied-flow/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>y₁ = 0.3 m and V₁ = 7 m/s. Find Fr₁ and y₂.</summary>


<p class="out-label">Results</p>

```text
Fr1 = 4.08
y2 = 1.59 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the formula when Fr₁ is below 1. No jump forms then.
- Using it on a steep slope, where weight also matters.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A jump forms only if Fr₁ is…</p><button type="button" data-ok>Greater than 1</button><button type="button">Less than 1</button><p class="quiz-why" hidden>The approaching flow must be fast.</p></div>

<div class="quiz-q"><p>Why not use an energy equation across a jump?</p><button type="button" data-ok>The energy loss is not known beforehand</button><button type="button">Energy does not exist there</button><p class="quiz-why" hidden>Momentum does not need it.</p></div>

<div class="quiz-q"><p>After a jump the water is…</p><button type="button" data-ok>Deeper and slower</button><button type="button">Shallower and faster</button><p class="quiz-why" hidden>Continuity: same q, bigger depth.</p></div>

</div>

<div class="tcard">

## In short
- M₁ = M₂ gives the second depth.
- A jump turns fast shallow flow into slow deep flow.

</div>

</article>
