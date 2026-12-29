+++
title = "HEC-14 notes 6: scour in sand, gravel"
description = "Estimate the scour hole at a culvert outlet in sand and gravel with HEC-14."
url = "/learn/hydraulics/ed-scour-sand-gravel/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 72
weight = 72
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Before building anything, estimate the hole the water would dig on its own. If it does no harm, you may not need a dissipator.

</div>

<div class="tcard">

## The shape of a scour hole
<svg class="em-svg" viewBox="0 0 440 160" role="img" aria-label="Scour hole with depth h, length L and the deepest point at 0.4 of the length" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40H120M20 70H120"/><path d="M120 70Q160 130 200 130T340 70H420"/><path d="M120 70H340" stroke-dasharray="5 4"/><path d="M200 70V128M194 118L200 128L206 118" stroke="#e8590c"/><path d="M120 148H340M130 143L120 148L130 153M330 143L340 148L330 153" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="208" y="105">h<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"></tspan></text><text x="225" y="145">L<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"></tspan></text><text x="140" y="60">0.4 L<tspan dy="3" font-size="10">s</tspan><tspan dy="-3"> to deepest point</tspan></text></g></svg>

</div>

<div class="tcard">

## One equation, four answers
HEC-14 uses one form for the depth hs, width Ws, length Ls and volume Vs:

<p class="hd-eq">size / R<sub>c</sub> (volume / R<sub>c</sub>³) = C<sub>s</sub> C<sub>h</sub> (α / σ^(1/3)) (Q / √(g R<sub>c</sub>^5))^β (t / 316)^θ</p>

- Rc is the hydraulic radius of the full barrel (D/4 for a pipe).
- t is the flood duration in **minutes**. Use 30 if unknown.
- σ = √(D84 / D16) describes how mixed the soil is. Typical: 2.10 gravel, 1.87 sand.

| Size | α | β | θ |
|---|---|---|---|
| Depth | 2.27 | 0.39 | 0.06 |
| Width | 6.94 | 0.53 | 0.08 |
| Length | 17.10 | 0.47 | 0.10 |
| Volume | 127.08 | 1.24 | 0.18 |

</div>

<div class="tcard">

## Two corrections
Ch for an outlet raised above the bed (Hd in pipe diameters), and Cs for culvert slope.

| Hd | Depth | Width | Length | Volume |
|---|---|---|---|---|
| 0 | 1.00 | 1.00 | 1.00 | 1.00 |
| 1 | 1.22 | 1.51 | 0.73 | 1.28 |
| 2 | 1.26 | 1.54 | 0.73 | 1.47 |
| 4 | 1.34 | 1.66 | 0.73 | 1.55 |

| Slope | Depth | Width | Length | Volume |
|---|---|---|---|---|
| 0% | 1.00 | 1.00 | 1.00 | 1.00 |
| 2% | 1.03 | 1.28 | 1.17 | 1.30 |
| 5% | 1.08 | 1.28 | 1.17 | 1.30 |
| over 7% | 1.12 | 1.28 | 1.17 | 1.30 |

</div>

<div class="tcard">

## Worked example
A 457 mm pipe carries 0.764 m³/s. It is 2 diameters above the bed, slope 2%, sand (σ = 1.87), 30 minutes.


<p class="out-label">Results</p>

```text
depth    1.13 m
width    8.81 m
length   7.06 m
volume  27.87 m³
```

A half-metre pipe can dig a hole over a metre deep and several metres wide.

</div>

<div class="tcard">

## What else matters
- The largest holes form when tailwater is below half the culvert height.
- A headwall moves the hole downstream but hardly changes its size. Take the headwall foundation down at least to the scour depth.

</div>

<div class="tcard">

## HEC-14 5.1.1 to 5.1.5: what changes the hole
| Factor | Effect |
|---|---|
| Geometry (5.1.1) | depth, width, length and volume each have their own coefficients; deepest at 0.4 L<sub>s</sub> |
| Time (5.1.2) | most scour happens early; use 30 minutes if the flood duration is unknown |
| Headwall (5.1.3) | shifts the hole downstream, same size |
| Drop height (5.1.4) | raised outlet: deeper, wider, shorter |
| Slope (5.1.5) | steeper culvert: larger hole |

</div>

<div class="tcard">

## HEC-14 5.1.6: design procedure

