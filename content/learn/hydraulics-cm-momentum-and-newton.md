+++
title = "Flow laws 13: the momentum equation"
description = "Newton's second law for flowing water, written for one inlet and one outlet."
url = "/learn/hydraulics/cm-momentum-and-newton/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 39
weight = 39
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Newton's second law says force changes motion. For flowing water, we count how much motion passes in and out of our box each second.

</div>

<div class="tcard">

## What is momentum?
Momentum is mass × velocity. A heavy, fast thing is hard to stop.

For flowing water, ρQ kilograms pass each second. Each second they carry momentum ρQ × V. Its unit is newtons.

</div>

<div class="tcard">

## Watch

{{< youtube id="l4xjqsldi7U" title="Momentum Equation" >}}

<p class="flow-cap">Momentum Equation, by TutorialsPoint on YouTube (1:33)</p>

</div>

<div class="tcard">

## The equation
For steady flow with one inlet and one outlet:

<p class="hd-eq">Σ F = ρ Q (β₂ V₂ − β₁ V₁)</p>

Σ F means all forces on the water added together. Usually we take β = 1.

</div>

<div class="tcard">

## Velocity has direction
This equation is a **vector** equation. A change of speed needs a force. A change of **direction** also needs a force, even if the speed is the same. So we write one equation for x and one for y.

</div>

<div class="tcard">

## Action and reaction
The equation gives the force **on the water**. The water pushes back on the pipe or plate with an equal force in the opposite direction.

<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="A jet turned back by a cup shaped vane" fill="none" stroke="currentColor" stroke-width="2"><path d="M270 20C340 25 340 125 270 130" stroke-width="7"/><path d="M40 75H310M300 67C330 50 310 34 270 34H180M300 83C330 100 310 116 270 116H180" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="50" y="65">in: +V</text><text x="185" y="25">out: −V</text><text x="185" y="142">out: −V</text></g></svg>

</div>

<div class="tcard">

## Worked example
A jet of 0.05 m³/s at 20 m/s is turned completely back.


<p class="out-label">Results</p>

```text
ρQ = 1000 × 0.05 = 50 kg/s
velocity change in x = −20 − (+20) = −40 m/s
force on the water = 50 × (−40) = -2000 N
force on the vane = +2000 N
```

</div>

<div class="tcard">

## Compare: stopping or turning back
Stopping the jet needs ρQV. Sending it back needs 2ρQV, because you first stop it and then push it the other way.

</div>

<div class="tcard">

## Try it yourself

<details><summary>Water at 100 L/s speeds up from 2 m/s to 9 m/s in a straight fitting. What total force acts on the water?</summary>


<p class="out-label">Results</p>

```text
ΣF = 1000 × 0.1 × (9 − 2) = 700 N, in the flow direction
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Writing in minus out.
- Thinking no force is needed when speed stays the same but direction changes.
- Giving the force on the water when the question asks for the force on the structure.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Water keeps the same speed but turns a corner. Is a force needed?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>Direction is part of velocity.</p></div>

<div class="quiz-q"><p>ρQV is measured in…</p><button type="button" data-ok>Newtons</button><button type="button">Joules</button><p class="quiz-why" hidden>It is momentum per second.</p></div>

<div class="quiz-q"><p>The equation Σ F = ρQ(V₂ − V₁) gives the force on…</p><button type="button" data-ok>The water</button><button type="button">The pipe</button><p class="quiz-why" hidden>Reverse it to get the force on the pipe.</p></div>

</div>

<div class="tcard">

## In short
- Force = momentum out − momentum in.
- Work in x and y separately.

</div>

</article>
