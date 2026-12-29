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

An **open channel** has a free water surface: a river, a canal or a drain. The water can become deeper or shallower, so the flow area is not fixed.

</div>

<div class="tcard">

## The equation
For steady flow with no water added or removed:

<p class="hd-eq">A₁ V₁ = A₂ V₂</p>

For a rectangular channel of width b and depth y, A = b y:

<p class="hd-eq">b₁ y₁ V₁ = b₂ y₂ V₂</p>

</div>

<div class="tcard">

## Watch

{{< youtube id="a-gvJKOFTvc" title="Continuity Equation Open Channel Flow" >}}

<p class="flow-cap">Continuity Equation Open Channel Flow, by ENG-School on YouTube (4:12)</p>

</div>

<div class="tcard">

## Discharge per metre width
It is often easier to work with one metre of width:

<p class="hd-eq">q = Q / b = V y</p>

If the width does not change, q stays the same. So a shallow part must be fast and a deep part slow.

<svg class="em-svg" viewBox="0 0 420 130" role="img" aria-label="Channel flow that is deep and slow then shallow and fast" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 115H410"/><path d="M10 30H150C200 30 210 80 260 80H410" stroke="#1c7ed6"/><path d="M60 70H100M92 64L103 70L92 76M290 98H380M370 92L383 98L370 104" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="50" y="55">deep, slow</text><text x="300" y="70">shallow, fast</text></g></svg>

</div>

<div class="tcard">

## Worked example
A 4 m wide channel narrows to 3 m. Upstream the depth is 1.5 m and the velocity 2.0 m/s. In the narrow part the measured depth is 1.4 m.


<p class="out-label">Results</p>

```text
Q = 4 × 1.5 × 2.0 = 12.0 m³/s
V2 = Q / (3 × 1.4) = 2.86 m/s
q upstream = 3.0 m²/s,  q in the narrow part = 4.0 m²/s
```

</div>

<div class="tcard">

## A trapezoidal canal
A canal has bottom width 2 m, side slopes 1.5 horizontal to 1 vertical, depth 1.2 m and carries 6 m³/s.


<p class="out-label">Results</p>

```text
A = (b + z y) y = 4.56 m²
V = Q / A = 1.32 m/s
```

</div>

<div class="tcard">

## What continuity cannot do
It gives one equation. Downstream we often do not know both the depth and the velocity. Then we need a measurement or a second equation, such as momentum.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 5 m wide channel carries 9 m³/s. The velocity is 1.5 m/s. What is the depth?</summary>


<p class="out-label">Results</p>

```text
y = Q / (b V) = 9 / (5 × 1.5) = 1.20 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using only the depth and forgetting the width change.
- Treating a sloping-side canal as a rectangle.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Width is constant and depth halves. The velocity…</p><button type="button" data-ok>Doubles</button><button type="button">Halves</button><p class="quiz-why" hidden>V × y stays the same.</p></div>

<div class="quiz-q"><p>Can continuity alone find both V and y downstream?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>One equation cannot give two unknowns.</p></div>

<div class="quiz-q"><p>q means…</p><button type="button" data-ok>Discharge per metre of width</button><button type="button">Discharge per metre of depth</button><p class="quiz-why" hidden>q = Q/b.</p></div>

</div>

<div class="tcard">

## In short
- A₁V₁ = A₂V₂ works for channels too.
- With constant width, V y is constant.

</div>

</article>
