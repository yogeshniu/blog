+++
title = "Data science 9: overfitting"
description = "Why a model must be judged on data it has not seen, shown with a model that memorises noise."
url = "/learn/data/train-test-and-overfitting/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 9
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A flexible model can **memorise** the data, noise included. It then looks excellent and predicts badly.

</div>

<div class="tcard">

## Keep some data back

<ol class="flow"><li>Split the data: most to train, some to test</li><li>Fit on the training part only</li><li>Choose settings using training data (cross-validation)</li><li class="is-ask">Test once on the held-back part. Good enough?<small>No: rethink, and do not keep tuning on the test set</small></li><li>Report that test result</li></ol>
<p class="flow-cap">Honest testing</p>

</div>

<div class="tcard">

## See overfitting happen
```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

rng = np.random.default_rng(3)
x = rng.uniform(0, 10, 24)                     # only a few readings
y = 3 + 2 * x + rng.normal(0, 3, 24)
x_tr, x_te, y_tr, y_te = train_test_split(x.reshape(-1, 1), y, test_size=0.5, random_state=0)

degrees, train_err, test_err = range(1, 10), [], []
for d in degrees:
    m = make_pipeline(PolynomialFeatures(d), StandardScaler(), LinearRegression()).fit(x_tr, y_tr)
    train_err.append(mean_absolute_error(y_tr, m.predict(x_tr)))
    test_err.append(mean_absolute_error(y_te, m.predict(x_te)))
print("degree 1: train", round(train_err[0], 2), "test", round(test_err[0], 2))
print("degree 9: train", round(train_err[-1], 2), "test", round(test_err[-1], 2))

plt.plot(degrees, train_err, marker="o", label="training error")
plt.plot(degrees, test_err, marker="s", label="test error")
plt.yscale("log")
plt.title("More flexible model, worse on new data (made-up)")
plt.xlabel("Polynomial degree")
plt.ylabel("Mean absolute error (log scale)")
plt.legend()
plt.show()
```

<p class="out-label">Output</p>

```text
degree 1: train 2.42 test 2.64
degree 9: train 1.47 test 5.77
```

<figure class="em-fig"><img src="/img/ds/overfit.png" loading="lazy" alt="Chart: More flexible model, worse on new data (made-up)"></figure>

The true relation is a straight line. Extra flexibility only fits noise.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Training error is tiny, test error large. This is…</p><button type="button" data-ok>Overfitting</button><button type="button">A good model</button><p class="quiz-why" hidden>It memorised rather than learned.</p></div>

<div class="quiz-q"><p>Why not tune on the test set?</p><button type="button" data-ok>It stops being unseen data</button><button type="button">It is slower</button><p class="quiz-why" hidden>The reported score would be too optimistic.</p></div>

</div>

</article>
