+++
title = "HEC-14 notes 2: which dissipator?"
description = "The dissipator types in HEC-14 and the Froude number, debris and tailwater limits."
url = "/learn/hydraulics/ed-choosing-a-dissipator/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 68
weight = 68
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

There is no single best dissipator. The choice depends mostly on the **Froude number** of the flow, on what the stream carries, and on the **tailwater** (the water depth downstream).

<p class="hd-eq">Fr = V / √(g y)</p>

Fr below 1 is slow, deep flow (subcritical). Fr above 1 is fast, shallow flow (supercritical). Most highway outlets have Fr below 3.

</div>

<div class="tcard">

## Three places to remove energy
<svg class="em-svg" viewBox="0 0 440 130" role="img" aria-label="Energy can be removed inside the culvert, at the outlet, or in the channel downstream" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 45H190M20 80H190"/><path d="M90 80v-10M115 80v-10M140 80v-10M165 80v-10" stroke="#e8590c" stroke-width="5"/><path d="M190 80L220 105H310L340 80H420M190 45h20"/><path d="M230 105v-12M255 105v-12" stroke="#e8590c" stroke-width="6"/><path d="M30 63H180M168 56L182 63L168 70M350 70H410M398 63L412 70L398 77" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="80" y="30">inside</text><text x="240" y="125">at the outlet</text><text x="350" y="100">channel</text></g></svg>

</div>

<div class="tcard">

## The options at a glance
| Type | Froude number at entry | Needs tailwater? | Lesson |
|---|---|---|---|
| Flare or transition | any | helpful | 5 |
| Free hydraulic jump | above 1 | yes | 8 |
| Tumbling flow (inside, slopes 4 to 25%) | above 1 | no | 9 |
| Increased resistance (inside) | any | no | 10 |
| USBR IX baffled apron | below 1 | no | 11 |
| Outlet weir, or drop and weir | 2 to 7 | no | 11 |
| USBR III basin | 4.5 to 17 | yes | 13 |
| USBR IV basin | 2.5 to 4.5 | yes | 13 |
| SAF basin | 1.7 to 17 | yes | 14 |
| CSU rigid boundary basin | below 3 | no | 15 |
| Contra Costa basin | below 3, tailwater under half the culvert height | no | 16 |
| Hook basin | 1.8 to 3 | no | 16 |
| USBR VI impact basin | any, for limited size | not required, but helpful | 17 |
| Riprap basin | below 3 | no | 18 |
| Riprap apron | small outlets | no | 19 |
| Straight drop or box inlet drop | below 1 | yes | 20, 21 |
| Stilling well | any | helpful | 22 |

</div>

<div class="tcard">

## Debris and sediment
Blocks and baffles catch logs, stones and rubbish. Where a stream carries much debris, prefer the simple forms: a smooth transition, a scour hole, a free jump or riprap. The impact basin and the boxes with many blocks need little debris, or debris control upstream.

</div>

<div class="tcard">

## Size limits to remember
| Type | Limit in HEC-14 |
|---|---|
| USBR VI impact basin | discharge below about 11 m³/s, velocity below about 15 m/s |
| Straight drop | drop below 4.6 m |
| Box inlet drop | drop below 3.7 m |

</div>

<div class="tcard">

## HEC-14 Table 1.1: dissipators and their limits
Debris classes: N none, L low, M moderate, H heavy.

| Ch. | Type | Fr | Silt/sand | Boulders | Floating | Tailwater |
|---|---|---|---|---|---|---|
| 4 | Flow transitions | any | H | H | H | desirable |
| 5 | Scour hole | any | H | H | H | desirable |
| 6 | Hydraulic jump | above 1 | H | H | H | required |
| 7 | Tumbling flow (slope 4 to 25%) | above 1 | M | L | L | not needed |
| 7 | Increased resistance | any | M | L | L | not needed |
| 7 | USBR IX baffled apron | below 1 | M | L | L | not needed |
| 7 | Broken-back culvert | above 1 | M | L | L | desirable |
| 7 | Outlet weir | 2 to 7 | M | L | M | not needed |
| 7 | Outlet drop and weir | 3.5 to 6 | M | L | M | not needed |
| 8 | USBR III | 4.5 to 17 | M | L | M | required |
| 8 | USBR IV | 2.5 to 4.5 | M | L | M | required |
| 8 | SAF | 1.7 to 17 | M | L | M | required |
| 9 | CSU rigid boundary | below 3 | M | L | M | not needed |
| 9 | Contra Costa | below 3 | H | M | M | under 0.5 D |
| 9 | Hook | 1.8 to 3 | H | M | M | not needed |
| 9 | USBR VI impact | any | M | L | L | desirable |
| 10 | Riprap basin | below 3 | H | H | H | not needed |
| 10 | Riprap apron (D up to 1500 mm) | any | H | H | H | not needed |
| 11 | Straight drop (under 4.6 m) | below 1 | H | L | M | required |
| 11 | Box inlet drop (under 3.7 m) | below 1 | H | L | M | required |
| 12 | USACE stilling well | any | M | L | N | desirable |

