+++
title = "Drops in tiers with pools"
description = "Depth before the jump, pool depth, end sill and tier length for stepped pools."
url = "/learn/hydraulics/sp-tiered-drops/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 104
weight = 104
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Why split the fall
Three falls of 4 m are gentler than one of 12 m. Each pool catches the water, a jump removes energy, and the water leaves over a sill at critical depth to the next fall.


<ol class="flow"><li>Sill of the tier above<small>water leaves at critical depth</small></li><li>Fall<small>jet lands on the pool floor</small></li><li>Jump in the pool<small>energy is removed</small></li><li>End sill<small>holds the pool depth</small></li></ol>
<p class="flow-cap">One tier</p>

</div>

<div class="tcard">

## The calculation for one tier
1. Fall from sill top to the next floor: P = tier height + sill height.
2. Energy above that floor: E = P + 1.5 y<sub>c</sub>.
3. Depth entering the jump, from the energy equation: E = y1 + q² / (2 g y1²). Take the **small** root.
4. Froude number Fr1.
5. Pool depth needed: y2 = (y1/2)(√(1 + 8 Fr1²) − 1).
6. Sill needed: s = y2 + q²/(2 g y2²) − 1.5 y<sub>c</sub>.

Step 1 uses s, so assume a sill, then check that the needed sill is not larger.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
sill 1.0 m: y1 = 0.64, Fr = 4.70, y2 = 3.93, sill needed 1.43 m, raise it
sill 1.5 m: y1 = 0.62, Fr = 4.96, y2 = 4.02, sill needed 1.51 m, raise it
sill 2.0 m: y1 = 0.60, Fr = 5.21, y2 = 4.10, sill needed 1.59 m, OK
```

</div>

<div class="tcard">

## Will the jumps overlap?
The tier must hold the throw and the jump. A plain pool needs throw + free jump length, with the jump length from Hager's formula in HEC-14:

<p class="hd-eq">L<sub>j</sub> = 220 y<sub>1</sub> tanh[(Fr<sub>1</sub> − 1)/22]</p>

With floor blocks the need drops to throw + 2.55 y<sub>c</sub>.


<p class="out-label">Results</p>

```text
throw = 9.7 m, free jump = 24.8 m
plain pool tier length = 34.5 m
with floor blocks = 14.2 m, block height = 1.43 m
```

</div>

<div class="tcard">

## Check the limits
The fall of each tier here is above the 4.6 m that HEC-14 covers once the sill is included, so a model test is advisable.


<details><summary>Why does a taller sill increase the fall to the next tier?</summary>

The water leaves from the sill top, so the fall is tier height **plus** sill.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| E = y1 + q²/(2g y1²) | depth at the foot of the fall | energy equation, losses ignored |
| y2/y1 = (√(1+8Fr1²) − 1)/2 | pool depth for a jump | derived from momentum (Bélanger) |
| s = y2 + q²/(2g y2²) − 1.5 y<sub>c</sub> | end sill height | energy: pool energy must equal sill height plus critical energy |
| L<sub>j</sub> = 220 y1 tanh[(Fr1−1)/22] | free jump length | experimental fit by Hager, quoted in HEC-14 |
| throw and floor blocks | fit the tier | Rand's curves and HEC-14 proportions |

</div>

<div class="tcard">

## Deriving the sill height
The pool surface is y2 above the floor, and the water there has a small speed q/y2. It must pass over the sill at critical flow, which needs 1.5 y<sub>c</sub> above the sill top:

<p class="hd-eq">y2 + q²/(2g y2²) = s + 1.5 y<sub>c</sub></p>

</div>

<div class="tcard">

## Read further
- [HEC-14 notes: the hydraulic jump](/learn/hydraulics/ed-hydraulic-jump/)
- [HEC-14 notes: straight drop structure](/learn/hydraulics/ed-straight-drop/)
- [Canal drop: a worked design](/learn/hydraulics/cd-design-example/)
- [FHWA HEC-14](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf), Chapters 6 and 11

</div>

<div class="tcard">

## Common mistakes
- Forgetting the sill in the fall height.
- Taking the large root of the energy equation for y1.

<div class="quiz-q"><p>Water leaves each sill at about</p><button type="button" data-ok>critical depth</button><button type="button">normal depth</button><button type="button">zero depth</button><p class="quiz-why" hidden>That sets the energy for the next fall.</p></div>
<div class="quiz-q"><p>Floor blocks mainly</p><button type="button" data-ok>shorten the pool needed</button><button type="button">raise the discharge</button><button type="button">remove the need for a sill</button><p class="quiz-why" hidden>They force the jump.</p></div>
<div class="quiz-q"><p>y1 is found from</p><button type="button" data-ok>the energy equation, small root</button><button type="button">Manning's equation</button><button type="button">the weir equation</button><p class="quiz-why" hidden>It is the fast, shallow depth.</p></div>

</div>

</article>
