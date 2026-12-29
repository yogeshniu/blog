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

Momentum flux is ρ∫u² dA. Because u is squared, using the mean velocity gives too little.

<p class="hd-eq">β = ∫ u² dA / (V² A), and momentum flux = β ρ Q V</p>

β is 1 only for a perfectly even profile, and larger otherwise.

</div>

<div class="tcard">

## Typical values
| Flow | β |
|---|---|
| laminar flow in a round pipe | 4/3 |
| turbulent flow in a pipe | about 1.01 to 1.05 |
| natural channels with flood plains | can be much larger |

</div>

<div class="tcard">

## Worked example
Half the area flows at 1 m/s and half at 3 m/s.


<p class="out-label">Results</p>

```text
V = 2 m/s
β = (½·1² + ½·3²)/V² = 1.25
Using β = 1 would miss 20 % of the momentum flux
```

In turbulent pipe and channel problems β is usually taken as 1. Say so when you do.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>β can be less than 1?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>The mean of squares is never below the square of the mean.</p></div>

<div class="quiz-q"><p>Which flow needs β most?</p><button type="button" data-ok>A very uneven profile</button><button type="button">An even jet from a nozzle</button><p class="quiz-why" hidden>A good nozzle gives a nearly flat profile.</p></div>

</div>

</article>
