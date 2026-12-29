+++
title = "HEC-14 notes 12: stilling basins"
description = "The general stilling basin design method: entry depth, sequent depth and tailwater."
url = "/learn/hydraulics/ed-stilling-basins/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 78
weight = 78
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **stilling basin** is a concrete floor, often lower than the stream bed, where a jump is made to happen and stay.

</div>

<div class="tcard">

## Why the floor is lowered
Dropping the floor turns height into speed. The Froude number rises, and a higher Froude number gives a stronger, shorter jump. It also gives the jump enough water depth above it.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Culvert, sloping transition, depressed basin floor and rising exit to the channel" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 50H90L170 140H320L380 100H420"/><path d="M20 35H90Q110 45 175 128Q215 130 235 85Q260 55 320 65Q370 80 420 78" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="100" y="120">L<tspan dy="3" font-size="10">T</tspan><tspan dy="-3"></tspan></text><text x="235" y="160">L<tspan dy="3" font-size="10">B</tspan><tspan dy="-3"></tspan></text><text x="345" y="140">L<tspan dy="3" font-size="10">S</tspan><tspan dy="-3"></tspan></text><text x="30" y="68">z₀</text><text x="178" y="158">z₁</text><text x="382" y="118">z₃</text></g></svg>

</div>

<div class="tcard">

## Depth at the basin entry
Write energy from the outlet (level z₀) to the basin floor (level z₁), ignoring losses:

<p class="hd-eq">V₁ = √(V₀² + 2g (z₀ − z₁ + y₀ − y₁)),   y₁ = Q / (V₁ W<sub>B</sub>)</p>

Then the sequent depth, with a factor C for the basin type (1.0 for a free jump):

<p class="hd-eq">y₂ = (C y₁ / 2) (√(1 + 8 Fr₁²) − 1)</p>

</div>

<div class="tcard">

## The check that matters
<p class="hd-eq">z₁ + y₂  must not be higher than  z₃ + tailwater</p>

If it is higher, the jump will be swept out of the basin. Lower the floor and repeat.

</div>

<div class="tcard">

## The steps

<ol class="flow"><li>Outlet depth and velocity<small>lesson 4</small></li><li>Tailwater depth in the channel<small>normal depth</small></li><li class="is-ask">Is y₂ at the outlet more than the tailwater?<small>if not, no basin is needed</small></li><li>Guess floor level, width and slopes<small>slopes of 1 in 2 are usual</small></li><li>Find y₁, Fr₁, y₂ and basin length<small>check the tailwater</small></li><li>Add the blocks and sill for the chosen type<small>lessons 13 and 14</small></li></ol>
<p class="flow-cap">Stilling basin design</p>

</div>

<div class="tcard">

## Worked example: free jump basin
Box 3.0 m wide, Q = 11.8 m³/s, outlet 8.50 m/s and 0.463 m deep at level 30.50 m, tailwater 0.574 m, both transition slopes 1 in 2, culvert slope 6.5%.


<p class="out-label">Results</p>

```text
floor 28.4 m: Fr1 = 5.7, y2 = 2.76 m, total length 22.3 m
   31.16 against 29.62: jump swept out: lower the floor
floor 25.7 m: Fr1 = 7.6, y2 = 3.08 m, total length 33.6 m
   28.78 against 28.89: jump holds
```

The basin length of about 6 y₂ comes from the HEC-14 jump length chart.

</div>

<div class="tcard">

## Two more details
- The transition should not widen faster than the jet itself would: W<sub>B</sub> ≤ W₀ + 2 L<sub>T</sub> √(S<sub>T</sub>² + 1) / (3 Fr₀).
- If the slope is 1 in 2 or steeper, round the bends with radius r = y / (e^(1.5/Fr²) − 1) so the water stays on the floor.

</div>

<div class="tcard">

## HEC-14 8.1: expansion and depression
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-1.png" loading="lazy" alt="HEC-14 Figure 8.1: the general stilling basin and its symbols"><figcaption>HEC-14 Figure 8.1: the general stilling basin and its symbols</figcaption></figure>
| Symbol | Meaning |
|---|---|
| z<sub>o</sub>, z₁, z₃ | levels of culvert outlet, basin floor, basin exit |
| L<sub>T</sub>, L<sub>B</sub>, L<sub>S</sub> | lengths of the drop transition, basin, rising exit |
| S<sub>T</sub>, S<sub>S</sub> | slopes of the two transitions (1V:2H or 1V:3H) |
| W<sub>B</sub> | basin width |

<p class="hd-eq">L<sub>T</sub> = (z<sub>o</sub> − z₁)/S<sub>T</sub>,   L<sub>S</sub> = [L<sub>T</sub> (S<sub>T</sub> − S<sub>o</sub>) − L<sub>B</sub> S<sub>o</sub>] / (S<sub>S</sub> + S<sub>o</sub>),   z₃ = L<sub>S</sub> S<sub>S</sub> + z₁</p>

