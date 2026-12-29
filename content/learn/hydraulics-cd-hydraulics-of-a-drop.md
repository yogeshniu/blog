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
