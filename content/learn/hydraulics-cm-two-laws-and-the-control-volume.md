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

Water in pipes and rivers looks complicated. Yet a large share of everyday hydraulics rests on two simple ideas.

- **Continuity:** water is not created and not destroyed. What goes in must come out, or stay inside.
- **Momentum:** to speed water up, slow it down or turn it, something must push it.

We take these two slowly, one step at a time. Lessons 31 to 40 then add a third tool, the Bernoulli equation.

</div>

<div class="tcard">

## The control volume
We cannot follow every drop of water. So we draw an imaginary box around the part we care about, and count what goes in and out. This box is called the **control volume**. It is only a drawing. Water passes freely through its dashed faces.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="A control volume with flow entering at section 1 and leaving at section 2" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40H420M20 130H420"/><path d="M130 30H310V140H130Z" stroke-dasharray="7 5" stroke="#e8590c"/><path d="M60 85H120M108 77L122 85L108 93M320 85H380M368 77L382 85L368 93" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="70">in, section 1</text><text x="322" y="70">out, section 2</text><text x="170" y="90">control volume</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="LDxSxqKCDJ0" title="CONTROL VOLUME - Thermodynamics Animation" >}}

<p class="flow-cap">CONTROL VOLUME - Thermodynamics Animation, by EarthPen on YouTube (2:03)</p>

</div>

<div class="tcard">

## The two laws in words
Think of a water tank. If 10 litres come in and 8 litres go out, 2 litres stay inside. That is continuity:

<p class="hd-eq">water in − water out = water stored</p>

Momentum works the same way, but forces can also add or remove it:

<p class="hd-eq">total force on the water = momentum out − momentum in + momentum stored per second</p>

**Steady flow** means nothing changes with time. Then nothing is stored, and both laws become simpler:

<p class="hd-eq">in = out,  and  force = momentum out − momentum in</p>

</div>

<div class="tcard">

## How to draw a good box
1. Put a face where water **enters** and a face where it **leaves**.
2. Put these faces where the flow is straight and smooth, so velocity and pressure are easy to know.
3. If you want the force on an object, let the box touch that object.
4. Cut pipes and channels at right angles to the flow.

</div>

<div class="tcard">

## A first example
A pipe brings 30 litres each second into a small tank. A pipe takes 22 litres each second out. What happens?


<p class="out-label">Results</p>

```text
stored each second = 30 − 22 = 8 litres
in one minute = 480 litres
```

The tank level rises. The flow into and out of the pipes may be steady, but the tank itself is filling.

</div>

<div class="tcard">

## Common mistakes
- Drawing no box at all, and mixing up what is "in" and "out".
- Putting a face in the middle of swirling water, where velocity is unknown.
- Forgetting that the box can be any shape. Choose the shape that makes your work easy.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which law gives the force on a pipe bend?</p><button type="button" data-ok>Momentum</button><button type="button">Continuity alone</button><p class="quiz-why" hidden>Continuity gives the velocities. Momentum gives the force.</p></div>

<div class="quiz-q"><p>In steady flow, the mass inside a control volume…</p><button type="button" data-ok>Does not change with time</button><button type="button">Is zero</button><p class="quiz-why" hidden>The box is full of water, but what enters also leaves.</p></div>

<div class="quiz-q"><p>A control volume is…</p><button type="button" data-ok>An imaginary box we choose</button><button type="button">A real tank made of steel</button><p class="quiz-why" hidden>It is a tool for counting.</p></div>

</div>

<div class="tcard">

## In short
- Continuity counts water. Momentum counts pushes and motion.
- Both are applied to a box that you choose.
- In steady flow: in equals out.

</div>

</article>
