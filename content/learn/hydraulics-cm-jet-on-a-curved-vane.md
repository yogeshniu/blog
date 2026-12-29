+++
title = "Flow laws 19: curved vane"
description = "A jet turned smoothly through an angle: the two components of the force."
url = "/learn/hydraulics/cm-jet-on-a-curved-vane/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 45
weight = 45
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A vane turns the jet through an angle θ without changing its speed (friction neglected).

<p class="hd-eq">F_x = ρ Q V (1 − cos θ),  F_y = ρ Q V sin θ (opposite to the turn)</p>

<svg class="em-svg" viewBox="0 0 400 180" role="img" aria-label="A jet turned upwards and back by a curved vane" fill="none" stroke="currentColor" stroke-width="2"><path d="M200 150Q300 150 290 40" stroke-width="6"/><path d="M30 136H200Q285 136 276 40" stroke="#1c7ed6" stroke-width="4"/><path d="M266 55L276 37L287 55" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="50" y="125">jet in</text><text x="200" y="35">jet out</text><text x="310" y="110">vane</text></g></svg>

</div>

<div class="tcard">

## Worked example
Q = 30 L/s, V = 25 m/s, θ = 120°.


<p class="out-label">Results</p>

```text
Fx = 1125 N,  Fy = 650 N
resultant = 1299 N at 30° to the jet
```

</div>

<div class="tcard">

## Which angle gives the most push?
F_x grows with θ and is largest, 2ρQV, at 180°.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For a flat plate at right angles, the jet turns through…</p><button type="button" data-ok>90°</button><button type="button">180°</button><p class="quiz-why" hidden>Then F_x = ρQV, as in lesson 17.</p></div>

<div class="quiz-q"><p>The largest F_x for a given jet is at…</p><button type="button" data-ok>180°</button><button type="button">90°</button><p class="quiz-why" hidden>The jet is sent straight back.</p></div>

</div>

</article>
