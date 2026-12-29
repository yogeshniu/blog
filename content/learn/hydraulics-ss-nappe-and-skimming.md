+++
title = "Stepped spillways 2: flow regimes"
description = "Nappe flow, skimming flow and the discharge where one changes to the other."
url = "/learn/hydraulics/ss-nappe-and-skimming/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 98
weight = 98
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The same staircase behaves in two quite different ways. Which one you get depends on the discharge, the step size and the slope.

</div>

<div class="tcard">

## Nappe flow
At small discharge the water falls from step to step like a row of small waterfalls. Each step may hold a pool, an air pocket and sometimes a small jump.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-1.png" loading="lazy" alt="HL-2005-06 Figure 1: nappe flow"><figcaption>HL-2005-06 Figure 1: nappe flow</figcaption></figure>

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-2.png" loading="lazy" alt="HL-2005-06 Figure 2: nappe flow over a 0.6 m step in a large flume"><figcaption>HL-2005-06 Figure 2: nappe flow over a 0.6 m step in a large flume</figcaption></figure>

For a fully developed jump on each step (isolated nappe flow) on flatter slopes, Chanson's limit is

<p class="hd-eq">d<sub>c</sub> / s ≤ 0.0916 (s/l)^(−1.276)</p>

</div>

<div class="tcard">

## Skimming flow
At larger discharge the water runs as one thick stream over the step tips. Beneath it, a vortex spins in each corner. The stream drags on these vortices and loses energy.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-5.png" loading="lazy" alt="HL-2005-06 Figure 5: skimming flow over 0.3 m steps, photographed through the flume wall"><figcaption>HL-2005-06 Figure 5: skimming flow over 0.3 m steps, photographed through the flume wall</figcaption></figure>

</div>

<div class="tcard">

## Where the change happens
| Source | Onset of skimming flow | Slopes |
|---|---|---|
| Rajaratnam and Chamani (1994) | nappe flow up to d<sub>c</sub>/s = 0.8 | steep |
| Chanson (1994) | d<sub>c</sub>/s > 1.057 − 0.465 (s/l) | 11.3° to 38.7° |
| Boes and Hager (2003) | d<sub>c</sub>/s = 0.91 − 0.14 (s/l) | 25° to 55° |

<figure class="em-fig hec-fig"><img src="/img/cd/onset.png" loading="lazy" alt="The two onset relations plotted from the equations"><figcaption>The two onset relations plotted from the equations</figcaption></figure>


<p class="out-label">Results</p>

```text
Chanson         dc/s = 0.82   q at onset = 1.09 m2/s
Boes and Hager  dc/s = 0.84   q at onset = 1.12 m2/s
```

The two differ by some tenths of a square metre per second. Treat the change as a zone, not a line.

</div>

<div class="tcard">

## Which gives more energy loss?
For a low dam with large steps, nappe flow can lose more than skimming flow. For a high dam, skimming flow reaches a uniform state and loses more. With nappe flow, fewer and larger steps lose more than many small ones.

Designing for nappe flow at the design flood needs very large steps and flat slopes, which is usually too costly. So most spillways are designed for skimming flow. Nappe flow still matters, because it happens at the small flows that occur often, and it splashes.

</div>

<div class="tcard">

## The transition zone
Between the two, the flow is unsteady: some cavities hold air, others water. Avoid a design that sits in this zone at a flow that lasts a long time.


<details><summary>s = 0.3 m, l = 0.6 m. Find the onset discharge by Boes and Hager.</summary>

d<sub>c</sub>/s = 0.91 − 0.07 = 0.84, d<sub>c</sub> = 0.252 m, q = √(9.81 × 0.252³) = **0.40 m²/s**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Checking only the design flood and forgetting frequent small flows.
- Treating the onset formulas as exact.
- Using a steep-slope formula on a flat embankment.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>At very low flow a stepped spillway usually has…</p><button type="button" data-ok>Nappe flow</button><button type="button">Skimming flow</button><button type="button">Pressure flow</button><p class="quiz-why" hidden>The water falls step by step.</p></div>

<div class="quiz-q"><p>In skimming flow the energy is lost mainly to…</p><button type="button" data-ok>Vortices in the step corners</button><button type="button">The air above</button><button type="button">The crest</button><p class="quiz-why" hidden>The stream drives them and pays for it.</p></div>

<div class="quiz-q"><p>Raising the discharge changes…</p><button type="button" data-ok>Nappe flow to skimming flow</button><button type="button">Skimming flow to nappe flow</button><button type="button">Nothing</button><p class="quiz-why" hidden>Deeper flow bridges the steps.</p></div>

</div>

<div class="tcard">

## In short
- Small q: nappe flow. Large q: skimming flow.
- d<sub>c</sub>/s near 0.8 to 0.9 marks the change.
- Design for skimming, check nappe.

</div>

<div class="tcard">

## References
- Frizell, K. H. (2006). HL-2005-06, pages 6 to 14.
- Chanson, H. (1994). Comparison of energy dissipation between nappe and skimming flow regimes.
- Rajaratnam, N. and Chamani, M. R. (1994, 1995). Studies of flow over stepped spillways.
- Pinheiro, A. N. and Fael, C. S. (2000). Nappe flow in stepped channels.

</div>

</article>
