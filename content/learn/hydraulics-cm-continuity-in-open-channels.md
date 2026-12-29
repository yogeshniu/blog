+++
title = "Flow laws 11: open channels"
description = "Continuity with a free surface, where both depth and width can change the area."
url = "/learn/hydraulics/cm-continuity-in-open-channels/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 37
weight = 37
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In a channel the area depends on the water depth, which is not fixed by any wall on top.

<p class="hd-eq">b₁ y₁ V₁ = b₂ y₂ V₂  (rectangular channel)</p>

</div>

<div class="tcard">

## Discharge per unit width
For a wide or rectangular channel, q = Q/b = V y. Along a channel of constant width q stays the same.

</div>

<div class="tcard">

## Worked example
A 4 m wide channel narrows to 3 m. Upstream depth 1.5 m at 2.0 m/s; in the narrow part the measured depth is 1.4 m.


<p class="out-label">Results</p>

```text
Q = 12.0 m³/s
V2 = Q/(3 × 1.4) = 2.86 m/s
q upstream 3.0, q in the narrows 4.0 m²/s
```

Continuity alone cannot tell you the depth 1.4 m: that needs a second equation or a measurement.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Width is constant and depth halves. The velocity…</p><button type="button" data-ok>Doubles</button><button type="button">Halves</button><p class="quiz-why" hidden>V y stays the same.</p></div>

<div class="quiz-q"><p>Can continuity alone find both V and y downstream?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>One equation, two unknowns.</p></div>

</div>

</article>
