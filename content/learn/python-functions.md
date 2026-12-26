+++
title = "Python 11: functions"
description = "Write reusable functions with arguments and return values, add a docstring and test them."
url = "/learn/python/functions/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 11
weight = 11
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **function** is a named piece of work. Write it once, use it many times.

</div>

<div class="tcard">

## Define and call
```python
def power_mw(Q, H, eta=0.85):
    """Power in MW from flow Q (m3/s) and net head H (m)."""
    return 1000 * 9.81 * Q * H * eta / 1e6

print(power_mw(10, 50))
print(round(power_mw(10, 50, eta=0.9), 3))
```

<p class="out-label">Output</p>

```text
4.16925
4.415
```

`Q` and `H` are **arguments**. `eta=0.85` has a default. `return` sends the result back.

</div>

<div class="tcard">

## return is not print
```python
def area(b, h):
    print(b * h)

result = area(2, 3)
print("result is", result)
```

<p class="out-label">Output</p>

```text
6
result is None
```

A function without `return` gives back `None`. Return values; print outside.

</div>

<div class="tcard">

## Small functions that build on each other
```python
import math

def velocity(Q, D):
    return Q / (math.pi * D**2 / 4)

def head_loss(Q, D, L, f=0.015):
    """Darcy-Weisbach friction loss in metres."""
    v = velocity(Q, D)
    return f * L / D * v**2 / (2 * 9.81)

gross, Q = 60.0, 8.0
net = gross - head_loss(Q, D=2.0, L=400)
print(f"Net head {net:.2f} m")
```

<p class="out-label">Output</p>

```text
Net head 59.01 m
```

</div>

<div class="tcard">

## Try it

<details><summary>Write rational_peak(C, i, A) that returns C·i·A/360 (i in mm/h, A in hectares, result in m3/s).</summary>

```python
def rational_peak(C, i, A):
    return C * i * A / 360

print(round(rational_peak(0.6, 80, 25), 2))
```

<p class="out-label">Output</p>

```text
3.33
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does a function return if it has no <code>return</code>?</p><button type="button">0</button><button type="button" data-ok>None</button><button type="button">The last value printed</button><p class="quiz-why" hidden>Printing and returning are different things.</p></div>

<div class="quiz-q"><p>In <code>def f(x, y=2)</code>, what is <code>y</code> when you call <code>f(5)</code>?</p><button type="button" data-ok>2</button><button type="button">5</button><button type="button">Error</button><p class="quiz-why" hidden>The default is used when the argument is left out.</p></div>

</div>

</article>
