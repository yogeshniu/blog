+++
title = "Data science 13: data over time"
description = "Resample, smooth and compare with a simple baseline when your data is a series in time."
url = "/learn/data/time-series/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 13
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Data recorded over time has order. Do not shuffle it.

```python
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

rng = np.random.default_rng(8)
days = pd.date_range("2025-01-01", periods=365)
season = 25 + 12 * np.sin(2 * np.pi * (np.arange(365) - 100) / 365)
temp = pd.Series(season + rng.normal(0, 3, 365), index=days)    # made-up °C

print(temp.resample("MS").mean().head(3).round(1).to_string())
smooth = temp.rolling(30, center=True).mean()

plt.plot(temp, linewidth=0.8, alpha=0.6, label="daily")
plt.plot(smooth, color="#eb6834", label="30-day average")
plt.title("A year of daily temperature (made-up)")
plt.ylabel("Temperature (°C)")
plt.xticks(rotation=30)
plt.legend()
plt.show()
```

<p class="out-label">Output</p>

```text
2025-01-01    12.8
2025-02-01    15.1
2025-03-01    20.8
Freq: MS
```

<figure class="em-fig"><img src="/img/ds/series.png" loading="lazy" alt="Chart: A year of daily temperature (made-up)"></figure>

</div>

<div class="tcard">

## Forecasting honestly
Train on the **past** and test on **later** dates. Always compare with a naive forecast such as "tomorrow equals today": a clever model that cannot beat it adds nothing.

```python
import numpy as np
rng = np.random.default_rng(8)
season = 25 + 12 * np.sin(2 * np.pi * (np.arange(365) - 100) / 365)
temp = season + rng.normal(0, 3, 365)
print("naive error:", round(np.mean(np.abs(temp[1:] - temp[:-1])), 2))
print("7-day mean error:", round(np.mean([abs(temp[i] - temp[i-7:i].mean()) for i in range(7, 365)]), 2))
```

<p class="out-label">Output</p>

```text
naive error: 3.56
7-day mean error: 2.73
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>How should a time series be split?</p><button type="button" data-ok>Earlier data to train, later to test</button><button type="button">At random</button><p class="quiz-why" hidden>Random splitting lets the model peek at the future.</p></div>

<div class="quiz-q"><p>What is a naive forecast for?</p><button type="button" data-ok>A baseline any model must beat</button><button type="button">The final answer</button><p class="quiz-why" hidden>It shows whether the model adds value.</p></div>

</div>

</article>
