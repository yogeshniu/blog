+++
title = "Basin below the spillway: USBR Type III"
description = "Jump depth, basin length, limits and the control needed for tailwater."
url = "/learn/design/sp-stilling-basin/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 177
weight = 177
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The last step
At the toe the water is shallow and very fast. A stilling basin holds a hydraulic jump there. USBR Type III uses chute blocks, baffle blocks and an end sill to shorten it.

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-3.png" loading="lazy" alt="HEC-14 Figure 8.3: USBR Type III basin"><figcaption>HEC-14 Figure 8.3: USBR Type III basin</figcaption></figure>

</div>

<div class="tcard">

## Sizing
<p class="hd-eq">y<sub>2</sub> = (y<sub>1</sub>/2)(√(1 + 8 Fr<sub>1</sub>²) − 1), &nbsp;&nbsp; L<sub>B</sub> ≈ 2.8 y<sub>2</sub></p>

The 2.8 is a rounded-up reading of the HEC-14 length curve, which reaches about 2.75.

</div>

<div class="tcard">

## Limits to check
| Limit | Value |
|---|---|
| Unit discharge | 18.6 m²/s or less |
| Entry velocity | 18.3 m/s or less |
| Froude number | 4.5 to 17 |

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
y1 = 0.45 m, V = 16.7 m/s, Fr = 8.0
y2 = 4.84 m, basin length = 13.5 m
control height if the river is low = 2.27 m
```

Here the velocity without chute losses is close to the limit, so the [step losses](/learn/hydraulics/sp-step-energy/) and the block design need care.

</div>

<div class="tcard">

## Tailwater
The jump stays only if the water downstream reaches about y2 above the basin floor. **You need a rating curve of the river** at the outlet. If the river is lower, lower the floor or add a control at the basin end.


<details><summary>y2 = 5 m. What is the approximate basin length?</summary>

2.8 × 5 = **14 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| y2/y1 = (√(1+8Fr1²) − 1)/2 | depth needed to hold the jump | derived from momentum (Bélanger) |
| L<sub>B</sub> ≈ 2.8 y2 | basin length | experimental: USBR basin tests, curve in HEC-14 Figure 8.2 |
| 18.6 m²/s, 18.3 m/s, Fr 4.5 to 17 | range of validity | the range that was tested, HEC-14 Section 8.3 |

</div>

<div class="tcard">

## Deriving the jump equation
Across the jump the friction on the floor is small, so pressure force plus momentum is the same on both sides:

<p class="hd-eq">y1²/2 + q²/(g y1) = y2²/2 + q²/(g y2)</p>

Factor out (y2 − y1), leaving y2² + y1 y2 − 2q²/(g y1) = 0. Its positive root is the formula above.

</div>

<div class="tcard">

## Read further
- [HEC-14 notes: the hydraulic jump](/learn/hydraulics/ed-hydraulic-jump/)
- [HEC-14 notes: USBR Type III and IV basins](/learn/hydraulics/ed-usbr-3-and-4/)
- [FHWA HEC-14](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf), Chapter 8

</div>

<div class="tcard">

## Common mistakes
- Designing the basin with no river rating curve.
- Using chute blocks above the velocity limit.

<div class="quiz-q"><p>A Type III basin suits Froude numbers of</p><button type="button" data-ok>4.5 to 17</button><button type="button">0.5 to 1.5</button><button type="button">30 to 50</button><p class="quiz-why" hidden>Outside that range choose another type.</p></div>
<div class="quiz-q"><p>If tailwater is below y2</p><button type="button" data-ok>the jump moves downstream</button><button type="button">the jump disappears into the chute</button><button type="button">nothing happens</button><p class="quiz-why" hidden>The floor must be lower or a control added.</p></div>
<div class="quiz-q"><p>Basin length here is taken as</p><button type="button" data-ok>about 2.8 y2</button><button type="button">y1</button><button type="button">20 y2</button><p class="quiz-why" hidden>From the HEC-14 curve.</p></div>

</div>

</article>
