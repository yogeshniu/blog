+++
title = "Stepped chute: energy left at the toe"
description = "How much energy the steps remove and the depth and speed entering the basin."
url = "/learn/hydraulics/sp-step-energy/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 106
weight = 106
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Without steps
If nothing were lost, the energy at the toe would be h + 1.5 y<sub>c</sub>. The steps remove part of it.

</div>

<div class="tcard">

## The Boes and Hager estimate
<p class="hd-eq">E<sub>left</sub>/E<sub>max</sub> = exp[ −0.045 (K/D<sub>h</sub>)<sup>0.1</sup> (sin θ)<sup>−0.8</sup> h/y<sub>c</sub> ]</p>

K = s cos θ is the step roughness height, and D<sub>h</sub> = 4A/P the hydraulic diameter of the flow at the toe. It comes from model studies; see the stepped spillway chapter under Hydraulics.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
no loss:   y = 0.45 m, V = 16.7 m/s, Fr = 8.0
energy left = 64%
with loss: y = 0.57 m, V = 13.2 m/s, Fr = 5.6
```

</div>

<div class="tcard">

## Which case to design for
- Use **no loss** for the basin depth: it is the safe side.
- Use **with loss** to judge the likely speed at the toe.

The real flow also carries air, which deepens it, so chute walls need extra height.


<details><summary>The steps remove 40% of 20 m of head. How much is left?</summary>

**12 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| E<sub>left</sub>/E<sub>max</sub> = exp[...] | energy left at the toe | Boes and Hager (2003), with Chanson (1994); Eq. 57 in the USBR report |
| E = y + q²/(2g y²) | depth and speed from the energy | energy equation |

</div>

<div class="tcard">

## Range of use
The report gives Eq. 57 for slopes from 19° to 55°, where the drop divided by critical depth is below about 15 to 20, and says accuracy is limited in this gradually varied region.

</div>

<div class="tcard">

## Read further
- [Stepped spillway notes: energy and friction](/learn/hydraulics/ss-energy-and-friction/)
- [USBR HL-2005-06, Hydraulic Design of Stepped Spillways](https://www.usbr.gov/tsc/techreferences/hydraulics_lab/pubs/HL/HL-2005-06.pdf)

</div>

<div class="tcard">

## Common mistakes
- Counting on full step losses for the basin when the flow is not fully developed.
- Forgetting air bulking in wall heights.

<div class="quiz-q"><p>For basin depth, the safer assumption is</p><button type="button" data-ok>no energy loss on the chute</button><button type="button">all energy lost</button><button type="button">half the discharge</button><p class="quiz-why" hidden>It gives the fastest entry.</p></div>
<div class="quiz-q"><p>More steps along a longer chute leave</p><button type="button" data-ok>less energy at the toe</button><button type="button">more energy</button><button type="button">the same energy</button><p class="quiz-why" hidden>More path, more loss.</p></div>
<div class="quiz-q"><p>K is</p><button type="button" data-ok>the step roughness height, s cos θ</button><button type="button">the weir coefficient</button><button type="button">the sill height</button><p class="quiz-why" hidden>It is measured normal to the slope.</p></div>

</div>

</article>
