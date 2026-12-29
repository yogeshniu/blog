+++
title = "HEC-14 notes 1: design steps"
description = "What an energy dissipator is for, and the five design steps in FHWA HEC-14."
url = "/learn/hydraulics/ed-design-steps/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 67
weight = 67
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Water often leaves a culvert or a steep channel much faster than the stream below can stand. It digs a hole, undercuts the outlet and can bring down the road above. An **energy dissipator** is anything that takes away some of that energy safely.

These lessons are study notes on the US Federal Highway Administration manual [HEC-14, Hydraulic Design of Energy Dissipators for Culverts and Channels](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf), 3rd edition (2006, FHWA-NHI-06-086). The words and figures here are our own summary. Design from the manual itself, not from these notes.

</div>

<div class="tcard">

## The problem in one picture
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="A culvert under a road discharging a fast jet that scours a hole downstream" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 90L110 20H200L280 90"/><path d="M20 90H280M20 125H280"/><path d="M280 125Q330 175 370 135T430 125" stroke="#e8590c"/><path d="M30 108H260M245 100L262 108L245 116M285 112Q320 118 345 140" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="135" y="50">road fill</text><text x="100" y="103">culvert barrel</text><text x="335" y="120">scour hole</text></g></svg>

The fast jet has a lot of kinetic energy. Measured as a height of water it is the **velocity head**:

<p class="hd-eq">velocity head = V² / 2g</p>


<p class="out-label">Results</p>

```text
V = 2 m/s   velocity head = 0.20 m
V = 4 m/s   velocity head = 0.82 m
V = 8 m/s   velocity head = 3.26 m
```

Doubling the velocity gives four times the energy. That is why a small rise in speed matters so much.

</div>

<div class="tcard">

## The five design steps

<ol class="flow"><li>Collect the design data<small>culvert, discharge, channel, soil, allowable scour</small></li><li>Compare the velocities<small>culvert outlet Vo against natural channel Vn</small></li><li>Estimate the scour hole<small>would doing nothing be acceptable?</small></li><li>Design two or three dissipators<small>different types</small></li><li>Select and record<small>cost, velocity reduction, judgement</small></li></ol>
<p class="flow-cap">HEC-14 design procedure</p>

</div>

<div class="tcard">

## What to collect
| Item | Examples |
|---|---|
| Culvert | shape, size, length, roughness, slope, discharge, tailwater, outlet or inlet control, outlet depth, velocity and Froude number |
| Channel | discharge, slope, shape, roughness, normal depth and velocity, debris, bedload |
| Scour you can accept | depth, width, length |
| Soil | D16 and D84 for sand and gravel, or shear strength and plasticity index for clay |
| Site | stability of the stream, fish, safety, space |

</div>

<div class="tcard">

## Is the velocity a problem?
HEC-14 gives a rough guide based on how much faster the outlet is than the natural channel.

| Vo compared with Vn | Meaning |
|---|---|
| less than 10% higher | about the same |
| 10 to 30% higher | moderately higher |
| more than 30% higher | substantially higher |


<p class="out-label">Results</p>

```text
Vo is 75% higher than Vn: substantially higher
```

These are the numbers of one example in the manual, a box culvert on a 6.5% slope.

</div>

<div class="tcard">

## Common mistakes
- Choosing a dissipator before checking whether one is needed.
- Trying to make the outlet slower than the natural stream. Matching the stream is usually enough.
- Forgetting tailwater, debris and sediment until the end.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The outlet velocity doubles. The velocity head becomes…</p><button type="button">Twice as large</button><button type="button" data-ok>Four times as large</button><button type="button">Half</button><p class="quiz-why" hidden>Velocity head is V²/2g, so it goes with the square.</p></div>

<div class="quiz-q"><p>What should the outlet velocity be compared with?</p><button type="button" data-ok>The velocity in the natural channel</button><button type="button">The speed of sound</button><button type="button">The inlet velocity only</button><p class="quiz-why" hidden>The aim is to return the water to a condition the stream can stand.</p></div>

<div class="quiz-q"><p>Step 3 of HEC-14 is to…</p><button type="button">Order riprap</button><button type="button" data-ok>Estimate the scour hole</button><button type="button">Draw the basin</button><p class="quiz-why" hidden>If the expected scour is acceptable, a simple protection may be enough.</p></div>

</div>

<div class="tcard">

## In short
- A dissipator removes energy that would otherwise erode the stream.
- Five steps: data, velocities, scour, alternatives, selection.
- More than 30% above channel velocity is a clear warning.

</div>

</article>
