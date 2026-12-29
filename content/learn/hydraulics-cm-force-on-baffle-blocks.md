+++
title = "Flow laws 28: baffle blocks"
description = "The force on blocks or a sill in a basin, and why they let the jump form with less tailwater."
url = "/learn/hydraulics/cm-force-on-baffle-blocks/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 54
weight = 54
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Baffle blocks** are concrete teeth on the floor of a stilling basin. The water hits them, and they push back.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="A jump over baffle blocks" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 135H410"/><path d="M180 135V108H205V135M230 135V108H255V135" stroke-width="4"/><path d="M10 112H130C175 110 190 60 250 60H410" stroke="#1c7ed6"/><g stroke="none" fill="currentColor" font-size="14"><text x="30" y="100">y₁</text><text x="340" y="50">y₂</text><text x="185" y="100">blocks</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="MGKAGDVCQZc" title="What is Stilling Basin - Type I (Explained)" >}}

<p class="flow-cap">What is Stilling Basin - Type I (Explained), by Engineering Breakdown on YouTube (0:46)</p>

</div>

<div class="tcard">

## The idea
The blocks add a force against the flow. So the specific force after the jump is smaller than before:

<p class="hd-eq">F = γ (M₁ − M₂),  per metre width</p>

</div>

<div class="tcard">

## Worked example
y₁ = 0.5 m and q = 3 m²/s. With blocks, the depth after the jump is measured as 1.5 m.


<p class="out-label">Results</p>

```text
M1 = 1.960 m²
M2 = 1.737 m²
force on the blocks = 9810 × (M1 − M2) = 2.19 kN per metre
```

</div>

<div class="tcard">

## What the blocks achieve
Without blocks, lesson 27 showed the jump needs about 1.68 m of depth. With them, 1.5 m is enough. So the basin needs **less tailwater**, and can often be shorter.

</div>

<div class="tcard">

## A caution
In very fast flow, low pressure behind the blocks can cause **cavitation**, which eats concrete. Floating trees and boulders can break them. Design guides limit where blocks are used.

</div>

<div class="tcard">

## Try it yourself

<details><summary>y₁ = 0.4 m, q = 2.5 m²/s, measured y₂ = 1.4 m. Find the force per metre.</summary>


<p class="out-label">Results</p>

```text
M1 = 1.673, M2 = 1.435
force = 2.33 kN per metre
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the free jump formula when blocks are present. It no longer holds.
- Forgetting that the result is per metre of basin width.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Blocks make the needed tailwater depth…</p><button type="button" data-ok>Smaller</button><button type="button">Larger</button><p class="quiz-why" hidden>They supply part of the resisting force.</p></div>

<div class="quiz-q"><p>If M₁ = M₂, the outside force is…</p><button type="button" data-ok>Zero</button><button type="button">Very large</button><p class="quiz-why" hidden>That is the free jump.</p></div>

<div class="quiz-q"><p>A danger for blocks in very fast flow is…</p><button type="button" data-ok>Cavitation</button><button type="button">Evaporation from the river</button><p class="quiz-why" hidden>Low pressure damages concrete.</p></div>

</div>

<div class="tcard">

## In short
- F = γ(M₁ − M₂).
- Blocks help the jump but must survive the flow.

</div>

</article>
