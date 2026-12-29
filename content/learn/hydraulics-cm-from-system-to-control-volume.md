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

Newton's laws speak about a fixed **lump** of matter. Hydraulics prefers a fixed **place**. The link between them is the Reynolds transport theorem.

</div>

<div class="tcard">

## In words
For any property carried by the water:

<p class="hd-eq">rate of change for the lump = rate of change inside the box + flow out of the property − flow in</p>

</div>

<div class="tcard">

## Two choices of property
| Property | Per unit mass | Result |
|---|---|---|
| mass | 1 | continuity |
| momentum | velocity | momentum equation |

The mass of a lump does not change, which gives continuity. The momentum of a lump changes at a rate equal to the net force, which gives the momentum equation.


<ol class="flow"><li>Choose the property: mass or momentum</li><li>Count what is stored inside the box</li><li>Count what flows out minus what flows in</li><li class="is-ask">Is the flow steady?<small>Yes: the stored part does not change, so drop it</small></li><li>Set the total equal to zero (mass) or to the net force (momentum)</li></ol>
<p class="flow-cap">From one idea to two equations</p>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For mass, the rate of change for a lump is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the force</button><p class="quiz-why" hidden>A lump keeps its mass.</p></div>

<div class="quiz-q"><p>For momentum, it equals…</p><button type="button" data-ok>The net force on the lump</button><button type="button">The pressure</button><p class="quiz-why" hidden>Newton's second law.</p></div>

</div>

</article>
