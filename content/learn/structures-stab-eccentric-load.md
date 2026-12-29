+++
title = "Stability 6: off-centre loads"
description = "Eccentric loads and initial crookedness bend a column from the start, using the amplification factor and secant formula."
url = "/learn/structures/stab-eccentric-load/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 27
weight = 27
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

No load is exactly central and no column is exactly straight. So a real column **bends from the first kilogram of load**, and the bending grows faster and faster.

</div>

<div class="tcard">

## Initial crookedness
If a column starts with a small bow δ₀ in the middle, under a load P the bow becomes about:

<p class="hd-eq">δ = δ₀ / (1 − P/P_cr)</p>

The factor 1/(1 − P/P_cr) is called the **amplification factor**.


<p class="out-label">Results</p>

```text
P/P_cr = 0.00: a 5 mm bow becomes   5.0 mm
P/P_cr = 0.25: a 5 mm bow becomes   6.7 mm
P/P_cr = 0.50: a 5 mm bow becomes  10.0 mm
P/P_cr = 0.75: a 5 mm bow becomes  20.0 mm
P/P_cr = 0.90: a 5 mm bow becomes  50.0 mm
```

Near the critical load a tiny bow becomes very large.

</div>

<div class="tcard">

## Watch

{{< youtube id="Db69zR_Gq6w" title="Eccentrically-Loaded Columns - Introduction" >}}

<p class="flow-cap">Eccentrically-Loaded Columns - Introduction, by Manasseh Nhyiraba Eshun on YouTube (9:52)</p>

</div>

<div class="tcard">

## Off-centre load
A load applied at a distance e from the axis gives a moment from the start. The greatest stress follows the **secant formula**:

<p class="hd-eq">σ_max = (P/A) [1 + (e c / r²) sec( (L/2r) √(P/EA) )]</p>

c is the distance from the axis to the edge.

<svg class="em-svg" viewBox="0 0 300 200" role="img" aria-label="Column with an off-centre load bending" fill="none" stroke="currentColor" stroke-width="2"><path d="M120 40V170" stroke-dasharray="6 5"/><path d="M120 40Q170 105 120 170" stroke="#1c7ed6" stroke-width="4"/><path d="M95 40H120M95 170H120"/><path d="M95 8V38M88 27L95 40L102 27" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="70" y="20">P</text><text x="100" y="58">e</text></g></svg>

</div>

<div class="tcard">

## Worked example
A = 3000 mm², r = 40 mm, c = 60 mm, L = 3000 mm, e = 10 mm, E = 200 000 MPa.


<p class="out-label">Results</p>

```text
P = 100 kN: average  33.3 MPa, maximum  47.5 MPa
P = 200 kN: average  66.7 MPa, maximum  98.9 MPa
P = 300 kN: average 100.0 MPa, maximum 156.1 MPa
```

Three times the load gives more than three times the maximum stress.

</div>

<div class="tcard">

## Try it yourself

<details><summary>P_cr = 400 kN and the initial bow is 4 mm. What is the bow at 300 kN?</summary>


<p class="out-label">Results</p>

```text
δ = 4 / (1 − 300/400) = 16 mm
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Adding stresses in simple proportion to load. The bending part grows faster.
- Ignoring the small eccentricity of real connections.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>At P = half of P_cr the initial bow is…</p><button type="button" data-ok>Doubled</button><button type="button">Unchanged</button><p class="quiz-why" hidden>1/(1 − 0.5) = 2.</p></div>

<div class="quiz-q"><p>As P approaches P_cr the deflection…</p><button type="button" data-ok>Grows very large</button><button type="button">Stays small</button><p class="quiz-why" hidden>The factor tends to infinity.</p></div>

<div class="quiz-q"><p>e in the secant formula is…</p><button type="button" data-ok>The distance of the load from the axis</button><button type="button">The elastic modulus</button><p class="quiz-why" hidden>It is the eccentricity.</p></div>

</div>

<div class="tcard">

## In short
- Real columns bend from the start.
- Deflection is magnified by 1/(1 − P/P_cr).

</div>

</article>
