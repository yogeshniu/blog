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

A force is needed to change momentum, either its size or its **direction**. For steady flow with one inlet and one outlet:

<p class="hd-eq">Σ F = ρ Q (β₂ V₂ − β₁ V₁)</p>

It is a **vector** equation: write it separately for x and for y.

</div>

<div class="tcard">

## Momentum flux
ρQV has the unit of force: (kg/m³)(m³/s)(m/s) = kg·m/s² = N.

</div>

<div class="tcard">

## Worked example
A jet of 0.05 m³/s at 20 m/s is turned back completely (180°).


<p class="out-label">Results</p>

```text
momentum flux ρQV = 1000 N
change in x-velocity = −20 − (+20) = −40 m/s
force on the water = -2000 N, so the vane feels +2000 N
```

</div>

<div class="tcard">

## Action and reaction
The equation gives the force **on the water**. The force on the structure is equal and opposite.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Water keeps the same speed but turns a corner. Is a force needed?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>Direction is part of velocity.</p></div>

<div class="quiz-q"><p>ρQV is measured in…</p><button type="button" data-ok>Newtons</button><button type="button">Joules</button><p class="quiz-why" hidden>It is a rate of momentum.</p></div>

</div>

</article>
