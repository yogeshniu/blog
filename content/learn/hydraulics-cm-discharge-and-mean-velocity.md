+++
title = "Flow laws 2: discharge and velocity"
description = "Volume and mass flow rate, mean velocity over a section and why one number can stand for many."
url = "/learn/hydraulics/cm-discharge-and-mean-velocity/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 28
weight = 28
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Discharge
Velocity is not the same across a section: it is zero at a solid wall and larger away from it. The **discharge** adds up all the parts.

<p class="hd-eq">Q = ∫ u dA = V A</p>
<p class="hd-eq">mass flow rate ṁ = ρ Q</p>

Here V is the **mean velocity**, the single value that carries the same Q through the area A. For water take ρ = 1000 kg/m³.

</div>

<div class="tcard">

## Worked example
A circular pipe of 300 mm diameter carries 0.15 m³/s.


<p class="out-label">Results</p>

```text
Area A = 0.0707 m²
Mean velocity V = Q/A = 2.12 m/s
Mass flow = 150 kg/s
```

</div>

<div class="tcard">

## Adding up strips
If half the area flows at 1 m/s and half at 3 m/s, the discharge is A/2 × 1 + A/2 × 3 = 2A, so V = 2 m/s.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The diameter doubles at the same mean velocity. Q becomes…</p><button type="button">2 times</button><button type="button" data-ok>4 times</button><p class="quiz-why" hidden>Area goes with diameter squared.</p></div>

<div class="quiz-q"><p>The velocity at a solid wall is…</p><button type="button" data-ok>Zero relative to the wall</button><button type="button">Equal to the mean</button><p class="quiz-why" hidden>This is the no-slip condition.</p></div>

</div>

</article>
