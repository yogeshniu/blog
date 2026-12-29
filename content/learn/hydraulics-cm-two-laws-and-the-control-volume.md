+++
title = "Flow laws 1: two laws, one box"
description = "Continuity is conservation of mass and momentum is Newton's second law. Both are applied to a control volume."
url = "/learn/hydraulics/cm-two-laws-and-the-control-volume/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 27
weight = 27
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Much of hydraulics rests on a few laws. This chapter uses two of them:

- **Continuity:** water is neither created nor destroyed.
- **Momentum:** the net force on the water equals the rate at which its momentum changes.

</div>

<div class="tcard">

## The control volume
We draw an imaginary box around a piece of the flow and keep count of what crosses its faces.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="A control volume with flow entering at section 1 and leaving at section 2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40H420M20 130H420"/><path d="M130 30H310V140H130Z" stroke-dasharray="7 5" stroke="#e8590c"/><path d="M60 85H120M108 77L122 85L108 93M320 85H380M368 77L382 85L368 93" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="70">in, section 1</text><text x="322" y="70">out, section 2</text><text x="170" y="90">control volume</text></g></svg>

</div>

<div class="tcard">

## The two statements
<p class="hd-eq">Mass in − mass out = rate of increase of mass inside</p>
<p class="hd-eq">Σ forces on the water = momentum out − momentum in + rate of increase of momentum inside</p>

In **steady** flow nothing inside changes with time, so the last term of each is zero.

</div>

<div class="tcard">

## Choosing the box
Put faces where you know the velocity and pressure, or want a force. Cross the flow at right angles where the streamlines are straight and parallel.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which law gives the force on a pipe bend?</p><button type="button" data-ok>Momentum</button><button type="button">Continuity alone</button><p class="quiz-why" hidden>Continuity gives the velocities; momentum gives the force.</p></div>

<div class="quiz-q"><p>In steady flow, the mass inside a control volume…</p><button type="button" data-ok>Does not change with time</button><button type="button">Is zero</button><p class="quiz-why" hidden>What enters also leaves.</p></div>

</div>

</article>
