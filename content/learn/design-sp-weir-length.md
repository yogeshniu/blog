+++
title = "Weir head and weir length"
description = "Size the overflow weir with Q = C L H^1.5 and check the freeboard."
url = "/learn/design/sp-weir-length/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 171
weight = 171
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The weir equation
<p class="hd-eq">Q = C L H<sup>1.5</sup> &nbsp;&nbsp; so &nbsp;&nbsp; H = (Q / C L)<sup>2/3</sup></p>

Q is discharge, L the crest length, H the head above the crest and C a coefficient. For a broad crest, C is about 1.7 in SI units. A well-shaped ogee crest is higher, about 2.1 to 2.2 at its design head.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
head needed = 1.26 m, head allowed = 1.4 m
OK
```

</div>

<div class="tcard">

## Length against head

<p class="out-label">Results</p>

```text
L = 15 m: H = 1.77 m
L = 20 m: H = 1.46 m
L = 25 m: H = 1.26 m
L = 35 m: H = 1.01 m
L = 45 m: H = 0.85 m
```

A longer weir keeps the pond lower, but costs more wall and a longer channel.

</div>

<div class="tcard">

## Freeboard
The pond level at design flow is the crest level plus H. The wall top must be higher than that by a freeboard set by the project standard, to cover waves and uncertainty.

</div>

<div class="tcard">

## What lowers the capacity
| Effect | Why |
|---|---|
| Submergence | high water behind the weir holds it back |
| Piers and end walls | they squeeze the flow |
| Debris | it blocks part of the crest |
| Side approach | flow arriving along the weir is not uniform |


<details><summary>Q = 40 m³/s, C = 1.7, L = 20 m. Find H.</summary>

H = (40/34)^(2/3) = **1.11 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| Q = C L H<sup>1.5</sup> | links pond level to discharge | derived from energy and critical flow; C adjusted by experiment |

</div>

<div class="tcard">

## Derivation for a broad crest
1. On a long flat crest the flow passes through **critical depth**.
2. For critical flow the depth is two thirds of the head: y = 2H/3, and the speed is V = √(g y).
3. Discharge per metre: q = V y = √g (2H/3)<sup>1.5</sup> = 1.705 H<sup>1.5</sup>.

That is where 1.7 comes from. It ignores friction, so a real crest may give less. An ogee crest has a higher value, found from model tests.

</div>

<div class="tcard">

## Read further
- [Hydraulics of a drop: weir equations for canal falls](/learn/hydraulics/cd-hydraulics-of-a-drop/)

</div>

<div class="tcard">

## Common mistakes
- Using an ogee coefficient for a flat concrete crest.
- Leaving no freeboard above the design head.

<div class="quiz-q"><p>If the weir is made longer, the head for the same flow</p><button type="button" data-ok>falls</button><button type="button">rises</button><button type="button">stays the same</button><p class="quiz-why" hidden>H = (Q/CL)^(2/3).</p></div>
<div class="quiz-q"><p>A typical broad-crested coefficient in SI units is</p><button type="button" data-ok>1.7</button><button type="button">0.17</button><button type="button">9.81</button><p class="quiz-why" hidden>Ogee crests reach about 2.2.</p></div>
<div class="quiz-q"><p>Doubling the head multiplies the discharge by about</p><button type="button" data-ok>2.8</button><button type="button">2</button><button type="button">4</button><p class="quiz-why" hidden>2 to the power 1.5.</p></div>

</div>

</article>
