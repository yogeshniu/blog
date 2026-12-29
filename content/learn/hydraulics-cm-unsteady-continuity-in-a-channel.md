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

For a reach of channel:

<p class="hd-eq">∂A/∂t + ∂Q/∂x = 0</p>

A is the flow area and Q the discharge. If discharge falls along the channel, the area must be growing.

</div>

<div class="tcard">

## Reach form
<p class="hd-eq">change in stored volume = (Q_in − Q_out) Δt</p>

</div>

<div class="tcard">

## Worked example
A 1000 m reach, 12 m wide at the surface, receives 30 m³/s and passes on 22 m³/s for 10 minutes.


<p class="out-label">Results</p>

```text
stored volume = 4800 m³
mean rise of surface = 0.40 m
```

This is the continuity half of the unsteady channel equations. The momentum half, with gravity and friction, completes them: see [dam break and the Saint-Venant equations](/learn/hydraulics/dam-break-saint-venant-equations/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>∂Q/∂x &lt; 0 in a reach means…</p><button type="button" data-ok>The water is rising there</button><button type="button">The water is falling there</button><p class="quiz-why" hidden>More enters than leaves.</p></div>

<div class="quiz-q"><p>Which two equations form the Saint-Venant equations?</p><button type="button" data-ok>Continuity and momentum</button><button type="button">Two continuity equations</button><p class="quiz-why" hidden>Mass and momentum for a channel.</p></div>

</div>

</article>
