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

The two laws work as a team. Continuity tells how fast the water goes. Momentum tells how hard it pushes.

</div>

<div class="tcard">

## The order of work

<ol class="flow"><li>Draw the box and mark section 1 and section 2</li><li>Continuity: find all discharges and velocities</li><li>List the pressures: given, measured or zero</li><li>Momentum in x, then in y</li><li class="is-ask">Are all units N, m, s and kg?<small>No: change them before adding</small></li><li>State the force on the structure, with its direction</li></ol>
<p class="flow-cap">The standard solution</p>

</div>

<div class="tcard">

## Watch

{{< youtube id="hXApWf1r0Eo" title="Integral Momentum Balance on a Pipe with Tee" >}}

<p class="flow-cap">Integral Momentum Balance on a Pipe with Tee, by LearnChemE on YouTube (11:40)</p>

</div>

<div class="tcard">

## What each law gives
| Law | Usual unknown |
|---|---|
| continuity | a velocity or a discharge |
| momentum | a force |

</div>

<div class="tcard">

## A full example
A straight reducer carries 120 L/s from a 300 mm pipe to a 200 mm pipe. The measured pressures are 120 kPa before and 105 kPa after. Find the force on the reducer.

Step 1, continuity:


<p class="out-label">Results</p>

```text
V1 = 1.70 m/s,  V2 = 3.82 m/s
```

Step 2, pressure forces, then momentum:


<p class="out-label">Results</p>

```text
p1 A1 = 8482 N,  p2 A2 = 3299 N
ρQ(V2 − V1) = 255 N
force on the reducer = p1A1 − p2A2 − ρQ(V2−V1) = 4929 N, downstream
```

</div>

<div class="tcard">

## About pressures
These two laws do not always give the pressure. Here a pressure that is needed is stated as a measured value. Lessons 31 to 40 show how Bernoulli can estimate it.

</div>

<div class="tcard">

## Checking an answer
- Is the direction sensible?
- Is the size close to a simple estimate, such as pressure × area?
- If the flow is set to zero, does the momentum part vanish?

</div>

<div class="tcard">

## Common mistakes
- Starting with momentum before the velocities are known.
- Forgetting the pressure force at the outlet.
- Stating the force on the water when the structure was asked.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which do you apply first?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>The velocities are needed in the momentum equation.</p></div>

<div class="quiz-q"><p>A pressure is given in kPa. Before multiplying by m² you…</p><button type="button" data-ok>Multiply by 1000 to get Pa</button><button type="button">Leave it</button><p class="quiz-why" hidden>Pa × m² gives N.</p></div>

<div class="quiz-q"><p>With zero flow, the momentum term is…</p><button type="button" data-ok>Zero</button><button type="button">The largest term</button><p class="quiz-why" hidden>No water moves.</p></div>

</div>

<div class="tcard">

## In short
- Box, continuity, pressures, momentum, direction.

</div>

</article>
