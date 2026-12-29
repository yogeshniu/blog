+++
title = "HEC-14 notes 7: scour in clay"
description = "Outlet scour in cohesive soil using the shear number, from HEC-14 chapter 5."
url = "/learn/hydraulics/ed-scour-clay/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 73
weight = 73
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Clay holds together. What resists the water is not grain size but **shear strength**, so the equation changes. It applies to sandy clay with a plasticity index PI from 5 to 16.

</div>

<div class="tcard">

## The resisting stress
<p class="hd-eq">τ<sub>c</sub> = 0.001 (S<sub>v</sub> + 8630) tan(30° + 1.73 PI)</p>

Sv is the saturated shear strength in N/m², measured on a soil sample.

</div>

<div class="tcard">

## The shear number
<p class="hd-eq">shear number = ρ V² / τ<sub>c</sub></p>

It compares the push of the water with the strength of the soil. A bigger number means a bigger hole.

<svg class="em-svg" viewBox="0 0 440 120" role="img" aria-label="Water drag pushing on the soil surface and clay strength resisting" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 75H420"/><path d="M40 85l15 15M80 85l15 15M120 85l15 15M160 85l15 15M200 85l15 15M240 85l15 15M280 85l15 15M320 85l15 15M360 85l15 15"/><path d="M80 50H230M215 42L232 50L215 58" stroke="#1c7ed6" stroke-width="4"/><path d="M330 66H200M215 60L198 66L215 72" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="90" y="35">water pushes: ρV²</text><text x="260" y="55">soil resists: τc</text></g></svg>

</div>

<div class="tcard">

## The sizes
<p class="hd-eq">size / D (volume / D³) = C<sub>s</sub> C<sub>h</sub> α (ρV²/τ<sub>c</sub>)^β (t / 316)^θ</p>

| Size | α | β | θ |
|---|---|---|---|
| Depth | 0.86 | 0.18 | 0.10 |
| Width | 3.55 | 0.17 | 0.07 |
| Length | 2.82 | 0.33 | 0.09 |
| Volume | 0.62 | 0.93 | 0.23 |

For a barrel that is not round, use ye = √(A/2) in place of D, with α divided by 0.63 (by 0.63³ for volume). Ch and Cs are the same corrections as for sand.

</div>

<div class="tcard">

## Worked example
610 mm pipe, Q = 1.133 m³/s, PI = 12, Sv = 23 970 N/m², 30 minutes, no corrections.


<p class="out-label">Results</p>

```text
V = 3.88 m/s   tau_c = 39.9 N/m²   shear number = 377
depth    1.21 m
width    5.03 m
length   9.85 m
volume  20.36 m³
```

The deepest point is again about 0.4 of the length, near 4 m from the outlet.

</div>

<div class="tcard">

## HEC-14 5.2: design procedure

<ol class="flow"><li>Peak discharge and duration<small>Q and t</small></li><li>Mean outlet velocity<small>V = Q/A</small></li><li>Soil sample<small>plasticity index and saturated shear strength</small></li><li>Critical shear stress<small>τ<sub>c</sub></small></li><li>Shear number<small>ρV²/τ<sub>c</sub></small></li><li>Sizes<small>equation 5.2, or 5.3 for non-circular barrels</small></li><li>Deepest point<small>L<sub>m</sub> = 0.4 L<sub>s</sub></small></li></ol>
<p class="flow-cap">Scour in cohesive soil</p>


| Size | α_e for non-circular barrels |
|---|---|
| Depth | 1.37 |
| Width | 5.63 |
| Length | 4.48 |
| Volume | 2.48 |

The laboratory tests needed are Atterberg limits for PI and an unconfined compression test on a saturated sample for S<sub>v</sub>.

</div>

<div class="tcard">

## Why clay is different
Sand grains are held only by their weight. Clay particles stick together, so what matters is the **shear stress** needed to tear the soil apart, not grain size. That stress is estimated from the plasticity index and the saturated shear strength.

</div>

<div class="tcard">

## Getting the soil values
| Value | Test | Meaning |
|---|---|---|
| Plasticity index PI | Atterberg limits | range of water content where the soil is plastic |
| Saturated shear strength S<sub>v</sub> | unconfined compression or vane test | strength when wet |

Take samples at the depth of the expected hole, not only from the surface, and saturate them before testing.

</div>

<div class="tcard">

## Sensitivity to the soil

<p class="out-label">Results</p>

```text
PI =  5, Sv = 10000 Pa: critical stress = 15 Pa, shear number at 3 m/s = 604
PI =  5, Sv = 30000 Pa: critical stress = 31 Pa, shear number at 3 m/s = 291
PI = 10, Sv = 10000 Pa: critical stress = 20 Pa, shear number at 3 m/s = 446
PI = 10, Sv = 30000 Pa: critical stress = 42 Pa, shear number at 3 m/s = 215
PI = 20, Sv = 10000 Pa: critical stress = 39 Pa, shear number at 3 m/s = 229
PI = 20, Sv = 30000 Pa: critical stress = 81 Pa, shear number at 3 m/s = 111
```

A small shear number means a strong soil compared with the water. The hole size grows as a power of the shear number.

</div>

<div class="tcard">

## Practical points
- The equation was derived from tests on a sandy clay with PI from 5 to 16; be careful far outside that range.
- Fissured or slaking clay can fail much faster than the strength suggests.
- Repeated wetting and drying weakens the surface between floods.


<details><summary>Which soil scours more, one with a high or a low critical shear stress?</summary>

The one with the **low** critical stress, since its shear number is larger.

</details>


<details><summary>Why saturate the sample before testing?</summary>

In a flood the bed is wet; a dry sample would appear much stronger than it is.

</details>

</div>

<div class="tcard">

## Common mistakes
- Guessing Sv instead of testing a saturated sample.
- Using the equation far outside PI 5 to 16.
- Entering degrees into a calculator set to radians.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In clay, resistance to scour is described by…</p><button type="button" data-ok>Critical shear stress</button><button type="button">D50 alone</button><button type="button">Specific gravity of water</button><p class="quiz-why" hidden>Cohesion matters more than grain size.</p></div>

<div class="quiz-q"><p>A larger shear number gives…</p><button type="button" data-ok>A larger scour hole</button><button type="button">A smaller hole</button><button type="button">No hole</button><p class="quiz-why" hidden>The water's push is larger compared with the strength.</p></div>

<div class="quiz-q"><p>These equations are meant for PI of…</p><button type="button" data-ok>5 to 16</button><button type="button">30 to 60</button><button type="button">Exactly 0</button><p class="quiz-why" hidden>That is the tested range.</p></div>

</div>

<div class="tcard">

## In short
- τc from a soil test, then the shear number ρV²/τc.
- Same style of power equation as for sand.
- Stay inside the tested range.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 5.2, Table 5.4.
- Dunn, I. S. (1959). Tractive resistance of cohesive channels. J. Soil Mechanics and Foundations 85(SM3).
- Abt, S. R., Thompson, P. L. and Lewis, T. M. (1996). Transportation Research Record 1523.

</div>

</article>
