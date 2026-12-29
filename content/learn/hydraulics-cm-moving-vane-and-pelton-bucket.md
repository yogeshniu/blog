+++
title = "Flow laws 20: moving vanes"
description = "Relative velocity, the work done on moving buckets and why the best bucket speed is half the jet speed."
url = "/learn/hydraulics/cm-moving-vane-and-pelton-bucket/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 46
weight = 46
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

When the vane moves away at speed u, what matters is the **relative velocity** V − u.

</div>

<div class="tcard">

## A series of buckets
On a wheel, one bucket after another takes the jet, so the whole flow Q does work:

<p class="hd-eq">F = ρ Q (V − u)(1 − cos θ)</p>
<p class="hd-eq">power P = F u</p>

θ is the angle through which the relative jet is turned.

</div>

<div class="tcard">

## Worked example
Q = 0.5 m³/s, V = 60 m/s, θ = 165°.


<p class="out-label">Results</p>

```text
u = 15 m/s: F =  44.2 kN, P =  663 kW, efficiency = 0.74
u = 30 m/s: F =  29.5 kN, P =  885 kW, efficiency = 0.98
u = 45 m/s: F =  14.7 kN, P =  663 kW, efficiency = 0.74
```

The ideal efficiency is highest at **u = V/2**. A real Pelton wheel runs a little below that, and friction lowers the figures.

See also [sizing a Pelton wheel](/learn/design/sizing-a-pelton-wheel/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>If u = V, the force is…</p><button type="button" data-ok>Zero</button><button type="button">Maximum</button><p class="quiz-why" hidden>The water never catches the bucket.</p></div>

<div class="quiz-q"><p>Why is the bucket turned by about 165° and not 180°?</p><button type="button" data-ok>So the leaving water clears the next bucket</button><button type="button">To increase friction</button><p class="quiz-why" hidden>Little is lost by stopping short of 180°.</p></div>

</div>

</article>
