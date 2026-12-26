+++
title = "Python 31: NumPy basics"
description = "Calculate with whole arrays at once using NumPy, the base of most engineering and science Python."
url = "/learn/python/numpy-basics/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 31
weight = 31
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**NumPy** stores numbers in arrays and calculates on all of them at once. Install it with `python -m pip install numpy`.

</div>

<div class="tcard">

## Arrays
```python
import numpy as np

depth = np.array([0.5, 1.0, 1.5, 2.0])
b, n, S = 3.0, 0.015, 0.001
A = b * depth
R = A / (b + 2 * depth)
Q = A * R**(2/3) * S**0.5 / n       # Manning, all depths at once
print(np.round(Q, 2))
```

<p class="out-label">Output</p>

```text
[ 1.64  4.5   7.83 11.41]
```

No loop: each operation applies to every element.

</div>

<div class="tcard">

## Choosing and summarising
```python
import numpy as np

flow = np.array([12.0, 30.5, 18.2, 9.4, 25.0])
print(flow > 15)
print(flow[flow > 15])
print(flow.mean().round(2), flow.max(), flow.argmax())
print(np.linspace(0, 1, 5))
```

<p class="out-label">Output</p>

```text
[False  True  True False  True]
[30.5 18.2 25. ]
19.02 30.5 1
[0.   0.25 0.5  0.75 1.  ]
```

</div>

<div class="tcard">

## Two dimensions
```python
import numpy as np

m = np.arange(6).reshape(2, 3)
print(m)
print(m.sum(axis=0))     # down the columns
print(m.sum(axis=1))     # along the rows
```

<p class="out-label">Output</p>

```text
[[0 1 2]
 [3 4 5]]
[3 5 7]
[ 3 12]
```

</div>

<div class="tcard">

## Draw it
With matplotlib (`pip install matplotlib`):

```python
import matplotlib.pyplot as plt
plt.plot(depth, Q, marker="o")
plt.xlabel("Depth (m)")
plt.ylabel("Flow (m3/s)")
plt.grid(True)
plt.show()
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>np.array([1, 2]) * 2</code> give?</p><button type="button" data-ok>[2 4]</button><button type="button">[1 2 1 2]</button><p class="quiz-why" hidden>A list would repeat; an array multiplies each element.</p></div>

<div class="quiz-q"><p>What does <code>a[a &gt; 5]</code> do?</p><button type="button" data-ok>Picks the elements larger than 5</button><button type="button">Sets them to 5</button><p class="quiz-why" hidden>The test makes a true/false mask.</p></div>

</div>

</article>
