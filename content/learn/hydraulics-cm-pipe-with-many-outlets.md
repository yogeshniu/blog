+++
title = "Flow laws 8: many outlets"
description = "A manifold or sprinkler line: discharge falls step by step along the pipe."
url = "/learn/hydraulics/cm-pipe-with-many-outlets/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 34
weight = 34
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A drip line, a sprinkler line or a manifold has many outlets along one pipe. Each outlet takes some water, so the pipe carries less and less as you go along.

</div>

<div class="tcard">

## Step by step
Use continuity at each outlet:

<p class="hd-eq">flow after an outlet = flow before it − flow through it</p>

If there are N equal outlets of q each, the pipe takes in Q = N × q. After outlet number k:

<p class="hd-eq">Q_k = Q − k q</p>

<svg class="em-svg" viewBox="0 0 420 110" role="img" aria-label="A pipe with six outlets" fill="none" stroke="#1c7ed6" stroke-width="3"><path d="M10 35H390" stroke-width="12" opacity=".5"/><path d="M70 42V85M130 42V85M190 42V85M250 42V85M310 42V85M370 42V85"/><g stroke="none" fill="currentColor" font-size="14"><text x="10" y="18">Q in</text><text x="360" y="18">closed end</text></g></svg>

</div>

<div class="tcard">

## Worked example
A 100 mm line takes in 12 L/s and has 6 equal outlets.


<p class="out-label">Results</p>

```text
after outlet 0: Q = 12.0 L/s,  V = 1.53 m/s
after outlet 1: Q = 10.0 L/s,  V = 1.27 m/s
after outlet 2: Q =  8.0 L/s,  V = 1.02 m/s
after outlet 3: Q =  6.0 L/s,  V = 0.76 m/s
after outlet 4: Q =  4.0 L/s,  V = 0.51 m/s
after outlet 5: Q =  2.0 L/s,  V = 0.25 m/s
after outlet 6: Q =  0.0 L/s,  V = 0.00 m/s
```

At the closed end the velocity is zero.

</div>

<div class="tcard">

## What this means in design
The first part of the line carries much more water than the last. So long lines are often **stepped down**: large pipe first, smaller pipe later. This saves money and keeps the water moving.

</div>

<div class="tcard">

## Water leaving evenly
A long channel with a porous side, or a pipe with very many tiny holes, loses q′ per metre. At distance x:

<p class="hd-eq">Q(x) = Q₀ − q′ x</p>

</div>

<div class="tcard">

## Try it yourself

<details><summary>A line takes in 3 L/s and loses 0.02 L/s per metre. How long can it be before the flow is zero? What is the flow at half that length?</summary>


<p class="out-label">Results</p>

```text
length = Q0 / q' = 150 m
flow at 75 m = 1.5 L/s
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the inflow velocity for the whole line.
- Expecting all real outlets to give the same flow. They do only if the pressure behind each is about the same.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>After the last outlet of a closed line, the flow is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the inflow</button><p class="quiz-why" hidden>All the water has left.</p></div>

<div class="quiz-q"><p>Why reduce the pipe size along a long line?</p><button type="button" data-ok>The flow becomes smaller</button><button type="button">Water becomes lighter</button><p class="quiz-why" hidden>A smaller pipe is then enough.</p></div>

<div class="quiz-q"><p>Four equal outlets share 20 L/s. After two outlets the pipe carries…</p><button type="button" data-ok>10 L/s</button><button type="button">5 L/s</button><p class="quiz-why" hidden>Each takes 5 L/s.</p></div>

</div>

<div class="tcard">

## In short
- Subtract each outflow as you move along.
- Flow and velocity fall towards the closed end.

</div>

</article>
