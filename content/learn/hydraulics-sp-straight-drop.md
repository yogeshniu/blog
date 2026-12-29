+++
title = "Vertical drop: throw and pool depth"
description = "Drop number, jet throw, water cushion and chamber length for one vertical drop."
url = "/learn/hydraulics/sp-straight-drop/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 103
weight = 103
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## One big fall
The simplest way down is a vertical chamber: the water falls from the channel into a pool.

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-1.png" loading="lazy" alt="HEC-14 Figure 11.1: flow over a straight drop"><figcaption>HEC-14 Figure 11.1: flow over a straight drop</figcaption></figure>

</div>

<div class="tcard">

## The drop number
<p class="hd-eq">N = q² / (g h³)</p>

h is the drop height. Rand's relations (used in HEC-14) then give:

| Quantity | Formula |
|---|---|
| Jet throw | L1 = 4.30 h N^0.27 |
| Pool depth under the nappe | y<sub>p</sub> = 1.00 h N^0.22 |
| Depth before the jump | y1 = 0.54 h N^0.425 |
| Depth needed after the jump | y2 = 1.66 h N^0.27 |

**Do not confuse y<sub>p</sub> with y2.** y<sub>p</sub> is the water trapped behind the jet. The jump needs y2 downstream.

</div>

<div class="tcard">

## Chamber length
The jet lands, then needs room for blocks and a sill:

<p class="hd-eq">length = L1 + 2.55 y<sub>c</sub></p>

</div>

<div class="tcard">

## Impact speed
<p class="hd-eq">V = √[ 2 g (h + 1.5 y<sub>c</sub>) ]</p>

The water already has energy 1.5 y<sub>c</sub> above the lip, so leaving it out understates the speed.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
drop number = 0.0033
throw = 11.0 m, pool depth under nappe = 3.42 m
depth needed after jump = 4.27 m
chamber length needed = 15.6 m
impact speed = 17.0 m/s
```

</div>

<div class="tcard">

## Limits
HEC-14 gives the straight drop basin for falls up to about 4.6 m. A 12 m fall is far outside that: use these numbers for a first estimate, then choose another arrangement or test a model. The nappe also needs air underneath.


<details><summary>q = 4 m²/s and h = 8 m. Find N.</summary>

16/(9.81 × 512) = **0.0032**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| N = q²/(g h³) | one number that describes the drop | dimensional analysis |
| L1, y<sub>p</sub>, y1, y2 | size the basin | curves fitted to model tests (Rand, 1955), used in HEC-14 |
| L1 + 2.55 y<sub>c</sub> | chamber length | HEC-14 lengths: 0.8 y<sub>c</sub> to the blocks plus 1.75 y<sub>c</sub> to the end |
| V = √[2g(h + 1.5 y<sub>c</sub>)] | speed of the falling jet | energy equation, losses ignored |

</div>

<div class="tcard">

## Why the drop number
The jet depends on q, g and h. The only way to combine them without units is q²/(g h³). Tests with different sizes then fall on one curve, so a small model predicts a large drop.

</div>

<div class="tcard">

## Read further
- [HEC-14 notes: straight drop structure](/learn/hydraulics/ed-straight-drop/)
- [Sarda vertical drop on canals](/learn/hydraulics/cd-sarda-vertical-drop/)
- [Glacis and baffle falls](/learn/hydraulics/cd-glacis-and-baffle-falls/)
- [FHWA HEC-14](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf), Chapter 11
- Rand, W. (1955), Flow geometry at straight drop spillways, Proceedings ASCE, 81

</div>

<div class="tcard">

## Common mistakes
- Using y<sub>p</sub> as the tailwater.
- Forgetting the opposite wall: a short chamber lets the jet hit it.

<div class="quiz-q"><p>The jet throw is</p><button type="button" data-ok>the horizontal distance to where the nappe lands</button><button type="button">the drop height</button><button type="button">the pool depth</button><p class="quiz-why" hidden>The chamber must be longer than this.</p></div>
<div class="quiz-q"><p>Which depth must the tailwater reach for a jump?</p><button type="button" data-ok>y2</button><button type="button">y<sub>p</sub></button><button type="button">y<sub>c</sub></button><p class="quiz-why" hidden>y<sub>p</sub> is only the water under the nappe.</p></div>
<div class="quiz-q"><p>HEC-14's straight drop basin is meant for falls up to about</p><button type="button" data-ok>4.6 m</button><button type="button">46 m</button><button type="button">0.46 m</button><p class="quiz-why" hidden>Higher falls need testing or another type.</p></div>

</div>

</article>
