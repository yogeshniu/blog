+++
title = "Python 5: decisions with if"
description = "Use comparisons, if, elif, else and the words and, or and not to make a program choose what to do."
url = "/learn/python/if-and-decisions/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 5
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Comparisons
```python
level = 102.5
print(level > 100)
print(level == 100)
print(level != 100)
```

<p class="out-label">Output</p>

```text
True
False
True
```

</div>

<div class="tcard">

## if, elif, else
The indented lines under an `if` run only when the test is true. Indentation is part of Python: use four spaces.

```python
velocity = 4.2   # m/s in a pipe

if velocity < 1:
    print("Very slow: the pipe may be too big")
elif velocity <= 6:
    print("Reasonable")
else:
    print("Fast: check head loss and pressure")
```

<p class="out-label">Output</p>

```text
Reasonable
```

Python checks from the top and runs only the first branch that is true.

</div>

<div class="tcard">

## Joining tests
```python
q = 3.0
gate_open = True
if q > 2 and gate_open:
    print("Turbine can run")
if not gate_open or q <= 0:
    print("Stop")
print(0 < q < 5)
```

<p class="out-label">Output</p>

```text
Turbine can run
True
```

</div>

<div class="tcard">

## Flow type from the Froude number
```python
import math
v, depth = 2.0, 0.8
Fr = v / math.sqrt(9.81 * depth)
if Fr < 1:
    kind = "subcritical"
elif Fr > 1:
    kind = "supercritical"
else:
    kind = "critical"
print(f"Fr = {Fr:.2f}: {kind}")
```

<p class="out-label">Output</p>

```text
Fr = 0.71: subcritical
```

</div>

<div class="tcard">

## Try it

<details><summary>Given a mark from 0 to 100, print Distinction (80 and above), Pass (40 to 79) or Fail.</summary>

```python
mark = 72
if mark >= 80:
    print("Distinction")
elif mark >= 40:
    print("Pass")
else:
    print("Fail")
```

<p class="out-label">Output</p>

```text
Pass
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>With <code>x = 7</code>, which runs: <code>if x &gt; 5: A</code> then <code>elif x &gt; 6: B</code>?</p><button type="button" data-ok>Only A</button><button type="button">Only B</button><button type="button">Both</button><p class="quiz-why" hidden>Only the first true branch of an if / elif chain runs.</p></div>

<div class="quiz-q"><p>What does <code>True and not True</code> give?</p><button type="button">True</button><button type="button" data-ok>False</button><p class="quiz-why" hidden><code>not True</code> is False, and True and False is False.</p></div>

</div>

</article>
