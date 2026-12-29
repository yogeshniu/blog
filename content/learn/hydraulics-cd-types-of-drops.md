+++
title = "Canal drops 2: types of falls"
description = "Ogee, rapids, stepped, notch, well, vertical, glacis, baffle, chute and pipe drops."
url = "/learn/hydraulics/cd-types-of-drops/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 91
weight = 91
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Many forms have been tried. Older ones let the water slide down gently and saved little energy. Modern ones force a jump or a plunge into a pool.

| Type | How it works | Today |
|---|---|---|
| Ogee fall | smooth S-shaped face | little energy loss, scours downstream; rarely used |
| Rapid | long gentle paved slope (about 1 in 15) | costly, used only with cheap stone |
| Stepped fall | several small steps | costly masonry |
| Trapezoidal notch fall | notches in a high wall hold the upstream depth steady | good control, narrow jets |
| Well (syphon well) drop | water falls down a shaft, leaves through a pipe | small flows, large heights |
| Simple vertical drop (Sarda type) | falls over a crest wall into a cistern | common for small and medium canals |
| Straight glacis fall | narrowed crest, 2:1 slope, jump on the slope | medium and large canals |
| Montague fall | curved (parabolic) glacis | harder to build, small gain |
| Baffle (Inglis) fall | glacis, level platform and baffle wall | large discharge; holds the jump well |
| Chute drop | long steep lined channel with a basin | large heights |
| Pipe drop | buried pipe with inlet and outlet basin | small farm canals, road crossings |

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Vertical drop with a crest wall and a cistern below" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 100H150V55H185L195 150H330L345 130H420"/><path d="M20 40H140Q185 35 215 90Q235 140 280 100Q330 75 420 80" stroke="#1c7ed6" stroke-width="3"/><path d="M150 100V165M400 130V165" stroke="#e8590c" stroke-width="4"/><g stroke="none" fill="currentColor" font-size="13"><text x="40" y="30">upstream level</text><text x="160" y="75">crest</text><text x="235" y="168">cistern floor</text><text x="305" y="68">downstream level</text></g></svg>

</div>

<div class="tcard">

## Meter and non-meter falls
A **meter fall** can also measure discharge: its crest is broad and its approach is shaped so that one water level gives one discharge. A non-meter fall only drops the water.

</div>

<div class="tcard">

## Flumed and unflumed
**Fluming** means narrowing the canal at the fall. It saves concrete and masonry but raises the discharge per metre of width, so the pool must be stronger.

</div>

<div class="tcard">

## How to choose
| Situation | Usual choice |
|---|---|
| Q up to about 15 m³/s, drop below 2 m, fine soil | vertical (Sarda type) |
| Medium or large canal, drop 1 to 2 m | straight glacis |
| Large canal, variable downstream depth | baffle fall |
| Very large height | chute, or several drops |
| Small farm channel | pipe drop or well drop |

These are guides. Department standards and site conditions decide.

</div>

<div class="tcard">

## All the common types side by side
<figure class="em-fig hec-fig"><img src="/img/cd/types.png" loading="lazy" alt="Eight types of canal drop (schematic, not to scale)"><figcaption>Eight types of canal drop (schematic, not to scale)</figcaption></figure>

</div>

<div class="tcard">

## Ogee fall
The face follows the shape of a falling jet, then curves back to the floor. The water stays in contact with the masonry, so little energy is lost. It draws down the upstream water because the crest is low. Old canals have many; new ones seldom use it.

</div>

<div class="tcard">

## Rapid
A long sloping paved bed, often 1 in 10 to 1 in 20. The jump forms weakly and the paving is expensive. It suits sites with plenty of boulders and a ground slope that already matches the rapid.

</div>

<div class="tcard">

## Stepped fall
The total drop is divided into several small ones. Each step loses some energy. Masonry work is large. The modern form, built with roller compacted concrete on dams, is covered in the stepped spillway chapter.

</div>

<div class="tcard">

## Trapezoidal notch fall
A high wall across the canal has one or more trapezoidal notches. The notch shape is chosen so that the upstream depth at any discharge is nearly the normal depth, so there is no draw-down or heading up. The discharge of one notch is

<p class="hd-eq">Q = (2/3) C<sub>d</sub> √(2g) H^1.5 (l + 0.8 H tan θ)</p>

where l is the bottom width, θ the side angle from vertical and C<sub>d</sub> about 0.7. Choose l and θ so the formula gives the full supply discharge at full supply depth and half the discharge at its depth.


<p class="out-label">Results</p>

```text
tan(theta) = 0.201   bottom width l = 1.279 m
check: Q at 1.20 m = 4.00 m3/s
```

</div>

<div class="tcard">

## Well drop and pipe drop
The water drops into a shaft and leaves through a pipe or opening near the bottom. The pool in the well takes the impact. It is compact, so it suits large heights with small flows, for example where a field channel crosses a terrace.

</div>

<div class="tcard">

## Simple vertical drop
A crest wall, a free fall and a shallow cistern. It is cheap and reliable for small and medium flows. The next lessons design it.

</div>

<div class="tcard">

## Straight glacis fall
The crest is often narrowed. Water accelerates down a 2:1 slope and jumps near the foot. It suits discharges where a free fall would hit the floor too hard.

</div>

<div class="tcard">

## Montague fall
The glacis is curved in a parabola, so that the water keeps a horizontal speed component and the jump is slightly more efficient. The curved formwork costs more and the gain is small.

</div>

<div class="tcard">

## Baffle fall
A glacis followed by a level platform and a wall. The wall holds the jump on the platform whatever the downstream level.

</div>

<div class="tcard">

## Chute and baffled chute
For large drops a lined chute runs down the slope to a stilling basin. A **baffled apron** chute puts blocks on the slope and needs no tailwater (see HEC-14 notes 11).

</div>

<div class="tcard">

## Classification by purpose
| Class | Meaning |
|---|---|
| Meter fall | measures discharge |
| Non-meter fall | only loses height |
| Flumed fall | throat narrower than the canal |
| Unflumed fall | full width |


<details><summary>Which type would you pick for 0.1 m³/s dropping 4 m beside a terrace?</summary>

A **pipe drop or well drop**: small flow, large height, little space.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using an ogee face and expecting it to remove energy.
- Fluming heavily on a weak foundation.
- Using a notch fall where floating debris will block the notches.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which type forces a jump on a sloping face?</p><button type="button" data-ok>Straight glacis fall</button><button type="button">Well drop</button><button type="button">Simple vertical drop</button><p class="quiz-why" hidden>The water runs down the glacis and jumps near its foot.</p></div>

<div class="quiz-q"><p>A very small flow with a large height can use…</p><button type="button" data-ok>A well drop or pipe drop</button><button type="button">A baffle fall</button><button type="button">A Montague fall</button><p class="quiz-why" hidden>They are compact and cheap for small flows.</p></div>

<div class="quiz-q"><p>Fluming the fall…</p><button type="button" data-ok>Raises the discharge per metre of width</button><button type="button">Lowers the velocity</button><button type="button">Removes the need for a cistern</button><p class="quiz-why" hidden>Same discharge through less width.</p></div>

</div>

<div class="tcard">

## In short
- Gentle faces save little energy.
- Vertical, glacis and baffle falls are the usual modern choices.
- Meter falls also measure flow.

</div>

<div class="tcard">

## References
- Garg, S. K. Irrigation Engineering and Hydraulic Structures. Khanna Publishers.
- Asawa, G. L. Irrigation and Water Resources Engineering. New Age International.
- US Bureau of Reclamation (1978). Design of Small Canal Structures.

</div>

</article>
