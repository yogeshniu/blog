+++
title = "Stability 7: the energy method"
description = "Find approximate buckling loads with Rayleigh's method by assuming a shape and balancing energy."
url = "/learn/structures/stab-energy-method/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 28
weight = 28
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Sometimes the differential equation is hard to solve, for example when a column has a changing section. The **energy method** gives a good estimate with little work.

</div>

<div class="tcard">

## The idea
When a column bends sideways:
- it **stores** bending energy, like a spring
- its ends come closer, so the load **does work**

At the critical load the two are just equal.

<p class="hd-eq">P_cr = ∫ EI (v'')² dx / ∫ (v')² dx</p>

v is an assumed buckled shape that satisfies the supports. This is **Rayleigh's method**.

<svg class="em-svg" viewBox="0 0 300 180" role="img" aria-label="Buckled column with the top moving down" fill="none" stroke="currentColor" stroke-width="2"><path d="M150 35Q215 100 150 165" stroke="#1c7ed6" stroke-width="4"/><path d="M150 15V165" stroke-dasharray="6 5"/><path d="M110 15H150M110 35H150M120 17V33M115 27L120 34L125 27" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="70" y="30">drop Δ</text><text x="200" y="105">v(x)</text></g></svg>

</div>

<div class="tcard">

## Try two shapes
For a pin-ended column, compare a parabola v = x(L − x) with the exact sine curve.

For the parabola v'' = −2 and v' = L − 2x.


<p class="out-label">Results</p>

```text
∫ EI (v'')² dx = 4 EI L
∫ (v')² dx = L³ / 3
parabola: P = 12 EI / L²
exact:    P = π² EI / L² = 9.87 EI / L²
parabola is 22 % too high
```

</div>

<div class="tcard">

## An important rule
A guessed shape can only give a load **equal to or higher** than the true one, never lower. So the estimate is on the **unsafe** side. Better shapes give lower, better answers.

</div>

<div class="tcard">

## A better polynomial
The shape of a beam under uniform load, v = x⁴ − 2Lx³ + L³x, fits the ends much better.


<p class="out-label">Results</p>

```text
P = 9.882 EI / L²  (exact 9.870)
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>EI = 800 kNm² and L = 5 m. Estimate P_cr with the parabola and compare with Euler.</summary>


<p class="out-label">Results</p>

```text
parabola: 384 kN
Euler:    316 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Choosing a shape that breaks a support condition.
- Forgetting that the estimate is too high.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Rayleigh's estimate compared with the true load is…</p><button type="button" data-ok>Equal or higher</button><button type="button">Always lower</button><p class="quiz-why" hidden>A forced shape makes the column seem stiffer.</p></div>

<div class="quiz-q"><p>At the critical load the stored energy equals…</p><button type="button" data-ok>The work done by the load</button><button type="button">Zero</button><p class="quiz-why" hidden>That is the energy balance.</p></div>

<div class="quiz-q"><p>The method is useful when…</p><button type="button" data-ok>The section varies and the exact solution is hard</button><button type="button">The column is perfectly uniform only</button><p class="quiz-why" hidden>It handles awkward cases.</p></div>

</div>

<div class="tcard">

## In short
- Assume a shape, balance energies.
- The answer is an upper bound.

</div>

</article>
