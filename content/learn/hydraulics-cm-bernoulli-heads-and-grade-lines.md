+++
title = "Flow laws 32: three heads and grade lines"
description = "Pressure head, velocity head and elevation head, and how to draw the energy and hydraulic grade lines."
url = "/learn/hydraulics/cm-bernoulli-heads-and-grade-lines/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 58
weight = 58
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Divide energy by the weight of water and every term becomes a **length in metres**. We call these lengths **heads**. They are easy to picture.

</div>

<div class="tcard">

## The three heads
| Term | Name | Meaning |
|---|---|---|
| p/γ | pressure head | how high a water column this pressure can hold |
| V²/2g | velocity head | height the water could climb using its speed |
| z | elevation head | height above the chosen level |

The sum is the **total head** H.

</div>

<div class="tcard">

## Watch

{{< youtube id="moI4DQNirAw" title="Hydraulic and Energy Grade Line ? with animation [ HGL and EGL ]" >}}

<p class="flow-cap">Hydraulic and Energy Grade Line ? with animation [ HGL and EGL ], by NiLTime on YouTube (4:53)</p>

</div>

<div class="tcard">

## Two lines to draw
- **Hydraulic grade line (HGL):** p/γ + z. Water in an open tube on the pipe would rise to this line.
- **Energy grade line (EGL):** the HGL plus V²/2g.

The EGL is always above the HGL by the velocity head.

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="Energy grade line above hydraulic grade line along a pipe that narrows" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 130H150L250 140H410M10 160H150L250 150H410"/><path d="M10 30H410" stroke="#e8590c"/><path d="M10 45H150L250 90H410" stroke="#1c7ed6"/><g stroke="none" fill="currentColor" font-size="14"><text x="20" y="22">energy line (no losses)</text><text x="20" y="65">hydraulic grade line</text></g></svg>

</div>

<div class="tcard">

## Worked example
A pipe 3 m above the datum carries water at 2.5 m/s with a pressure of 200 kPa.


<p class="out-label">Results</p>

```text
pressure head p/γ = 20.39 m
velocity head V²/2g = 0.32 m
elevation head z = 3.00 m
HGL = 23.39 m,  EGL = 23.71 m
```

The velocity head is small here. In a nozzle or turbine it can be large.

</div>

<div class="tcard">

## Try it yourself

<details><summary>What velocity has a velocity head of 2 m?</summary>


<p class="out-label">Results</p>

```text
V = √(2 g h) = 6.26 m/s
```

</details>

</div>

<div class="tcard">

## What the lines tell you
If the HGL falls **below** the pipe, the pressure there is below atmosphere. Air can leak in, and very low pressure can cause trouble. Designers check for this.

</div>

<div class="tcard">

## Common mistakes
- Forgetting to divide by γ, so that pascals and metres get added.
- Drawing the HGL above the EGL.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The gap between EGL and HGL is…</p><button type="button" data-ok>The velocity head</button><button type="button">The pressure head</button><p class="quiz-why" hidden>EGL = HGL + V²/2g.</p></div>

<div class="quiz-q"><p>A pipe narrows. The HGL there…</p><button type="button" data-ok>Drops</button><button type="button">Rises</button><p class="quiz-why" hidden>The velocity head grows, so less is left for pressure.</p></div>

<div class="quiz-q"><p>The unit of head is…</p><button type="button" data-ok>Metres</button><button type="button">Newtons</button><p class="quiz-why" hidden>Energy per unit weight is a length.</p></div>

</div>

<div class="tcard">

## In short
- Three heads, all in metres.
- HGL = p/γ + z. EGL = HGL + V²/2g.

</div>

</article>
