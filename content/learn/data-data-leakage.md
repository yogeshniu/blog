+++
title = "Data science 17: data leakage"
description = "The mistake that makes useless models look excellent, demonstrated with random data."
url = "/learn/data/data-leakage/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 17
weight = 17
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Leakage** is when information that would not be available at prediction time slips into training. Scores look wonderful and reality does not.

</div>

<div class="tcard">

## Demonstration on pure noise
The labels below are random. No honest model can beat about 50 %.

```python
import numpy as np
from sklearn.feature_selection import SelectKBest, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline

rng = np.random.default_rng(9)
X = rng.normal(size=(100, 5000))
y = rng.integers(0, 2, 100)

# wrong: choose columns using ALL rows, then cross-validate
chosen = SelectKBest(f_classif, k=20).fit_transform(X, y)
wrong = cross_val_score(LogisticRegression(max_iter=1000), chosen, y, cv=5).mean()

# right: choose columns inside each training fold
model = make_pipeline(SelectKBest(f_classif, k=20), LogisticRegression(max_iter=1000))
right = cross_val_score(model, X, y, cv=5).mean()
print(f"leaky score  {wrong:.2f}")
print(f"honest score {right:.2f}")
```

<p class="out-label">Output</p>

```text
leaky score  0.91
honest score 0.50
```

</div>

<div class="tcard">

## Common leaks
- Scaling or selecting features before splitting
- A column recorded **after** the outcome (repair cost when predicting failure)
- The same site or specimen in both train and test
- Shuffling a time series

AI-written code can contain any of these. Ask: "Would I know this value at the moment of prediction?" The scikit-learn guide on [common pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) explains more, and [Kapoor and Narayanan](https://arxiv.org/abs/2207.07048) found leakage affecting published research in many fields.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A model scores far better than expected. First reaction?</p><button type="button" data-ok>Look for leakage</button><button type="button">Publish it</button><p class="quiz-why" hidden>Surprisingly good results deserve suspicion.</p></div>

<div class="quiz-q"><p>Where should feature selection happen?</p><button type="button" data-ok>Inside the training folds, using a pipeline</button><button type="button">Before splitting</button><p class="quiz-why" hidden>Otherwise test rows influence the model.</p></div>

</div>

</article>