</div>

<div class="tcard">

## HEC-14 8.2: general design procedure
1. Outlet depth, velocity and Fr.
2. Tailwater depth in the receiving channel.
3. Sequent depth of the outlet flow with C = 1. If it is below the tailwater, no basin is needed.
4. Trial floor level, width and slopes; entry depth and Fr₁.
5. Sequent depth, basin length and exit level; repeat until the tailwater holds the jump.
6. Radius of the curved transitions.
7. Size blocks and sill for the chosen basin.

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-8-2.png" loading="lazy" alt="HEC-14 Figure 8.2: basin length L_B/y₂ against Fr₁"><figcaption>HEC-14 Figure 8.2: basin length L<sub>B</sub>/y₂ against Fr₁</figcaption></figure>

</div>

<div class="tcard">

## HEC-14 Tables 8.1 and 8.2: ranges and comparison
| Basin | Fr₁ |
|---|---|
| USBR III | 4.5 to 17 |
| USBR IV | 2.5 to 4.5 |
| SAF | 1.7 to 17 |

For one 3.0 m box culvert at 11.8 m³/s, the manual's total lengths are:

| Basin | Total length | Fr₁ | Floor level |
|---|---|---|---|
| Free jump | 33.7 m | 7.6 | 25.7 m |
| USBR III | 20.5 m | 6.9 | 26.7 m |
| USBR IV (outside its range, for comparison) | 38.1 m | 8.0 | 25.0 m |
| SAF | 12.4 m | 6.1 | 27.8 m |

</div>

<div class="tcard">

## Why the basin is a loop calculation
The entry velocity depends on the floor level. The floor level depends on the jump depth. The jump depth depends on the entry velocity. So we guess a floor level, compute, and correct.

</div>

<div class="tcard">

## The loop, shown
Culvert outlet at level 30.0 m, velocity 8.0 m/s, depth 0.60 m. Box 2.0 m wide feeding a 3.0 m basin, Q = 9.6 m³/s. Downstream bed 29.0 m with 1.2 m tailwater.


<p class="out-label">Results</p>

```text
floor 29.0: Fr1 = 5.2, water level needed 31.31 m, available 30.2 m, too high
floor 28.5: Fr1 = 5.6, water level needed 30.89 m, available 30.2 m, too high
floor 28.0: Fr1 = 6.0, water level needed 30.46 m, available 30.2 m, too high
floor 27.5: Fr1 = 6.4, water level needed 30.03 m, available 30.2 m, OK
```

Lowering the floor raises Fr but lowers the needed water level. The first floor level marked OK is the answer, refined between the last two rows.

</div>

<div class="tcard">

## Total length
A basin is three pieces: the drop transition, the basin and the rising exit. A deeper floor makes both slopes longer. This is why a basin with blocks, shorter and shallower, is often cheaper in total.

</div>

<div class="tcard">

## Dimensions to carry forward
| From the calculation | Used for |
|---|---|
| y₁ and Fr₁ | block sizes |
| y₂ | wall height and basin length |
| V at the exit | riprap beyond the basin |
| Floor level | excavation and drainage |


<details><summary>Why is a sill placed at the basin end?</summary>

It lifts the fast water near the floor and helps hold the jump.

</details>


<details><summary>What happens if tailwater is overestimated?</summary>

The jump leaves the basin and attacks the bed downstream.

</details>

</div>

<div class="tcard">

## Common mistakes
- Not repeating the trial when tailwater is short.
- Widening the floor faster than the water can spread.
- Forgetting a cutoff wall at the end of the basin.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Lowering the basin floor makes Fr₁…</p><button type="button" data-ok>Larger</button><button type="button">Smaller</button><button type="button">Zero</button><p class="quiz-why" hidden>Height becomes velocity.</p></div>

<div class="quiz-q"><p>The jump is swept out when…</p><button type="button" data-ok>Tailwater is too low</button><button type="button">Tailwater is high</button><button type="button">The floor is deep</button><p class="quiz-why" hidden>There is not enough depth to hold it.</p></div>

<div class="quiz-q"><p>For a free jump basin the factor C is…</p><button type="button" data-ok>1.0</button><button type="button">0.5</button><button type="button">2.0</button><p class="quiz-why" hidden>Appurtenances change it in the other types.</p></div>

</div>

<div class="tcard">

## In short
- Drop the floor, find y₁, then y₂.
- Compare z₁ + y₂ with the tailwater level.
- Iterate.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Sections 8.1 and 8.2.
- Meshgin, K. and Moore, W. L. (1970). Radial flow energy dissipators. University of Texas Research Report 116-2F.
- US Bureau of Reclamation (1987). Design of Small Dams.

</div>

</article>
