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

Water wants to go straight. A bend forces it to turn, so the water pushes outwards on the bend. If the bend is not held, the joints can open.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 400 220" role="img" aria-label="A pipe bend with the resultant thrust pointing outwards" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 190H190Q215 190 235 170L340 65"/><path d="M20 140H190Q193 140 200 133L305 30"/><path d="M40 165H110M98 157L112 165L98 173" stroke="#1c7ed6" stroke-width="3"/><path d="M262 108L295 75M278 76L296 74L294 92" stroke="#1c7ed6" stroke-width="3"/><path d="M215 165L250 212M236 206L251 213L250 196" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="45" y="155">in</text><text x="315" y="85">out</text><text x="262" y="205">thrust on bend</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="xg7pnrfPwNc" title="Joint Restraint vs Thrust Blocks" >}}

<p class="flow-cap">Joint Restraint vs Thrust Blocks, by EBAA Iron, Inc. on YouTube (5:31)</p>

</div>

<div class="tcard">

## Step by step
Take x along the incoming pipe. The bend turns the flow by θ.

Forces on the water:
- inlet pressure p₁A₁ forwards along x
- outlet pressure p₂A₂ pushing back, at angle θ
- the bend's push (unknown)

Momentum in x: p₁A₁ − p₂A₂ cos θ − F_x = ρQ(V₂ cos θ − V₁)

Momentum in y: F_y − p₂A₂ sin θ = ρQ V₂ sin θ

So the force **on the bend** is:

<p class="hd-eq">F_x = p₁A₁ − p₂A₂ cos θ + ρQ (V₁ − V₂ cos θ)</p>
<p class="hd-eq">F_y = (p₂A₂ + ρQV₂) sin θ, towards the outside</p>

</div>

<div class="tcard">

## Worked example
A 500 mm horizontal bend turns through 45°. Q = 0.6 m³/s, and the pressure is 250 kPa on both sides.


<p class="out-label">Results</p>

```text
A = 0.1963 m²,  V = 3.06 m/s
pA = 49.1 kN,  ρQV = 1.8 kN
Fx = 14.9 kN,  Fy = 36.0 kN
resultant = 39.0 kN
```

The pressure part is far bigger than the momentum part. This is usual in water supply.

</div>

<div class="tcard">

## A short formula for equal ends
When the size and pressure are the same at both ends:

<p class="hd-eq">R = 2 (pA + ρQV) sin(θ/2)</p>

It acts along the line that halves the bend, towards the outside.


<p class="out-label">Results</p>

```text
θ = 11.25°: R =  10.0 kN
θ = 22.50°: R =  19.9 kN
θ = 45.00°: R =  39.0 kN
θ = 90.00°: R =  72.0 kN
```

The thrust block or anchor must resist this: see [anchor block at a penstock bend](/learn/design/anchor-block-at-a-penstock-bend/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 200 mm, 90° bend has 400 kPa pressure and 50 L/s. Find the resultant.</summary>


<p class="out-label">Results</p>

```text
pA + ρQV = 12.65 kN
R = 2 × S × sin 45° = 17.88 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using only ρQV and leaving out pressure.
- Pointing the thrust towards the inside of the bend.
- Forgetting weight in a **vertical** bend.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is usually larger in a water supply bend?</p><button type="button" data-ok>The pressure part</button><button type="button">The momentum part</button><p class="quiz-why" hidden>Pressures are high and velocities modest.</p></div>

<div class="quiz-q"><p>The resultant points…</p><button type="button" data-ok>Towards the outside of the bend</button><button type="button">Towards the inside</button><p class="quiz-why" hidden>The water tries to go straight on.</p></div>

<div class="quiz-q"><p>A sharper bend at the same flow gives…</p><button type="button" data-ok>A larger thrust</button><button type="button">A smaller thrust</button><p class="quiz-why" hidden>sin(θ/2) grows with θ.</p></div>

</div>

<div class="tcard">

## In short
- Bends are pushed outwards.
- Count both pressure and momentum.

</div>

</article>
