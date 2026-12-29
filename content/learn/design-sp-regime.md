+++
title = "Critical depth and wall height"
description = "Find critical depth, decide mild or steep slope, and set the wall height."
url = "/learn/design/sp-regime/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 173
weight = 173
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Critical depth
<p class="hd-eq">q = Q / b, &nbsp;&nbsp; y<sub>c</sub> = (q² / g)<sup>1/3</sup></p>

Critical depth is the dividing line. Deeper flow is slow (subcritical); shallower flow is fast (supercritical).

</div>

<div class="tcard">

## Mild or steep
Critical slope is the slope at which normal depth equals critical depth:

<p class="hd-eq">S<sub>c</sub> = [ Q n / (A<sub>c</sub> R<sub>c</sub><sup>2/3</sup>) ]²</p>

If the bed slope is larger than S<sub>c</sub> the slope is **steep**.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
q = 7.50 m2/s, critical depth = 1.79 m, critical slope = 0.0030
normal depth = 1.19 m, Froude = 1.84
steep slope
```

</div>

<div class="tcard">

## Velocity limits
Compare V with two limits set by the project standard:
- a **minimum**, so silt does not settle,
- a **maximum** for the lining, to avoid damage.

A common first figure for concrete is about 6 m/s, but high-quality concrete can take much more for short periods. Confirm the grade and limit.

</div>

<div class="tcard">

## Wall height
<p class="hd-eq">wall height = max(y<sub>n</sub>, y<sub>c</sub>) + freeboard</p>

Why the larger of the two? Flow collected along a weir enters the next structure at about **critical depth**, which on a steep slope is deeper than normal depth. Using normal depth alone gives walls that are too low. The side channel lesson shows the upstream end can be deeper still.


<details><summary>q = 5 m²/s. Find y<sub>c</sub>.</summary>

y<sub>c</sub> = (25/9.81)^(1/3) = **1.37 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| y<sub>c</sub> = (q²/g)<sup>1/3</sup> | divides slow from fast flow | derived: the depth of minimum specific energy |
| S<sub>c</sub> | tells whether the slope is steep | Manning's equation written at critical depth |

</div>

<div class="tcard">

## Deriving critical depth
Specific energy is E = y + q²/(2 g y²). The smallest E for a given q is where the slope of this curve is zero:

<p class="hd-eq">dE/dy = 1 − q²/(g y³) = 0 &nbsp;&rarr;&nbsp; y<sup>3</sup> = q²/g</p>

</div>

<div class="tcard">

## Read further
- [Hydraulics of a drop: critical depth at a fall](/learn/hydraulics/cd-hydraulics-of-a-drop/)

</div>

<div class="tcard">

## Common mistakes
- Sizing walls from normal depth only.
- Calling a slope mild because it looks small: 1 in 100 is often steep for a concrete channel.

<div class="quiz-q"><p>Flow deeper than critical depth is</p><button type="button" data-ok>subcritical</button><button type="button">supercritical</button><button type="button">always uniform</button><p class="quiz-why" hidden>Froude number below 1.</p></div>
<div class="quiz-q"><p>A slope is steep when</p><button type="button" data-ok>normal depth is less than critical depth</button><button type="button">it is over 45 degrees</button><button type="button">the channel is wide</button><p class="quiz-why" hidden>Then uniform flow is supercritical.</p></div>
<div class="quiz-q"><p>Wall height should use</p><button type="button" data-ok>the larger of normal and critical depth, plus freeboard</button><button type="button">normal depth only</button><button type="button">freeboard only</button><p class="quiz-why" hidden>The deeper case governs.</p></div>

</div>

</article>
