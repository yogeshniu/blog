+++
title = "Data science 12: clustering"
description = "Group similar items without labels using k-means, why scaling matters and how to read the groups."
url = "/learn/data/clustering/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 12
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Clustering** groups items when nobody has labelled them.

```python
import matplotlib.pyplot as plt
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(7)
homes   = np.column_stack([rng.normal(400, 60, 40), rng.normal(2.6, 0.2, 40)])
offices = np.column_stack([rng.normal(900, 90, 40), rng.normal(1.5, 0.15, 40)])
X = np.vstack([homes, offices])          # daily use (litres), peak factor: made-up

Z = StandardScaler().fit_transform(X)
labels = KMeans(n_clusters=2, n_init=10, random_state=0).fit_predict(Z)
for k in range(2):
    print(f"group {k}: {sum(labels == k)} meters, mean use {X[labels == k, 0].mean():.0f} L")

for k, marker in [(0, "o"), (1, "s")]:
    plt.scatter(*X[labels == k].T, s=28, marker=marker, label=f"group {k}")
plt.title("Water meters in two groups (made-up)")
plt.xlabel("Daily use (L)")
plt.ylabel("Peak factor")
plt.legend()
plt.show()
```

<p class="out-label">Output</p>

```text
group 0: 40 meters, mean use 892 L
group 1: 40 meters, mean use 376 L
```

<figure class="em-fig"><img src="/img/ds/clusters.png" loading="lazy" alt="Chart: Water meters in two groups (made-up)"></figure>

</div>

<div class="tcard">

## Important points
- **Scale first.** Without it, the column with the biggest numbers decides everything.
- You choose the number of groups. K-means gives groups even where none exist.
- A group has no name until you look at its members and decide what they share.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why scale the columns?</p><button type="button" data-ok>So each contributes fairly to distance</button><button type="button">To save memory</button><p class="quiz-why" hidden>Litres would otherwise swamp the peak factor.</p></div>

<div class="quiz-q"><p>K-means found 4 groups. Are there really 4?</p><button type="button" data-ok>Not necessarily</button><button type="button">Yes</button><p class="quiz-why" hidden>It returns as many as you ask for.</p></div>

</div>

</article>
