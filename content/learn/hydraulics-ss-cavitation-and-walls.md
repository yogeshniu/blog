+++
title = "Stepped spillways 4: cavitation and walls"
description = "Cavitation risk on step faces, the depth of aerated flow and training wall height."
url = "/learn/hydraulics/ss-cavitation-and-walls/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 100
weight = 100
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Two safety checks follow from the air: whether the step faces can be damaged, and how high the side walls must be.

</div>

<div class="tcard">

## Cavitation
In fast flow the pressure behind an offset can fall to the vapour pressure. Bubbles form and collapse on the concrete, pitting it. Peterka's classic work found that **5 to 8% air** next to the surface is enough to prevent damage.

A steel-trowelled chute aerates late. A stepped chute aerates early, which helps. But near the step tips the air content is lower than the average, and above the inception point there is none.

<p class="hd-eq">σ = (p − p<sub>v</sub>) / (ρ V²/2)</p>

Cavitation becomes possible when the index σ is small, that is when the pressure p is low and the velocity V is high.

| Finding reported | Source |
|---|---|
| No damage expected up to q of about 20 to 30 m²/s, mean velocity 17 to 23 m/s | Matos et al. (2001) |
| Air reaches the step tips within about 6 inception depths downstream | Matos |
| Critical distance from inception about 9 d<sub>i</sub> on gravity dam slopes | Boes and Hager (2003) |
| Critical velocity about 13 m/s from pressures on step faces | Diez-Cascon (1991) |
| Cavitation may start at about half the velocity of a smooth chute | Amador et al. (2005) |

The sources do not agree. The safe reading: check carefully any stepped spillway where unaerated flow exceeds about 13 to 15 m/s.

</div>

<div class="tcard">

## Pressures on a step
On the flat tread the main stream strikes the outer half, where pressures are highest. On the riser near the outer edge the flow separates and pressure is often below atmospheric, with strong fluctuations that grow with discharge.

</div>

<div class="tcard">

## Depth for the training walls
Air bulks the flow. The usual measure is Y₉₀, the depth where the air concentration reaches 90%. The equivalent clear water depth d<sub>w</sub> is much less.

<p class="hd-eq">Y₉₀/k = 0.50 (cos θ)^(1.5(0.1 tan θ + 0.5)) F<sub>r</sub>^(0.1 tan θ + 0.5) / cos θ</p>

| Rule | Wall height |
|---|---|
| Ward (2002), bulking factor on a 2:1 slope | Y₉₀ = 1.75 d<sub>w</sub> |
| Boes and Hager, concrete dams | 1.2 Y₉₀ |
| Boes and Hager, embankment dams | 1.5 Y₉₀ |
| To limit splash (prototype tests) | at least 2.0 Y₉₀ |


<p class="out-label">Results</p>

```text
Y90 = 0.96 m
wall for a concrete dam 1.2 Y90 = 1.15 m
wall for an embankment dam 1.5 Y90 = 1.43 m
```

Nappe flow splashes far more than skimming flow. Over an embankment, splash that lands outside the walls can start erosion, so protect the ground beside them.

</div>

<div class="tcard">

## Larger and smaller steps
In prototype-size tests on a 26° slope, 0.6 m steps threw noticeably more spray above the stream than 0.3 m steps at the same discharge.


<details><summary>Y₉₀ = 1.1 m on an embankment dam. What wall height follows Boes and Hager?</summary>

1.5 × 1.1 = **1.65 m**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Setting walls from the clear water depth.
- Assuming the whole face is protected by air.
- Forgetting splash at frequent low flows.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>About how much air near the surface prevents cavitation damage?</p><button type="button" data-ok>5 to 8%</button><button type="button">0.1%</button><button type="button">60%</button><p class="quiz-why" hidden>This is Peterka's result, quoted in the report.</p></div>

<div class="quiz-q"><p>The most exposed reach for cavitation is…</p><button type="button" data-ok>Just around and above the inception point</button><button type="button">The stilling basin water</button><button type="button">The reservoir</button><p class="quiz-why" hidden>Velocity is high and air has not yet reached the bottom.</p></div>

<div class="quiz-q"><p>Y₉₀ is the depth where air concentration is…</p><button type="button" data-ok>90%</button><button type="button">9%</button><button type="button">0.9%</button><p class="quiz-why" hidden>Walls are based on this bulked depth.</p></div>

</div>

<div class="tcard">

## In short
- Air protects; the unaerated reach is at risk.
- Limits from different studies vary widely.
- Size walls on Y₉₀ with a margin.

</div>

<div class="tcard">

## References
- Frizell, K. H. (2006). HL-2005-06, pages 30 to 35.
- Peterka, A. J. (1953). The effect of entrained air on cavitation pitting.
- Falvey, H. T. (1990). Cavitation in Chutes and Spillways. USBR Engineering Monograph 42.
- Ward, J. P. (2002). Prototype testing of stepped spillways. Colorado State University.

</div>

</article>
