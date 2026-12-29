+++
title = "HEC-14 notes 16: baffle and hooks"
description = "The Contra Costa baffle basin and the hook basin at stream bed level."
url = "/learn/hydraulics/ed-contra-costa-and-hook/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 82
weight = 82
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Two more basins at bed level, both for Froude numbers below about 3.

</div>

<div class="tcard">

## Contra Costa basin
Developed for urban streams in California. A small baffle, then a large one, then an end sill, in a trapezoidal channel with 1:1 sides. It suits outlets flowing less than half full.

<svg class="em-svg" viewBox="0 0 440 140" role="img" aria-label="Two baffles of increasing height and an end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 60H60V110H420"/><path d="M130 110V90h10v20M220 110V70h10v40M380 110v-8h12v8" fill="#e8590c" stroke="#e8590c"/><path d="M20 45H60Q90 55 100 95Q120 70 150 80Q180 100 205 75Q230 50 300 70T420 80" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="118" y="130">h₁</text><text x="215" y="130">h₂</text><text x="380" y="130">h₃</text></g></svg>

| Quantity | Rule |
|---|---|
| Equivalent depth y<sub>e</sub> | √(A/2) of the flow at the outlet |
| Large baffle height h₂ | 0.595 Fr^1.092 y<sub>e</sub> |
| Distance to large baffle L₂ | 3.5 h₂ |
| Small baffle | height h₂/2, at distance L₂/2 |
| Large baffle to end sill L₃ | 3.75 (h₂/L₂)^0.68 L₂ |
| End sill h₃ | about 0.1 y₂, where y₂ = 1.3 (L₂/h₂)^0.36 h₂ |


<p class="out-label">Results</p>

```text
Fr = 5.07
baffles 1.03 m at 3.6 m and 2.07 m at 7.2 m
end sill 0.42 m at 18.8 m from the outlet
```

This repeats a pipe example in the manual. Note that the manual's summary table lists this basin for Fr below 3, while this example has Fr of about 5. Settle that before using it at high Froude numbers.

</div>

<div class="tcard">

## Hook basin
Three curved "hooks" and a slotted end sill turn the jet back on itself. It was developed for large arch culverts with little tailwater, for Fr from 1.8 to 3.

<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Plan view of one front hook pair, one rear hook and a slotted end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 55H80L360 20M20 95H80L360 130"/><path d="M230 50v14M230 86v14M270 68v14" stroke="#e8590c" stroke-width="12"/><path d="M355 22V62M355 88V128" stroke="#e8590c" stroke-width="9"/><g stroke="none" fill="currentColor" font-size="13"><text x="185" y="140">hooks</text><text x="320" y="140">slotted sill</text></g></svg>

| Quantity | Basin with warped wingwalls |
|---|---|
| Flare each side | 5.7° (1 in 10) |
| First hooks at | 0.75 of basin length |
| Second hook at | 0.83 of basin length |
| Hook width | 0.16 × culvert width |
| Hook radius centre height | y<sub>e</sub> / 1.4 |
| Sill height | 0.67 y<sub>e</sub> |
| Wall height | at least 2 y<sub>e</sub> |

HEC-14 gives a second set of proportions for a uniform trapezoidal channel. Exit velocity comes from its charts; in the manual's example it is about half the outlet velocity, so some riprap is still wise after the basin.

</div>

<div class="tcard">

## HEC-14 9.2: Contra Costa basin
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-6.png" loading="lazy" alt="HEC-14 Figure 9.6: Contra Costa basin"><figcaption>HEC-14 Figure 9.6: Contra Costa basin</figcaption></figure>
The general relations are L₂/h₂ = 1.35 Fr² (h₂/y<sub>e</sub>)^(−1.83), for L₂/h₂ between 2.5 and 7. Width one to three times the culvert width, side slopes 1:1, floor level, end sill 0.06 y₂ to 0.10 y₂. The exit depth is critical depth, so the exit velocity is found from Q²/g = A³/T.

</div>

<div class="tcard">

## HEC-14 9.3.1: hook basin with warped wingwalls
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-8.png" loading="lazy" alt="HEC-14 Figure 9.7: hook basin with warped wingwalls"><figcaption>HEC-14 Figure 9.7: hook basin with warped wingwalls</figcaption></figure>
Length L<sub>B</sub> = (W₆ − W<sub>o</sub>)/(2 tan 5.7°). First hooks at 0.75 L<sub>B</sub>, spaced 0.66 of the width there; second hook at 0.83 L<sub>B</sub>; hook width 0.16 W<sub>o</sub> with side gaps 1.5 to 2.5 hook widths. End sill slot 0.33 W₆. Armour the hook faces where debris is heavy.
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-9.png" loading="lazy" alt="HEC-14 Figure 9.9: velocity ratio V_o/V_B"><figcaption>HEC-14 Figure 9.9: velocity ratio V<sub>o</sub>/V<sub>B</sub></figcaption></figure>

