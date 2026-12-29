+++
title = "HEC-14 notes 8: the hydraulic jump"
description = "Jump types, sequent depth, length and energy loss, from HEC-14 chapter 6."
url = "/learn/hydraulics/ed-hydraulic-jump/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 74
weight = 74
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **hydraulic jump** is the sudden change from fast shallow flow to slow deep flow. It rolls and churns, and that turbulence turns energy into heat. It is the engine inside most stilling basins.

</div>

<div class="tcard">

## The picture
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Hydraulic jump from depth y1 to depth y2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 125H420"/><path d="M20 105H130Q170 100 200 65Q230 35 290 40H420" stroke="#1c7ed6" stroke-width="3"/><path d="M170 75q20-20 35 0t-20 10M215 60q20-15 35 2" stroke="#1c7ed6"/><path d="M70 105V125M370 40V125" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="78" y="119">y₁, V₁ fast</text><text x="300" y="90">y₂, V₂ slow</text><text x="180" y="142">length L</text></g></svg>

</div>

<div class="tcard">

## Where the equation comes from
Energy is lost inside the jump by an unknown amount, so we cannot use energy. **Momentum** works, because the only forces along a short flat floor are the two pressure forces.

<p class="hd-eq">M = Q² / (gA) + A Ȳ   is the same before and after</p>

Here Ȳ is the depth to the centre of the area. For a rectangle this reduces, with J = y₂/y₁, to J² − 1 = 2 Fr₁² (1 − 1/J), and so:

<p class="hd-eq">y₂ / y₁ = ½ (√(1 + 8 Fr₁²) − 1)</p>

</div>

<div class="tcard">

## Kinds of jump
| Fr₁ | What you see |
|---|---|
| 1 to 1.7 | slight ripple; at 1.7, y₂ is about twice y₁ |
| 1.7 to 2.5 | weak and smooth, loses under 20% of the energy |
| 2.5 to 4.5 | oscillating jet, waves travel downstream |
| 4.5 to 9 | steady and well balanced, loses 45 to 70% |
| above 9 | very effective but rough |

Culvert outlets mostly fall between 1.5 and 4.5, the awkward range.

</div>

<div class="tcard">

## Worked example
A 2.134 m box carries 11.33 m³/s at 5.79 m/s and 0.914 m deep.


<p class="out-label">Results</p>

```text
Fr1 = 1.93   y2 = 2.08 m   V2 = 2.55 m/s
velocity reduced by 56%
head lost = 0.21 m, which is 8% of the incoming energy
```

At this Froude number HEC-14 reads a jump length of about 9 times y₁, roughly 8 m.

</div>

<div class="tcard">

## Other shapes and slopes
For a pipe, the centre depth is K y and the area is C D². HEC-14 tabulates them.

| y/D | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---|---|---|---|---|
| K | 0.413 | 0.419 | 0.432 | 0.462 | 0.500 |
| C | 0.112 | 0.293 | 0.494 | 0.674 | 0.748 |

If y₂ is more than D, the jump length is taken as 7 (y₂ − y₁). On slopes up to about 10%, the weight of the water in the jump can be ignored. On steeper ones it cannot.

</div>

<div class="tcard">

## Common mistakes
- Using the energy equation across the jump.
- Using the rectangular formula for a pipe.
- Forgetting that the jump only forms where the tailwater allows.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which principle gives y₂?</p><button type="button" data-ok>Momentum</button><button type="button">Energy</button><button type="button">Continuity alone</button><p class="quiz-why" hidden>The energy loss is unknown, the forces are known.</p></div>

<div class="quiz-q"><p>A steady, well balanced jump has Fr₁ of about…</p><button type="button" data-ok>4.5 to 9</button><button type="button">1 to 1.7</button><button type="button">Below 1</button><p class="quiz-why" hidden>Below 1 there is no jump at all.</p></div>

<div class="quiz-q"><p>Across the jump the depth…</p><button type="button" data-ok>Increases</button><button type="button">Decreases</button><button type="button">Stays the same</button><p class="quiz-why" hidden>Fast shallow becomes slow deep.</p></div>

</div>

<div class="tcard">

## In short
- Momentum is conserved, energy is not.
- y₂/y₁ = ½(√(1+8Fr²) − 1).
- Fr 4.5 to 9 gives the best jump.

</div>

</article>
