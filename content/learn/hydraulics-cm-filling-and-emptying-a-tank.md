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

When more water comes in than goes out, the level rises. When more goes out, it falls. This is continuity with storage.

</div>

<div class="tcard">

## The equation
<p class="hd-eq">rate of change of stored volume = Q_in − Q_out</p>

For a tank with vertical walls and plan area A, the volume is A × h, so:

<p class="hd-eq">A × (dh/dt) = Q_in − Q_out</p>

dh/dt is how fast the water level moves, in metres per second.

</div>

<div class="tcard">

## Watch

{{< youtube id="HQ366gVl90w" title="Find Time Taken to Empty a Tank - Continuity Equation Example Problem" >}}

<p class="flow-cap">Find Time Taken to Empty a Tank - Continuity Equation Example Problem, by Brian Bernard on YouTube (9:04)</p>

</div>

<div class="tcard">

## Worked example
A tank of plan area 25 m² receives 60 L/s and releases 35 L/s.


<p class="out-label">Results</p>

```text
net inflow = 0.025 m³/s
dh/dt = 0.025 / 25 = 0.0010 m/s = 6 cm per minute
time to rise 1.5 m = 1500 s = 25 minutes
```

</div>

<div class="tcard">

## When the flows are given in steps
If inflow and outflow change with time, work in short steps and add the changes.


<p class="out-label">Results</p>

```text
after 10 min: in 50 L/s, out 30 L/s, depth = 1.60 m
after 20 min: in 40 L/s, out 30 L/s, depth = 1.90 m
after 30 min: in 20 L/s, out 30 L/s, depth = 1.60 m
after 40 min: in 10 L/s, out 30 L/s, depth = 1.00 m
```

The level rises while inflow is bigger, and falls when outflow is bigger.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A tank 4 m by 3 m is empty. It fills at 5 L/s. How long to reach 1.2 m depth?</summary>


<p class="out-label">Results</p>

```text
volume = 14.4 m³
time = 2880 s = 48 minutes
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Mixing minutes and seconds.
- Using the area of the outlet pipe instead of the plan area of the tank.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Inflow equals outflow. The level…</p><button type="button" data-ok>Stays the same</button><button type="button">Rises</button><p class="quiz-why" hidden>Nothing is stored.</p></div>

<div class="quiz-q"><p>Same flows, but double the plan area. The level changes…</p><button type="button" data-ok>Half as fast</button><button type="button">Twice as fast</button><p class="quiz-why" hidden>The same volume spreads over more area.</p></div>

<div class="quiz-q"><p>Outflow is larger than inflow. dh/dt is…</p><button type="button" data-ok>Negative</button><button type="button">Positive</button><p class="quiz-why" hidden>The level is falling.</p></div>

</div>

<div class="tcard">

## In short
- A dh/dt = Q_in − Q_out.
- For changing flows, work step by step.

</div>

</article>
