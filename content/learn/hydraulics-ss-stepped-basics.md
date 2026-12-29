+++
title = "Stepped spillways 1: the basics"
description = "What a stepped spillway is, where it is used and why the steps matter."
url = "/learn/hydraulics/ss-stepped-basics/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 97
weight = 97
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **stepped spillway** is a sloping channel whose floor is a staircase. Each step throws some water into turbulence, so the flow reaches the bottom with much less energy than on a smooth chute.

These six lessons are notes on the US Bureau of Reclamation report **HL-2005-06**, Research State-of-the-Art and Needs for Hydraulic Design of Stepped Spillways, by Kathleen H. Frizell (2006). The report uses US units. These notes give metric equivalents.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-4.png" loading="lazy" alt="HL-2005-06 Figure 4: steps, pseudo-bottom and recirculating vortices"><figcaption>HL-2005-06 Figure 4: steps, pseudo-bottom and recirculating vortices</figcaption></figure>

</div>

<div class="tcard">

## The words you need
| Word | Meaning |
|---|---|
| Step height s | vertical rise of one step |
| Tread length l | horizontal length of one step |
| Slope θ | angle of the line joining the step tips |
| Pseudo-bottom | that imaginary line, on which the stream seems to slide |
| Critical depth d<sub>c</sub> | (q²/g)^(1/3) |
| Roughness height k | s cos θ, step height measured normal to the slope |
| Unit discharge q | discharge per metre of width |

<p class="hd-eq">tan θ = s / l,   k = s cos θ,   d<sub>c</sub> = (q²/g)^(1/3)</p>


<p class="out-label">Results</p>

```text
slope = 26.6 degrees
k = 0.537 m
dc = 1.869 m,  dc/s = 3.11
```

</div>

<div class="tcard">

## Where they are used
Stepped chutes have been built for more than a century, mostly without much knowledge of their hydraulics. Two developments brought them back.

**Roller compacted concrete (RCC) dams.** RCC is placed in layers, so a stepped downstream face comes almost free. Steep gravity dams usually have faces between 0.5 and 0.8 horizontal to 1 vertical. Reclamation's Upper Stillwater Dam in Utah, about 62 m high, has a stepped spillway 183 m wide leading to a stilling basin.

**Protecting embankment dams.** Many old earth dams cannot pass a large flood safely. A stepped overlay of RCC or of overlapping concrete blocks lets water flow over the dam. These slopes are flat, about 2:1 to 4:1, and the dams are low.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-12.png" loading="lazy" alt="HL-2005-06 Figure 12: model of Pilar Dam, a steep stepped spillway with converging walls"><figcaption>HL-2005-06 Figure 12: model of Pilar Dam, a steep stepped spillway with converging walls</figcaption></figure>

</div>

<div class="tcard">

## Why the steps matter
The energy removed on the face does not have to be removed in the basin. So the basin can be shorter and shallower. That saving is the main reason to use steps.

The limits are just as important:
- Large unit discharges leave less time and depth for the steps to act.
- A low dam may be too short for the flow to reach its final state.
- Fast flow can cause cavitation on the step faces.
- Splash can leave the channel and erode an embankment.

</div>

<div class="tcard">

## Model tests and scale
Most knowledge comes from laboratory flumes. Froude scaling reproduces gravity but not surface tension or viscosity, which control air bubbles. The report's summary of the research is that a model should be no smaller than about 1/10 to 1/15, with Reynolds number at least 100 000 and Weber number at least 100. Results from small models can overstate the energy loss.


<details><summary>s = 0.9 m and l = 0.72 m. What is the slope?</summary>

θ = atan(0.9/0.72) = **51.3°**, a steep gravity dam face.

</details>

</div>

<div class="tcard">

## Common mistakes
- Measuring step roughness vertically where a formula wants it normal to the slope.
- Applying a result for steep dams to a flat embankment.
- Trusting a very small model for air and energy.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The pseudo-bottom is…</p><button type="button" data-ok>The line joining the step tips</button><button type="button">The dam foundation</button><button type="button">The bottom of one step</button><p class="quiz-why" hidden>The main stream skims along it.</p></div>

<div class="quiz-q"><p>The main economy of steps is…</p><button type="button" data-ok>A smaller energy dissipator at the toe</button><button type="button">Less water to pass</button><button type="button">No need for training walls</button><p class="quiz-why" hidden>Energy lost on the face need not be lost in the basin.</p></div>

<div class="quiz-q"><p>RCC dams suit stepped spillways because…</p><button type="button" data-ok>The concrete is placed in layers</button><button type="button">They have no spillway</button><button type="button">They are always low</button><p class="quiz-why" hidden>Each lift can form a step.</p></div>

</div>

<div class="tcard">

## In short
- Steps turn a chute into an energy dissipator.
- Used on RCC gravity dams and embankment overlays.
- Scale effects make careful testing necessary.

</div>

<div class="tcard">

## References
- Frizell, K. H. (2006). HL-2005-06. US Bureau of Reclamation, Water Resources Research Laboratory.
- Houston, K. L. (1987). Upper Stillwater Dam spillway studies.
- Chanson, H. (1995). Hydraulic design of stepped cascades, channels, weirs and spillways.
- Boes, R. M. and Hager, W. H. (2003). Hydraulic design of stepped spillways. J. Hydraulic Engineering 129(9).

</div>

</article>
