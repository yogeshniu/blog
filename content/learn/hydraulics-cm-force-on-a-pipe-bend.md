+++
title = "Flow laws 23: force on a bend"
description = "The thrust on a horizontal bend, resolved into two components."
url = "/learn/hydraulics/cm-force-on-a-pipe-bend/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 49
weight = 49
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A bend turns the flow, so there is a force even if the size does not change. For a horizontal bend turning through θ:

<p class="hd-eq">F_x = p₁A₁ − p₂A₂ cos θ + ρQ(V₁ − V₂ cos θ)</p>
<p class="hd-eq">F_y = (p₂A₂ + ρQV₂) sin θ, towards the outside of the bend</p>

</div>

<div class="tcard">

## Worked example
A 500 mm bend turns through 45°. Q = 0.6 m³/s, pressure 250 kPa on both sides.


<p class="out-label">Results</p>

```text
V = 3.06 m/s
pA + ρQV = 50.9 kN at each end
Fx = 14.9 kN,  Fy = 36.0 kN
resultant = 39.0 kN
```

For equal ends the resultant is **2 (pA + ρQV) sin(θ/2)**, along the bisector of the bend.

The thrust block or anchor must resist it: see [anchor block at a penstock bend](/learn/design/anchor-block-at-a-penstock-bend/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is usually larger in a water supply bend?</p><button type="button" data-ok>The pressure term</button><button type="button">The momentum term</button><p class="quiz-why" hidden>Pressures are large and velocities modest.</p></div>

<div class="quiz-q"><p>The resultant points…</p><button type="button" data-ok>Towards the outside of the bend</button><button type="button">Towards the inside</button><p class="quiz-why" hidden>The water tries to carry straight on.</p></div>

</div>

</article>
