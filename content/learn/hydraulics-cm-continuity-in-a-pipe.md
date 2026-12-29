+++
title = "Flow laws 6: continuity in a pipe"
description = "Q = A1 V1 = A2 V2 for steady incompressible flow, with a contraction worked through."
url = "/learn/hydraulics/cm-continuity-in-a-pipe/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 32
weight = 32
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

For steady flow of water, what enters one end leaves the other.

<p class="hd-eq">A₁ V₁ = A₂ V₂ = Q</p>

Water is treated as **incompressible** here: its density does not change.

<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="Pipe narrowing from a large section 1 to a small section 2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 20H150L250 50H400M20 130H150L250 100H400"/><path d="M60 75H105M95 68L108 75L95 82" stroke="#1c7ed6" stroke-width="3"/><path d="M280 75H380M368 68L382 75L368 82" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="65">V₁, A₁</text><text x="300" y="68">V₂, A₂</text></g></svg>

</div>

<div class="tcard">

## Worked example
A pipe narrows from 400 mm to 200 mm. V₁ = 1.2 m/s.


<p class="out-label">Results</p>

```text
Q = 0.1508 m³/s
V2 = Q/A2 = 4.80 m/s
```

Half the diameter, a quarter of the area, four times the velocity: **V₂ = V₁ (D₁/D₂)²**.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Diameter falls to one third. Velocity becomes…</p><button type="button">3 times</button><button type="button" data-ok>9 times</button><p class="quiz-why" hidden>It follows the area.</p></div>

<div class="quiz-q"><p>Why can V rise without any pump between the sections?</p><button type="button" data-ok>The same volume must pass a smaller area</button><button type="button">Water is compressed</button><p class="quiz-why" hidden>Continuity alone requires it.</p></div>

</div>

</article>
