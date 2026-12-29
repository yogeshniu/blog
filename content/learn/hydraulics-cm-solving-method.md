+++
title = "Flow laws 16: solving with both"
description = "The order of work: continuity first for velocities, then momentum for the force."
url = "/learn/hydraulics/cm-solving-method/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 42
weight = 42
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Most problems use the two laws in the same order.


<ol class="flow"><li>Draw the control volume and label sections 1 and 2</li><li>Continuity: find all velocities and discharges</li><li>List the pressures: known, measured or zero</li><li>Momentum in x, then in y</li><li class="is-ask">Are the units all N, m, s, kg?<small>No: convert before adding</small></li><li>Give the force on the structure, with its direction</li></ol>
<p class="flow-cap">The standard solution</p>

</div>

<div class="tcard">

## What each law gives
| Law | Typical unknown |
|---|---|
| continuity | a velocity or discharge |
| momentum | a force |

</div>

<div class="tcard">

## What they cannot give
These two laws alone do not always give the **pressure** at a section. In this chapter pressures are stated as measured values. Other methods, such as an energy balance, are used to estimate them.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which do you apply first?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>The velocities are needed inside the momentum equation.</p></div>

<div class="quiz-q"><p>A pressure is given in kPa. Before using it with m² you…</p><button type="button" data-ok>Multiply by 1000 to get Pa</button><button type="button">Use it as it is</button><p class="quiz-why" hidden>Pa × m² gives N.</p></div>

</div>

</article>
