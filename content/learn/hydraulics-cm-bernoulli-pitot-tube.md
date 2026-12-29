+++
title = "Flow laws 36: the Pitot tube"
description = "Measure the speed at a point by bringing the water to rest and reading the rise."
url = "/learn/hydraulics/cm-bernoulli-pitot-tube/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 62
weight = 62
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

How fast is a river flowing at one spot? A bent tube facing the flow can tell us. It is called a **Pitot tube**.

</div>

<div class="tcard">

## The idea
Water entering the mouth of the tube is brought to rest. This point is the **stagnation point**. Its speed energy turns into extra height in the tube.

<p class="hd-eq">V²/2g = Δh,  so  V = √(2 g Δh)</p>

Δh is the height of water in the tube above the water surface around it.

<svg class="em-svg" viewBox="0 0 400 160" role="img" aria-label="Pitot tube in a stream with water rising above the surface" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 60H390" stroke="#1c7ed6"/><path d="M10 150H390"/><path d="M120 110H200V20" stroke-width="7"/><path d="M200 60V30" stroke="#1c7ed6" stroke-width="4"/><path d="M40 110H90M80 103L93 110L80 117" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="212" y="45">Δh</text><text x="40" y="95">V</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="3zEdtkuNYLU" title="What is pitot tube? 3D Animation ( Stagnation and Dynamic Pressure )" >}}

<p class="flow-cap">What is pitot tube? 3D Animation ( Stagnation and Dynamic Pressure ), by NiLTime on YouTube (2:53)</p>

</div>

<div class="tcard">

## Worked example
The water stands 8 cm above the surface in the tube.


<p class="out-label">Results</p>

```text
V = √(2 × 9.81 × 0.08) = 1.25 m/s
```

</div>

<div class="tcard">

## In a pipe
In a pipe under pressure, one tube faces the flow and another reads the pressure at the wall. The difference between them gives V²/2g. This pair is a **Pitot-static tube**. Aircraft use the same idea to measure speed.

</div>

<div class="tcard">

## Finding discharge
Measure V at several points, then add up velocity × area for each part (lesson 2).


<p class="out-label">Results</p>

```text
part 1: 0.9 m/s × 0.5 m² = 0.45 m³/s
part 2: 1.3 m/s × 0.6 m² = 0.78 m³/s
part 3: 1.0 m/s × 0.5 m² = 0.50 m³/s
total Q = 1.73 m³/s
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>What rise would a speed of 2 m/s give?</summary>


<p class="out-label">Results</p>

```text
Δh = V²/2g = 0.204 m = 20 cm
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Not pointing the mouth straight into the flow.
- Trying to read very slow flow, where the rise is too small to see.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>At the stagnation point the velocity is…</p><button type="button" data-ok>Zero</button><button type="button">Maximum</button><p class="quiz-why" hidden>The water is brought to rest.</p></div>

<div class="quiz-q"><p>The speed doubles. Δh becomes…</p><button type="button" data-ok>4 times</button><button type="button">2 times</button><p class="quiz-why" hidden>Δh goes with V².</p></div>

<div class="quiz-q"><p>A Pitot tube measures velocity…</p><button type="button" data-ok>At one point</button><button type="button">Averaged over the whole river</button><p class="quiz-why" hidden>Take several points for discharge.</p></div>

</div>

<div class="tcard">

## In short
- V = √(2gΔh).
- It reads one point at a time.

</div>

</article>
