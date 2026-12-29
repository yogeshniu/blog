+++
title = "What a headpond spillway does"
description = "The job of a headpond spillway, its parts and the order of the calculations."
url = "/learn/design/sp-overview/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 170
weight = 170
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## What the spillway is for
A run-of-river plant takes water into a canal or tunnel and stores a little in a headpond before the penstock. If the turbines shut down suddenly (load rejection), water keeps arriving. It must leave safely, or the pond overtops.

The headpond spillway is that safety exit. It works with no gate, no power and no operator.

</div>

<div class="tcard">

## The parts

<ol class="flow"><li>Overflow weir<small>starts to spill when the pond rises above its crest</small></li><li>Collecting channel<small>gathers the water along the weir</small></li><li>Drop, shaft or chute<small>takes the water down to the river level</small></li><li>Energy dissipator<small>removes the energy before the river</small></li></ol>
<p class="flow-cap">Water on its way out</p>

</div>

<div class="tcard">

## The design discharge
Ask first **where the water can come from**.

- **Load rejection:** the plant design discharge.
- **River flood** that can enter the headpond: this may be larger. Check the intake and settling basin.

The spillway is designed for the larger of the two. Do not apply an extra factor without saying why.

</div>

<div class="tcard">

## The example used in these lessons
All numbers in this chapter are invented for teaching.

| Item | Value |
|---|---|
| Design discharge | 60 m³/s |
| Weir length | 25 m |
| Weir coefficient | 1.7 |
| Head allowed over the crest | 1.4 m |
| Channel width, slope, length | 8 m, 0.01, 26 m |
| Manning n | 0.015 |
| Drop to the basin floor | 12 m |

</div>

<div class="tcard">

## The order of work

<ol class="flow"><li>Weir head<small>weir equation</small></li><li>Channel depth, critical depth, regime<small>Manning and critical flow</small></li><li>Does the channel drown the weir?<small>momentum</small></li><li>Way down: drop, shaft, tiers or steps<small>energy and test data</small></li><li>Basin and river<small>jump and scour</small></li><li>Compare options and check the work<small>trial table</small></li></ol>
<p class="flow-cap">Calculation order</p>

</div>

<div class="tcard">

## The ways down, with their literature
- [Vertical drop](/learn/hydraulics/sp-straight-drop/) and [drops in tiers](/learn/hydraulics/sp-tiered-drops/), beside the canal drop lessons
- [Vortex shaft](/learn/design/sp-vortex-shaft/)
- [Stepped chute: flow and air](/learn/hydraulics/sp-stepped-chute/) and [energy left at the toe](/learn/hydraulics/sp-step-energy/), beside the stepped spillway notes

</div>

<div class="tcard">

## Common mistakes
- Designing for the turbine flow when a flood can also arrive.
- Sizing the weir and forgetting the channel behind it.
- Forgetting where the water finally goes.

<div class="quiz-q"><p>What is the main job of a headpond spillway?</p><button type="button" data-ok>Release water safely when the plant cannot take it</button><button type="button">Generate extra power</button><button type="button">Remove sediment</button><p class="quiz-why" hidden>It protects the headworks from overtopping.</p></div>
<div class="quiz-q"><p>Which discharge governs?</p><button type="button" data-ok>The larger of the load-rejection flow and any flood that can enter</button><button type="button">The smaller of the two</button><button type="button">The average river flow</button><p class="quiz-why" hidden>The spillway must handle the worst case that can happen.</p></div>
<div class="quiz-q"><p>Why is an ungated weir attractive?</p><button type="button" data-ok>It works without power or an operator</button><button type="button">It needs no structure below it</button><button type="button">It never needs maintenance</button><p class="quiz-why" hidden>Nothing has to move for it to act.</p></div>

</div>

</article>
