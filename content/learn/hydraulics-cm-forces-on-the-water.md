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

Σ F includes **every** force on the water inside the control volume.

| Force | Where | Note |
|---|---|---|
| pressure at cut faces | inlet and outlet | pA, acting **into** the box |
| reaction of solid walls | where water touches the structure | usually the unknown |
| weight | whole volume | zero in a horizontal x-equation |
| friction | along walls | often neglected over a short length |

</div>

<div class="tcard">

## Gauge pressure
Use pressure above atmospheric. A free jet in the air then has p = 0.

</div>

<div class="tcard">

## Pressure force on a section
For a full pipe, F = p A with p at the centre. For a rectangular open channel with hydrostatic pressure:

<p class="hd-eq">F = ½ γ b y²</p>

γ = ρg = 9810 N/m³ for water.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
pipe 300 mm at 150 kPa: F = 10.6 kN
channel 3 m wide, 2 m deep: F = 58.9 kN
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Pressure on an inlet face acts…</p><button type="button" data-ok>Into the control volume</button><button type="button">Out of it</button><p class="quiz-why" hidden>Pressure always pushes.</p></div>

<div class="quiz-q"><p>The pressure in a free jet (gauge) is…</p><button type="button" data-ok>Zero</button><button type="button">ρV²</button><p class="quiz-why" hidden>It is surrounded by air.</p></div>

</div>

</article>
