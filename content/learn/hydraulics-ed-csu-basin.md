+++
title = "HEC-14 notes 15: CSU rigid basin"
description = "The Colorado State University basin with staggered rows of roughness blocks."
url = "/learn/hydraulics/ed-csu-basin/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 81
weight = 81
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Chapter 9 covers dissipators built **at stream bed level**. They drain by gravity and lead straight back into the channel. The first is the CSU rigid boundary basin: a widening concrete floor with staggered rows of blocks.

</div>

<div class="tcard">

## Plan view
<svg class="em-svg" viewBox="0 0 440 180" role="img" aria-label="Plan of a flaring basin with staggered rows of roughness blocks" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 75H80L170 15H390M20 105H80L170 165H390"/><path d="M180 45h8M180 75h8M180 105h8M180 135h8M235 30h8M235 60h8M235 90h8M235 120h8M235 150h8M290 45h8M290 75h8M290 105h8M290 135h8M345 30h8M345 60h8M345 90h8M345 120h8M345 150h8" stroke="#e8590c" stroke-width="14"/><g stroke="none" fill="currentColor" font-size="13"><text x="25" y="65">W₀</text><text x="398" y="95">W<tspan dy="3" font-size="10">B</tspan><tspan dy="-3"></tspan></text></g></svg>

</div>

<div class="tcard">

## How it is calculated
The blocks exert a drag. **Momentum** balances it: what enters, plus the pressure at the outlet, equals the drag plus what leaves.

<p class="hd-eq">ρV₀Q + C<sub>p</sub> γ (y₀²/2) W₀ = C<sub>B</sub> A<sub>F</sub> N ρV<sub>A</sub>²/2 + ρV<sub>B</sub> Q + γQ² / (2 V<sub>B</sub>² W<sub>B</sub>)</p>

| Symbol | Meaning |
|---|---|
| V₀, y₀, W₀ | velocity, depth and width at the outlet |
| V<sub>A</sub> | velocity two culvert widths downstream (lesson 5) |
| V<sub>B</sub>, W<sub>B</sub> | velocity and width at the basin exit |
| N, A<sub>F</sub> | number of blocks and front area of one |
| C<sub>B</sub> | drag coefficient measured for each layout, about 0.2 to 0.7 |
| C<sub>p</sub> | pressure correction, 0.7 for a box |

For slopes of 10% or more, the weight of water in the basin is added.

</div>

<div class="tcard">

## Limits
- Block height h between 0.31 and 0.91 of the approach depth.
- Row spacing L = 6h or 12h.
- Basin width 2 to 8 culvert widths.
- Block width 2h to 8h, gaps about equal to block width, alternate rows staggered.

</div>

<div class="tcard">

## Worked example
Box 2.438 m, Q = 39.64 m³/s at 8.87 m/s and 1.829 m deep. Basin 12.19 m wide, 19 blocks each 1.524 m wide and 0.429 m high, CB = 0.38. Channel depth 1.0 m.


<p class="out-label">Results</p>

```text
exit velocity to match the channel = 3.25 m/s
drag needed  CB AF N = 4.67 m²
drag supplied        = 4.72 m²   enough
```

Four rows of blocks gave too little drag, five rows were enough. If the supplied drag is less than needed, choose a layout with more blocks.

</div>

<div class="tcard">

## Splash
Water strikes the first row and flies up. HEC-14 suggests side wall height of at least h + y<sub>A</sub> + 0.5 (V<sub>A</sub> sin 45°)²/g, or a splash shield, or putting the first rows inside the barrel.

</div>

<div class="tcard">

## HEC-14 9.1: CSU rigid boundary basin
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-1.png" loading="lazy" alt="HEC-14 Figure 9.1: CSU rigid boundary basin"><figcaption>HEC-14 Figure 9.1: CSU rigid boundary basin</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-2.png" loading="lazy" alt="HEC-14 Figure 9.2: symbols in the momentum equation"><figcaption>HEC-14 Figure 9.2: symbols in the momentum equation</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-3.png" loading="lazy" alt="HEC-14 Figure 9.3: tested layouts for width ratios 4 to 8"><figcaption>HEC-14 Figure 9.3: tested layouts for width ratios 4 to 8</figcaption></figure>
Table 9.1, drag coefficient C<sub>B</sub> for rectangular outlets (columns are 4, 5 and 6 rows where given):

| h/y<sub>A</sub> | L/h | W<sub>B</sub>/W<sub>o</sub> 2 to 4 (N 14, 17, 21) | 5 (N 15, 19, 23) | 6 (N 17, 22, 27) | 7 (rows 5, 6; N 24, 30) | 8 (N 30) |
|---|---|---|---|---|---|---|
| 0.91 | 6 | .32 .28 .24 | .32 .28 .24 | .31 .27 .23 | .26 .22 | .22 |
| 0.71 | 6 | .44 .40 .37 | .42 .38 .35 | .40 .36 .33 | .34 .31 | .29 |
| 0.48 | 12 | .60 .55 .51 | .56 .51 .47 | .53 .48 .43 | .46 .39 | .35 |
| 0.37 | 12 | .68 .66 .65 | .65 .62 .60 | .62 .58 .55 | .54 .50 | .45 |

Element width ratio W₁/W<sub>o</sub>: 0.57, 0.63, 0.60, 0.58 and 0.62 for those five columns.

