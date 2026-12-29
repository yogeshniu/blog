+++
title = "Stability 5: short columns"
description = "Why Euler overestimates the strength of short and medium columns, and the Johnson and Rankine formulas."
url = "/learn/structures/stab-short-columns/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 26
weight = 26
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Very short columns **crush** (yield). Very long ones **buckle** as Euler said. Most real columns are in between, where both effects act together.

</div>

<div class="tcard">

## Why Euler is not enough
Real steel has **residual stresses** from rolling and welding, and no column is perfectly straight. Part of the section yields early and the column loses stiffness. The true strength falls below both Euler and yield.

</div>

<div class="tcard">

## Watch

{{< youtube id="4I1kEqabdPI" title="Column critical load using Johnson's parabolic formula" >}}

<p class="flow-cap">Column critical load using Johnson&#x27;s parabolic formula, by Dr. John Bruzzo on YouTube (7:55)</p>

</div>

<div class="tcard">

## Johnson's parabola
For λ less than λ_c = π√(2E/σ_y):

<p class="hd-eq">σ_cr = σ_y − (σ_y λ / 2π)² / E</p>

It starts at yield for λ = 0 and joins Euler's curve smoothly at λ_c, where both give σ_y/2.

</div>

<div class="tcard">

## Rankine's formula
One curve for all lengths:

<p class="hd-eq">1/P = 1/P_crush + 1/P_Euler</p>

<svg class="em-svg" viewBox="0 0 400 180" role="img" aria-label="Johnson parabola joining the Euler curve" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 10V150H380"/><path d="M40 30Q120 32 175 90" stroke="#e8590c" stroke-width="3"/><path d="M175 90C210 122 290 138 375 143" stroke="#1c7ed6" stroke-width="3"/><path d="M175 90C160 70 150 50 143 20M175 90V150" stroke-dasharray="5 4"/><g stroke="none" fill="currentColor" font-size="14"><text x="55" y="70">Johnson</text><text x="240" y="115">Euler</text><text x="160" y="170">λ_c</text></g></svg>

</div>

<div class="tcard">

## Worked example
Steel with E = 200 GPa and σ_y = 250 MPa.


<p class="out-label">Results</p>

```text
λ_c = 126
λ =  30: Euler  2193, Johnson  243, Rankine  224 MPa
λ =  60: Euler   548, Johnson  222, Rankine  172 MPa
λ =  90: Euler   244, Johnson  186, Rankine  123 MPa
λ = 150: Euler    88, Johnson   88, Rankine   65 MPa
```

Design codes use their own curves of this kind. Always follow the code that applies to your work.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A column of 3000 mm² has λ = 50. Find the Johnson load.</summary>


<p class="out-label">Results</p>

```text
σ = 230 MPa,  P = 691 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using Euler for a stocky column and overestimating its strength.
- Using these ideal formulas instead of the design code's curves and safety factors.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A very short steel column usually fails by…</p><button type="button" data-ok>Yielding or crushing</button><button type="button">Elastic buckling</button><p class="quiz-why" hidden>It is too stocky to buckle elastically.</p></div>

<div class="quiz-q"><p>Johnson's formula applies when λ is…</p><button type="button" data-ok>Below λ_c</button><button type="button">Far above λ_c</button><p class="quiz-why" hidden>Above it, use Euler.</p></div>

<div class="quiz-q"><p>Rankine's load is…</p><button type="button" data-ok>Smaller than both the crushing and Euler loads</button><button type="button">Larger than both</button><p class="quiz-why" hidden>The reciprocals add.</p></div>

</div>

<div class="tcard">

## In short
- Short: yield. Long: Euler. Between: Johnson or Rankine.

</div>

</article>
