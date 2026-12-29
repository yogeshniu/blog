+++
title = "HEC-14 notes 23: forces and review"
description = "Drag on blocks and baffles, and a one-page review of the HEC-14 chapters."
url = "/learn/hydraulics/ed-anchoring-and-summary/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 89
weight = 89
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Blocks only work if they stay in place. HEC-14 Appendix C gives the force they must resist.

</div>

<div class="tcard">

## Drag on a block
<p class="hd-eq">F<sub>D</sub> = C<sub>D</sub> A<sub>F</sub> ρ V<sub>a</sub>² / 2</p>

CD up to 1.98 for a sharp rectangular block, AF is the face area and Va the approach velocity. Use the worst case, the velocity at the first row.

</div>

<div class="tcard">

## Holding it down
<svg class="em-svg" viewBox="0 0 440 140" role="img" aria-label="Drag force on a block trying to overturn it, resisted by anchors" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 90H420"/><path d="M180 90V40H240V90"/><path d="M90 65H176M162 57L178 65L162 73" stroke="#1c7ed6" stroke-width="4"/><path d="M200 90V125M193 115L200 127L207 115" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="100" y="52">F<tspan dy="3" font-size="10">D</tspan><tspan dy="-3"></tspan></text><text x="212" y="118">anchor F<tspan dy="3" font-size="10">A</tspan><tspan dy="-3"></tspan></text><text x="248" y="68">height h</text></g></svg>

The drag acts at mid-height and tries to tip the block over its downstream edge. The anchors resist:

<p class="hd-eq">F<sub>A</sub> = h F<sub>D</sub> / (2 L<sub>c</sub>)</p>

Lc is the distance from the downstream edge to the anchors.


<p class="out-label">Results</p>

```text
block 0.5 m x 0.45 m at 8.0 m/s: drag = 14.3 kN
anchor force = 10.7 kN
```

One small block can carry more than a tonne of force.

</div>

<div class="tcard">

## The whole manual on one page
| HEC-14 chapter | Main idea | Lessons |
|---|---|---|
| 1 Design concepts | five steps and choosing a type | 1, 2 |
| 2 Erosion hazards | inlet, outlet, degradation | 3 |
| 3 Outlet velocity | brink or normal depth | 4 |
| 4 Flow transitions | flare tan θ = 1/(3Fr) | 5 |
| 5 Scour | estimate the hole first | 6, 7 |
| 6 Hydraulic jump | momentum gives y₂ | 8 |
| 7 Internal dissipators | tumbling, roughness, baffles, weirs | 9 to 11 |
| 8 Stilling basins | free jump, USBR III and IV, SAF | 12 to 14 |
| 9 Stream bed level | CSU, Contra Costa, hook, impact | 15 to 17 |
| 10 Riprap | basin and apron | 18, 19 |
| 11 Drop structures | straight and box inlet | 20, 21 |
| 12 Stilling wells | vertical pit | 22 |

</div>

<div class="tcard">

## Before you design
- Read the chapter in [the manual itself](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf). These notes leave out charts, figures and conditions.
- Check the units. The manual gives metric and US versions of each constant.
- Check the limits of every method. Most come from laboratory models.
- Plan inspection and repair.

</div>

<div class="tcard">

## Appendices of HEC-14
| Appendix | Content |
|---|---|
| A | metric system and conversion |
| B | open channel geometry and critical depth aids |
| C | structural forces on roughness elements (this lesson) |
| D | riprap apron sizing formulas (lesson 19) |

For tumbling flow and increased resistance, take V<sub>a</sub> as the normal velocity of the barrel without elements.

</div>

<div class="tcard">

## Worked force
A block face 0.3 m by 0.4 m in water moving at 6 m/s, C<sub>D</sub> = 1.9.


<p class="out-label">Results</p>

```text
drag on the block = 4.1 kN
anchor force = 2.5 kN
```

The drag grows with the square of velocity: doubling the speed means four times the force. Anchors and reinforcement are designed for this, with a safety factor.

</div>

<div class="tcard">

## A revision walk through the manual
| Question | Where to look |
|---|---|
| What is the outlet velocity? | lesson 4 |
| Will it scour, and how much? | lessons 6 and 7 |
| Can the flow simply spread? | lesson 5 |
| Can energy go inside the culvert? | lessons 9 to 11 |
| Does a jump basin fit? | lessons 8, 12 to 14 |
| Is tailwater missing? | lessons 15 to 19 |
| Is there a drop to take? | lessons 20 and 21 |
| Very tight space? | lesson 22 |

</div>

<div class="tcard">

## One problem from start to finish
An outlet gives 7 m/s at 0.4 m depth into a channel that stands 2 m/s. Fr = 3.5, the tailwater is low and boulders are few. A free jump needs tailwater that is absent; a riprap basin handles Fr below 3 comfortably, so check it at this value or first flare the outlet to lower Fr, then size stone and pool. Compare with an impact basin, which works at this Froude number without tailwater. Choose on cost and maintenance.


<details><summary>Velocity rises from 4 to 8 m/s. How does drag change?</summary>

It becomes **four times** as large.

</details>


<details><summary>Which lesson would you open first for an unknown soil below an outlet?</summary>

Scour: lesson 6 for sand and gravel, lesson 7 for clay. Test the soil.

</details>

</div>

<div class="tcard">

## Common mistakes
- Designing the hydraulics and not the anchors.
- Using a formula outside its tested range.
- Treating a study note as a design code.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Drag on a block grows with velocity…</p><button type="button" data-ok>Squared</button><button type="button">Directly</button><button type="button">Not at all</button><p class="quiz-why" hidden>F<sub>D</sub> has V².</p></div>

<div class="quiz-q"><p>Which value of V<sub>a</sub> should be used?</p><button type="button" data-ok>The worst case at the first row</button><button type="button">The exit velocity</button><button type="button">The average over a year</button><p class="quiz-why" hidden>The anchors must survive the largest load.</p></div>

<div class="quiz-q"><p>Before sizing a dissipator you should…</p><button type="button" data-ok>Estimate the natural scour hole</button><button type="button">Choose the block colour</button><button type="button">Ignore tailwater</button><p class="quiz-why" hidden>It tells you whether one is needed.</p></div>

</div>

<div class="tcard">

## In short
- Anchor every block for its drag.
- Most methods are model results with limits.
- Design from the manual, review with these notes.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Appendices A to D.
- Horner, S. F. (1965). Fluid Dynamic Drag.

</div>

</article>
