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

A vane that stands still takes force but does no useful work. To get **power**, the vane must move. This is how a Pelton turbine makes electricity.

</div>

<div class="tcard">

## Relative velocity
Run alongside a friend and they seem slow. In the same way, a bucket moving at u is hit by water at only:

<p class="hd-eq">relative velocity = V − u</p>

</div>

<div class="tcard">

## Watch

{{< youtube id="7f5yd7g8MWg" title="Voith: Functioning of Pelton turbines (EN)" >}}

<p class="flow-cap">Voith: Functioning of Pelton turbines (EN), by Voith Group on YouTube (2:53)</p>

</div>

<div class="tcard">

## A wheel full of buckets
One bucket after another takes the jet, so the whole flow Q does work:

<p class="hd-eq">F = ρQ (V − u)(1 − cos θ)</p>
<p class="hd-eq">power P = F × u</p>

θ is the angle through which the water is turned, as seen from the bucket.

<svg class="em-svg" viewBox="0 0 420 160" role="img" aria-label="A jet entering a Pelton bucket and leaving on both sides" fill="none" stroke="currentColor" stroke-width="2"><path d="M230 20C320 20 320 70 260 80C320 90 320 140 230 140" stroke-width="6"/><path d="M30 80H260M260 74C310 60 290 38 215 36M260 86C310 100 290 122 215 124" stroke="#1c7ed6" stroke-width="3"/><path d="M330 80H390M378 72L392 80L378 88" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="68">jet, V</text><text x="340" y="62">u</text></g></svg>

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

Efficiency compares the power taken with the power in the jet, ½ρQV².

</div>

<div class="tcard">

## Why u = V/2 is best
The power is proportional to u(V − u). If u = 0 there is no motion, so no power. If u = V the water never catches the bucket, so no force. The product is largest halfway: **u = V/2**. Real wheels run a little slower than this, and friction lowers the figures.

See also [sizing a Pelton wheel](/learn/design/sizing-a-pelton-wheel/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>A jet of 0.2 m³/s at 80 m/s drives buckets at 38 m/s, θ = 165°. Find the force and power.</summary>


<p class="out-label">Results</p>

```text
F = 16.5 kN
P = F × u = 628 kW
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using V in place of V − u.
- Using A(V − u) for the flow on a whole wheel. The wheel takes all of Q.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>If u = V, the force is…</p><button type="button" data-ok>Zero</button><button type="button">Maximum</button><p class="quiz-why" hidden>The water never catches the bucket.</p></div>

<div class="quiz-q"><p>Why is the water turned about 165° and not 180°?</p><button type="button" data-ok>So the leaving water clears the next bucket</button><button type="button">To create friction</button><p class="quiz-why" hidden>Very little push is lost.</p></div>

<div class="quiz-q"><p>A vane that does not move does…</p><button type="button" data-ok>No work</button><button type="button">The most work</button><p class="quiz-why" hidden>Work needs movement.</p></div>

</div>

<div class="tcard">

## In short
- Use relative velocity V − u.
- Best bucket speed is about half the jet speed.

</div>

</article>
