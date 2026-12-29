+++
title = "HEC-14 notes 13: USBR III and IV"
description = "Chute blocks, baffle blocks and end sills of the USBR Type III and IV basins."
url = "/learn/hydraulics/ed-usbr-3-and-4/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 79
weight = 79
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Blocks make a basin shorter and the jump steadier. The US Bureau of Reclamation tested standard shapes. Keep their proportions.

</div>

<div class="tcard">

## The parts
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Stilling basin with chute blocks, baffle blocks and an end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35H80L140 115H360L370 100H385L400 115M400 115H420"/><path d="M128 99l24 0 0 16-12 0z" fill="#e8590c" stroke="#e8590c"/><path d="M220 115V85h10l18 30z" fill="#e8590c" stroke="#e8590c"/><path d="M360 115l12-20h14v20z" fill="#e8590c" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="100" y="88">chute block</text><text x="200" y="75">baffle block</text><text x="330" y="85">end sill</text></g></svg>

</div>

<div class="tcard">

## Which one
| | USBR III | USBR IV |
|---|---|---|
| Fr₁ range | 4.5 to 17 | 2.5 to 4.5 |
| Parts | chute blocks, baffles, end sill | chute blocks, end sill |
| Factor C for y₂ | 1.0 (not below 0.85) | 1.1 |
| Basin length L<sub>B</sub> | about 2.7 y₂ | about 6 y₂ |
| Limits | unit discharge to 18.6 m³/s per m, entry velocity to 18.3 m/s | vertical side walls |

</div>

<div class="tcard">

## Dimensions
| Element | USBR III | USBR IV |
|---|---|---|
| Chute block height | y₁ (at least 0.2 m) | 2 y₁, top sloping 5° |
| Number of chute blocks | W<sub>B</sub> / (2 y₁) | W<sub>B</sub> / (2.625 y₁) |
| Chute block width | W<sub>B</sub> / (2 N) | W<sub>B</sub> / (3.5 N), not above y₁ |
| Gap between chute blocks | same as width | 2.5 × width |
| Baffle height h₃ | y₁ (0.168 Fr₁ + 0.58) | none |
| Number of baffles | W<sub>B</sub> / (1.5 h₃) | none |
| Baffle position | 0.8 y₂ after the chute blocks | none |
| End sill height | y₁ (0.0536 Fr₁ + 1.04) | y₁ (0.0536 Fr₁ + 1.04) |

</div>

<div class="tcard">

## Worked example: USBR III
W<sub>B</sub> = 3.0 m, y₁ = 0.322 m, Fr₁ = 6.9.


<p class="out-label">Results</p>

```text
y2 = 2.99 m, basin length about 8.1 m
5 chute blocks, 0.32 m high, 0.30 m wide
4 baffles, 0.56 m high, 0.38 m wide, 2.4 m after the chute blocks
end sill 0.45 m high
```

The free jump basin needed about 19 m of floor at a similar site. The Type III needs about 8 m.

</div>

<div class="tcard">

## About the Type IV
At low Froude numbers the jump is weak and sensitive to tailwater, so HEC-14 asks for at least 110% of the sequent depth. Some waves will still travel downstream.

</div>

<div class="tcard">

## HEC-14 8.3: USBR Type III
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-3.png" loading="lazy" alt="HEC-14 Figure 8.3: USBR Type III basin"><figcaption>HEC-14 Figure 8.3: USBR Type III basin</figcaption></figure>
Conditions: unit discharge up to 18.6 m³/s per m, entry velocity up to 18.3 m/s, Fr₁ 4.5 to 17, tailwater at least the full sequent depth (a 15 to 18% margin), vertical side walls. Baffle top thickness 0.2 h₃ with a 1:1 back slope; end sill front slope 1V:0.5H. If these cannot be met, test a model.

**Manual result** for the common example: floor 26.7 m, V₁ = 12.2 m/s, y₁ = 0.322 m, y₂ = 2.98 m, L<sub>B</sub> = 8.0 m, total 20.5 m.

</div>

<div class="tcard">

