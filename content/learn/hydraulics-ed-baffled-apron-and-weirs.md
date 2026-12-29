+++
title = "HEC-14 notes 11: chutes and weirs"
description = "The USBR Type IX baffled apron, broken-back culverts and outlet weirs."
url = "/learn/hydraulics/ed-baffled-apron-and-weirs/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 77
weight = 77
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Chapter 7 ends with three more ways of removing energy along the way: a blocked chute, a broken-back culvert and a weir near the outlet.

</div>

<div class="tcard">

## Baffled apron (USBR Type IX)
Rows of staggered blocks down a steep chute. The water never gets fast, so no basin or tailwater is needed.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Staggered baffle blocks on a sloping chute" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H100L340 150H420"/><path d="M140 50l12-20 18 9-12 20M200 80l12-20 18 9-12 20M260 110l12-20 18 9-12 20M320 140l12-20 18 9-12 20" fill="#e8590c" stroke="#e8590c"/><path d="M30 18H100Q150 30 160 22Q190 75 215 55Q250 105 275 85Q310 138 335 115Q370 145 420 138" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="90" y="120">slope 1 in 4 to 1 in 2</text></g></svg>

| Rule | Value |
|---|---|
| Slope | 25 to 50% |
| Discharge per metre width | up to 5.6 m³/s per m |
| Block height H | 0.8 × critical depth (up to 0.9) |
| Block width and gap | about 1.5 H, never less than H |
| Rows | at least four, last ones buried below the bed |
| Side wall height | 3 H |

The velocity at the bottom is about a third of critical velocity or less.


<p class="out-label">Results</p>

```text
critical depth 0.82 m, critical velocity 2.84 m/s
block height 0.66 m, width and gap 0.99 m
```

</div>

<div class="tcard">

## Broken-back culvert
A culvert laid in two slopes, steep then flat. A jump can form in the flat part, so energy is lost inside the barrel. It happens if the tailwater is strong enough, or if friction slows the fast flow until its Froude number falls to about 1.7. The flat part must be long enough to hold the jump. Keep the steep part no steeper than about 1.4 in 1.

</div>

<div class="tcard">

## Outlet weir
A low wall about 3 m inside the outlet of a box forces a jump.

<svg class="em-svg" viewBox="0 0 440 130" role="img" aria-label="A low weir near a culvert outlet holding a jump upstream of it" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 105H420"/><path d="M290 105V65H302V105" fill="#e8590c" stroke="#e8590c"/><path d="M20 90H90Q140 30 290 35Q300 30 320 50Q335 85 420 85" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="240" y="90">h<tspan dy="3" font-size="10">w</tspan><tspan dy="-3"></tspan></text><text x="30" y="80">y₁</text><text x="370" y="76">y₀ outlet</text><text x="140" y="125">L<tspan dy="3" font-size="10">w</tspan><tspan dy="-3"> = 5 y₂</tspan></text></g></svg>

<p class="hd-eq">h<sub>w</sub> = (0.0331 Fr² + 0.4385 Fr − 0.6534) y₁</p>

It applies to rectangular culverts with Fr from 2 to 7. Leave drain holes in the wall.


<p class="out-label">Results</p>

```text
V1 = 8.81 m/s, Fr = 4.6
weir height 0.77 m, placed 11.3 m from the start of the jump
```

A **drop followed by a weir** is a variation for Fr 3.5 to 6, with the floor stepped down ahead of the wall.

</div>

<div class="tcard">

## HEC-14 7.3: USBR Type IX baffled apron
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-7-9.png" loading="lazy" alt="HEC-14 Figure 7.9: USBR Type IX baffled apron (Peterka, 1978)"><figcaption>HEC-14 Figure 7.9: USBR Type IX baffled apron (Peterka, 1978)</figcaption></figure>
Design steps: find q = Q/W and y<sub>c</sub>; keep the approach velocity near or below V<sub>c</sub> − 1.5 m/s; choose H = 0.8 y<sub>c</sub>; block width and gap 1.5 H; rows 2H apart measured along the slope; extend the apron below the bed and bury at least one row; put 150 to 300 mm riprap at the wall ends; walls 3H high.

**HEC-14 example.** Q = 2.8 m³/s, width 1.2 m, drop 8 m: H = 0.66 m, 13 rows, apron 25.3 m, bottom velocity 0.95 m/s.

</div>

<div class="tcard">

## HEC-14 7.4.1: broken-back hydraulics
Compute the water surface profile down the steep part, then compare with the sequent depth and tailwater in the runout section. The jump forms where they match.

</div>

<div class="tcard">

