+++
title = "Data science 8: linear regression"
description = "Fit a line to data with scikit-learn, read slope and error and know where the line stops being valid."
url = "/learn/data/linear-regression/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 8
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Regression** predicts a number. The simplest fits y = a + b·x.

```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

rng = np.random.default_rng(3)
seven = rng.uniform(15, 30, 40)                        # 7-day strength, MPa
later = 6 + 1.15 * seven + rng.normal(0, 1.8, 40)      # 28-day, made-up

X = seven.reshape(-1, 1)
model = LinearRegression().fit(X, later)
pred = model.predict(X)
print(f"slope {model.coef_[0]:.2f}, intercept {model.intercept_:.2f}")
print(f"typical error {mean_absolute_error(later, pred):.2f} MPa, R2 {r2_score(later, pred):.2f}")

plt.scatter(seven, later, s=28, label="tests")
order = np.argsort(seven)
plt.plot(seven[order], pred[order], color="#eb6834", label="fitted line")
plt.title("28-day against 7-day strength (made-up)")
plt.xlabel("7-day strength (MPa)")
plt.ylabel("28-day strength (MPa)")
plt.legend()
plt.show()
```

<p class="out-label">Output</p>

```text
slope 1.17, intercept 5.39
typical error 1.49 MPa, R2 0.88
```

<figure class="em-fig"><img src="/img/ds/fit.png" loading="lazy" alt="Chart: 28-day against 7-day strength (made-up)"></figure>

</div>

<div class="tcard">

## Reading it
- **Slope:** change in y for one unit of x.
- **Mean absolute error:** the typical miss, in the same units. Easy to explain.
- **R²:** share of the variation the line explains.

</div>

<div class="tcard">

## Limits
Do not use the line far outside the data it was fitted on. Plot the **residuals** (actual minus predicted): a curve or a funnel shape means a straight line is the wrong model.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Predicting for a 7-day strength far outside the tested range is…</p><button type="button" data-ok>Extrapolation: not supported by the data</button><button type="button">As reliable as inside</button><p class="quiz-why" hidden>The relation may bend outside what you saw.</p></div>

<div class="quiz-q"><p>Which error measure is in MPa here?</p><button type="button" data-ok>Mean absolute error</button><button type="button">R²</button><p class="quiz-why" hidden>R² has no units.</p></div>

</div>

</article>
