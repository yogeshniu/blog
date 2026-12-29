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

A balloon flies forward when air rushes out behind it. A jet boat works the same way with water.

</div>

<div class="tcard">

## Jet propulsion
The boat takes in water and throws it out backwards, faster. Seen from the boat, water comes in at the boat speed V and leaves at the jet speed V_j.

<p class="hd-eq">thrust F = ρ Q (V_j − V)</p>
<p class="hd-eq">ideal efficiency = 2V / (V_j + V)</p>

The efficiency compares useful power F×V with the energy given to the water.

</div>

<div class="tcard">

## Watch

{{< youtube id="Hg-7yJGfdak" title="How a Waterjet works, Jet propulsion pump" >}}

<p class="flow-cap">How a Waterjet works, Jet propulsion pump, by Andy on YouTube (6:38)</p>

</div>

<div class="tcard">

## Worked example
V = 5 m/s, V_j = 15 m/s, Q = 0.2 m³/s.


<p class="out-label">Results</p>

```text
thrust = 1000 × 0.2 × (15 − 5) = 2000 N
useful power F V = 10 kW
ideal efficiency = 0.50
```

</div>

<div class="tcard">

## A trade-off
The same thrust can come from a lot of water pushed gently, or a little pushed hard.


<p class="out-label">Results</p>

```text
Q = 0.1 m³/s: jet 25 m/s, efficiency 0.33
Q = 0.2 m³/s: jet 15 m/s, efficiency 0.50
Q = 0.4 m³/s: jet 10 m/s, efficiency 0.67
```

More water at lower speed is more efficient. That is one reason big slow propellers work well.

</div>

<div class="tcard">

## The whole chapter in one table
| Problem | Continuity gives | Momentum gives |
|---|---|---|
| jets and vanes | discharge | force and power |
| nozzles, reducers, bends | velocities | thrust |
| gates and blocks | velocities | force per metre |
| jumps | q | second depth |
| uniform flow | Q = VA | wall shear |

</div>

<div class="tcard">

## One last mixed problem

<details><summary>A 150 mm pipe carries 40 L/s and ends in a 75 mm nozzle. The jet strikes a flat plate at right angles. Find the jet speed and the force on the plate.</summary>


<p class="out-label">Results</p>

```text
jet speed V = Q/A = 9.05 m/s
force on the plate = ρQV = 362 N
```

</details>

</div>

<div class="tcard">

## Common mistakes to remember from the chapter
- Skipping the drawing of the box.
- Adding velocities at a junction.
- Writing in minus out for momentum.
- Leaving out a pressure force.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Thrust is zero when…</p><button type="button" data-ok>V_j equals V</button><button type="button">V is zero</button><p class="quiz-why" hidden>The water then gains no momentum.</p></div>

<div class="quiz-q"><p>Which law decides how much water leaves a junction?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>Mass is conserved.</p></div>

<div class="quiz-q"><p>Which law gives the force on a gate?</p><button type="button" data-ok>Momentum</button><button type="button">Continuity</button><p class="quiz-why" hidden>Forces belong to the momentum equation.</p></div>

</div>

<div class="tcard">

## In short
- Continuity counts the water. Momentum counts the pushes.
- With these two you can solve a wide range of real problems.

</div>

</article>