Circular outlets:

| h/y<sub>A</sub> | L/h | 2 to 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| 0.91 | 6 | .21 .20 .48 | .21 .19 .17 | .21 .19 .17 | .18 .16 |
| 0.71 | 6 | .29 .27 .40 | .27 .25 .23 | .25 .23 .22 | .22 .20 |
| 0.31 | 6 | .38 .36 .34 | .36 .34 .32 | .34 .32 .30 | .30 .28 |
| 0.48 | 12 | .45 .42 .25 | .40 .38 .36 | .36 .34 .32 | .30 .28 |
| 0.37 | 12 | .52 .50 .18 | .48 .46 .44 | .44 .42 .40 | .38 .36 |

A few circular values in the first columns break the trend (0.48, 0.25, 0.18). They are printed that way in the manual; treat them with caution.

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-4.png" loading="lazy" alt="HEC-14 Figure 9.4: momentum and energy coefficients (C_p)"><figcaption>HEC-14 Figure 9.4: momentum and energy coefficients (C<sub>p</sub>)</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-5.png" loading="lazy" alt="HEC-14 Figure 9.5: splash shield"><figcaption>HEC-14 Figure 9.5: splash shield</figcaption></figure>

The procedure: outlet V<sub>o</sub>, y<sub>o</sub>, Fr; pick a layout; find V<sub>A</sub> and y<sub>A</sub> two culvert widths downstream; set h, L, W<sub>B</sub>, W₁, flare 4/7 + (10/7)L/W<sub>o</sub> to 1, C<sub>B</sub> and A<sub>F</sub> = W₁h; length L<sub>B</sub> = 2W<sub>o</sub> + L N<sub>r</sub>; check drag against the momentum equation.

For slopes of 10% or more:

<p class="hd-eq">2W<sub>o</sub> S<sub>o</sub> + y<sub>A</sub> + 0.25 (Q/(W<sub>A</sub> y<sub>A</sub>))²/2g = y<sub>o</sub> + 0.25 V<sub>o</sub>²/2g,   W<sub>A</sub> = W<sub>o</sub> (4/(3Fr) + 1)</p>

</div>

<div class="tcard">

## How it removes energy
The jet meets rows of roughness blocks just beyond a flared outlet. The rows exert drag, which slows the flow. No pool and no tailwater are needed, so it suits dry outlets.

</div>

<div class="tcard">

## The momentum bookkeeping
| Term | Meaning |
|---|---|
| ρ V<sub>o</sub> Q + pressure at the outlet | momentum arriving |
| C<sub>B</sub> A<sub>F</sub> N ρ V<sub>A</sub>²/2 | drag of all the blocks |
| ρ V<sub>B</sub> Q + pressure at the exit | momentum leaving |

If the drag is larger, V<sub>B</sub> is lower. You change the number of blocks N or their height to reach the target exit velocity.

</div>

<div class="tcard">

## Design loop in words
1. Choose the width ratio W<sub>B</sub>/W<sub>o</sub> and number of rows from the layouts.
2. Read the drag coefficient C<sub>B</sub> for your h/y<sub>A</sub> and spacing.
3. Compute the drag and solve for V<sub>B</sub> (there are two roots; take the realistic, faster-than-critical or stable one as the manual directs).
4. Compare with the allowable velocity and adjust.

</div>

<div class="tcard">

## Points in favour and against
| For | Against |
|---|---|
| works without tailwater | needs a wide floor |
| small depth of excavation | debris lodges on blocks |
| flexible layout | only tested for Fr below about 3 |


<details><summary>What is the first thing to change if V<sub>B</sub> is too high?</summary>

Add rows or make the blocks taller, within the tested ratios.

</details>


<details><summary>Why is a splash shield sometimes needed?</summary>

The first tall row can throw water into the air.

</details>

</div>

<div class="tcard">

## Common mistakes
- Forgetting the outlet pressure term.
- Using block heights outside the tested range.
- Leaving a straight path for a jet between aligned blocks.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The CSU basin is analysed with…</p><button type="button" data-ok>Momentum with a drag force</button><button type="button">Manning's equation only</button><button type="button">Darcy's law</button><p class="quiz-why" hidden>The blocks act as a force on the water.</p></div>

<div class="quiz-q"><p>Alternate rows should be…</p><button type="button" data-ok>Staggered</button><button type="button">In line</button><button type="button">Removed</button><p class="quiz-why" hidden>Every streamline should meet a block.</p></div>

<div class="quiz-q"><p>If drag supplied is less than needed…</p><button type="button" data-ok>Add more blocks or rows</button><button type="button">Remove blocks</button><button type="button">Ignore it</button><p class="quiz-why" hidden>The exit velocity would stay too high.</p></div>

</div>

<div class="tcard">

## In short
- A flaring floor with staggered blocks.
- Balance momentum with the drag CB AF N.
- Guard against splash.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 9.1.
- Simons, D. B., Stevens, M. A. and Watts, F. J. (1970). Flood Protection at Culvert Outlets. Colorado State University.
- Watts, F. J. (1968). PhD thesis, Colorado State University.
- Morris, H. M. (1968). Hydraulics of energy dissipation in steep rough channels. VPI Bulletin 19.

</div>

</article>
