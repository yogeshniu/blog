+++
title = "Flow laws 12: a channel reach"
description = "Water stored in a length of channel: inflow minus outflow raises the surface."
url = "/learn/hydraulics/cm-unsteady-continuity-in-a-channel/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 38
weight = 38
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A length of river between two points is called a **reach**. If more water enters the reach than leaves it, the reach stores water and the level rises.

</div>

<div class="tcard">

## Simple form
<p class="hd-eq">change in stored volume = (Q_in − Q_out) × Δt</p>

Δt is the length of time.

<svg class="em-svg" viewBox="0 0 420 130" role="img" aria-label="A river reach with the water level rising" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 115L410 122"/><path d="M10 40L410 70" stroke="#1c7ed6"/><path d="M10 28L410 58" stroke="#1c7ed6" stroke-dasharray="6 5"/><g stroke="none" fill="currentColor" font-size="14"><text x="20" y="85">Q in</text><text x="350" y="100">Q out</text><text x="170" y="30">level a little later</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="t3mJeK8-oxk" title="Muskingum Method for Flood Routing: The Graphical Method with Animation" >}}

<p class="flow-cap">Muskingum Method for Flood Routing: The Graphical Method with Animation, by Amro Mohamed Elfeki on YouTube (2:50)</p>

</div>

<div class="tcard">

## Point form
Make the reach very short and the time very small. We get:

<p class="hd-eq">∂A/∂t + ∂Q/∂x = 0</p>

A is the flow area and Q the discharge. In words: if the discharge gets smaller as you go downstream, the area must be getting bigger with time.

</div>

<div class="tcard">

## Worked example
A 1000 m reach is 12 m wide at the surface. It receives 30 m³/s and passes on 22 m³/s for 10 minutes.


<p class="out-label">Results</p>

```text
stored volume = (30 − 22) × 600 s = 4800 m³
surface area = 1000 × 12 = 12000 m²
average rise = 0.40 m
```

</div>

<div class="tcard">

## The other direction
After the flood peak, the outflow can be larger than the inflow. Then the reach gives back its stored water and the level falls.

</div>

<div class="tcard">

## The partner equation
Continuity tells how water is stored. To know how fast the water moves in a flood, we also need the momentum equation, with gravity and friction. Together they are called the **Saint-Venant equations**: see [dam break and the Saint-Venant equations](/learn/hydraulics/dam-break-saint-venant-equations/).

</div>

<div class="tcard">

## Try it yourself

<details><summary>A reach stores 9000 m³ in 15 minutes while 40 m³/s enters. What is the outflow?</summary>


<p class="out-label">Results</p>

```text
Q_out = 40 − 9000/900 = 30 m³/s
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Forgetting to change minutes into seconds.
- Using the bed width instead of the surface width for the rise.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>∂Q/∂x &lt; 0 in a reach means…</p><button type="button" data-ok>The water is rising there</button><button type="button">The water is falling there</button><p class="quiz-why" hidden>More enters than leaves.</p></div>

<div class="quiz-q"><p>Which two laws form the Saint-Venant equations?</p><button type="button" data-ok>Continuity and momentum</button><button type="button">Two continuity equations</button><p class="quiz-why" hidden>Mass and momentum for a channel.</p></div>

<div class="quiz-q"><p>Inflow 15, outflow 20 m³/s. The stored water…</p><button type="button" data-ok>Is decreasing</button><button type="button">Is increasing</button><p class="quiz-why" hidden>More leaves than enters.</p></div>

</div>

<div class="tcard">

## In short
- Stored volume = (in − out) × time.
- A change in discharge along the river means a change in level with time.

</div>

</article>
