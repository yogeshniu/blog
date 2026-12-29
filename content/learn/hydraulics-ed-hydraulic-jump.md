+++
title = "HEC-14 notes 8: the hydraulic jump"
description = "Jump types, sequent depth, length and energy loss, from HEC-14 chapter 6."
url = "/learn/hydraulics/ed-hydraulic-jump/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 74
weight = 74
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **hydraulic jump** is the sudden change from fast shallow flow to slow deep flow. It rolls and churns, and that turbulence turns energy into heat. It is the engine inside most stilling basins.

</div>

<div class="tcard">

## The picture
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Hydraulic jump from depth y1 to depth y2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 125H420"/><path d="M20 105H130Q170 100 200 65Q230 35 290 40H420" stroke="#1c7ed6" stroke-width="3"/><path d="M170 75q20-20 35 0t-20 10M215 60q20-15 35 2" stroke="#1c7ed6"/><path d="M70 105V125M370 40V125" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="78" y="119">y₁, V₁ fast</text><text x="300" y="90">y₂, V₂ slow</text><text x="180" y="142">length L</text></g></svg>

</div>

<div class="tcard">

## Where the equation comes from
Energy is lost inside the jump by an unknown amount, so we cannot use energy. **Momentum** works, because the only forces along a short flat floor are the two pressure forces.

<p class="hd-eq">M = Q² / (gA) + A Ȳ   is the same before and after</p>

Here Ȳ is the depth to the centre of the area. For a rectangle this reduces, with J = y₂/y₁, to J² − 1 = 2 Fr₁² (1 − 1/J), and so:

<p class="hd-eq">y₂ / y₁ = ½ (√(1 + 8 Fr₁²) − 1)</p>

</div>

<div class="tcard">

## Kinds of jump
| Fr₁ | What you see |
|---|---|
| 1 to 1.7 | slight ripple; at 1.7, y₂ is about twice y₁ |
| 1.7 to 2.5 | weak and smooth, loses under 20% of the energy |
| 2.5 to 4.5 | oscillating jet, waves travel downstream |
| 4.5 to 9 | steady and well balanced, loses 45 to 70% |
| above 9 | very effective but rough |

Culvert outlets mostly fall between 1.5 and 4.5, the awkward range.

</div>

<div class="tcard">

## Worked example
A 2.134 m box carries 11.33 m³/s at 5.79 m/s and 0.914 m deep.


<p class="out-label">Results</p>

```text
Fr1 = 1.93   y2 = 2.08 m   V2 = 2.55 m/s
velocity reduced by 56%
head lost = 0.21 m, which is 8% of the incoming energy
```

At this Froude number HEC-14 reads a jump length of about 9 times y₁, roughly 8 m.

</div>

<div class="tcard">

## Other shapes and slopes
For a pipe, the centre depth is K y and the area is C D². HEC-14 tabulates them.

| y/D | 0.2 | 0.4 | 0.6 | 0.8 | 1.0 |
|---|---|---|---|---|---|
| K | 0.413 | 0.419 | 0.432 | 0.462 | 0.500 |
| C | 0.112 | 0.293 | 0.494 | 0.674 | 0.748 |

If y₂ is more than D, the jump length is taken as 7 (y₂ − y₁). On slopes up to about 10%, the weight of the water in the jump can be ignored. On steeper ones it cannot.

</div>

<div class="tcard">

## HEC-14 6.1: nature of the jump
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-2.png" loading="lazy" alt="HEC-14 Figure 6.2: jump forms by Froude number (after USBR, 1987)"><figcaption>HEC-14 Figure 6.2: jump forms by Froude number (after USBR, 1987)</figcaption></figure>

</div>

<div class="tcard">

## HEC-14 6.2.1: rectangular channels
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-5.png" loading="lazy" alt="HEC-14 Figures 6.4 and 6.5: depth ratio (top) and jump length ratio L/y₁ (bottom)"><figcaption>HEC-14 Figures 6.4 and 6.5: depth ratio (top) and jump length ratio L/y₁ (bottom)</figcaption></figure>
The energy lost is HL = (y₂ − y₁)³ / (4 y₁ y₂).

</div>

<div class="tcard">

## HEC-14 6.2.2: circular channels
For y₂ below D the momentum balance is K₂C₂y₂ D² − K₁C₁y₁ D² = (Q²/g)(1/A₁ − 1/A₂), with A = C D². Solve by trial or use the chart.

