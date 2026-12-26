+++
title = "Data science 6: honest charts"
description = "Line, bar and histogram charts with matplotlib, what each is for and the habits that keep charts honest."
url = "/learn/data/charts/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Choose the chart by the question: **change over time** → line; **comparing items** → bar; **how values spread** → histogram; **how two things relate** → scatter.

</div>

<div class="tcard">

## A line over time
```python
import matplotlib.pyplot as plt

hours = list(range(0, 24, 2))
demand = [21, 18, 19, 34, 52, 47, 44, 41, 45, 62, 71, 40]   # made-up, litres/s
plt.plot(hours, demand, marker="o")
plt.title("Water demand over one day (made-up)")
plt.xlabel("Hour")
plt.ylabel("Demand (L/s)")
plt.ylim(0)
plt.show()
```

<figure class="em-fig"><img src="/img/ds/demand.png" loading="lazy" alt="Chart: Water demand over one day (made-up)"></figure>

</div>

<div class="tcard">

## A histogram
```python
import matplotlib.pyplot as plt
import numpy as np

strength = np.random.default_rng(1).normal(31, 3, 200)     # made-up cube results, MPa
plt.hist(strength, bins=18, edgecolor="white")
plt.axvline(25, color="#444", linestyle="--")
plt.title("200 cube results with a 25 MPa line (made-up)")
plt.xlabel("Strength (MPa)")
plt.ylabel("Number of cubes")
plt.show()
```

<figure class="em-fig"><img src="/img/ds/cubes.png" loading="lazy" alt="Chart: 200 cube results with a 25 MPa line (made-up)"></figure>

</div>

<div class="tcard">

## Honest charts
- Label axes with units.
- Start bar charts at zero.
- Do not put two different scales on one chart.
- Say when data is simulated or has gaps.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which chart shows how results are spread?</p><button type="button" data-ok>Histogram</button><button type="button">Pie chart</button><p class="quiz-why" hidden>It counts values in ranges.</p></div>

<div class="quiz-q"><p>A bar chart's axis starts at 90 instead of 0. The risk?</p><button type="button" data-ok>Small differences look huge</button><button type="button">None</button><p class="quiz-why" hidden>Bar length is read as amount.</p></div>

</div>

</article>
