+++
title = "Data science 7: correlation"
description = "Measure how two things move together, and why that does not show one causes the other."
url = "/learn/data/correlation-and-causation/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 7
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Correlation** (r) runs from −1 to 1: how closely two things follow a straight line.

</div>

<div class="tcard">

## See it
```python
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(2)
wc = rng.uniform(0.40, 0.65, 60)                       # water/cement ratio
strength = 62 - 60 * wc + rng.normal(0, 2, 60)         # made-up MPa
print("r =", round(np.corrcoef(wc, strength)[0, 1], 2))

plt.scatter(wc, strength, s=28)
plt.title("Strength against water/cement ratio (made-up)")
plt.xlabel("Water/cement ratio")
plt.ylabel("28-day strength (MPa)")
plt.show()
```

<p class="out-label">Output</p>

```text
r = -0.91
```

<figure class="em-fig"><img src="/img/ds/wc.png" loading="lazy" alt="Chart: Strength against water/cement ratio (made-up)"></figure>

</div>

<div class="tcard">

## Three traps
| Trap | Example |
|---|---|
| A hidden third cause | ice-cream sales and drowning both rise in hot weather |
| A curve | r can be near 0 for a perfect U shape |
| Chance | among hundreds of columns, some will correlate by luck |

```python
import numpy as np
x = np.linspace(-3, 3, 61)
print(round(abs(np.corrcoef(x, x**2)[0, 1]), 2))
```

<p class="out-label">Output</p>

```text
0.0
```

A clear relation, yet r is 0. **Always plot.**

To claim a cause you need more: a controlled experiment, or a known mechanism checked against other explanations.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Two series have r = 0.95. Does one cause the other?</p><button type="button" data-ok>Not shown by that alone</button><button type="button">Yes</button><p class="quiz-why" hidden>A third factor or a shared trend can produce it.</p></div>

<div class="quiz-q"><p>r = 0 means…</p><button type="button" data-ok>No straight-line relation</button><button type="button">No relation of any kind</button><p class="quiz-why" hidden>Curves can hide.</p></div>

</div>

</article>
