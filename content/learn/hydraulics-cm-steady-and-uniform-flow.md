+++
title = "Flow laws 3: kinds of flow"
description = "Steady or unsteady, uniform or non-uniform, streamlines and streamtubes: the words that decide which form to use."
url = "/learn/hydraulics/cm-steady-and-uniform-flow/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 29
weight = 29
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Before using any formula, ask two questions about the flow. They decide which form of the law you need.

</div>

<div class="tcard">

## Question 1: does it change with time?
Stand at one spot and watch.
- **Steady:** the velocity and depth at your spot stay the same.
- **Unsteady:** they change as time passes, like a flood rising.

</div>

<div class="tcard">

## Watch

{{< youtube id="FHVPcoB7DVY" title="Steady and uniform flow combination, 3d animation fluid mechanics" >}}

<p class="flow-cap">Steady and uniform flow combination, 3d animation fluid mechanics, by NiLTime on YouTube (1:55)</p>

</div>

<div class="tcard">

## Question 2: does it change along the flow?
Freeze time and walk downstream.
- **Uniform:** the velocity is the same everywhere you go.
- **Non-uniform:** it speeds up or slows down.

</div>

<div class="tcard">

## The four cases
| | Uniform | Non-uniform |
|---|---|---|
| **Steady** | long pipe of one size, constant flow | pipe that narrows, constant flow |
| **Unsteady** | a valve opening on a long pipe | flood wave in a river |

</div>

<div class="tcard">

## Streamlines
A **streamline** is a line drawn so that the water moves along it everywhere. No water can cross it. When streamlines come closer together, the water is moving faster.

<svg class="em-svg" viewBox="0 0 420 140" role="img" aria-label="Streamlines crowding together through a contraction" fill="none" stroke="#1c7ed6" stroke-width="2"><path d="M10 25H130C180 25 200 55 260 55H410M10 55H130C180 55 200 63 260 63H410M10 85H130C180 85 200 71 260 71H410M10 115H130C180 115 200 79 260 79H410"/></svg>
<p class="flow-cap">Streamlines crowd together where the flow speeds up.</p>

A bundle of streamlines forms a **streamtube**. It behaves like a pipe with invisible walls, so continuity works for it too.

</div>

<div class="tcard">

## Why "straight and parallel" matters
Where streamlines are straight and parallel, pressure increases with depth just as in still water. This is called **hydrostatic pressure**. Where the flow curves sharply, this is not true. So we place the faces of our box where the flow is straight.

</div>

<div class="tcard">

## Examples to sort

<details><summary>A river at constant flow passes a place where it becomes narrower. What kind of flow is it?</summary>

Steady, because nothing changes with time. Non-uniform, because the velocity changes along the river.

</details>


<details><summary>A tap is being slowly closed on a long pipe of one diameter. What kind of flow is it?</summary>

Unsteady, because the discharge changes with time. Uniform, because at any instant the velocity is the same all along the pipe.

</details>

</div>

<div class="tcard">

## Common mistakes
- Mixing up steady and uniform. Steady is about **time**. Uniform is about **place**.
- Using a steady-flow formula during a sudden valve closure.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Flow at a constant rate through a narrowing pipe is…</p><button type="button" data-ok>Steady and non-uniform</button><button type="button">Unsteady and uniform</button><p class="quiz-why" hidden>Nothing changes in time, but velocity changes along the pipe.</p></div>

<div class="quiz-q"><p>Can water cross a streamline?</p><button type="button" data-ok>No</button><button type="button">Yes</button><p class="quiz-why" hidden>The velocity has no part across it.</p></div>

<div class="quiz-q"><p>Where should a control volume face be placed?</p><button type="button" data-ok>Where streamlines are straight</button><button type="button">Inside an eddy</button><p class="quiz-why" hidden>Pressure is easy to find there.</p></div>

</div>

<div class="tcard">

## In short
- Steady: no change in time. Uniform: no change along the flow.
- Streamlines close together mean fast water.

</div>

</article>
