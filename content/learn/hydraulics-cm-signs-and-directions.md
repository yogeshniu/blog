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

Most mistakes with momentum are sign mistakes.

</div>

<div class="tcard">

## A fixed routine

<ol class="flow"><li>Draw the control volume</li><li>Choose x and y and their positive directions</li><li>Draw every velocity and resolve it</li><li>Draw every force on the water and resolve it</li><li>Write Σ F = momentum out − momentum in for each axis</li><li class="is-ask">Did an unknown force come out negative?<small>Yes: it acts opposite to the arrow you drew</small></li></ol>
<p class="flow-cap">Setting up a momentum problem</p>

</div>

<div class="tcard">

## Components
A velocity V at angle θ above the x-axis has:

<p class="hd-eq">V_x = V cos θ,  V_y = V sin θ</p>

</div>

<div class="tcard">

## Two sets of signs
The sign of the **velocity component** and the "out minus in" are separate. A backward velocity leaving the box is negative, and it is still "out".

</div>

<div class="tcard">

## Worked example
Water at 8 m/s leaves at 60° to the x-axis.


<p class="out-label">Results</p>

```text
Vx = 4.0 m/s
Vy = 6.93 m/s
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A force you assumed to the left comes out −200 N. It really acts…</p><button type="button" data-ok>To the right</button><button type="button">To the left</button><p class="quiz-why" hidden>The negative sign reverses the assumption.</p></div>

<div class="quiz-q"><p>A velocity pointing backwards at the outlet enters the equation as…</p><button type="button" data-ok>A negative outflow term</button><button type="button">An inflow</button><p class="quiz-why" hidden>It leaves the box, with a negative component.</p></div>

</div>

</article>
