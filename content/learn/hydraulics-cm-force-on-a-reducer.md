+++
title = "Flow laws 22: force on a reducer"
description = "The axial force on a pipe reducer from pressure at both ends and the change in momentum."
url = "/learn/hydraulics/cm-force-on-a-reducer/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 48
weight = 48
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **reducer** joins a large pipe to a smaller one. Unlike a nozzle, water is under pressure on **both** sides.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="Reducer with pressure on both ends" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 25H140L260 50H400M20 125H140L260 100H400"/><path d="M50 75H130M118 67L132 75L118 83M370 75H290M302 67L288 75L302 83" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="65">p₁A₁</text><text x="310" y="68">p₂A₂</text></g></svg>

</div>

<div class="tcard">

## Step by step
- Forwards on the water: p₁A₁.
- Backwards on the water: p₂A₂, and the reducer's push F.
- Momentum gain: ρQ(V₂ − V₁).

<p class="hd-eq">F = p₁A₁ − p₂A₂ − ρQ (V₂ − V₁)</p>

F is the force of the water on the reducer, downstream.

</div>

<div class="tcard">

## Worked example
A reducer from 600 mm to 400 mm carries 0.8 m³/s. Measured pressures are 200 kPa upstream and 182 kPa downstream.


<p class="out-label">Results</p>

```text
V1 = 2.83 m/s,  V2 = 6.37 m/s
p1A1 = 56.5 kN,  p2A2 = 22.9 kN
momentum term = 2.8 kN
force on the reducer = 30.8 kN, downstream
```

</div>

<div class="tcard">

## The pipe under test with no flow
When the line is full but the valve is closed, V = 0 and p₁ = p₂. A force still acts because the two areas differ.


<p class="out-label">Results</p>

```text
F = p (A1 − A2) = 31.4 kN
```

This is why the no-flow test case is often the one that governs.

The fitting must be held for this force: see [thrust at a reducer](/learn/design/thrust-at-a-reducer/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>A reducer from 250 mm to 150 mm has the same conditions: Q = 90 L/s, p₁ = 300 kPa, p₂ = 287 kPa. Find the force.</summary>


<p class="out-label">Results</p>

```text
F = 14.73 − 5.07 − 0.29 = 9.36 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using one area for both pressures.
- Ignoring the no-flow test case.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>With no flow but the same pressure, is there a force?</p><button type="button" data-ok>Yes, because the areas differ</button><button type="button">No</button><p class="quiz-why" hidden>p(A₁ − A₂) remains.</p></div>

<div class="quiz-q"><p>The momentum term here…</p><button type="button" data-ok>Reduces the downstream force</button><button type="button">Increases it</button><p class="quiz-why" hidden>Speeding the water up uses some of the push.</p></div>

<div class="quiz-q"><p>Which pressure pushes against the flow?</p><button type="button" data-ok>p₂ at the outlet face</button><button type="button">p₁ at the inlet face</button><p class="quiz-why" hidden>Pressure pushes into the box from each end.</p></div>

</div>

<div class="tcard">

## In short
- F = p₁A₁ − p₂A₂ − ρQ(V₂ − V₁).
- A force exists even when no water is moving.

</div>

</article>
