+++
title = "Stability 10: local buckling"
description = "Buckling of thin plate parts, the plate buckling coefficient and width to thickness limits."
url = "/learn/structures/stab-plate-buckling/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 31
weight = 31
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A steel section is made of thin **plates**. A plate can wrinkle locally before the whole member buckles. This is **local buckling**. You can see it when an empty drink can is squashed.

</div>

<div class="tcard">

## The formula
For a long plate in compression:

<p class="hd-eq">σ_cr = k π² E / (12 (1 − ν²)) × (t/b)²</p>

t is thickness, b width, ν Poisson's ratio (0.3 for steel) and k depends on how the edges are held.

</div>

<div class="tcard">

## Watch

{{< youtube id="OCygxdZPktU" title="Local buckling of steel demonstrated" >}}

<p class="flow-cap">Local buckling of steel demonstrated, by Mohan S C on YouTube (2:35)</p>

</div>

<div class="tcard">

## The coefficient k
| Plate | Edges | k (about) |
|---|---|---|
| web of a box or I section | both long edges held | 4.0 |
| flange outstand | one edge held, one free | 0.43 |

<svg class="em-svg" viewBox="0 0 400 130" role="img" aria-label="A plate with waves along its length under compression" fill="none" stroke="currentColor" stroke-width="2"><path d="M50 30H350M50 100H350"/><path d="M50 65Q75 35 100 65T150 65T200 65T250 65T300 65T350 65" stroke="#1c7ed6" stroke-width="3"/><path d="M10 65H45M33 57L47 65L33 73M390 65H355M367 57L353 65L367 73" stroke="#e8590c" stroke-width="3"/></svg>

</div>

<div class="tcard">

## Worked example
A web plate 300 mm wide, held along both edges, E = 200 GPa.


<p class="out-label">Results</p>

```text
t =  4 mm: b/t =   75, σ_cr =   129 MPa
t =  6 mm: b/t =   50, σ_cr =   289 MPa
t =  8 mm: b/t =   38, σ_cr =   514 MPa
t = 10 mm: b/t =   30, σ_cr =   803 MPa
```

Where σ_cr is above the yield stress, the plate yields before it wrinkles.

</div>

<div class="tcard">

## The limiting b/t
Set σ_cr equal to the yield stress and solve:


<p class="out-label">Results</p>

```text
web, both edges held: elastic limit b/t = 54 for 250 MPa steel
flange outstand: elastic limit b/t = 18 for 250 MPa steel
```

Design codes use **smaller** limits than these ideal ones, to allow for imperfections and residual stresses, and they sort sections into classes.

</div>

<div class="tcard">

## A useful fact
Unlike a column, a plate can often carry more load after it first buckles, because the stress moves to the stiff edges. Codes use an **effective width** for this.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A flange outstand is 100 mm wide and 8 mm thick. Find σ_cr.</summary>


<p class="out-label">Results</p>

```text
σ_cr = 497 MPa, so it yields first at 250 MPa
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Checking the whole member but not its thin parts.
- Using the web value of k for a free-edged flange.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Doubling the thickness makes σ_cr…</p><button type="button" data-ok>4 times</button><button type="button">2 times</button><p class="quiz-why" hidden>It goes with (t/b)².</p></div>

<div class="quiz-q"><p>Which has the smaller k?</p><button type="button" data-ok>A flange with one free edge</button><button type="button">A web held on both sides</button><p class="quiz-why" hidden>A free edge is weaker.</p></div>

<div class="quiz-q"><p>Local buckling is checked with limits on…</p><button type="button" data-ok>Width to thickness ratio</button><button type="button">Colour</button><p class="quiz-why" hidden>b/t controls it.</p></div>

</div>

<div class="tcard">

## In short
- Thin plates can wrinkle first.
- Keep b/t within the code's limits.

</div>

</article>
