+++
title = "Flow laws 34: flow from a tank"
description = "Torricelli's result for the speed of water leaving a hole, and the discharge coefficient."
url = "/learn/hydraulics/cm-bernoulli-flow-from-a-tank/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 60
weight = 60
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Make a hole in a water bottle. Water from a lower hole comes out faster. Bernoulli tells us how fast.

</div>

<div class="tcard">

## Step by step
Take point 1 on the water surface and point 2 in the jet just outside the hole.
- At the surface: pressure zero (open air), velocity nearly zero (the surface is wide), height h.
- At the jet: pressure zero, velocity V, height 0.

<p class="hd-eq">h = V²/2g,  so  V = √(2 g h)</p>

This is **Torricelli's law**. It is the same speed as a stone falling from height h.

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="A tank with a hole near the bottom and a jet leaving it" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 20V150H190V135M190 120V20"/><path d="M30 35H190" stroke="#1c7ed6"/><path d="M190 128Q270 128 320 168" stroke="#1c7ed6" stroke-width="5"/><path d="M210 35V128" stroke-dasharray="5 4"/><g stroke="none" fill="currentColor" font-size="14"><text x="218" y="85">h</text><text x="255" y="120">jet, V</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="AWILwo8IvS4" title="Bernoulli's Water Tank - Calculate Discharge Velocity" >}}

<p class="flow-cap">Bernoulli&#x27;s Water Tank - Calculate Discharge Velocity, by INTEGRAL PHYSICS on YouTube (4:27)</p>

</div>

<div class="tcard">

## Real holes
The jet squeezes in just after a sharp hole and loses a little speed. So we multiply by a **discharge coefficient** C_d:

<p class="hd-eq">Q = C_d A √(2 g h)</p>

For a small sharp-edged hole C_d is about 0.6. A smooth rounded opening is much nearer to 1.

</div>

<div class="tcard">

## Worked example
A tank has a 50 mm sharp-edged hole 2 m below the water surface.


<p class="out-label">Results</p>

```text
ideal V = √(2 × 9.81 × 2) = 6.26 m/s
A = 0.001963 m²
Q = 0.6 × A × V = 7.38 L/s
```

</div>

<div class="tcard">

## Depth and discharge

<p class="out-label">Results</p>

```text
h = 0.5 m: V = 3.13 m/s
h =   1 m: V = 4.43 m/s
h =   2 m: V = 6.26 m/s
h =   4 m: V = 8.86 m/s
```

Four times the depth gives only twice the speed.

</div>

<div class="tcard">

## Try it yourself

<details><summary>What head is needed for a jet of 10 m/s (ideal)?</summary>


<p class="out-label">Results</p>

```text
h = V²/2g = 5.10 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Forgetting C_d, which overstates the flow.
- Measuring h to the bottom of the tank. Measure it to the centre of the hole.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The depth becomes four times larger. The speed becomes…</p><button type="button" data-ok>2 times</button><button type="button">4 times</button><p class="quiz-why" hidden>V goes with √h.</p></div>

<div class="quiz-q"><p>C_d is needed because…</p><button type="button" data-ok>A real jet contracts and loses some speed</button><button type="button">Water gets lighter</button><p class="quiz-why" hidden>It corrects the ideal result.</p></div>

<div class="quiz-q"><p>The pressure in the free jet is…</p><button type="button" data-ok>Zero gauge</button><button type="button">γh</button><p class="quiz-why" hidden>It is in open air.</p></div>

</div>

<div class="tcard">

## In short
- V = √(2gh).
- Q = C_d A √(2gh).

</div>

</article>
