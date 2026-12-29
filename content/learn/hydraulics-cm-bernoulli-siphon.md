+++
title = "Flow laws 37: the siphon"
description = "How a siphon lifts water over a crest, how fast it flows and why it cannot go too high."
url = "/learn/hydraulics/cm-bernoulli-siphon/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 63
weight = 63
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **siphon** is a tube that carries water up over a wall and down to a lower level, with no pump. You may have used one to empty a tank.

</div>

<div class="tcard">

## How it works
Once the tube is full, the longer falling leg pulls the water along. The driving head is the drop H from the water surface to the outlet.

<svg class="em-svg" viewBox="0 0 400 180" role="img" aria-label="A siphon carrying water over a wall to a lower outlet" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 60V150H150V60"/><path d="M20 75H150" stroke="#1c7ed6"/><path d="M110 130V40Q110 20 150 20Q200 20 200 50V170" stroke="#1c7ed6" stroke-width="7"/><g stroke="none" fill="currentColor" font-size="14"><text x="160" y="15">crest</text><text x="215" y="120">H = drop to outlet</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="xmZNUqcSI94" title="How a siphon (syphon) works" >}}

<p class="flow-cap">How a siphon (syphon) works, by Fluids Explained on YouTube (4:55)</p>

</div>

<div class="tcard">

## Speed
From the surface (point 1) to the free outlet (point 2), ignoring losses:

<p class="hd-eq">V = √(2 g H)</p>

</div>

<div class="tcard">

## Pressure at the crest
From the surface to the crest, which is z_c above the surface:

<p class="hd-eq">p_c/γ = − (z_c + V²/2g)</p>

The pressure there is **below atmosphere**.

</div>

<div class="tcard">

## Worked example
A 50 mm siphon has its outlet 2 m below the water surface and its crest 1.5 m above it.


<p class="out-label">Results</p>

```text
V = 6.26 m/s
Q = 12.3 L/s (ideal)
crest pressure head = −(1.5 + 2.00) = -3.50 m
crest pressure = -34.3 kPa gauge
```

A real siphon flows more slowly, because of friction.

</div>

<div class="tcard">

## The limit
The atmosphere can hold up only about 10 m of water at sea level. Before that, water starts to boil at low pressure and the siphon breaks. In practice keep z_c + V²/2g well below about **7 to 8 m**, and lower at high altitude.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A siphon has H = 4 m and z_c = 3 m. Is it safe, ignoring losses?</summary>


<p class="out-label">Results</p>

```text
V²/2g = H = 4 m, so crest head = −(3 + 4) = −7 m
```
It is at the edge of the practical limit. Reduce the outlet drop or the crest height.

</details>

</div>

<div class="tcard">

## Common mistakes
- Thinking a siphon works at any height.
- Forgetting that the tube must be filled first.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The pressure at the crest is…</p><button type="button" data-ok>Below atmosphere</button><button type="button">Above atmosphere</button><p class="quiz-why" hidden>The water there is high and moving.</p></div>

<div class="quiz-q"><p>What drives the flow?</p><button type="button" data-ok>The drop from the surface to the outlet</button><button type="button">The height of the crest</button><p class="quiz-why" hidden>H sets the speed.</p></div>

<div class="quiz-q"><p>A crest 12 m above the surface…</p><button type="button" data-ok>Will not work</button><button type="button">Works well</button><p class="quiz-why" hidden>It is beyond what the atmosphere can hold.</p></div>

</div>

<div class="tcard">

## In short
- V = √(2gH).
- The crest has low pressure, so its height is limited.

</div>

</article>