## HEC-14 7.4.2 and 7.4.3: outlet weir, and drop with weir
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-7-11.png" loading="lazy" alt="HEC-14 Figure 7.11: weir near the outlet of a box culvert"><figcaption>HEC-14 Figure 7.11: weir near the outlet of a box culvert</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-7-12.png" loading="lazy" alt="HEC-14 Figure 7.12: drop followed by a weir"><figcaption>HEC-14 Figure 7.12: drop followed by a weir</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-6-9.png" loading="lazy" alt="HEC-14 Figure 6.9: energy loss available from a jump"><figcaption>HEC-14 Figure 6.9: energy loss available from a jump</figcaption></figure>
Jump length: rectangular L = 220 y₁ tanh((Fr − 1)/22); circular L = 6 × sequent depth. Downstream of the weir:

<p class="hd-eq">h<sub>w</sub> + y<sub>c</sub> + Q²/(2g B² y<sub>c</sub>²) = y₃ + Q²/(2g B² y₃²),  y<sub>o</sub> = 1.23 y₃ + 0.015 m</p>

For the drop and weir: h<sub>d</sub> = 0.60 to 0.65 h<sub>w</sub>,

<p class="hd-eq">h<sub>w</sub> = (h<sub>d</sub>/h<sub>w</sub>)(0.9326 Fr² − 6.8218 Fr + 14.859) y₁,  L<sub>w</sub> = 6 (y<sub>c</sub> + h<sub>w</sub>)</p>

HEC-14 uses a drop about 1.5 m beyond the slope break, valid for Fr 3.5 to 6 and h<sub>w</sub>/y₁ from 1.3 to 4. The FHWA Broken-back Culvert Analysis Program (BCAP) does these calculations.

</div>

<div class="tcard">

## Choosing between the three
| Device | Where the energy goes | Best for |
|---|---|---|
| Baffled apron | blocks along the whole chute | drops to a channel with no tailwater |
| Broken-back culvert | a jump inside the flatter end | deep fills where the profile can be shaped |
| Outlet weir | a forced jump behind a low wall | existing box culverts |

</div>

<div class="tcard">

## Baffled apron, the sizes for a range of discharge

<p class="out-label">Results</p>

```text
q = 1.0: yc = 0.47 m, block H = 0.37 m, width 0.56 m, row spacing 0.75 m, walls 1.12 m
q = 2.0: yc = 0.74 m, block H = 0.59 m, width 0.89 m, row spacing 1.19 m, walls 1.78 m
q = 3.5: yc = 1.08 m, block H = 0.86 m, width 1.29 m, row spacing 1.72 m, walls 2.58 m
q = 5.0: yc = 1.37 m, block H = 1.09 m, width 1.64 m, row spacing 2.19 m, walls 3.28 m
```

</div>

<div class="tcard">

## Outlet weir: a numerical picture

<p class="out-label">Results</p>

```text
Fr = 2.5: weir height 0.26 m, free jump depth 1.23 m, weir at about 6.1 m from the toe
Fr = 4.0: weir height 0.65 m, free jump depth 2.07 m, weir at about 10.4 m from the toe
Fr = 6.0: weir height 1.27 m, free jump depth 3.20 m, weir at about 16.0 m from the toe
```

The weir is much lower than the sequent depth: it only needs to make up the force the tailwater lacks.

</div>

<div class="tcard">

## Maintenance points
- Debris on a baffled apron can deflect water over the walls.
- A weir traps sediment; small drain openings help.
- The bed just beyond either device still needs some riprap.


<details><summary>q = 2 m²/s on a baffled apron. Find the block height.</summary>

y<sub>c</sub> = 0.74 m, H = 0.8 × 0.74 = **0.59 m**.

</details>


<details><summary>What is the advantage of a baffled apron where the downstream channel may lower in future?</summary>

It extends below the bed, and more rows are exposed as the bed drops; it keeps working without tailwater.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the baffled apron on a gentle slope.
- Placing the weir with no drainage.
- Assuming a jump will form in a flat section that is too short.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A USBR IX apron needs tailwater…</p><button type="button" data-ok>No</button><button type="button">Always a lot</button><button type="button">Only in summer</button><p class="quiz-why" hidden>The blocks control the velocity all the way down.</p></div>

<div class="quiz-q"><p>The block height depends on…</p><button type="button" data-ok>Critical depth</button><button type="button">Pipe colour</button><button type="button">Downstream slope only</button><p class="quiz-why" hidden>H = 0.8 yc.</p></div>

<div class="quiz-q"><p>A broken-back culvert dissipates energy by…</p><button type="button" data-ok>Forming a jump in the flatter part</button><button type="button">Making the barrel longer only</button><button type="button">Using riprap inside</button><p class="quiz-why" hidden>The jump must finish inside the flat runout.</p></div>

</div>

<div class="tcard">

## In short
- Baffled apron: steep chute, small unit discharge.
- Broken-back: a jump inside the barrel.
- Outlet weir: a low wall that forces the jump.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Sections 7.3 and 7.4.
- Peterka, A. J. (1978). Hydraulic Design of Stilling Basins and Energy Dissipators. USBR Engineering Monograph 25.
- Hotchkiss, R. H. et al. (2004, 2005). Broken-back culverts and forced jumps. Transportation Research Records 1851 and 1904.

</div>

</article>