The Froude number in this table is measured where the water is released from the culvert or channel. Check a headwater rise when using increased resistance, since it can change the culvert's control.

</div>

<div class="tcard">

## Reading the table as three filters
Apply the limits one after another and cross out what fails.

1. **Froude number** removes the basins outside their tested range.
2. **Debris** removes devices with blocks and baffles if the stream carries logs or boulders.
3. **Tailwater** removes jump basins if the channel cannot supply depth.

What is left is compared on cost, space, safety and maintenance.

</div>

<div class="tcard">

## Worked choice 1
Fr = 6.5, little debris, tailwater known to be good. Candidates are USBR III, SAF and the impact basin (if the discharge and velocity are within its limits). SAF gives the shortest basin. USBR III is well proven for larger works.

</div>

<div class="tcard">

## Worked choice 2
Fr = 2.2, heavy boulders, no reliable tailwater. Blocks are ruled out by debris. A riprap basin needs no tailwater and tolerates boulders. That is the natural answer.

</div>

<div class="tcard">

## Worked choice 3
Fr = 0.8 at the top of a 3 m fall in a gully. This is subcritical flow with a drop: a straight drop structure or a box inlet drop. The box inlet helps where the gully is narrow.

</div>

<div class="tcard">

## Cost and safety
| Consideration | Effect on choice |
|---|---|
| Local rock available | favours riprap |
| Narrow right of way | favours a compact concrete basin |
| Children or livestock nearby | avoid deep pools or fence them |
| Sediment load | avoid devices that hold silt and weed |
| Remote site | avoid anything needing frequent cleaning |

Energy removed is not the only measure. A structure that fills with debris in the first flood removes nothing.

</div>

<div class="tcard">

## Combining devices
Devices are often used in series: a flared transition to lower the Froude number, then a basin, then a short riprap apron as the transition to the natural bed. Each part does what it does well.


<details><summary>Fr = 3.8, little debris, good tailwater. Name two suitable basins.</summary>

**USBR IV** (2.5 to 4.5) and **SAF** (1.7 to 17).

</details>


<details><summary>Why not use a stilling well on a stream with floating logs?</summary>

The table gives it no tolerance for floating debris: logs would lodge in the well.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using a USBR III basin at Fr = 2. It is outside its range.
- Placing a blocked basin on a stream full of boulders.
- Assuming the tailwater is there in every flood without checking the channel.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A jump basin only works well if there is enough…</p><button type="button" data-ok>Tailwater</button><button type="button">Debris</button><button type="button">Slope in the floor</button><p class="quiz-why" hidden>The jump needs a downstream depth to stay where you want it.</p></div>

<div class="quiz-q"><p>Fr = 6 at the basin entry. Which is within range?</p><button type="button">USBR IV</button><button type="button" data-ok>USBR III</button><button type="button">Hook basin</button><p class="quiz-why" hidden>USBR III covers about 4.5 to 17.</p></div>

<div class="quiz-q"><p>A stream carries many boulders. You would prefer…</p><button type="button" data-ok>A simple riprap or smooth option</button><button type="button">Many small blocks</button><button type="button">Rings inside the pipe</button><p class="quiz-why" hidden>Obstructions trap and are damaged by debris.</p></div>

</div>

<div class="tcard">

## In short
- Start from the Froude number.
- Check debris and tailwater next.
- Then compare cost and space.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 1, Table 1.1.
- Bradley, J. B. et al. (2005). Debris Control Structures, HEC 9, FHWA-IF-04-16.

</div>

</article>
