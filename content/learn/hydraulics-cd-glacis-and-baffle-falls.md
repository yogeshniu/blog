+++
title = "Canal drops 6: glacis and baffle falls"
description = "Design steps for straight glacis falls and baffle falls, with fluming."
url = "/learn/hydraulics/cd-glacis-and-baffle-falls/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 95
weight = 95
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

These falls suit larger canals. The water runs down a slope instead of dropping freely.

</div>

<div class="tcard">

## Straight glacis fall
<svg class="em-svg" viewBox="0 0 440 160" role="img" aria-label="Straight glacis fall with a jump on the sloping face" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 90H110L140 55H180L300 140H360L375 115H420"/><path d="M20 30H140Q190 40 240 95Q255 80 290 70H420" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="40" y="22">upstream</text><text x="145" y="75">crest</text><text x="195" y="130">2:1 glacis</text><text x="250" y="62">jump</text><text x="305" y="156">cistern</text></g></svg>

A broad crest passes the discharge at about

<p class="hd-eq">Q = 1.70 B<sub>t</sub> H^1.5</p>

(B<sub>t</sub> = throat width, H = head including velocity head). Steps:

1. Choose the throat width; fluming to less than about 0.6 of the bed width is seldom wise.
2. Find H and set the crest level below the upstream energy line by H.
3. Use a 2:1 glacis (2 across, 1 down).
4. Find y₁ and y₂ of the jump at the downstream energy level.
5. Put the cistern floor at downstream energy level minus E₂.
6. Cistern length about 5 to 6 (y₂ − y₁).
7. Splay the approach at about 1:1 and the expansion at about 1:3.


<p class="out-label">Results</p>

```text
q = 2.50 m2/s   H = 1.293 m   crest level = 100.71 m
y1 = 0.326 m   y2 = 1.819 m   floor level = 98.68 m
cistern length = 7.5 to 9.0 m
```

</div>

<div class="tcard">

## Baffle (Inglis) fall
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Baffle fall: a glacis, a level platform and a baffle wall" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 80H90L120 50H150L220 125H320V100H338V125H420"/><path d="M20 28H120Q165 35 215 112H265Q290 75 320 68H420" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="130" y="70">crest</text><text x="235" y="142">platform</text><text x="325" y="95">baffle</text></g></svg>

The glacis ends in a level platform closed by a **baffle wall**, which holds the jump in place even when the tailwater varies. Commonly used proportions:

<p class="hd-eq">baffle height h<sub>b</sub> ≈ y<sub>c</sub>,   thickness ≈ (2/3) h<sub>b</sub>,   platform length ≈ 5.25 h<sub>b</sub></p>

Proportions differ between department standards; large falls are model tested.

</div>

<div class="tcard">

## Friction blocks
Staggered blocks or a toothed end sill near the end of the floor break up the remaining fast filaments. Keep them out of streams carrying boulders.

</div>

<div class="tcard">

## The sections
<figure class="em-fig hec-fig"><img src="/img/cd/glacis-section.png" loading="lazy" alt="Straight glacis fall"><figcaption>Straight glacis fall</figcaption></figure>

<figure class="em-fig hec-fig"><img src="/img/cd/baffle-section.png" loading="lazy" alt="Baffle (Inglis) fall"><figcaption>Baffle (Inglis) fall</figcaption></figure>

</div>

<div class="tcard">

## Choosing the throat width
A narrow throat saves concrete but raises q, H and the energy to destroy per metre. Compare a few widths:


<p class="out-label">Results</p>

```text
throat 16 m (100% of bed)   q = 1.88   H = 1.07 m   yc = 0.71 m
throat 14 m (88% of bed)   q = 2.14   H = 1.17 m   yc = 0.78 m
throat 12 m (75% of bed)   q = 2.50   H = 1.29 m   yc = 0.86 m
throat 10 m (62% of bed)   q = 3.00   H = 1.46 m   yc = 0.97 m
```

</div>

<div class="tcard">

## Transitions for a flumed fall
The approach narrows quickly (about 1 along to 1 across is acceptable, because the flow is accelerating). The exit must widen slowly (about 3 along to 1 across), or the jet stays in the middle and whirlpools eat the banks.

</div>

<div class="tcard">

## Jump position on a glacis
On a slope, gravity adds force along the flow. The simple level-floor formula is slightly on the safe side for the depth needed. Designers put the toe of the jump on the glacis at full flow and check that it does not leave the floor at low flow.

</div>

<div class="tcard">

## Sizing the baffle fall, worked

<p class="out-label">Results</p>

```text
yc = 0.86 m
baffle height about 0.86 m, thickness about 0.57 m
platform length about 4.5 m
```

</div>

<div class="tcard">

## Appurtenances
| Item | Purpose | Caution |
|---|---|---|
| Friction blocks | break high bottom velocity | damaged by boulders |
| Toothed or solid end sill | lift the flow off the bed | holds sediment |
| Splitters on the glacis | spread the jet | catch debris |
| Deflector wall | keep the jump stable | adds cost |

</div>

<div class="tcard">

## Comparison
| Point | Vertical | Glacis | Baffle |
|---|---|---|---|
| Discharge | small | medium to large | large |
| Tailwater sensitivity | moderate | higher | low |
| Construction | simplest | moderate | most work |
| Can measure flow | with a suitable crest | yes, if broad crested | yes, at the crest |


<details><summary>q = 2 m²/s. Estimate the baffle height and platform length.</summary>

y<sub>c</sub> = 0.74 m, so h<sub>b</sub> ≈ **0.74 m** and length ≈ **3.9 m**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Fluming sharply without a gentle expansion, so the jet stays in the middle and eats the banks.
- Setting the cistern floor without checking low flows.
- Ignoring the extra uplift where the water is thin at the jump toe.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The baffle wall mainly…</p><button type="button" data-ok>Holds the jump on the platform</button><button type="button">Raises the upstream level</button><button type="button">Measures the flow</button><p class="quiz-why" hidden>It gives a steady position when tailwater changes.</p></div>

<div class="quiz-q"><p>The cistern floor level is set at…</p><button type="button" data-ok>Downstream energy level minus E₂</button><button type="button">Crest level</button><button type="button">Upstream bed level</button><p class="quiz-why" hidden>This gives enough depth to hold the jump.</p></div>

<div class="quiz-q"><p>A 2:1 glacis means…</p><button type="button" data-ok>2 across for 1 down</button><button type="button">2 down for 1 across</button><button type="button">Two steps</button><p class="quiz-why" hidden>It is a fairly gentle slope.</p></div>

</div>

<div class="tcard">

## In short
- Glacis falls make the jump on a slope.
- A baffle platform keeps the jump steady.
- Splay the expansion gently.

</div>

<div class="tcard">

## References
- Garg, S. K. Irrigation Engineering and Hydraulic Structures.
- Asawa, G. L. Irrigation and Water Resources Engineering.
- Chow, V. T. (1959). Open-Channel Hydraulics.

</div>

</article>
