+++
title = "Flow laws 30: propulsion and review"
description = "Thrust from a water jet, then a summary of the chapter with mixed questions."
url = "/learn/hydraulics/cm-jet-propulsion-and-review/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 56
weight = 56
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Jet propulsion
A boat takes in water and throws it out backwards faster. Relative to the boat, water enters at the boat speed V and leaves at V_j.

<p class="hd-eq">thrust F = ρ Q (V_j − V)</p>
<p class="hd-eq">ideal propulsive efficiency = 2V/(V_j + V)</p>

</div>

<div class="tcard">

## Worked example
V = 5 m/s, V_j = 15 m/s, Q = 0.2 m³/s.


<p class="out-label">Results</p>

```text
thrust = 2000 N
useful power F·V = 10 kW
ideal efficiency = 0.50
```

The same idea moves rockets and aircraft, where the density of the exhaust also matters.

</div>

<div class="tcard">

## The chapter in one table
| Situation | Continuity gives | Momentum gives |
|---|---|---|
| jets and vanes | discharge | force and power |
| fittings and bends | velocities | thrust |
| gates and blocks | velocities | force per metre |
| jumps | q | conjugate depth |
| uniform flow | Q = VA | boundary shear |

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Thrust is zero when…</p><button type="button" data-ok>V_j equals V</button><button type="button">V is zero</button><p class="quiz-why" hidden>Then the water gains no momentum.</p></div>

<div class="quiz-q"><p>Which law decides how much water leaves a junction?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>Mass is conserved.</p></div>

<div class="quiz-q"><p>Which law gives the force on a gate?</p><button type="button" data-ok>Momentum</button><button type="button">Continuity</button><p class="quiz-why" hidden>Forces belong to the momentum equation.</p></div>

</div>

</article>
