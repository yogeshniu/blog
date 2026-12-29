+++
title = "Flow laws 9: continuity at a point"
description = "The differential form of continuity: what flows in along one direction must leave along the others."
url = "/learn/hydraulics/cm-continuity-at-a-point/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 35
weight = 35
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Shrink the control volume to a tiny box and continuity becomes a statement at each point. For incompressible flow:

<p class="hd-eq">∂u/∂x + ∂v/∂y + ∂w/∂z = 0</p>

u, v, w are the velocity components along x, y, z.

</div>

<div class="tcard">

## Meaning
If the flow speeds up along x (∂u/∂x > 0), fluid must come in from the sides, or the little box would empty.

</div>

<div class="tcard">

## Worked example
u = 2x and v = −3y. Find w, given w = 0 at z = 0.


<p class="out-label">Results</p>

```text
∂u/∂x = 2,  ∂v/∂y = −3
so ∂w/∂z = −(2 − 3) = 1
w = z  (with w = 0 at z = 0)
```

</div>

<div class="tcard">

## Compressible flow
When density changes, as in gases at high speed, the full form is ∂ρ/∂t + ∇·(ρ**V**) = 0.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Is u = x, v = y, w = 0 possible for water?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>The terms add to 2, not 0.</p></div>

<div class="quiz-q"><p>Is u = x, v = −y possible?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>1 − 1 = 0.</p></div>

</div>

</article>
