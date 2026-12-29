+++
title = "Flow laws 15: the forces"
description = "Pressure at the cut faces, weight, the push of solid walls and friction."
url = "/learn/hydraulics/cm-forces-on-the-water/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 41
weight = 41
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The left side of the momentum equation is the sum of **all** forces on the water in the box. Missing one gives a wrong answer.

</div>

<div class="tcard">

## The four forces
| Force | Where it acts | Note |
|---|---|---|
| pressure | on the cut faces | pushes **into** the box |
| walls | where water touches solid parts | usually the unknown |
| weight | on all the water | downwards, so it does not appear in a level x-equation |
| friction | along the walls | often small over a short length |

</div>

<div class="tcard">

## Watch

{{< youtube id="3MvRpp7WnK0" title="HYDROSTATIC PRESSURE (Fluid Pressure) in 8 Minutes!" >}}

<p class="flow-cap">HYDROSTATIC PRESSURE (Fluid Pressure) in 8 Minutes!, by Less Boring Lectures on YouTube (8:46)</p>

</div>

<div class="tcard">

## Gauge pressure
Use **gauge pressure**, which is pressure above the air. Then a jet in open air has p = 0.

</div>

<div class="tcard">

## Pressure force in a pipe
<p class="hd-eq">F = p × A</p>

p is the pressure at the centre of the pipe, in Pa (N/m²). 1 kPa = 1000 Pa.

</div>

<div class="tcard">

## Pressure force in a rectangular channel
Pressure is zero at the surface and γy at the bed. Its average is γy/2, on an area b × y:

<p class="hd-eq">F = ½ γ b y²</p>

γ = ρg = 9810 N/m³ for water.

<svg class="em-svg" viewBox="0 0 300 170" role="img" aria-label="Triangular pressure distribution on a channel section" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 20V150H260"/><path d="M40 30H260" stroke="#1c7ed6"/><path d="M40 30L140 150M40 60H64M40 90H89M40 120H114" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="145" y="145">γy at the bed</text><text x="120" y="50">zero at the surface</text></g></svg>

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
pipe 300 mm at 150 kPa: F = 150000 × 0.0707 = 10.6 kN
channel 3 m wide, 2 m deep: F = 0.5 × 9810 × 3 × 2² = 58.9 kN
```

</div>

<div class="tcard">

## Weight
The weight of water in a box is γ × volume. It matters when the flow goes up, down or along a steep slope.


<p class="out-label">Results</p>

```text
3 m of 500 mm pipe holds 0.589 m³, weighing 5.8 kN
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>A channel 2 m wide changes from 1.5 m depth to 0.5 m depth. What is the difference of the two pressure forces?</summary>


<p class="out-label">Results</p>

```text
F1 = 22.07 kN, F2 = 2.45 kN
difference = 19.62 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Drawing the outlet pressure in the flow direction. It pushes **back** into the box.
- Using kPa as if it were Pa.
- Writing γy² instead of ½γy².

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Pressure on an inlet face acts…</p><button type="button" data-ok>Into the box</button><button type="button">Out of the box</button><p class="quiz-why" hidden>Pressure always pushes.</p></div>

<div class="quiz-q"><p>The gauge pressure in a free jet is…</p><button type="button" data-ok>Zero</button><button type="button">ρV²</button><p class="quiz-why" hidden>It is surrounded by air.</p></div>

<div class="quiz-q"><p>The depth doubles. The hydrostatic force on the section…</p><button type="button" data-ok>Becomes four times</button><button type="button">Doubles</button><p class="quiz-why" hidden>It goes with depth squared.</p></div>

</div>

<div class="tcard">

## In short
- Pressure, walls, weight and friction.
- Pressure always pushes into the box.

</div>

</article>
