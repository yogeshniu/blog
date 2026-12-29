+++
title = "HEC-14 notes 3: erosion hazards"
description = "Erosion and failure risks at culvert inlets and outlets, from HEC-14 chapter 2."
url = "/learn/hydraulics/ed-erosion-hazards/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 69
weight = 69
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Before designing a basin, look at what can go wrong at **both ends** of a culvert. Chapter 2 of HEC-14 is about these hazards.

</div>

<div class="tcard">

## At the inlet
A culvert usually narrows the stream, so water speeds up as it goes in.

<p class="hd-eq">approach velocity ≈ Q / A of the opening</p>

The speed-up is felt only a short way upstream, about one culvert height. Smaller floods can sometimes be faster than the design flood, so check them too.

| Hazard | What helps |
|---|---|
| Bed erosion just upstream | a concrete apron or riprap |
| Culvert set below the stream bed (0.3 to 0.6 m is common) | protect against the channel cutting back upstream |
| Poorly aligned entrance | line up the culvert with the approach channel |
| Large flexible pipe with a sticking-out or mitred end | headwall or slope paving, anchor the end (especially metal end sections over 1350 mm) |
| Water seeping along the outside of the pipe (piping) | good compaction and cutoff collars |

</div>

<div class="tcard">

## Why a pipe end can lift
<svg class="em-svg" viewBox="0 0 440 160" role="img" aria-label="Water pressure under a projecting pipe inlet pushes it upward" fill="none" stroke="currentColor" stroke-width="2"><path d="M180 30L260 30L340 130H420M20 130H340"/><path d="M110 80H330M110 130H330M110 80V130"/><path d="M20 55H190"  stroke="#1c7ed6"/><path d="M135 155V135M128 142L135 132L142 142M165 155V135M158 142L165 132L172 142" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="30" y="48">high water</text><text x="185" y="155">uplift</text><text x="300" y="60">road fill</text></g></svg>

When the inlet is submerged and the soil below is full of water, pressure pushes up on a light pipe. A headwall adds the weight that holds it down.

</div>

<div class="tcard">

## At the outlet
There are two different things, and they need different answers.

- **Local scour** is a hole just past the outlet, made by the jet. It reaches only a limited distance. Where the flow leaves at critical depth, the speed is usually 3 to 6 m/s.
- **Channel degradation** is the whole stream bed lowering over time, often as a step that moves upstream (headcutting). It happens with or without your culvert, and a small apron will not stop it.

</div>

<div class="tcard">

## A practical habit
For small culverts, HEC-14 suggests placing at least a modest riprap apron and inspecting it after floods. Add more only if it moves. For an unstable stream, study the channel itself (FHWA HEC-20).


<p class="out-label">Results</p>

```text
pipe 1.2 m, Q = 4.0 m³/s: full area = 1.13 m², mean speed = 3.5 m/s
```

</div>

<div class="tcard">

## HEC-14 2.1.1: channel alignment and approach velocity
The culvert should follow the natural stream line. A sharp turn at the entrance sends the flow against one side and causes scour and debris build-up there.

</div>

<div class="tcard">

## HEC-14 2.1.2: depressed inlets
A depression lowers the inlet to gain capacity. Upstream the bed then has a steeper local slope and can erode back. Protect it with paving or riprap.

</div>

<div class="tcard">

## HEC-14 2.1.3: headwalls and wingwalls
They retain the fill, guide the water, resist uplift and stop the pipe end being bent. A concrete apron between wingwalls is the best protection for their footings.

</div>

<div class="tcard">

## HEC-14 2.1.4: inlet and barrel failures
Large flexible pipes with projecting or mitred ends can fail by buoyancy or buckling. Water moving through the backfill can carry fines away until the fill collapses.

</div>

<div class="tcard">

## HEC-14 2.2.1 to 2.2.3: outlet hazards and end treatments
| Item | What it means for design |
|---|---|
| Local scour | size from velocity, soil and flood duration (lessons 6 and 7) |
| Degradation | a stream problem; it needs channel study and grade control |
| Standard end sections | reduce local damage at the pipe end but remove little energy |
| Cutoff wall | stops undermining of the end section |

</div>

<div class="tcard">

## The inlet in numbers
Water speeds up as it funnels into the barrel. The velocity a little upstream is roughly the discharge divided by the area of the opening. That is enough to move gravel.


<p class="out-label">Results</p>

```text
D = 1.2 m: approach velocity about 5.3 m/s
D = 1.5 m: approach velocity about 3.4 m/s
D = 1.8 m: approach velocity about 2.4 m/s
```

A larger opening lowers the approach velocity quickly, because area grows with the square of the diameter.

</div>

<div class="tcard">

## Uplift, worked
An empty or partly full pipe under high water behaves like a boat. The upward force is the weight of water the pipe displaces, and only the pipe weight and the soil above hold it down.


<p class="out-label">Results</p>

```text
buoyant force on 3.0 m of 1.8 m pipe under water = 75 kN
```

That is several tonnes on a short projecting end of thin metal pipe. Headwalls, anchors or a compacted soil cover resist it.

</div>

<div class="tcard">

## An inspection list
| Look for | It suggests |
|---|---|
| Hole just below the outlet | local scour |
| Outlet perched above the stream bed | channel degradation |
| Cracked or tilted wingwalls | undermining |
| Fill settling above the pipe | backfill washing out |
| Bent or lifted pipe end | buoyancy |
| Debris blocking the inlet | capacity loss, higher headwater |

</div>

<div class="tcard">

## Degradation or local scour?
Local scour stays near the outlet and reaches a roughly stable size. Degradation lowers the whole stream bed over a long reach and keeps moving upstream. Riprap at the outlet cannot cure degradation; it needs grade control in the channel.


<details><summary>A culvert outlet is now 1 m above the stream bed, and banks are collapsing far downstream. Local scour or degradation?</summary>

**Degradation**: the whole reach is lowering. Study the stream, not only the outlet.

</details>


<details><summary>Why compact the backfill around a culvert?</summary>

Loose backfill lets water seep along the pipe and carry soil away, which leads to piping and collapse.

</details>

</div>

<div class="tcard">

## Common mistakes
- Protecting the outlet and forgetting the inlet.
- Treating degradation as if it were local scour.
- Leaving out cutoff walls, so water works its way under the structure.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A step in the stream bed that moves upstream is called…</p><button type="button" data-ok>Headcutting</button><button type="button">A hydraulic jump</button><button type="button">Piping</button><p class="quiz-why" hidden>It is part of channel degradation.</p></div>

<div class="quiz-q"><p>Piping means…</p><button type="button">Using more pipes</button><button type="button" data-ok>Water carrying soil away along a seepage path</button><button type="button">Pipe corrosion</button><p class="quiz-why" hidden>Compaction and cutoff collars reduce it.</p></div>

<div class="quiz-q"><p>Why does a submerged, projecting metal inlet sometimes rise?</p><button type="button" data-ok>Uplift pressure is larger than the weight holding it</button><button type="button">The metal expands</button><button type="button">The velocity is zero</button><p class="quiz-why" hidden>A headwall or anchor resists the uplift.</p></div>

</div>

<div class="tcard">

## In short
- Check the inlet and the outlet.
- Local scour and channel degradation are different problems.
- Inspect protection after floods.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 2.
- Lagasse, P. F., Schall, J. D. and Richardson, E. V. (2001). Stream Stability at Highway Structures, HEC 20, FHWA-NHI-01-002.

</div>

</article>
