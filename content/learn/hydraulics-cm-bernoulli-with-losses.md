+++
title = "Flow laws 38: energy with head loss"
description = "Add the head loss to Bernoulli's equation for real pipes, with friction and fittings."
url = "/learn/hydraulics/cm-bernoulli-with-losses/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 64
weight = 64
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Real pipes have friction, bends and valves. They turn some energy into heat. We add one term for this loss.

</div>

<div class="tcard">

## The equation
<p class="hd-eq">p₁/γ + V₁²/2g + z₁ = p₂/γ + V₂²/2g + z₂ + h_L</p>

h_L is the **head loss** from point 1 to point 2. It is always positive in the direction of flow.

</div>

<div class="tcard">

## Watch

{{< youtube id="jbSn_LphoDY" title="Head Loss, Bernoullis & Darcy–Weisbach Equation - Fluid Mechanics" >}}

<p class="flow-cap">Head Loss, Bernoullis &amp; Darcy–Weisbach Equation - Fluid Mechanics, by Spoon Feed Me on YouTube (3:32)</p>

</div>

<div class="tcard">

## Two kinds of loss
<p class="hd-eq">friction: h_f = f (L/D) V²/2g</p>
<p class="hd-eq">fittings: h_m = K V²/2g</p>

f is the Darcy friction factor, L the length, D the diameter and K the coefficient of a fitting. More on this in [pipe flow and losses](/learn/hydraulics/pipe-flow-and-losses/).

<svg class="em-svg" viewBox="0 0 420 130" role="img" aria-label="Energy line falling along a pipe" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 100H410M10 120H410"/><path d="M10 20H410" stroke-dasharray="6 5"/><path d="M10 20L410 65" stroke="#e8590c"/><path d="M395 20V63"/><g stroke="none" fill="currentColor" font-size="14"><text x="370" y="50">h_L</text><text x="30" y="55">energy line falls</text></g></svg>

</div>

<div class="tcard">

## Worked example
A tank supplies 100 m of 150 mm pipe that ends in open air. The water surface is 8 m above the outlet. f = 0.02 and the fittings add K = 1.5.


<p class="out-label">Results</p>

```text
H = V²/2g × (1 + f L/D + K)
bracket = 1 + 13.33 + 1.5 = 15.83
V = 3.15 m/s
Q = 55.6 L/s
without losses V would be 12.53 m/s
```

The losses make a very large difference.

</div>

<div class="tcard">

## Try it yourself

<details><summary>Find the friction loss in 200 m of 200 mm pipe at 1.5 m/s with f = 0.02.</summary>


<p class="out-label">Results</p>

```text
h_f = 0.02 × (200/0.2) × 1.5²/19.62 = 2.29 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Putting h_L on the upstream side.
- Forgetting the 1 for the velocity head leaving the pipe.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>h_L goes on…</p><button type="button" data-ok>The downstream side</button><button type="button">The upstream side</button><p class="quiz-why" hidden>Energy at 1 equals energy at 2 plus what was lost.</p></div>

<div class="quiz-q"><p>The velocity doubles. The loss becomes about…</p><button type="button" data-ok>4 times</button><button type="button">2 times</button><p class="quiz-why" hidden>Losses go with V².</p></div>

<div class="quiz-q"><p>A longer pipe gives…</p><button type="button" data-ok>More friction loss</button><button type="button">Less friction loss</button><p class="quiz-why" hidden>h_f grows with L.</p></div>

</div>

<div class="tcard">

## In short
- Real flow: add h_L.
- Friction and fittings both go with V²/2g.

</div>

</article>
