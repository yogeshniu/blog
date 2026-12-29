+++
title = "Flow laws 6: continuity in a pipe"
description = "Q = A1 V1 = A2 V2 for steady incompressible flow, with a contraction worked through."
url = "/learn/hydraulics/cm-continuity-in-a-pipe/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 32
weight = 32
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A pipe is full of water and the flow is steady. Water cannot pile up inside, and it is hard to squeeze. So the same volume must pass every section each second.

</div>

<div class="tcard">

## The equation
<p class="hd-eq">Q = A₁ V₁ = A₂ V₂</p>

Water is treated as **incompressible**: its density stays the same.

<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="Pipe narrowing from a large section 1 to a small section 2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 20H150L250 50H400M20 130H150L250 100H400"/><path d="M60 75H105M95 68L108 75L95 82" stroke="#1c7ed6" stroke-width="3"/><path d="M280 75H380M368 68L382 75L368 82" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="65">V₁, A₁</text><text x="300" y="68">V₂, A₂</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="2Px0_fyDVq0" title="The Continuity Equation 3d animation fluid" >}}

<p class="flow-cap">The Continuity Equation 3d animation fluid, by NiLTime on YouTube (1:58)</p>

</div>

<div class="tcard">

## Where it comes from
Draw the box from section 1 to section 2. Mass in each second is ρA₁V₁. Mass out each second is ρA₂V₂. Nothing is stored. So the two are equal, and ρ cancels.

</div>

<div class="tcard">

## A very useful short cut
For round pipes the area goes with diameter squared:

<p class="hd-eq">V₂ = V₁ × (D₁ / D₂)²</p>

Half the diameter means four times the velocity.

</div>

<div class="tcard">

## Worked example
A pipe narrows from 400 mm to 200 mm. The velocity in the large pipe is 1.2 m/s.


<p class="out-label">Results</p>

```text
A1 = 0.1257 m²,  A2 = 0.0314 m²
Q = A1 × V1 = 0.1508 m³/s
V2 = Q / A2 = 4.80 m/s
```

</div>

<div class="tcard">

## A second example: choosing a size
You want to carry 80 L/s without the velocity going above 2 m/s. What is the smallest diameter?


<p class="out-label">Results</p>

```text
area needed = Q / V = 0.040 m²
D = √(4A/π) = 226 mm
```

In practice you would pick the next larger standard pipe.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A hose of 20 mm diameter carries water at 1.5 m/s into a nozzle of 8 mm. How fast is the jet?</summary>


<p class="out-label">Results</p>

```text
V2 = 1.5 × (20/8)² = 9.4 m/s
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using (D₁/D₂) instead of (D₁/D₂)².
- Thinking a pump is needed to make water go faster in a narrow part. Continuity alone requires it.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The diameter falls to one third. The velocity becomes…</p><button type="button">3 times</button><button type="button" data-ok>9 times</button><p class="quiz-why" hidden>It follows the area.</p></div>

<div class="quiz-q"><p>Why does water speed up in a narrow part?</p><button type="button" data-ok>The same volume must pass a smaller area</button><button type="button">The water is compressed</button><p class="quiz-why" hidden>Water hardly compresses at all.</p></div>

<div class="quiz-q"><p>Which stays the same along a pipe with no branches?</p><button type="button" data-ok>Discharge</button><button type="button">Velocity</button><p class="quiz-why" hidden>Velocity changes with area.</p></div>

</div>

<div class="tcard">

## In short
- A₁V₁ = A₂V₂.
- Small pipe, fast water.

</div>

</article>
