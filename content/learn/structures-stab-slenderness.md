+++
title = "Stability 4: slenderness ratio"
description = "Radius of gyration, slenderness and critical stress: one number that tells whether a column is long or short."
url = "/learn/structures/stab-slenderness/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 25
weight = 25
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

To compare columns of different sizes we use stress instead of load, and one number called the **slenderness ratio**.

</div>

<div class="tcard">

## Radius of gyration
<p class="hd-eq">r = √(I / A)</p>

It says how far the material is spread from the axis. A hollow tube spreads its material far out, so it has a large r for its weight.

</div>

<div class="tcard">

## Watch

{{< youtube id="fZhyQGOeQgo" title="Basics of Mechanics 10: What is Radius of Gyration and how it affects Buckling ?" >}}

<p class="flow-cap">Basics of Mechanics 10: What is Radius of Gyration and how it affects Buckling ?, by Bird&#x27;s Eye Engineering on YouTube (5:10)</p>

</div>

<div class="tcard">

## Slenderness and critical stress
<p class="hd-eq">λ = K L / r</p>
<p class="hd-eq">σ_cr = P_cr / A = π² E / λ²</p>

A large λ means slender, and a low buckling stress.

<svg class="em-svg" viewBox="0 0 400 180" role="img" aria-label="Critical stress falling as slenderness increases, capped by yield" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 10V150H380"/><path d="M40 60H150" stroke="#e8590c" stroke-width="3"/><path d="M150 60C185 110 260 132 375 142" stroke="#1c7ed6" stroke-width="3"/><path d="M95 60C118 60 130 45 140 25" stroke="#1c7ed6" stroke-dasharray="5 4"/><g stroke="none" fill="currentColor" font-size="14"><text x="48" y="52">yield</text><text x="230" y="105">Euler curve</text><text x="300" y="170">λ = KL/r</text><text x="5" y="20">σ</text></g></svg>

</div>

<div class="tcard">

## Worked example
A steel tube has outer diameter 114 mm and wall 5 mm, length 3.5 m, pinned.


<p class="out-label">Results</p>

```text
A = 1712 mm²,  I = 2.55 × 10⁶ mm⁴
r = 38.6 mm,  λ = 91
σ_cr = 240 MPa,  P_cr = 411 kN
```

</div>

<div class="tcard">

## The same steel as a solid bar

<p class="out-label">Results</p>

```text
solid bar of equal area: diameter 47 mm
P_cr = 38 kN
```

The tube is many times stronger in buckling for the same weight of steel.

</div>

<div class="tcard">

## Where Euler stops
Euler's curve rises without limit for short columns, but steel yields first. They cross at λ = π√(E/σ_y).


<p class="out-label">Results</p>

```text
for σy = 250 MPa: λ = 89
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>A column has r = 30 mm and KL = 2.4 m. Find λ and σ_cr for steel.</summary>


<p class="out-label">Results</p>

```text
λ = 80,  σ_cr = π² × 200000 / 80² = 308 MPa
```
This is above 250 MPa, so the column would yield first.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the larger r.
- Trusting σ_cr above the yield stress.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A large slenderness ratio means…</p><button type="button" data-ok>Low buckling stress</button><button type="button">High buckling stress</button><p class="quiz-why" hidden>σ_cr goes with 1/λ².</p></div>

<div class="quiz-q"><p>Why are tubes efficient columns?</p><button type="button" data-ok>The material is far from the axis, giving a large r</button><button type="button">They use a stronger steel</button><p class="quiz-why" hidden>Shape, not strength.</p></div>

<div class="quiz-q"><p>r equals…</p><button type="button" data-ok>√(I/A)</button><button type="button">I/A</button><p class="quiz-why" hidden>It has units of length.</p></div>

</div>

<div class="tcard">

## In short
- λ = KL/r and σ_cr = π²E/λ².
- Spread material away from the axis.

</div>

</article>
