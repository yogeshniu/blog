+++
title = "Data science 16: checking AI work"
description = "A worked example where reasonable-looking code gives a wrong answer, and the checks that catch it."
url = "/learn/data/checking-ai-analysis/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 16
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Code that runs without error can still be wrong.

</div>

<div class="tcard">

## Looks fine
```python
import pandas as pd

df = pd.DataFrame({"site": ["A"]*4 + ["B"]*4,
                   "flow": [2.1, 2.3, -999, 2.2, 5.0, 5.2, 5.1, 4.9]})
print(df.groupby("site").flow.mean().round(2))
```

<p class="out-label">Output</p>

```text
site
A   -248.10
B      5.05
Name: flow, dtype: float64
```

A negative mean flow. You spot this one. A code such as `0` for "not measured" would be much harder to see.

</div>

<div class="tcard">

## Checks that catch it
```python
import pandas as pd

df = pd.DataFrame({"site": ["A"]*4 + ["B"]*4,
                   "flow": [2.1, 2.3, -999, 2.2, 5.0, 5.2, 5.1, 4.9]})
print(df.flow.describe().round(2).to_string())
bad = df[(df.flow < 0) | (df.flow > 100)]
print("out of range:", len(bad))
clean = df.drop(bad.index)
print(clean.groupby("site").flow.agg(["count", "mean"]).round(2))
```

<p class="out-label">Output</p>

```text
count      8.00
mean    -121.52
std      354.56
min     -999.00
25%        2.18
50%        3.60
75%        5.03
max        5.20
out of range: 1
      count  mean
site             
A         3  2.20
B         4  5.05
```

</div>

<div class="tcard">

## A checklist for any analysis
| Check | Question |
|---|---|
| Counts | rows in = rows used + rows removed? |
| Range | minimum and maximum physically possible? |
| Units | same unit in every row? |
| Hand sample | does one group match a calculator? |
| Plot | anything strange to the eye? |
| Change test | if you double an input, does the output respond as expected? |

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The code ran with no error. The result is therefore right?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>Python checks grammar, not meaning.</p></div>

<div class="quiz-q"><p>Which check would reveal silently lost rows?</p><button type="button" data-ok>Comparing row counts before and after</button><button type="button">Reading the code once</button><p class="quiz-why" hidden>Merges and drops often lose rows quietly.</p></div>

</div>

</article>
