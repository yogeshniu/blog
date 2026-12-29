+++
title = "Stepped chute: flow and air"
description = "Nappe or skimming flow, where air enters, and the chute length."
url = "/learn/hydraulics/sp-stepped-chute/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 105
weight = 105
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## A staircase for water
Instead of falling freely, the water runs down steps on a slope. The steps make friction and remove energy all the way down.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-4.png" loading="lazy" alt="HL-2005-06 Figure 4: steps, pseudo-bottom and recirculating vortices"><figcaption>HL-2005-06 Figure 4: steps, pseudo-bottom and recirculating vortices</figcaption></figure>

</div>

<div class="tcard">

## Two kinds of flow
- **Nappe flow:** small discharge or large steps; water falls from step to step.
- **Skimming flow:** larger discharge; water slides over the step edges and eddies turn underneath.

Skimming starts when (Chanson):

<p class="hd-eq">y<sub>c</sub>/s &gt; 1.057 − 0.465 s/l</p>

s is step height and l step length.

</div>

<div class="tcard">

## Where air enters
Upstream, the surface is glassy. When the turbulent layer reaches the surface, air is sucked in. Boes and Hager give the distance from the crest:

<p class="hd-eq">L<sub>i</sub> = 5.9 y<sub>c</sub><sup>1.2</sup> / (sin<sup>1.4</sup>θ · s<sup>0.2</sup>)</p>

Air cushions the surface against **cavitation**. If the chute is shorter than L<sub>i</sub>, little air reaches the steps: add an aerator or show the risk is small.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
yc/s = 2.24, skimming starts above 0.75
skimming flow
air starts 28.3 m down, chute length 21.6 m
```


<details><summary>Halve the discharge. Does air enter sooner or later?</summary>

**Sooner**: y<sub>c</sub> is smaller, so L<sub>i</sub> is shorter.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| y<sub>c</sub>/s > 1.057 − 0.465 s/l | which type of flow to design for | Chanson (1994), fitted to model data; Eq. 7 in the USBR report, slopes 11° to 39° |
| L<sub>i</sub> = 5.9 y<sub>c</sub><sup>1.2</sup>/(sin<sup>1.4</sup>θ s<sup>0.2</sup>) | where air starts protecting the steps | Boes and Hager (2003), model tests; Eq. 16, slopes 26° to 75° |

</div>

<div class="tcard">

## Why these cannot be derived
Flow over steps is turbulent, three dimensional and mixes with air. No simple balance gives these limits, so they come from experiments and hold only inside the tested slopes.

</div>

<div class="tcard">

## Read further
- [Stepped spillway notes: nappe and skimming flow](/learn/hydraulics/ss-nappe-and-skimming/)
- [Stepped spillway notes: crest and air](/learn/hydraulics/ss-crest-and-air/)
- [USBR HL-2005-06, Hydraulic Design of Stepped Spillways](https://www.usbr.gov/tsc/techreferences/hydraulics_lab/pubs/HL/HL-2005-06.pdf)

</div>

<div class="tcard">

## Common mistakes
- Assuming every stepped chute is self-aerated.
- Designing only for the largest flow; nappe flow at small flows has its own loads.

<div class="quiz-q"><p>Skimming flow occurs at</p><button type="button" data-ok>larger discharges</button><button type="button">very small discharges</button><button type="button">zero slope</button><p class="quiz-why" hidden>The water rides over the step tips.</p></div>
<div class="quiz-q"><p>Air entrainment helps because it</p><button type="button" data-ok>protects against cavitation</button><button type="button">adds energy</button><button type="button">lowers the steps</button><p class="quiz-why" hidden>Bubbles cushion collapsing vapour pockets.</p></div>
<div class="quiz-q"><p>L<sub>i</sub> is measured from</p><button type="button" data-ok>the crest down the slope</button><button type="button">the basin floor</button><button type="button">the river</button><p class="quiz-why" hidden>It is the distance to inception.</p></div>

</div>

</article>
