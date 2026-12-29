+++
title = "Flow laws 14: signs and axes"
description = "Choose axes, resolve velocities and forces, and avoid the commonest sign mistakes."
url = "/learn/hydraulics/cm-signs-and-directions/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 40
weight = 40
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Most wrong answers in momentum problems come from one wrong plus or minus sign. A fixed routine prevents this.

</div>

<div class="tcard">

## The routine

<ol class="flow"><li>Draw the box</li><li>Choose x and y, and say which way is positive</li><li>Draw each velocity and split it into x and y parts</li><li>Draw each force on the water and split it the same way</li><li>Write: sum of forces = out − in, once for x and once for y</li><li class="is-ask">Did an unknown force come out negative?<small>Yes: it acts opposite to the arrow you drew</small></li></ol>
<p class="flow-cap">Setting up a momentum problem</p>

</div>

<div class="tcard">

## Watch

{{< youtube id="xmAnRNpxUKU" title="Solved Problem: Linear Momentum Quiz" >}}

<p class="flow-cap">Solved Problem: Linear Momentum Quiz, by Fluid Matters on YouTube (9:39)</p>

</div>

<div class="tcard">

## Splitting a velocity
A velocity V at angle θ above the x-axis has:

<p class="hd-eq">V_x = V cos θ,  V_y = V sin θ</p>

<svg class="em-svg" viewBox="0 0 320 180" role="img" aria-label="A velocity split into x and y parts" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 150H290M40 150V20"/><path d="M40 150L220 50M203 51L221 50L212 66" stroke="#1c7ed6" stroke-width="3"/><path d="M220 50V150M220 50H40" stroke-dasharray="6 5"/><g stroke="none" fill="currentColor" font-size="14"><text x="120" y="85">V</text><text x="110" y="170">V cos θ</text><text x="228" y="105">V sin θ</text><text x="75" y="145">θ</text></g></svg>

</div>

<div class="tcard">

## Two signs that must not be mixed
1. The **minus in "out − in"** belongs to the equation.
2. The **sign of the velocity** depends on its direction.

A backward velocity at the outlet is negative, and it is still an outflow.

</div>

<div class="tcard">

## Worked example
Water enters along x at 8 m/s and leaves at 60° above the x-axis at 8 m/s. The flow is 20 L/s.


<p class="out-label">Results</p>

```text
out: Vx = 4.0 m/s, Vy = 6.93 m/s
Fx on water = ρQ(4.0 − 8) = -80 N
Fy on water = ρQ(6.93 − 0) = 139 N
```

Fx is negative: the vane pushes the water backwards. So the water pushes the vane forwards.

</div>

<div class="tcard">

## Try it yourself

<details><summary>Water leaves at 10 m/s at 150° from the x-axis. What are Vx and Vy?</summary>


<p class="out-label">Results</p>

```text
Vx = -8.66 m/s (backwards)
Vy = 5.00 m/s (upwards)
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using V instead of V cos θ.
- Changing the positive direction halfway through.
- Forgetting that the inlet may also have a y part.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A force you assumed to the left comes out −200 N. It really acts…</p><button type="button" data-ok>To the right</button><button type="button">To the left</button><p class="quiz-why" hidden>The minus sign reverses your guess.</p></div>

<div class="quiz-q"><p>A backward velocity at the outlet enters as…</p><button type="button" data-ok>A negative outflow term</button><button type="button">An inflow</button><p class="quiz-why" hidden>It leaves the box, with a negative value.</p></div>

<div class="quiz-q"><p>At θ = 90°, the x part of V is…</p><button type="button" data-ok>Zero</button><button type="button">V</button><p class="quiz-why" hidden>cos 90° = 0.</p></div>

</div>

<div class="tcard">

## In short
- Choose axes once and keep them.
- Split everything into x and y before writing the equation.

</div>

</article>
