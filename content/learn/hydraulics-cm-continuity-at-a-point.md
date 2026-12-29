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

So far the box was large, like a length of pipe. Now make it very, very small. Continuity then tells us something true at every point in the water.

</div>

<div class="tcard">

## The idea in simple words
Picture a tiny cube of water. If water leaves faster along one direction than it arrives, more water must come in from another direction. The cube cannot empty and cannot overfill.

</div>

<div class="tcard">

## Watch

{{< youtube id="7zkT41q3A2s" title="Differential Form of Continuity Equation" >}}

<p class="flow-cap">Differential Form of Continuity Equation, by LearnChemE on YouTube (6:14)</p>

</div>

<div class="tcard">

## The equation
Let u, v, w be the velocity in the x, y and z directions.

<p class="hd-eq">∂u/∂x + ∂v/∂y + ∂w/∂z = 0</p>

∂u/∂x means "how fast u changes as we move along x". The three changes must add to zero.

</div>

<div class="tcard">

## Where it comes from
Take a cube with sides dx, dy, dz. Along x, more water leaves the right face than enters the left face by (∂u/∂x) dx dy dz. Do the same for y and z. The total extra outflow must be zero. Cancel dx dy dz.

</div>

<div class="tcard">

## Worked example 1
u = 2x and v = −3y. The bed is at z = 0, where w = 0. Find w.


<p class="out-label">Results</p>

```text
∂u/∂x = 2
∂v/∂y = −3
∂w/∂z = −(2 − 3) = 1
so w = z
```

</div>

<div class="tcard">

## Worked example 2: two-dimensional flow
In a flow where w = 0, u = 4x. Find v if v = 0 on the line y = 0.


<p class="out-label">Results</p>

```text
∂v/∂y = −∂u/∂x = −4
so v = −4y
```

The flow speeds up along x, so it must squeeze in from the sides along y.

</div>

<div class="tcard">

## Try it yourself

<details><summary>Is the flow u = x², v = −2xy, w = 0 possible for water?</summary>

∂u/∂x = 2x and ∂v/∂y = −2x. They add to zero, so yes, it satisfies continuity.

</details>

</div>

<div class="tcard">

## If density can change
For gases at high speed the density varies, and the equation becomes ∂ρ/∂t + ∇·(ρ**V**) = 0. For water in everyday work we do not need this.

</div>

<div class="tcard">

## Common mistakes
- Thinking continuity alone proves a flow really happens. It only shows the flow does not break mass conservation.
- Forgetting the constant after integrating. Use a boundary value, such as w = 0 at the bed.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Is u = x, v = y, w = 0 possible for water?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>The terms add to 2, not 0.</p></div>

<div class="quiz-q"><p>Is u = x, v = −y possible?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>1 − 1 = 0.</p></div>

<div class="quiz-q"><p>Water speeds up along x. In the other directions it must…</p><button type="button" data-ok>Come inwards</button><button type="button">Move outwards</button><p class="quiz-why" hidden>Something has to replace what leaves.</p></div>

</div>

<div class="tcard">

## In short
- ∂u/∂x + ∂v/∂y + ∂w/∂z = 0 for water.
- What leaves in one direction arrives from another.

</div>

</article>