| y/D | 0.1 | 0.3 | 0.5 | 0.7 | 0.9 |
|---|---|---|---|---|---|
| K | 0.410 | 0.416 | 0.424 | 0.445 | 0.473 |
| C | 0.041 | 0.198 | 0.393 | 0.587 | 0.745 |

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-6.png" loading="lazy" alt="HEC-14 Figure 6.6: jump in a horizontal circular channel"><figcaption>HEC-14 Figure 6.6: jump in a horizontal circular channel</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-7.png" loading="lazy" alt="HEC-14 Figure 6.7: the same using hydraulic depth"><figcaption>HEC-14 Figure 6.7: the same using hydraulic depth</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-8.png" loading="lazy" alt="HEC-14 Figure 6.8: jump length in a circular channel when y₂ is below D"><figcaption>HEC-14 Figure 6.8: jump length in a circular channel when y₂ is below D</figcaption></figure>
**HEC-14 example.** D = 2.134 m, Q = 5.664 m³/s, V₁ = 5.18 m/s, y₁ = 0.732 m: y₂ = 1.68 m, length 13.9 m, V₂ = 1.89 m/s.

</div>

<div class="tcard">

## HEC-14 6.2.3: energy loss by channel shape
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-9.png" loading="lazy" alt="HEC-14 Figure 6.9: relative energy loss for several shapes"><figcaption>HEC-14 Figure 6.9: relative energy loss for several shapes</figcaption></figure>

</div>

<div class="tcard">

## HEC-14 6.3: jumps on sloping floors
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-10.png" loading="lazy" alt="HEC-14 Figure 6.10: jump cases on slopes (Bradley and Peterka)"><figcaption>HEC-14 Figure 6.10: jump cases on slopes (Bradley and Peterka)</figcaption></figure>
| Case | Where the jump sits |
|---|---|
| A | on the flat floor below the slope |
| B | toe on the slope, end on the flat |
| C | ends at the foot of the slope |
| D | wholly on the slope |

On a slope the weight of the water acts along the flow and must be added to the momentum equation. HEC-14 neglects it below 10%.

</div>

<div class="tcard">

## Why momentum and not energy
Inside a jump the flow churns violently and loses an unknown amount of energy, so the energy equation cannot be applied across it. Momentum is different: the only large forces are the water pressures at the two ends. So momentum gives the second depth, and energy is then used afterwards to find the loss.

</div>

<div class="tcard">

## A table worth knowing

<p class="out-label">Results</p>

```text
 Fr1   y2/y1   energy lost (%)   length/y2
 2.0    2.37           9
 3.0    3.77          26
 4.5    5.88          44
 6.0    8.00          56
 9.0   12.24          70
```

At Fr = 2 the jump removes less than a tenth of the energy; at Fr = 9 about 70%. This is why low Froude number outlets are hard to treat.

</div>

<div class="tcard">

## Holding the jump in place
The jump sits where the downstream depth equals y₂. If the tailwater is less, the jump moves downstream; if more, it is drowned. A designer has three tools: lower the floor, add blocks to push back, or add a sill.

</div>

<div class="tcard">

## Worked check with tailwater
Entry depth 0.35 m, velocity 7.4 m/s, tailwater 1.4 m.


<p class="out-label">Results</p>

```text
Fr1 = 3.99, required depth = 1.81 m, tailwater = 1.4 m
floor must be lowered by about 0.41 m
```

Lowering the floor also raises the entry velocity, so the calculation is repeated until it closes. That loop is the next lesson on stilling basins.


<details><summary>y₁ = 0.2 m and Fr₁ = 5. Find y₂.</summary>

y₂ = 0.1 × (√201 − 1) = **1.32 m**.

</details>


<details><summary>What happens if the tailwater is higher than y₂?</summary>

The jump is pushed upstream and **drowned**; less mixing occurs near the floor.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the energy equation across the jump.
- Using the rectangular formula for a pipe.
- Forgetting that the jump only forms where the tailwater allows.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which principle gives y₂?</p><button type="button" data-ok>Momentum</button><button type="button">Energy</button><button type="button">Continuity alone</button><p class="quiz-why" hidden>The energy loss is unknown, the forces are known.</p></div>

<div class="quiz-q"><p>A steady, well balanced jump has Fr₁ of about…</p><button type="button" data-ok>4.5 to 9</button><button type="button">1 to 1.7</button><button type="button">Below 1</button><p class="quiz-why" hidden>Below 1 there is no jump at all.</p></div>

<div class="quiz-q"><p>Across the jump the depth…</p><button type="button" data-ok>Increases</button><button type="button">Decreases</button><button type="button">Stays the same</button><p class="quiz-why" hidden>Fast shallow becomes slow deep.</p></div>

</div>

<div class="tcard">

## In short
- Momentum is conserved, energy is not.
- y₂/y₁ = ½(√(1+8Fr²) − 1).
- Fr 4.5 to 9 gives the best jump.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 6.
- Chow, V. T. (1959). Open-Channel Hydraulics. McGraw-Hill.
- Sylvester, R. (1964). Hydraulic jump in all shapes of horizontal channels. J. Hydraulics Division, ASCE 90(HY1).
- Bradley, J. N. and Peterka, A. J. (1961). Stilling basins with sloping apron. ASCE Symposium.
- US Bureau of Reclamation (1987). Design of Small Dams, 3rd edition.

</div>

</article>
