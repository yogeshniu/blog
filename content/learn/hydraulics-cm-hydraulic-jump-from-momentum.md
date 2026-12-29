+++
title = "Flow laws 27: the hydraulic jump"
description = "Deriving the conjugate depths of a jump from continuity and momentum."
url = "/learn/hydraulics/cm-hydraulic-jump-from-momentum/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 53
weight = 53
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In a jump, fast shallow flow changes abruptly to slow deep flow. Much energy is lost, so momentum is the right tool: M₁ = M₂.

</div>

<div class="tcard">

## Result for a level rectangular channel
<p class="hd-eq">y₂/y₁ = ½ (√(1 + 8 Fr₁²) − 1),  Fr₁ = V₁/√(g y₁)</p>

It follows from q = V₁y₁ = V₂y₂ (continuity) and q²/(gy₁) + y₁²/2 = q²/(gy₂) + y₂²/2 (momentum).

</div>

<div class="tcard">

## Worked example
y₁ = 0.5 m, q = 3 m²/s.


<p class="out-label">Results</p>

```text
V1 = 6.0 m/s,  Fr1 = 2.71
y2 = 1.682 m,  V2 = 1.78 m/s
check: M1 = 1.960,  M2 = 1.960
```

More on types of jump: [hydraulic jump](/learn/hydraulics/hydraulic-jump-rapidly-varied-flow/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A jump forms only if Fr₁ is…</p><button type="button" data-ok>Greater than 1</button><button type="button">Less than 1</button><p class="quiz-why" hidden>The approach must be supercritical.</p></div>

<div class="quiz-q"><p>Why not use an energy equation across a jump?</p><button type="button" data-ok>The loss is large and unknown beforehand</button><button type="button">Energy does not exist there</button><p class="quiz-why" hidden>Momentum needs no knowledge of the loss.</p></div>

</div>

</article>
