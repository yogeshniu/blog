+++
title = "Flow laws 10: storage in a tank"
description = "Unsteady continuity: the difference between inflow and outflow changes the water level."
url = "/learn/hydraulics/cm-filling-and-emptying-a-tank/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 36
weight = 36
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

When inflow and outflow differ, the control volume stores or releases water.

<p class="hd-eq">dS/dt = Q_in − Q_out,  and for a tank of constant plan area A:  A dh/dt = Q_in − Q_out</p>

</div>

<div class="tcard">

## Worked example
A tank of plan area 25 m² receives 60 L/s and discharges 35 L/s.


<p class="out-label">Results</p>

```text
level rises at 1.0 mm/s = 6 cm per minute
time to rise 1.5 m = 1500 s = 25 min
```

</div>

<div class="tcard">

## When outflow depends on level
An outlet usually discharges more when the water is deeper. Then dh/dt changes all the time, and the equation is solved in small time steps.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Inflow equals outflow. The level…</p><button type="button" data-ok>Stays steady</button><button type="button">Rises</button><p class="quiz-why" hidden>No change in storage.</p></div>

<div class="quiz-q"><p>Same flows, double the plan area. The level changes…</p><button type="button" data-ok>Half as fast</button><button type="button">Twice as fast</button><p class="quiz-why" hidden>The same volume spreads over more area.</p></div>

</div>

</article>