<ol class="flow"><li>Peak discharge and its duration<small>t in minutes</small></li><li>Full-flow hydraulic radius<small>R<sub>c</sub></small></li><li>Outlet height ratio<small>H<sub>d</sub> = drop height / diameter</small></li><li>Coefficients<small>Tables 5.1, 5.2 and 5.3</small></li><li>Soil spread<small>σ = (D₈₄/D₁₆)^0.5 from a sieve test</small></li><li>Depth, width, length, volume<small>equation 5.1</small></li><li>Deepest point<small>L<sub>m</sub> = 0.4 L<sub>s</sub></small></li></ol>
<p class="flow-cap">Scour in sand and gravel</p>


The soil is called well graded (mixed) when σ is large and uniform when σ is below about 1.5.

</div>

<div class="tcard">

## How a scour hole forms
The jet strikes the bed and lifts grains. A hole opens and water in it forms a cushion. As the hole deepens, the jet's force at the bottom weakens until it can no longer move the grains. Most of this happens in the first minutes of a flood, which is why duration enters with a small power.

</div>

<div class="tcard">

## Using the equation, checklist
1. Compute the hydraulic radius of the barrel flowing full.
2. Note whether the outlet is above the bed (drop height).
3. Take coefficients for depth, width, length and volume separately.
4. Compute σ from the sieve test.
5. Use the flood peak duration in minutes.

</div>

<div class="tcard">

## What changes the answer
The discharge intensity Q/√(g R<sub>c</sub>⁵) has the largest effect.


<p class="out-label">Results</p>

```text
Q = 1.0: discharge intensity = 6.5
Q = 2.0: discharge intensity = 13.0
Q = 4.0: discharge intensity = 25.9
t =  15 min: time factor (power 0.1) = 0.74
t =  30 min: time factor (power 0.1) = 0.79
t = 120 min: time factor (power 0.1) = 0.91
t = 316 min: time factor (power 0.1) = 1.00
```

Doubling the discharge doubles the intensity. Changing the duration from 30 to 120 minutes changes the hole by only about 15% when the time exponent is near 0.1.

</div>

<div class="tcard">

## What to do with the answer
| Result | Action |
|---|---|
| Hole small and far from the road fill | accept it, maybe add a cutoff wall |
| Hole reaches the fill or a property | protect or dissipate |
| Hole deeper than the cutoff wall | deepen the wall or prevent the hole |

A predicted hole can be the design itself: some outlets are built with a pre-shaped, rock-lined pool of about that size.


<details><summary>Which has the greater effect on depth: doubling Q or doubling the flood duration?</summary>

**Doubling Q**, by far.

</details>


<details><summary>Where is the hole deepest?</summary>

About 0.4 of its length from the outlet.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the pipe diameter where Rc is needed.
- Putting time in hours.
- Using this sand equation for clay.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For a round pipe flowing full, Rc is…</p><button type="button" data-ok>D/4</button><button type="button">D/2</button><button type="button">D</button><p class="quiz-why" hidden>Area divided by wetted perimeter.</p></div>

<div class="quiz-q"><p>Where is the hole deepest?</p><button type="button" data-ok>About 0.4 of its length from the outlet</button><button type="button">At the far end</button><button type="button">Exactly under the outlet</button><p class="quiz-why" hidden>Lm = 0.4 Ls.</p></div>

<div class="quiz-q"><p>A raised outlet makes the hole…</p><button type="button" data-ok>Deeper, wider and shorter</button><button type="button">Shallower and longer</button><button type="button">No different</button><p class="quiz-why" hidden>The jet falls more steeply.</p></div>

</div>

<div class="tcard">

## In short
- Estimate scour first.
- One equation form gives depth, width, length and volume.
- Correct for outlet height and slope.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 5.1.
- Bohan, J. P. (1970). Erosion and riprap requirements at culvert and storm-drain outlets. USAE WES Report H-70-2.
- Fletcher, B. P. and Grace, J. L. (1972). USAE WES Misc. Paper H-72-5.
- Abt, S. R. et al. (1985, 1987). Culvert slope and shape effects on outlet scour. J. Hydraulic Engineering, ASCE.
- Doehring, F. K. and Abt, S. R. (1994). Drop height influence on outlet scour. J. Hydraulic Engineering 120(12).
- Ruff, J. F. et al. (1982). Scour at culvert outlets in mixed bed materials. FHWA-RD-82-011.

</div>

</article>
