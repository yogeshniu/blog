+++
title = "Flow laws 25: specific force"
description = "The momentum function of a channel section: pressure force plus momentum flux."
url = "/learn/hydraulics/cm-momentum-in-open-channels/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 51
weight = 51
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In a channel, each section has two things pushing downstream: the water **pressure** and the **momentum** of the moving water. Add them and you get the **specific force**.

</div>

<div class="tcard">

## The formula
Take a short, level reach with no outside force. Pressure force plus momentum is the same at both ends. Divide by γ:

<p class="hd-eq">M = Q²/(g A) + ȳ A</p>

ȳ is the depth of the centre of the area. For one metre width of a rectangular channel:

<p class="hd-eq">M = q²/(g y) + y²/2</p>

The first part is momentum. The second is pressure.

</div>

<div class="tcard">

## Watch

{{< youtube id="BVj_lVXeu-Y" title="Specific Force - Flow through Open Channels - Applied Hydraulics" >}}

<p class="flow-cap">Specific Force - Flow through Open Channels - Applied Hydraulics, by Ekeeda on YouTube (2:50)</p>

</div>

<div class="tcard">

## Trying different depths

<p class="out-label">Results</p>

```text
y = 0.40 m: momentum 2.29 + pressure 0.08 = M 2.37 m²
y = 0.60 m: momentum 1.53 + pressure 0.18 = M 1.71 m²
y = 0.97 m: momentum 0.95 + pressure 0.47 = M 1.42 m²
y = 1.40 m: momentum 0.66 + pressure 0.98 = M 1.64 m²
y = 2.00 m: momentum 0.46 + pressure 2.00 = M 2.46 m²
smallest M at critical depth (q²/g)^(1/3) = 0.97 m
```

When the water is shallow, momentum is large. When it is deep, pressure is large. In between, M is smallest.

</div>

<div class="tcard">

## Two depths, one M
The same M can happen at a **shallow fast** depth and a **deep slow** depth. These are called **conjugate depths**. The hydraulic jump (lesson 27) goes from one to the other.

See [specific energy and specific force](/learn/hydraulics/specific-energy-and-specific-force/).

</div>

<div class="tcard">

## When there is an outside force
If something in the reach pushes back on the water, M falls:

<p class="hd-eq">γ (M₁ − M₂) = force per metre width</p>

</div>

<div class="tcard">

## Try it yourself

<details><summary>For q = 2 m²/s, find M at y = 0.3 m and the critical depth.</summary>


<p class="out-label">Results</p>

```text
M = 1.359 + 0.045 = 1.404 m²
critical depth = 0.74 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using y² instead of y²/2.
- Using Q where the formula needs q.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>M is smallest at…</p><button type="button" data-ok>Critical depth</button><button type="button">Zero depth</button><p class="quiz-why" hidden>At small depth the momentum part is very large.</p></div>

<div class="quiz-q"><p>The two parts of M stand for…</p><button type="button" data-ok>Momentum and pressure force</button><button type="button">Mass and weight</button><p class="quiz-why" hidden>Both are divided by γ.</p></div>

<div class="quiz-q"><p>Two depths with the same M are called…</p><button type="button" data-ok>Conjugate depths</button><button type="button">Normal depths</button><p class="quiz-why" hidden>A jump connects them.</p></div>

</div>

<div class="tcard">

## In short
- M = q²/(gy) + y²/2 per metre width.
- M is equal at both ends when nothing pushes on the reach.

</div>

</article>
