+++
title = "Flow laws 40: three laws together"
description = "Solve one problem with continuity, Bernoulli and momentum, and review the chapter."
url = "/learn/hydraulics/cm-bernoulli-three-laws-together/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 66
weight = 66
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Now we use all three tools on one problem.

</div>

<div class="tcard">

## The problem
A 100 mm pipe ends in a 40 mm nozzle. The jet leaves at 25 m/s into the air. Find the discharge, the pressure just before the nozzle, and the force on the joint.

<svg class="em-svg" viewBox="0 0 400 130" role="img" aria-label="Nozzle problem solved with three laws" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H170L270 55M20 110H170L270 85"/><path d="M170 22V118" stroke-width="5"/><path d="M272 70H380M368 62L382 70L368 78" stroke="#1c7ed6" stroke-width="4"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="75">point 1</text><text x="300" y="55">point 2</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="WpPiUMjty10" title="Bernoulli's Equation Example Problem: Nozzle" >}}

<p class="flow-cap">Bernoulli&#x27;s Equation Example Problem: Nozzle, by Simple Engineering Snippets on YouTube (2:44)</p>

</div>

<div class="tcard">

## Step 1: continuity

<p class="out-label">Results</p>

```text
Q = A2 V2 = 31.4 L/s
V1 = Q / A1 = 4.0 m/s
```

</div>

<div class="tcard">

## Step 2: Bernoulli
The nozzle is short and smooth, so losses are small. It is level, and p₂ = 0.


<p class="out-label">Results</p>

```text
p1 = ρ(V2² − V1²)/2 = 304.5 kPa
```

In lesson 21 a measured 310 kPa was used. This estimate is close; a real nozzle needs a little more pressure to overcome its small loss.

</div>

<div class="tcard">

## Step 3: momentum

<p class="out-label">Results</p>

```text
F = p1 A1 − ρQ(V2 − V1) = 2392 − 660 = 1732 N
```

</div>

<div class="tcard">

## Who did what
| Law | Gave us |
|---|---|
| continuity | Q and V₁ |
| Bernoulli | p₁ |
| momentum | the force F |

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 75 mm hose ends in a 25 mm nozzle with a jet of 18 m/s. Find p₁ and the force.</summary>


<p class="out-label">Results</p>

```text
V1 = 2.0 m/s,  p1 = 160.0 kPa
F = 565 N
```

</details>

</div>

<div class="tcard">

## The whole chapter in one view
- **Continuity:** what goes in comes out, or is stored.
- **Momentum:** force equals momentum out minus momentum in.
- **Bernoulli:** pressure, speed and height trade, if losses are small.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which law gave the pressure in this problem?</p><button type="button" data-ok>Bernoulli</button><button type="button">Continuity</button><p class="quiz-why" hidden>It links pressure to speed.</p></div>

<div class="quiz-q"><p>Which gave the force?</p><button type="button" data-ok>Momentum</button><button type="button">Bernoulli</button><p class="quiz-why" hidden>Forces belong to momentum.</p></div>

<div class="quiz-q"><p>Which should you usually apply first?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>It gives the velocities the others need.</p></div>

</div>

<div class="tcard">

## In short
- Draw the box, then continuity, Bernoulli and momentum.

</div>

</article>
