+++
title = "Flow laws 17: jet on a plate"
description = "The force of a water jet striking a flat plate at right angles."
url = "/learn/hydraulics/cm-jet-on-a-flat-plate/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 43
weight = 43
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Point a hose at a wall. You can see the water spread out and you know the wall is being pushed. Let us find how much.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 400 190" role="img" aria-label="A jet striking a flat plate and spreading up and down" fill="none" stroke="currentColor" stroke-width="2"><path d="M300 20V170" stroke-width="6"/><path d="M40 85H270Q292 80 292 40M40 105H270Q292 110 292 150" stroke="#1c7ed6" stroke-width="3"/><path d="M360 95H312M322 87L310 95L322 103" stroke="#e8590c" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="70" y="75">jet, velocity V</text><text x="318" y="125">plate holds</text><text x="318" y="143">with force F</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="0T5uolHvWi0" title="Fluids Lab: Impact of a Jet" >}}

<p class="flow-cap">Fluids Lab: Impact of a Jet, by Western Illinois University on YouTube (2:54)</p>

</div>

<div class="tcard">

## Step by step
- Water enters the box moving towards the plate at V.
- It leaves sideways, so its velocity towards the plate is now 0.
- The pressure is zero at entry and exit, because the water is in the air.
- So the only force along the jet is from the plate.

<p class="hd-eq">−F = ρQ (0 − V),  so  F = ρQV = ρAV²</p>

</div>

<div class="tcard">

## Worked example
A 50 mm jet at 20 m/s hits a fixed plate at right angles.


<p class="out-label">Results</p>

```text
A = 0.001963 m²
Q = A V = 0.0393 m³/s
F = ρQV = 785 N
```

That is like holding up a mass of about 80 kg.

</div>

<div class="tcard">

## A moving plate
If the plate moves away at speed u, the water approaches it at only V − u. The water actually striking this single plate is A(V − u) each second:

<p class="hd-eq">F = ρ A (V − u)²</p>


<p class="out-label">Results</p>

```text
plate speed  0 m/s: F = 785 N
plate speed  5 m/s: F = 442 N
plate speed 10 m/s: F = 196 N
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 30 mm jet must give a force of 500 N on a fixed plate. What jet velocity is needed?</summary>


<p class="out-label">Results</p>

```text
V = √(F / ρA) = 26.6 m/s
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Saying the force doubles when the speed doubles. It becomes four times.
- Adding a pressure force in a free jet.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The jet speed doubles. The force becomes…</p><button type="button">2 times</button><button type="button" data-ok>4 times</button><p class="quiz-why" hidden>Both Q and V double.</p></div>

<div class="quiz-q"><p>Why is there no pressure term?</p><button type="button" data-ok>The jet and the sheets are at air pressure</button><button type="button">Water has no pressure</button><p class="quiz-why" hidden>Gauge pressure is zero in free jets.</p></div>

<div class="quiz-q"><p>A plate moving away from the jet feels a force that is…</p><button type="button" data-ok>Smaller</button><button type="button">Larger</button><p class="quiz-why" hidden>The water catches it more slowly.</p></div>

</div>

<div class="tcard">

## In short
- Fixed plate at right angles: F = ρAV².
- Moving plate: use V − u.

</div>

</article>
