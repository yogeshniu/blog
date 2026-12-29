+++
title = "Flow laws 2: discharge and velocity"
description = "Volume and mass flow rate, mean velocity over a section and why one number can stand for many."
url = "/learn/hydraulics/cm-discharge-and-mean-velocity/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 28
weight = 28
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Discharge** is the amount of water passing a point each second. We write it as Q. Its unit is cubic metres per second (m³/s). One m³/s is 1000 litres every second.

</div>

<div class="tcard">

## Velocity is not the same everywhere
In a pipe, water touching the wall hardly moves. Water at the centre moves fastest. So which velocity should we use?

We use the **mean velocity** V. It is the one speed which, if every drop had it, would carry the same discharge.

<p class="hd-eq">Q = V × A,  so  V = Q / A</p>

A is the area of flow. For a full round pipe, A = πD²/4.

</div>

<div class="tcard">

## Watch

{{< youtube id="hVb3DlcEovU" title="Volumetric Flow Rate Formula - Physics Animation" >}}

<p class="flow-cap">Volumetric Flow Rate Formula - Physics Animation, by EarthPen on YouTube (1:37)</p>

</div>

<div class="tcard">

## Why this formula is true
In one second, water moving at speed V travels V metres. The water that passes a section in that second fills a tube of length V and area A. Its volume is A × V. That is the discharge.

<svg class="em-svg" viewBox="0 0 400 110" role="img" aria-label="A cylinder of water of length V passing a section each second" fill="none" stroke="currentColor" stroke-width="2"><path d="M60 25H300M60 85H300"/><ellipse cx="60" cy="55" rx="14" ry="30" stroke="#1c7ed6"/><ellipse cx="300" cy="55" rx="14" ry="30" stroke="#1c7ed6"/><g stroke="none" fill="currentColor" font-size="14"><text x="130" y="103">length = V (in 1 second)</text><text x="28" y="18">area A</text></g></svg>

</div>

<div class="tcard">

## Mass flow rate
Water has a density ρ of about 1000 kg/m³. So the mass passing each second is:

<p class="hd-eq">ṁ = ρ Q</p>

</div>

<div class="tcard">

## Worked example
A pipe of 300 mm diameter carries 0.15 m³/s. Find the area, mean velocity and mass flow.

Step 1: change mm to m. 300 mm = 0.30 m.

Step 2: find the area, then the velocity.


<p class="out-label">Results</p>

```text
A = π × 0.30² / 4 = 0.0707 m²
V = Q / A = 0.15 / 0.0707 = 2.12 m/s
mass flow = 1000 × 0.15 = 150 kg/s
```

</div>

<div class="tcard">

## Adding up parts
Suppose half of a section flows at 1 m/s and the other half at 3 m/s. Add the two parts: Q = (A/2)×1 + (A/2)×3 = 2A. So the mean velocity is V = Q/A = 2 m/s.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A bucket of 15 litres fills in 6 seconds from a pipe of 25 mm diameter. Find Q and V.</summary>


<p class="out-label">Results</p>

```text
Q = 0.015 m³ / 6 s = 0.0025 m³/s (2.5 L/s)
A = 0.000491 m²
V = Q / A = 5.1 m/s
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the diameter in mm inside the formula. Always change to metres.
- Using the diameter where the radius is needed, or the other way round.
- Thinking the mean velocity is the velocity at the centre. The centre is faster.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The diameter doubles at the same mean velocity. Q becomes…</p><button type="button">2 times</button><button type="button" data-ok>4 times</button><p class="quiz-why" hidden>Area goes with the diameter squared.</p></div>

<div class="quiz-q"><p>The velocity of water right at a solid wall is…</p><button type="button" data-ok>Zero relative to the wall</button><button type="button">Equal to the mean</button><p class="quiz-why" hidden>The water sticks to the wall. This is called no slip.</p></div>

<div class="quiz-q"><p>500 litres per second is…</p><button type="button" data-ok>0.5 m³/s</button><button type="button">5 m³/s</button><p class="quiz-why" hidden>1000 litres make 1 m³.</p></div>

</div>

<div class="tcard">

## In short
- Q is volume per second. V = Q/A is the mean velocity.
- Mass flow is ρQ.
- Keep your units in metres and seconds.

</div>

</article>
