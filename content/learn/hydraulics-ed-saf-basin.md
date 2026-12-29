+++
title = "HEC-14 notes 14: the SAF basin"
description = "The Saint Anthony Falls stilling basin: a short basin for Froude 1.7 to 17."
url = "/learn/hydraulics/ed-saf-basin/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 80
weight = 80
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The **SAF basin**, developed at the Saint Anthony Falls laboratory, suits small structures. It works from Fr 1.7 to 17 and is much shorter than a free jump.

</div>

<div class="tcard">

## Plan view
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Plan of an SAF basin with chute blocks, a row of baffle blocks and an end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 35H330L390 10M20 135H330L390 160"/><path d="M80 45h22M80 65h22M80 85h22M80 105h22M80 125h22" stroke="#e8590c" stroke-width="10"/><path d="M180 55h14M180 75h14M180 95h14M180 115h14" stroke="#e8590c" stroke-width="10"/><path d="M325 35V135" stroke="#e8590c" stroke-width="7"/><g stroke="none" fill="currentColor" font-size="13"><text x="55" y="160">chute blocks</text><text x="165" y="160">baffles at L<tspan dy="3" font-size="10">B</tspan><tspan dy="-3">/3</tspan></text><text x="290" y="25">sill</text></g></svg>

</div>

<div class="tcard">

## Sequent depth and length
The factor C is less than 1, so less tailwater is needed than for the USBR basins.

| Fr₁ | C |
|---|---|
| 1.7 to 5.5 | 1.1 − Fr₁²/120 |
| 5.5 to 11 | 0.85 |
| 11 to 17 | 1.0 − Fr₁²/800 |

<p class="hd-eq">L<sub>B</sub> = 4.5 y₂ / (C Fr₁^0.76)</p>

</div>

<div class="tcard">

## The elements
| Element | Rule |
|---|---|
| Chute block height | y₁ |
| Number of chute blocks | W<sub>B</sub> / (1.5 y₁), width and gap W<sub>B</sub> / (2N), half block at each wall |
| Baffle height | y₁ |
| Baffle position | L<sub>B</sub>/3 after the chute blocks |
| Share of width blocked by baffles | 40 to 55% |
| End sill height | 0.07 y₂ / C |
| Side wall height | at least y₂ (1 + 1/(3C)) |
| Flare | no more than 1 in 2 each side |

</div>

<div class="tcard">

## Worked example
W<sub>B</sub> = 3.0 m, y₁ = 0.348 m, Fr₁ = 6.1.


<p class="out-label">Results</p>

```text
y2 = 2.41 m, basin length 3.2 m
6 chute blocks and 6 baffles, 0.35 m high, 0.25 m wide
baffles 1.1 m after the chute blocks, blocking 50% of the width
end sill 0.20 m, side wall at least 3.4 m
```

</div>

<div class="tcard">

## The three basins side by side
For the same box culvert and flood, HEC-14 found the SAF basin the shortest and shallowest, then USBR III. The free jump basin was by far the longest and deepest.

</div>

<div class="tcard">

## Finishing the basin
Wingwalls as high as the basin walls, preferably at 45°, and a cutoff wall deeper than any scour expected at the end.

</div>

<div class="tcard">

## HEC-14 8.5: SAF stilling basin
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-5.png" loading="lazy" alt="HEC-14 Figure 8.5: SAF basin, plan and section (Blaisdell, 1959)"><figcaption>HEC-14 Figure 8.5: SAF basin, plan and section (Blaisdell, 1959)</figcaption></figure>
For box culverts W<sub>B</sub> equals the culvert width. For pipes use the larger of the diameter and

<p class="hd-eq">W<sub>B</sub> = 1.7 D<sub>o</sub> (Q / (g^0.5 D<sub>o</sub>^2.5))</p>

With a flared basin (z horizontal to 1 along):

<p class="hd-eq">width at baffles W<sub>B2</sub> = W<sub>B</sub> + 2 z L<sub>B</sub>/3,   width at sill W<sub>B3</sub> = W<sub>B</sub> + 2 z L<sub>B</sub></p>

Baffles: N<sub>B</sub> = W<sub>B2</sub>/(1.5 y₁), width and gap W<sub>B2</sub>/(2 N<sub>B</sub>), none closer to a side wall than 3y₁/8, top thickness 0.2 h₃ with 1:1 back slope. Wingwalls as long and high as the side walls, top slope 1H:1V, best at 45°.

**Manual result:** floor 27.8 m, y₁ = 0.348 m, Fr₁ = 6.1, C = 0.85, y₂ = 2.41 m, L<sub>B</sub> = 3.2 m, total 12.4 m.

</div>

<div class="tcard">

## Length compared with a free jump
The SAF basin came from model tests at the St. Anthony Falls laboratory, aimed at small outlet works. It is several times shorter than a free jump.


<p class="out-label">Results</p>

```text
Fr1 =  3.0: C = 1.03, depth 1.35 m, SAF length 2.5 m, free jump about 7.9 m
Fr1 =  5.0: C = 0.89, depth 2.06 m, SAF length 3.4 m, free jump about 13.8 m
Fr1 =  7.0: C = 0.85, depth 2.80 m, SAF length 4.0 m, free jump about 19.8 m
Fr1 = 10.0: C = 0.85, depth 4.06 m, SAF length 4.4 m, free jump about 28.7 m
```

</div>

<div class="tcard">

## Sizing the elements
| Element | Rule |
|---|---|
| Chute blocks | height y₁, width and gap about 0.75 y₁ |
| Floor blocks | at L<sub>B</sub>/3 from the chute blocks, covering 40 to 55% of the width |
| Floor block placing | opposite the gaps of the chute blocks |
| End sill | about 0.07 y₂ |
| Side walls | freeboard about y₂/3 above tailwater |

</div>

<div class="tcard">

## Construction notes
- A cutoff wall below the end sill protects against undermining.
- Wingwalls guide the flow out and hold the banks.
- Drainage under the floor relieves uplift.


<details><summary>Which basin would you try first for Fr = 8 and a short space?</summary>

The **SAF basin**.

</details>


<details><summary>What is the cost of the shorter basin?</summary>

Less safety margin and more reliance on blocks, which debris can damage.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using C = 1 for an SAF basin.
- Placing a baffle close against a side wall.
- Leaving out the cutoff wall.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The SAF basin covers Fr₁ of…</p><button type="button" data-ok>1.7 to 17</button><button type="button">Below 1 only</button><button type="button">Above 20</button><p class="quiz-why" hidden>A wide range.</p></div>

<div class="quiz-q"><p>Compared with a free jump basin, the SAF basin is…</p><button type="button" data-ok>Much shorter</button><button type="button">Longer</button><button type="button">The same</button><p class="quiz-why" hidden>The blocks do part of the work.</p></div>

<div class="quiz-q"><p>The baffles should block about…</p><button type="button" data-ok>40 to 55% of the width</button><button type="button">100%</button><button type="button">5%</button><p class="quiz-why" hidden>Enough to act, with room to pass.</p></div>

</div>

<div class="tcard">

## In short
- C depends on Fr₁.
- L<sub>B</sub> = 4.5 y₂ / (C Fr^0.76).
- Short, economical, wide range.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 8.5.
- Blaisdell, F. W. (1959). The SAF Stilling Basin. US Government Printing Office.

</div>

</article>
