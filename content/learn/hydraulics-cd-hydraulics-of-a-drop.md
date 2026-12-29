+++
title = "Canal drops 3: the hydraulics"
description = "Critical depth, energy loss, the plunge and the jump at a canal drop."
url = "/learn/hydraulics/cd-hydraulics-of-a-drop/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 92
weight = 92
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Every drop design needs four numbers: the discharge per metre, the critical depth, the energy to be lost and the depths at the jump.

<p class="hd-eq">q = Q / B,   y<sub>c</sub> = (q²/g)^(1/3)</p>
<p class="hd-eq">H<sub>L</sub> = upstream total energy level − downstream total energy level</p>

</div>

<div class="tcard">

## A plunge from a vertical drop
For a free fall of height h, the **drop number** N<sub>d</sub> = q²/(g h³) gives the whole picture (Rand, 1955):

<p class="hd-eq">L_drop = 4.30 h N<sub>d</sub>^0.27,   y₁ = h N<sub>d</sub>^0.22,   y₂ = 1.66 h N<sub>d</sub>^0.27</p>


<p class="out-label">Results</p>

```text
q = 1.25 m2/s   yc = 0.542 m   Nd = 0.0472
nappe lands at 2.83 m
y1 = 0.766 m   y2 = 1.092 m
```

</div>

<div class="tcard">

## The jump after a glacis
Find y₁ from the energy at the foot of the slope, E₁ = y₁ + q²/(2g y₁²). Then:

<p class="hd-eq">y₂ = (y₁/2)(√(1 + 8 Fr₁²) − 1),   jump length ≈ 5 to 6 (y₂ − y₁)</p>
<p class="hd-eq">loss in jump = (y₂ − y₁)³ / (4 y₁ y₂)</p>

The jump stays on the floor only if the downstream energy level minus the floor level is at least E₂. If not, the floor is lowered to make a **cistern**.


<details><summary>A drop has q = 2 m²/s. Find y<sub>c</sub>.</summary>

y<sub>c</sub> = (4/9.81)^(1/3) = **0.742 m**.

</details>

</div>

<div class="tcard">

## The energy picture
Follow the total energy line from upstream to downstream. Upstream it is nearly level with a small velocity head. At the crest the flow passes through **critical depth**. Down the face or through the air, the depth becomes small and the speed high. The jump then loses energy suddenly, and the flow leaves at subcritical depth.

<figure class="em-fig hec-fig"><img src="/img/cd/glacis-section.png" loading="lazy" alt="Water surface and total energy line through a glacis fall"><figcaption>Water surface and total energy line through a glacis fall</figcaption></figure>

</div>

<div class="tcard">

## Critical flow in detail
Specific energy is E = y + q²/(2 g y²). For a given q it is least at the critical depth, where

<p class="hd-eq">Fr = q / (y √(g y)) = 1,   E_min = 1.5 y<sub>c</sub></p>

Below E_min the flow cannot pass, which is why the crest controls the upstream level.


<p class="out-label">Results</p>

```text
yc = 0.742 m, minimum energy = 1.112 m
  depth 0.300 m  ->  E = 2.565 m
  depth 0.500 m  ->  E = 1.315 m
  depth 0.742 m  ->  E = 1.112 m
  depth 1.200 m  ->  E = 1.342 m
  depth 2.000 m  ->  E = 2.051 m
```

Notice that two different depths give the same energy: one fast and shallow, one slow and deep.

</div>

<div class="tcard">

## The jump in two charts
<figure class="em-fig hec-fig"><img src="/img/cd/jump-chart.png" loading="lazy" alt="Depth ratio and energy lost in a hydraulic jump on a level floor"><figcaption>Depth ratio and energy lost in a hydraulic jump on a level floor</figcaption></figure>

A jump with Fr₁ below about 1.7 is only a wavy surface and loses little. From 2.5 to 4.5 it tends to oscillate. From 4.5 to 9 it is steady and loses about half to two thirds of the energy. Canal falls often work at Fr₁ between 2 and 4, so blocks or a baffle help.

</div>

<div class="tcard">

## The vertical drop by drop number
<figure class="em-fig hec-fig"><img src="/img/cd/drop-number.png" loading="lazy" alt="Where the nappe lands and the depths below it (equations of Rand)"><figcaption>Where the nappe lands and the depths below it (equations of Rand)</figcaption></figure>

The water under the nappe forms a pool. Air must be able to reach that space; otherwise the pressure falls, the nappe clings to the wall and may vibrate.

</div>

<div class="tcard">

## Three tailwater cases
| Tailwater compared with y₂ | What happens | Action |
|---|---|---|
| Lower | jump swept downstream over unprotected bed | lower the floor, add a sill or blocks |
| Equal | jump at the intended place | ideal |
| Higher | jump drowned, jet may run along the bed | longer floor |

Check several discharges, not only the full one. The downstream depth follows Manning's equation and can fall faster than y₂ as the flow drops.

</div>

<div class="tcard">

## Worked example: both energy levels
Upstream bed 101.50 m, depth 1.5 m, velocity 0.7 m/s. Downstream bed 100.00 m, same depth and velocity.


<p class="out-label">Results</p>

```text
upstream TEL = 103.025 m
downstream TEL = 101.525 m
energy to be destroyed = 1.500 m
power destroyed per metre of width = 18.4 kW
```

Even a modest fall destroys tens of kilowatts for every metre of width, all day. That is why the floor and pitching matter.


<details><summary>q = 3 m²/s, y₁ = 0.4 m. Find y₂.</summary>

Fr₁ = 3/(0.4√(9.81×0.4)) = 3.79, so y₂ = 0.2 (√(1+8×14.3) − 1) = **1.95 m**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using total discharge where discharge per metre is needed.
- Designing only for full flow; a lower flow with low tailwater can be worse.
- Forgetting the velocity head in the energy levels.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Critical depth depends on…</p><button type="button" data-ok>Discharge per metre width</button><button type="button">Canal length</button><button type="button">The drop height</button><p class="quiz-why" hidden>y<sub>c</sub> = (q²/g)^(1/3).</p></div>

<div class="quiz-q"><p>The jump leaves the floor when the tailwater is…</p><button type="button" data-ok>Too low</button><button type="button">Too high</button><button type="button">Still</button><p class="quiz-why" hidden>There is not enough depth to hold it.</p></div>

<div class="quiz-q"><p>Doubling the drop height makes the drop number…</p><button type="button" data-ok>One eighth</button><button type="button">Half</button><button type="button">Double</button><p class="quiz-why" hidden>N<sub>d</sub> varies as 1/h³.</p></div>

</div>

<div class="tcard">

## In short
- Work per metre of width.
- Get the energy loss from the two energy levels.
- Check that the jump is held at all flows.

</div>

<div class="tcard">

## References
- Rand, W. (1955). Flow geometry at straight drop spillways. Proc. ASCE 81.
- Chow, V. T. (1959). Open-Channel Hydraulics. McGraw-Hill.
- FHWA (2006). HEC-14, Chapter 11, Drop Structures.

</div>

</article>
