+++
title = "Flow laws 18: inclined plate"
description = "A jet on a sloping plate: the normal force and how the discharge splits."
url = "/learn/hydraulics/cm-jet-on-an-inclined-plate/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 44
weight = 44
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

On a smooth plate the water can push only **at right angles** to it (friction neglected). With θ the angle between the jet and the plate:

<p class="hd-eq">F_n = ρ Q V sin θ</p>

</div>

<div class="tcard">

## How the flow divides
No force acts along the plate, so momentum along it is unchanged. Using that with continuity (Q = Q₁ + Q₂):

<p class="hd-eq">Q₁ = Q (1 + cos θ)/2,  Q₂ = Q (1 − cos θ)/2</p>

This assumes the water leaves along the plate at the jet speed V.

</div>

<div class="tcard">

## Worked example
Q = 40 L/s, V = 15 m/s, θ = 60°.


<p class="out-label">Results</p>

```text
normal force = 520 N
part along the jet direction = 450 N
Q1 = 30 L/s,  Q2 = 10 L/s
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>At θ = 90° the flow splits…</p><button type="button" data-ok>Equally</button><button type="button">All one way</button><p class="quiz-why" hidden>cos 90° = 0.</p></div>

<div class="quiz-q"><p>A smooth plate gives a force…</p><button type="button" data-ok>Only normal to its surface</button><button type="button">Along the jet</button><p class="quiz-why" hidden>Without friction it cannot push along itself.</p></div>

</div>

</article>
