+++
title = "HEC-14 notes 18: riprap basin"
description = "A pre-shaped, rock-lined scour hole used as an energy dissipator."
url = "/learn/hydraulics/ed-riprap-basin/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 84
weight = 84
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Nature digs a hole and then stops. A **riprap basin** digs that hole for it and lines it with large stone.

</div>

<div class="tcard">

## Shape
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Riprap lined pool followed by a flat apron" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40H80L120 110H260L320 60H420"/><g stroke="#e8590c"><circle cx="100" cy="85" r="7"/><circle cx="118" cy="120" r="8"/><circle cx="145" cy="122" r="8"/><circle cx="175" cy="120" r="8"/><circle cx="205" cy="123" r="8"/><circle cx="235" cy="120" r="8"/><circle cx="265" cy="117" r="8"/><circle cx="290" cy="96" r="7"/><circle cx="313" cy="76" r="7"/><circle cx="340" cy="70" r="7"/><circle cx="370" cy="70" r="7"/><circle cx="400" cy="70" r="7"/></g><path d="M80 55Q130 70 150 100Q230 45 320 45H420" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="150" y="145">pool L<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"> = 10 h<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"></tspan></tspan></text><text x="340" y="105">apron 5 h<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"></tspan></text></g></svg>

</div>

<div class="tcard">

## Depth of the pool
<p class="hd-eq">h<sub>s</sub> / y<sub>e</sub> = 0.86 (D₅₀/y<sub>e</sub>)^(−0.55) (V₀ / √(g y<sub>e</sub>)) − C₀</p>

| Tailwater TW / y<sub>e</sub> | C₀ (safe envelope) | C₀ (best fit) |
|---|---|---|
| below 0.75 | 1.4 | 2.0 |
| 0.75 to 1.0 | 4.0 (TW/y<sub>e</sub>) − 1.6 | 4.0 (TW/y<sub>e</sub>) − 1.0 |
| above 1.0 | 2.4 | 3.0 |

Use the envelope when failure would be serious, the best fit where repair is easy. The result is acceptable when h<sub>s</sub>/D₅₀ is at least 2 and D₅₀/y<sub>e</sub> at least 0.1.

</div>

<div class="tcard">

## Rules for size
| Part | Size |
|---|---|
| Pool length | 10 h<sub>s</sub>, at least 3 culvert widths |
| Apron length | 5 h<sub>s</sub>, at least 1 width |
| Total | 15 h<sub>s</sub>, at least 4 widths |
| Exit width | W₀ + 2 L<sub>B</sub>/3 |
| Rock layer | 2 D₅₀ (3 D₅₀ on the road slope), with a filter below |

</div>

<div class="tcard">

## Worked example
Box 2.44 m, Q = 22.7 m³/s, depth 1.22 m, low tailwater.


<p class="out-label">Results</p>

```text
D50 0.55 m: pool 1.88 m deep, hs/D50 = 3.4 (ok)
   pool 18.8 m, total 28.1 m, exit width 21.2 m
D50 0.75 m: pool 1.31 m deep, hs/D50 = 1.8 (below 2, not acceptable)
   pool 13.1 m, total 19.7 m, exit width 15.6 m
```

</div>

<div class="tcard">

## The exit
The flow leaves at about critical depth. Check that this velocity is no more than the channel can take. If tailwater is high (TW/y₀ above 0.75) the fast core passes through the pool, and riprap is needed further downstream (lesson 19).

</div>

<div class="tcard">

## HEC-14 10.1 and 10.1.1: the basin and its test basis
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-10-1.png" loading="lazy" alt="HEC-14 Figure 10.1: profile of the riprap basin"><figcaption>HEC-14 Figure 10.1: profile of the riprap basin</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-10-2.png" loading="lazy" alt="HEC-14 Figure 10.2: half plan of the riprap basin"><figcaption>HEC-14 Figure 10.2: half plan of the riprap basin</figcaption></figure>
The relations come from Colorado State University tests with pipes of 152 to 914 mm, boxes 305 to 610 mm wide, discharges 0.003 to 2.8 m³/s, rock of D₅₀ 6 to 177 mm and slopes 0 and 3.75%. The design equations use 149 of the runs.

</div>

<div class="tcard">

## HEC-14 10.1.2 and 10.1.3: length and high tailwater
Side walls flare 3 along to 1 across. Above TW/y<sub>e</sub> = 0.75 the hole grows longer and narrower, and the jet keeps its speed beyond the basin; find the speed downstream from the chart.
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-10-3.png" loading="lazy" alt="HEC-14 Figure 10.3: centreline velocity downstream of a submerged outlet"><figcaption>HEC-14 Figure 10.3: centreline velocity downstream of a submerged outlet</figcaption></figure>