</div>

<div class="tcard">

## HEC-14 9.3.2: hook basin with trapezoidal channel
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-10.png" loading="lazy" alt="HEC-14 Figure 9.10: hook basin in a uniform trapezoidal channel"><figcaption>HEC-14 Figure 9.10: hook basin in a uniform trapezoidal channel</figcaption></figure>
| Quantity | Rule |
|---|---|
| Width W₆ | W<sub>o</sub> to 2 W<sub>o</sub> |
| Side slopes | 1V:1.5H to 1V:2H |
| Length | 3 W<sub>o</sub> |
| First hooks | 1.25 W<sub>o</sub>, spaced 0.65 W<sub>o</sub> |
| Second hook | 2.085 W<sub>o</sub> |
| Hook radius centre, tip, top | 0.78 y<sub>e</sub>, y<sub>e</sub>, 1.4 h₁; angle 135°, radius 0.4 h₁ |
| Wall height | 3.33 y<sub>e</sub> (1:1.5) or 2.69 y<sub>e</sub> (1:2) |
| Sill | 0.67 y<sub>e</sub>, slot 0.33 W<sub>B</sub>, top 0.70 h₆ |
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-12.png" loading="lazy" alt="HEC-14 Figures 9.11 and 9.12: hook shape and velocity ratio"><figcaption>HEC-14 Figures 9.11 and 9.12: hook shape and velocity ratio</figcaption></figure>

**Manual results** for a 3.658 m arch culvert at 76.4 m³/s and 11.43 m/s: exit velocity about 6.0 m/s with warped wingwalls (12.2 m long) and 5.7 m/s with the trapezoidal basin.

</div>

<div class="tcard">

## How the two differ
The Contra Costa basin uses two baffle walls across a flat, trapezoidal basin. The hook basin uses three curved hooks and a slotted end sill that turn the water back on itself. Both suit moderate Froude numbers and little tailwater.

</div>

<div class="tcard">

## Contra Costa design order
1. Find the equivalent outlet depth y<sub>e</sub> and Froude number.
2. Choose a width one to three times the outlet width.
3. Assume L₂/h₂ (about 3.5) and solve for the second wall height h₂.
4. First wall height is half of h₂ and it sits at half of L₂.
5. Find the length L₃ and the water depth.
6. Add the end sill and check the exit velocity.

</div>

<div class="tcard">

## Hook basin layout in words
The first pair of hooks sits well down the basin, the single hook a little further on, and the end sill closes the basin with a centre slot that drains it. Hooks are shaped so that water strikes the curved face, is thrown up and backwards, and mixes with the following flow.

</div>

<div class="tcard">

## Choosing
| Situation | Better choice |
|---|---|
| Flat, rectangular or trapezoidal outlet channel | hook with trapezoidal basin |
| Wide warped wingwalls already there | hook with warped walls |
| Small to medium culvert, low tailwater | Contra Costa |
| Heavy debris | neither without debris control |


<details><summary>Why does the Contra Costa basin limit tailwater?</summary>

It was developed for outlets with low tailwater; deep water changes the flow over the baffles.

</details>


<details><summary>Which part drains the hook basin after a flood?</summary>

The slot in the end sill.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using either basin at high Froude numbers.
- Putting hooks where the stream carries heavy debris without armouring them.
- Stopping the protection at the end sill.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The Contra Costa basin has its baffles…</p><button type="button" data-ok>Small first, then large</button><button type="button">Large first, then small</button><button type="button">All equal</button><p class="quiz-why" hidden>h₁ = h₂/2.</p></div>

<div class="quiz-q"><p>A hook basin suits Fr of about…</p><button type="button" data-ok>1.8 to 3</button><button type="button">8 to 12</button><button type="button">Below 0.5</button><p class="quiz-why" hidden>Its performance falls quickly at higher values.</p></div>

<div class="quiz-q"><p>y<sub>e</sub> for a non-rectangular flow is…</p><button type="button" data-ok>√(A/2)</button><button type="button">A/2</button><button type="button">The pipe diameter</button><p class="quiz-why" hidden>An equivalent rectangle twice as wide as it is deep.</p></div>

</div>

<div class="tcard">

## In short
- Contra Costa: two baffles and a sill.
- Hook: three hooks and a slotted sill.
- Both work at bed level with little tailwater.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Sections 9.2 and 9.3.
- Keim, R. S. (1962). The Contra Costa energy dissipator. J. Hydraulics Division, ASCE, paper 3077.
- MacDonald, T. C. (1967). Model studies of energy dissipators for large culverts. University of California, Berkeley, HEL-13-5.

</div>

</article>
