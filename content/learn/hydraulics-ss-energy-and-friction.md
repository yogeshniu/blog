+++
title = "Stepped spillways 5: energy at the toe"
description = "Uniform flow, friction factor, residual energy head and the basin below."
url = "/learn/hydraulics/ss-energy-and-friction/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 101
weight = 101
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The designer wants one number: how much energy is **left** at the foot of the chute. It sets the size of the stilling basin.

</div>

<div class="tcard">

## Has the flow become uniform?
In uniform flow depth, velocity and air content stop changing. Extra dam height then adds no extra speed.

| Test | Source |
|---|---|
| H_dam/d<sub>c</sub> at least 20 to 30 | Yildiz and Kas; Matos and Quintela |
| H_dam/d<sub>c</sub> ≈ 24 (sin θ)^(2/3) | Boes and Hager |
| Simple form: H_dam/d<sub>c</sub> at least 15 to 20 | Boes and Hager |
| L<sub>u</sub> ≈ 15 d<sub>c</sub>/sin θ at 30°, 35 d<sub>c</sub>/sin θ at 50° | Boes and Minor |

The uniform clear water depth depends on slope only:

<p class="hd-eq">d<sub>w</sub> / d<sub>c</sub> = 0.215 (sin θ)^(−1/3)</p>

</div>

<div class="tcard">

## Friction factor
Use the Darcy-Weisbach factor f with the **clear water** depth. Many early studies used the white, bulked depth and reported far too much friction.

| Source | f for skimming flow | Slope |
|---|---|---|
| Matos | about 0.10 | steep dam |
| Boes and Minor | about 0.07 | steep dam |
| Frizell and others; Boes and Minor | 0.08 and 0.09 | embankment |
| Gaston (1995), large flume | 0.11 | 26.6° |
| Ward (2002), large flume | 0.25 | 26.6° |
| Chanson and others, large-scale data | about 0.2 | various |

The spread is wide. Test the result with a low and a high value.

</div>

<div class="tcard">

## Residual energy head
<p class="hd-eq">H_res = d<sub>w</sub> cos θ + α q²/(2 g d<sub>w</sub>²),   α = 1.1 to 1.16</p>
<p class="hd-eq">H_res/H_max = [(f/(8 sin θ))^(1/3) cos θ + (α/2)(f/(8 sin θ))^(−2/3)] / (H_dam/d<sub>c</sub> + 3/2)</p>

H_max = H_dam + 1.5 d<sub>c</sub> is the head available above the toe.


<p class="out-label">Results</p>

```text
dc = 1.87 m,  Hdam/dc = 21.4,  uniform if above 20.7
f = 0.07:  Hres/Hmax = 0.49,  Hres = 21.1 m,  dissipated = 51%
f = 0.10:  Hres/Hmax = 0.39,  Hres = 16.7 m,  dissipated = 61%
f = 0.15:  Hres/Hmax = 0.30,  Hres = 12.9 m,  dissipated = 70%
```

Changing f from 0.07 to 0.15 changes the energy left by a large amount. This is the most sensitive choice in the calculation.

</div>

<div class="tcard">

## Short or low spillways
If the flow is still developing at the toe, the uniform formulas overstate the energy loss. This is common for low embankment dams and for large unit discharge. Use the gradually varied flow data, or a model test.

</div>

<div class="tcard">

## The basin below
Find the depth and velocity at the toe from H_res, then design a hydraulic jump basin as usual (see the HEC-14 chapter for USBR types III and IV). Air bulking also raises the walls of the basin entrance.


<details><summary>H_dam = 12 m and d<sub>c</sub> = 1.2 m on a 26.6° slope. Is the flow uniform?</summary>

H_dam/d<sub>c</sub> = 10; the limit is 24 × (0.448)^(2/3) = 14. **No**, it is still developing.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using a uniform flow formula on a short chute.
- Taking the aerated depth from a photograph to compute friction.
- Quoting percentage dissipation without saying for which discharge.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The friction factor must be computed with…</p><button type="button" data-ok>The clear water depth</button><button type="button">The bulked depth</button><button type="button">The step height only</button><p class="quiz-why" hidden>Otherwise energy loss is overstated.</p></div>

<div class="quiz-q"><p>A larger friction factor leaves…</p><button type="button" data-ok>Less energy at the toe</button><button type="button">More energy at the toe</button><button type="button">The same</button><p class="quiz-why" hidden>More is lost on the way down.</p></div>

<div class="quiz-q"><p>On a low dam with large q the flow is usually…</p><button type="button" data-ok>Still developing</button><button type="button">Uniform</button><button type="button">Nappe flow</button><p class="quiz-why" hidden>There is not enough length.</p></div>

</div>

<div class="tcard">

## In short
- Check for uniform flow first.
- Use clear water depth and a range of f.
- The residual head sizes the basin.

</div>

<div class="tcard">

## References
- Frizell, K. H. (2006). HL-2005-06, pages 36 to 44.
- Boes, R. M. and Minor, H.-E. (2002). Hydraulic design of stepped spillways for RCC dams.
- Chow, V. T. (1959). Open-Channel Hydraulics.
- Christodoulou, G. C. (1993). Energy dissipation on stepped spillways. J. Hydraulic Engineering 119(5).

</div>

</article>