</div>

<div class="tcard">

## HEC-14 10.1.4 and 10.1.5: rock and procedure
Rock thickness 2 D₅₀ or 1.5 D_max; on the road fill slope at the outlet 3 D₅₀ or 2 D_max. Follow HEC 11 for gradation and filter.

1. Outlet V<sub>o</sub> and y<sub>o</sub> (brink depth for mild slopes, normal depth for steep).
2. Try an available D₅₀; find C<sub>o</sub> and h<sub>s</sub>; check h<sub>s</sub>/D₅₀ and D₅₀/y<sub>e</sub>.
3. Size pool, apron and exit width.
4. Exit velocity at critical depth; compare with the allowable.
5. If TW/y<sub>o</sub> exceeds 0.75, protect further downstream.

**Manual mild slope example:** 1.83 m corrugated pipe, 3.82 m³/s: brink depth 0.82 m, V<sub>o</sub> 3.32 m/s. With D₅₀ 0.15 m the pool is 0.71 m deep and the basin 10.7 m long; exit 1.5 m/s.

</div>

<div class="tcard">

## Why a pre-shaped hole
Scour would dig a hole anyway. The riprap basin digs it first and lines it with stone big enough to stay put. The pool of water in it cushions the jet, and the raised apron at the end spreads the flow back to channel depth.

</div>

<div class="tcard">

## The tailwater coefficient
| TW / y<sub>e</sub> | C<sub>o</sub> |
|---|---|
| below 0.75 | 1.4 |
| 0.75 to 1.0 | 4.0 (TW/y<sub>e</sub>) − 1.6 |
| above 1.0 | 2.4 |

</div>

<div class="tcard">

## Trying stone sizes
y<sub>e</sub> = 0.6 m, V<sub>o</sub> = 4.5 m/s, outlet width 1.5 m, low tailwater.


<p class="out-label">Results</p>

```text
D50 0.15: pool depth 1.21 m, pool 12.1 m, basin 18.2 m, hs/D50 = 8.1 ok
D50 0.25: pool depth 0.71 m, pool 7.1 m, basin 10.6 m, hs/D50 = 2.8 ok
D50 0.35: pool depth 0.45 m, pool 4.5 m, basin 6.7 m, hs/D50 = 1.3 check
D50 0.45: pool depth 0.28 m, pool 4.5 m, basin 6.0 m, hs/D50 = 0.6 check
```

Larger stone gives a shallower and shorter basin, but it is harder to place. Compare the volume of rock and excavation.

</div>

<div class="tcard">

## Construction
- Excavate to the shape including the rock thickness.
- Place filter layer or geotextile first.
- Place graded stone; do not drop it from height, which separates the sizes.
- Keep the rock surface to the design levels, not above.


<details><summary>y<sub>e</sub> = 0.5 m, D₅₀ = 0.2 m. What is D₅₀/y<sub>e</sub>, and is it acceptable?</summary>

0.4, which is above 0.1: **acceptable**.

</details>


<details><summary>Why check hs/D₅₀ of at least 2?</summary>

The equations were fitted to pools at least that deep relative to the stone.

</details>

</div>

<div class="tcard">

## Common mistakes
- Choosing rock so large that h<sub>s</sub>/D₅₀ is under 2.
- Leaving out the filter layer, so soil washes out between stones.
- Designing for one tailwater when it varies.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Larger stone gives a pool that is…</p><button type="button" data-ok>Shallower</button><button type="button">Deeper</button><button type="button">The same</button><p class="quiz-why" hidden>It resists the jet better.</p></div>

<div class="quiz-q"><p>The total basin length is at least…</p><button type="button" data-ok>15 times the pool depth</button><button type="button">The pool depth</button><button type="button">100 m</button><p class="quiz-why" hidden>And not less than 4 culvert widths.</p></div>

<div class="quiz-q"><p>A filter layer is there to…</p><button type="button" data-ok>Stop soil washing out through the rock</button><button type="button">Clean the water</button><button type="button">Add friction</button><p class="quiz-why" hidden>Without it the basin settles and fails.</p></div>

</div>

<div class="tcard">

## In short
- A rock-lined pool and apron.
- Depth from rock size, velocity and tailwater.
- h<sub>s</sub>/D₅₀ of at least 2.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 10.1.
- Simons, D. B. et al. (1970) and Stevens, M. A. and Simons, D. B. (1971). Colorado State University reports.
- Stevens, M. A., Simons, D. B. and Watts, F. J. (1971). Riprapped basins for culvert outfalls. Highway Research Record 373.
- Brown, S. A. and Clyde, E. S. (1989). Design of Riprap Revetment, HEC 11, FHWA-IP-89-016.

</div>

</article>
