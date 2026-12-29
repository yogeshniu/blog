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

</article>
