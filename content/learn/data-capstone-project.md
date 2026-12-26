+++
title = "Data science 20: a small project"
description = "From question to report on made-up concrete results: clean, explore, model, test and state the limits."
url = "/learn/data/capstone-project/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 20
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Question:** can 28-day strength be estimated from 7-day strength and water/cement ratio, within about 2.5 MPa on average?

</div>

<div class="tcard">

## The whole analysis
```python
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error

rng = np.random.default_rng(10)                     # made-up records
wc = rng.uniform(0.40, 0.60, 120)
s7 = 45 - 45 * wc + rng.normal(0, 1.5, 120)
s28 = 8 + 1.2 * s7 - 5 * wc + rng.normal(0, 1.8, 120)
df = pd.DataFrame({"wc": wc, "s7": s7, "s28": s28})
df.loc[[3, 50], "s7"] = np.nan                      # two missing results

clean = df.dropna()
print(f"rows {len(df)}, used {len(clean)}, dropped {len(df) - len(clean)}")
train, test = train_test_split(clean, test_size=0.25, random_state=0)
model = LinearRegression().fit(train[["wc", "s7"]], train.s28)
pred = model.predict(test[["wc", "s7"]])
base = np.full(len(test), train.s28.mean())
print(f"model error    {mean_absolute_error(test.s28, pred):.2f} MPa")
print(f"baseline error {mean_absolute_error(test.s28, base):.2f} MPa")

plt.scatter(test.s28, pred, s=28)
limits = [test.s28.min(), test.s28.max()]
plt.plot(limits, limits, color="#eb6834", label="perfect prediction")
plt.title("Predicted against measured, test rows (made-up)")
plt.xlabel("Measured 28-day strength (MPa)")
plt.ylabel("Predicted (MPa)")
plt.legend()
plt.show()
```

<p class="out-label">Output</p>

```text
rows 120, used 118, dropped 2
model error    1.45 MPa
baseline error 3.26 MPa
```

<figure class="em-fig"><img src="/img/ds/capstone.png" loading="lazy" alt="Chart: Predicted against measured, test rows (made-up)"></figure>

</div>

<div class="tcard">

## The report, in plain words
Say the typical error and compare it with the baseline of always guessing the average. State the range of water/cement ratios covered, that the data is invented, and that a real estimate would never replace the 28-day test.

</div>

<div class="tcard">

## Extend it
Try your own data with no personal information, add a residual plot, and ask an AI to review your code for leakage. Then check its answer.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why compare with a baseline?</p><button type="button" data-ok>To see whether the model adds anything</button><button type="button">It is required by pandas</button><p class="quiz-why" hidden>An error number alone means little.</p></div>

<div class="quiz-q"><p>Can the model be used for a different cement type?</p><button type="button" data-ok>Not without new test data</button><button type="button">Yes</button><p class="quiz-why" hidden>It only knows what it was trained on.</p></div>

</div>

</article>
