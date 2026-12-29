+++
title = "Flow laws 26: force on a sluice gate"
description = "The push on a gate from depths measured on both sides, using momentum."
url = "/learn/hydraulics/cm-force-on-a-sluice-gate/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 52
weight = 52
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **sluice gate** holds back water and lets it out underneath. The gate must resist the push of the water.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="Sluice gate with deep water upstream and a shallow fast stream below" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 150H400"/><path d="M200 15V115" stroke-width="7"/><path d="M20 35H197M203 135C240 125 260 122 400 122" stroke="#1c7ed6"/><path d="M80 90H140M130 83L143 90L130 97M300 137H360M350 131L362 137L350 143" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="70">y₁ deep, slow</text><text x="270" y="110">y₂ shallow, fast</text><text x="212" y="30">gate</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="u5P9PowTegI" title="Open Channel Flow Experiment - Sluice Gate & Hydraulic Jump Analysis" >}}

<p class="flow-cap">Open Channel Flow Experiment - Sluice Gate &amp; Hydraulic Jump Analysis, by Ozgur Kisi on YouTube (5:45)</p>

</div>

<div class="tcard">

## Step by step
Work with one metre of width. Put the faces where the flow is straight, a little before and after the gate.

- Forward push: upstream pressure ½γy₁².
- Backward push: downstream pressure ½γy₂², and the gate.
- Momentum gain: ρq(V₂ − V₁).

<p class="hd-eq">F = ½γ (y₁² − y₂²) − ρ q (V₂ − V₁)</p>

</div>

<div class="tcard">

## Worked example
y₁ = 2.0 m, y₂ = 0.4 m, q = 2.29 m²/s, under a gate opened 0.65 m.


<p class="out-label">Results</p>

```text
V1 = 1.15 m/s,  V2 = 5.72 m/s
pressure part = 18.84 kN per m
momentum part = 10.49 kN per m
force on the gate = 8.35 kN per metre width
hydrostatic estimate on the wetted face = 8.94 kN per m
```

For a gate 3 m wide, multiply by 3.

</div>

<div class="tcard">

## Why not just hydrostatic?
Water near the opening is speeding up, so its pressure is lower than in still water. The real force is a little **less** than the still-water estimate.

</div>

<div class="tcard">

## Gate fully closed
With no flow and nothing downstream, the force is simply ½γy₁².


<p class="out-label">Results</p>

```text
closed gate, 2.0 m of water: 19.62 kN per m
```

This larger value usually governs the design.

</div>

<div class="tcard">

## Try it yourself

<details><summary>y₁ = 3.0 m, y₂ = 0.5 m and q = 3.5 m²/s. Find the force per metre.</summary>


<p class="out-label">Results</p>

```text
F = 22.50 kN per metre
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Forgetting the downstream pressure force.
- Using the gate opening as y₂. The water keeps contracting after the gate, so y₂ is smaller than the opening.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Friction on the bed between the two sections is…</p><button type="button" data-ok>Neglected, because the reach is short</button><button type="button">The main force</button><p class="quiz-why" hidden>State this assumption.</p></div>

<div class="quiz-q"><p>With the gate closed and dry downstream, F is…</p><button type="button" data-ok>½γy₁²</button><button type="button">Zero</button><p class="quiz-why" hidden>Still water pushes on it.</p></div>

<div class="quiz-q"><p>With flow under the gate, the force is usually…</p><button type="button" data-ok>Less than the still-water estimate</button><button type="button">Much more</button><p class="quiz-why" hidden>Pressure drops near the opening.</p></div>

</div>

<div class="tcard">

## In short
- F = ½γ(y₁² − y₂²) − ρq(V₂ − V₁).
- The closed gate is usually the worst case.

</div>

</article>
