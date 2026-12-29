+++
title = "Canal drops 4: vertical (Sarda) drop"
description = "Crest shape and level, cistern size and floor length of a Sarda type vertical drop."
url = "/learn/hydraulics/cd-sarda-vertical-drop/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 93
weight = 93
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The **Sarda type fall** is a crest wall with water dropping freely into a shallow cistern. The canal is not narrowed, so the crest length is about the bed width.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Vertical drop with a crest wall and a cistern below" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 100H150V55H185L195 150H330L345 130H420"/><path d="M20 40H140Q185 35 215 90Q235 140 280 100Q330 75 420 80" stroke="#1c7ed6" stroke-width="3"/><path d="M150 100V165M400 130V165" stroke="#e8590c" stroke-width="4"/><g stroke="none" fill="currentColor" font-size="13"><text x="40" y="30">upstream level</text><text x="160" y="75">crest</text><text x="235" y="168">cistern floor</text><text x="305" y="68">downstream level</text></g></svg>

</div>

<div class="tcard">

## Crest shape and discharge
| Discharge | Crest | Discharge formula (metric) | Crest width B |
|---|---|---|---|
| up to about 14 m³/s | rectangular, downstream face batter 1:8 | Q = 1.84 L H^1.5 (H/B)^(1/6) | 0.55 √d |
| above about 14 m³/s | trapezoidal, faces 1:3 and 1:8 | Q = 1.99 L H^1.5 (H/B)^(1/6) | 0.55 √(H + d) (top width) |

L = crest length, H = head over the crest including velocity head, d = height of crest above the downstream bed.

</div>

<div class="tcard">

## Crest level
<p class="hd-eq">crest level = upstream water level + velocity head − H</p>

</div>

<div class="tcard">

## Cistern
<p class="hd-eq">length L<sub>c</sub> = 5 √(H H<sub>L</sub>),   depth x = ¼ (H H<sub>L</sub>)^(2/3)</p>

</div>

<div class="tcard">

## Downstream floor and walls
A common rule for the length of floor beyond the crest is

<p class="hd-eq">L<sub>d</sub> = 2 (D + 1.2) + H<sub>L</sub></p>

where D is the downstream full supply depth. Wing walls upstream are curved; downstream they are kept vertical for a length and then warped to the canal side slope. Pitching protects the bed beyond the floor.


<details><summary>H = 0.7 m and H<sub>L</sub> = 1.5 m. Find the cistern length and depth.</summary>

L<sub>c</sub> = 5√1.05 = **5.12 m**; x = ¼ × 1.05^(2/3) = **0.26 m**.

</details>

</div>

<div class="tcard">

## The drawings
<figure class="em-fig hec-fig"><img src="/img/cd/sarda-section.png" loading="lazy" alt="Longitudinal section of a Sarda type fall with the symbols used below"><figcaption>Longitudinal section of a Sarda type fall with the symbols used below</figcaption></figure>

<figure class="em-fig hec-fig"><img src="/img/cd/sarda-plan.png" loading="lazy" alt="Plan: curved wings upstream, straight walls at the cistern, warped wings and pitching downstream"><figcaption>Plan: curved wings upstream, straight walls at the cistern, warped wings and pitching downstream</figcaption></figure>

</div>

<div class="tcard">

## Why this shape
The fall was developed for the Sarda canal system in India, where the soil is sandy and a deep cut would reach groundwater. So the drop is kept low, the canal is not narrowed, and the cistern is shallow.

</div>

<div class="tcard">

## Crest shapes
<figure class="em-fig hec-fig"><img src="/img/cd/crest-shapes.png" loading="lazy" alt="The two crest sections and their top widths"><figcaption>The two crest sections and their top widths</figcaption></figure>

The rectangular crest has a vertical upstream face and a slightly battered downstream face. The larger trapezoidal crest has sloping faces on both sides for stability.

</div>

<div class="tcard">

## Deriving the head
The discharge formula has H on both sides through (H/B)^(1/6). Solve it directly:

<p class="hd-eq">H^(5/3) = Q B^(1/6) / (C L),   C = 1.84 or 1.99</p>

<figure class="em-fig hec-fig"><img src="/img/cd/rating-curve.png" loading="lazy" alt="Head against discharge for an 8 m crest, B = 0.82 m"><figcaption>Head against discharge for an 8 m crest, B = 0.82 m</figcaption></figure>


<p class="out-label">Results</p>

```text
Q =   3.0 m3/s   H = 0.377 m
Q =   5.0 m3/s   H = 0.513 m
Q =   7.5 m3/s   H = 0.654 m
Q =  10.0 m3/s   H = 0.777 m
Q =  14.0 m3/s   H = 0.951 m
```

Read the table: at low flow the head is small, so the upstream level falls less than the canal's normal depth would. Designers check half discharge as well as full.

</div>

<div class="tcard">

## Cistern charts
<figure class="em-fig hec-fig"><img src="/img/cd/cistern-chart.png" loading="lazy" alt="Cistern length and depth from the two empirical formulas"><figcaption>Cistern length and depth from the two empirical formulas</figcaption></figure>

</div>

<div class="tcard">

## Floor, walls and protection, item by item
| Part | Usual practice |
|---|---|
| Upstream floor | short, with a cutoff at its start |
| Upstream wings | circular, radius several times H, running into the bank |
| Crest wall | brick or concrete masonry, coped with strong concrete |
| Drain holes | at upstream bed level, to empty the canal for repair |
| Cistern | level floor, depth x below the downstream bed |
| Downstream wings | vertical for the cistern length, then warped to the canal slope |
| Pitching | stone on filter beyond the floor, ending in a toe wall |
| End sill | low, to lift the fast bottom flow |

</div>

<div class="tcard">

## Design order
1. Fix discharge, bed width, depths and levels up and down.
2. Choose rectangular or trapezoidal crest.
3. Solve H and B together.
4. Set the crest level.
5. Size the cistern.
6. Fix floor lengths and cutoffs from seepage (next lesson).
7. Size walls and protection.


<details><summary>Q = 6 m³/s, L = 6 m, B = 0.8 m, rectangular crest. Find H.</summary>

H^(5/3) = 6 × 0.8^(1/6)/(1.84 × 6) = 0.524, so H = **0.68 m**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using H without the velocity head on a fast approach channel.
- Making the crest narrower than the bed, which concentrates the flow.
- Leaving out drain holes that keep the space under the nappe at air pressure.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In the discharge formula, H is…</p><button type="button" data-ok>Head over the crest including velocity head</button><button type="button">The drop height</button><button type="button">The canal depth</button><p class="quiz-why" hidden>It is measured from the crest to the energy line.</p></div>

<div class="quiz-q"><p>For 30 m³/s a Sarda fall normally uses…</p><button type="button" data-ok>A trapezoidal crest</button><button type="button">A rectangular crest</button><button type="button">No crest</button><p class="quiz-why" hidden>Above about 14 m³/s.</p></div>

<div class="quiz-q"><p>A larger head loss makes the cistern…</p><button type="button" data-ok>Longer and deeper</button><button type="button">Shorter</button><button type="button">Unchanged</button><p class="quiz-why" hidden>Both formulas grow with H H<sub>L</sub>.</p></div>

</div>

<div class="tcard">

## In short
- Find H from the crest formula.
- Set the crest level from the energy line.
- Size the cistern from H and H<sub>L</sub>.

</div>

<div class="tcard">

## References
- Garg, S. K. Irrigation Engineering and Hydraulic Structures (Sarda type fall). Khanna Publishers.
- Punmia, B. C. and Lal, P. B. B. Irrigation and Water Power Engineering.

</div>

</article>
