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

A supply line that feeds several outlets loses discharge at each one. Continuity applies piece by piece.

</div>

<div class="tcard">

## Equal outlets
With N equal outlets of q each and a total inflow Q = N q, the flow after outlet k is:

<p class="hd-eq">Q_k = Q − k q</p>

</div>

<div class="tcard">

## Worked example
A 100 mm line takes in 12 L/s and has 6 equal outlets.


<p class="out-label">Results</p>

```text
after outlet 0: Q = 12.0 L/s, V = 1.53 m/s
after outlet 1: Q = 10.0 L/s, V = 1.27 m/s
after outlet 2: Q =  8.0 L/s, V = 1.02 m/s
after outlet 3: Q =  6.0 L/s, V = 0.76 m/s
after outlet 4: Q =  4.0 L/s, V = 0.51 m/s
after outlet 5: Q =  2.0 L/s, V = 0.25 m/s
after outlet 6: Q =  0.0 L/s, V = 0.00 m/s
```

The velocity falls to zero at the closed end. This is why long irrigation and sprinkler lines are often **stepped down** in size.

</div>

<div class="tcard">

## Spread-out outflow
If water leaves evenly at q′ per metre length, Q(x) = Q₀ − q′ x.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>After the last outlet of a closed line, the discharge is…</p><button type="button" data-ok>Zero</button><button type="button">Equal to the inflow</button><p class="quiz-why" hidden>All the water has left.</p></div>

<div class="quiz-q"><p>Real outlets are exactly equal only if…</p><button type="button" data-ok>The pressure behind each is about the same</button><button type="button">The pipe is painted</button><p class="quiz-why" hidden>Outlet flow depends on pressure, which changes along the line.</p></div>

</div>

</article>
