+++
title = "Flow laws 4: system to control volume"
description = "The Reynolds transport idea in plain words: how laws for a moving lump of water become laws for a fixed box."
url = "/learn/hydraulics/cm-from-system-to-control-volume/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 30
weight = 30
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Science states its laws for a **fixed lump** of matter: its mass stays the same, and a force changes its motion. But engineers watch a **fixed place**, such as a bend or a gate. We need a way to move from one view to the other.

</div>

<div class="tcard">

## Two points of view
- **System:** one marked lump of water. You follow it as it moves.
- **Control volume:** a fixed box. Water flows through it.

Imagine a queue passing through a doorway. You can follow one group of people, or you can stand at the door and count who enters and leaves.

</div>

<div class="tcard">

## Watch

{{< youtube id="VZMAILszolA" title="Reynolds Transport Theorem in 82 Seconds" >}}

<p class="flow-cap">Reynolds Transport Theorem in 82 Seconds, by TensorPhilia on YouTube (1:22)</p>

</div>

<div class="tcard">

## The link in words
For anything the water carries (mass, momentum):

<p class="hd-eq">change for the lump = change stored in the box + amount flowing out − amount flowing in</p>

This is called the **Reynolds transport theorem**. The name is long, but the idea is just careful counting.

</div>

<div class="tcard">

## Use it for mass
A lump never gains or loses mass, so its change is zero:

<p class="hd-eq">0 = mass stored per second + mass out per second − mass in per second</p>

That is continuity.

</div>

<div class="tcard">

## Use it for momentum
Momentum is mass × velocity. Newton's law says the momentum of a lump changes at a rate equal to the force on it:

<p class="hd-eq">force = momentum stored per second + momentum out per second − momentum in per second</p>

That is the momentum equation.


<ol class="flow"><li>Choose what to count: mass or momentum</li><li>Count what is stored inside the box</li><li>Count what flows out minus what flows in</li><li class="is-ask">Is the flow steady?<small>Yes: nothing is stored, so drop that part</small></li><li>Set the total to zero (mass) or to the force (momentum)</li></ol>
<p class="flow-cap">From one idea to two equations</p>

</div>

<div class="tcard">

## A numerical picture
A pipe section has 40 kg/s entering and 40 kg/s leaving. Water enters at 2 m/s and leaves at 5 m/s. How much momentum changes each second?


<p class="out-label">Results</p>

```text
momentum in  = 40 × 2 = 80 N
momentum out = 40 × 5 = 200 N
net force needed = out − in = 120 N, in the flow direction
```

The mass is the same in and out, yet the momentum is not. So a force must act.

</div>

<div class="tcard">

## Common mistakes
- Writing "in − out" for momentum. The correct order is **out − in**.
- Forgetting the stored part when the flow is unsteady.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For mass, the change for a lump is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the force</button><p class="quiz-why" hidden>A lump keeps its mass.</p></div>

<div class="quiz-q"><p>For momentum, the change per second equals…</p><button type="button" data-ok>The total force on the lump</button><button type="button">The pressure</button><p class="quiz-why" hidden>This is Newton's second law.</p></div>

<div class="quiz-q"><p>In steady flow, the stored part is…</p><button type="button" data-ok>Zero</button><button type="button">Very large</button><p class="quiz-why" hidden>Nothing changes with time.</p></div>

</div>

<div class="tcard">

## In short
- Laws are written for a lump of water. We use them on a fixed box.
- Count stored, plus out, minus in.

</div>

</article>
