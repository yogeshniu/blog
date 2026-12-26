+++
title = "Data science 10: classification"
description = "Predict a yes or no answer, read a confusion matrix and see why accuracy alone can mislead."
url = "/learn/data/classification/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 10
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Classification** predicts a category, such as pass or fail.

```python
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import confusion_matrix, precision_score, recall_score, accuracy_score

rng = np.random.default_rng(5)
crack = rng.uniform(0, 1, 400)          # crack width, mm
age = rng.uniform(0, 60, 400)           # years
needs_repair = (crack * 6 + age / 20 + rng.normal(0, 1, 400) > 5.5).astype(int)   # made-up

X = np.column_stack([crack, age])
X_tr, X_te, y_tr, y_te = train_test_split(X, needs_repair, random_state=0, stratify=needs_repair)
model = LogisticRegression().fit(X_tr, y_tr)
pred = model.predict(X_te)

print(confusion_matrix(y_te, pred))
print("accuracy ", round(accuracy_score(y_te, pred), 2))
print("precision", round(precision_score(y_te, pred), 2))
print("recall   ", round(recall_score(y_te, pred), 2))
```

<p class="out-label">Output</p>

```text
[[61  6]
 [ 6 27]]
accuracy  0.88
precision 0.82
recall    0.82
```

</div>

<div class="tcard">

## The four outcomes
The matrix rows are the truth, the columns the prediction.

| | predicted no | predicted yes |
|---|---|---|
| really no | correct | false alarm |
| really yes | **missed** | correct |

- **Precision:** of those flagged, how many were right.
- **Recall:** of the real cases, how many were found.

</div>

<div class="tcard">

## Rare events
If 1 in 100 bridges has a serious defect, a model that always says "no" is 99 % accurate and useless. For safety screening, missed cases usually cost more than false alarms.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Missing a dangerous crack is mainly a problem of…</p><button type="button" data-ok>Low recall</button><button type="button">Low precision</button><p class="quiz-why" hidden>Recall counts the real cases you found.</p></div>

<div class="quiz-q"><p>Why can 99 % accuracy be worthless?</p><button type="button" data-ok>The rare class may never be predicted</button><button type="button">Accuracy is always wrong</button><p class="quiz-why" hidden>Compare with the "always no" baseline.</p></div>

</div>

</article>
