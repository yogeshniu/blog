+++
title = "Data science 11: trees and forests"
description = "Decision trees you can read, random forests that average many trees, and what feature importance does not mean."
url = "/learn/data/trees-and-forests/"
layout = "tool"
tool = "codelesson"
subject = "data"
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

A **decision tree** asks a series of yes/no questions.

```python
import numpy as np
from sklearn.tree import DecisionTreeRegressor, export_text
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import cross_val_score, KFold

rng = np.random.default_rng(6)
wc = rng.uniform(0.40, 0.65, 300)
days = rng.choice([7, 14, 28], 300)
noise_column = rng.uniform(0, 1, 300)
strength = 62 - 60 * wc + 4 * np.log(days / 7) + rng.normal(0, 2, 300)    # made-up
X = np.column_stack([wc, days, noise_column])

tree = DecisionTreeRegressor(max_depth=2, random_state=0).fit(X, strength)
print(export_text(tree, feature_names=["wc", "days", "noise"], decimals=2))

folds = KFold(5, shuffle=True, random_state=0)
for name, m in [("one deep tree", DecisionTreeRegressor(random_state=0)),
                ("forest", RandomForestRegressor(n_estimators=100, random_state=0))]:
    err = -cross_val_score(m, X, strength, cv=folds, scoring="neg_mean_absolute_error")
    print(f"{name}: {err.mean():.2f} MPa")

forest = RandomForestRegressor(n_estimators=100, random_state=0).fit(X, strength)
print(np.round(forest.feature_importances_, 2))
```

<p class="out-label">Output</p>

```text
|--- wc <= 0.53
|   |--- wc <= 0.46
|   |   |--- value: [39.03]
|   |--- wc >  0.46
|   |   |--- value: [34.90]
|--- wc >  0.53
|   |--- wc <= 0.58
|   |   |--- value: [32.23]
|   |--- wc >  0.58
|   |   |--- value: [28.14]

one deep tree: 2.28 MPa
forest: 1.88 MPa
[0.76 0.17 0.07]
```

</div>

<div class="tcard">

## What to notice
- A shallow tree can be read and discussed.
- A **forest** averages many trees and usually errs less than one deep tree.
- **Cross-validation** tests on five different held-back parts.
- A column of pure noise still gets some importance. Importance is not cause.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why can a forest beat one tree?</p><button type="button" data-ok>Averaging cancels some of each tree's errors</button><button type="button">It sees the test data</button><p class="quiz-why" hidden>Each tree is trained on a different sample.</p></div>

<div class="quiz-q"><p>A feature has high importance. It therefore causes the result?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>It helped the prediction; that is all.</p></div>

</div>

</article>