## HEC-14 8.4: USBR Type IV
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-4.png" loading="lazy" alt="HEC-14 Figure 8.4: USBR Type IV basin"><figcaption>HEC-14 Figure 8.4: USBR Type IV basin</figcaption></figure>
Chute blocks and end sill only. Take L<sub>B</sub> from the dashed part of the free jump curve and use C = 1.1. Block width should not exceed y₁.

**Manual result:** floor 25.0 m, y₁ = 0.29 m, 4 chute blocks 0.58 m high and 0.21 m wide with 0.53 m gaps, sill 0.43 m, total 38.1 m. Its Fr₁ of 8 is outside the range and is shown only for comparison.

</div>

<div class="tcard">

## Sizing formulas
| Element | USBR III | USBR IV |
|---|---|---|
| Chute block height | y₁ | 2 y₁ |
| Chute block width | y₁ | not more than y₁ |
| Chute block gap | y₁ | 2.5 times the width |
| Baffle height | y₁ (0.168 Fr₁ + 0.63) | none |
| Baffle width and gap | 0.75 of baffle height | none |
| Baffle position | 0.8 y₂ from the chute blocks | none |
| End sill height | y₁ (0.0536 Fr₁ + 0.93) | 1.25 y₁ |

</div>

<div class="tcard">

## Sizes over a range

<p class="out-label">Results</p>

```text
Fr1 = 5.0: baffle 0.51 m, sill 0.42 m, baffles at 1.8 m
Fr1 = 7.0: baffle 0.63 m, sill 0.46 m, baffles at 2.6 m
Fr1 = 10.0: baffle 0.81 m, sill 0.51 m, baffles at 3.8 m
```

</div>

<div class="tcard">

## Why type III is shorter
The baffle blocks push back on the flow, so less water depth and less length are needed to balance the momentum. The price is that the blocks take a heavy load and, at high speed, can suffer cavitation. That is why there is a velocity limit of about 18 m/s.

</div>

<div class="tcard">

## Why type IV looks different
Between Fr 2.5 and 4.5 the jump oscillates and sends waves downstream. Tall, widely spaced chute blocks help to stabilise it. No baffle blocks are used. If possible, choose a geometry that avoids this Froude range altogether.


<details><summary>y₁ = 0.4 m, Fr₁ = 6. Find the type III baffle height.</summary>

h₃ = 0.4 × (0.168 × 6 + 0.63) = **0.66 m**.

</details>


<details><summary>Why must tailwater be at least y₂ for type III here?</summary>

The full sequent depth gives a safety margin against the jump sweeping out.

</details>

</div>

<div class="tcard">

## Common mistakes
- Moving the baffles: too far upstream makes waves, too far downstream lengthens the basin.
- Rounding the block corners, which reduces the dissipation.
- Using either basin outside its Froude range.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Fr₁ = 3.5 suggests…</p><button type="button" data-ok>USBR IV</button><button type="button">USBR III</button><button type="button">No jump possible</button><p class="quiz-why" hidden>IV covers 2.5 to 4.5.</p></div>

<div class="quiz-q"><p>Which basin is shorter at high Froude numbers?</p><button type="button" data-ok>USBR III</button><button type="button">Free jump basin</button><button type="button">Both the same</button><p class="quiz-why" hidden>About 2.7 y₂ against about 6 y₂.</p></div>

<div class="quiz-q"><p>Baffle blocks should have…</p><button type="button" data-ok>Sharp corners</button><button type="button">Rounded corners</button><button type="button">No face to the flow</button><p class="quiz-why" hidden>Rounding reduces energy loss.</p></div>

</div>

<div class="tcard">

## In short
- III: strong jumps, short basin.
- IV: weak jumps, extra tailwater.
- Follow the tested proportions.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Sections 8.3 and 8.4.
- US Bureau of Reclamation (1987). Design of Small Dams, 3rd edition.
- Peterka, A. J. (1978). USBR Engineering Monograph 25.
- American Society of Civil Engineers (1957). Hydraulic design of stilling basins. J. Hydraulics Division, paper 1406.

</div>

</article>
