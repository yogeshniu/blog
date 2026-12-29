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
