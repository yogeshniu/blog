+++
title = "Data science 3: tables with pandas"
description = "Load a table into a pandas DataFrame, look at it, select rows and columns and add a new column."
url = "/learn/data/tables-with-pandas/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 3
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A pandas **DataFrame** is a table with named columns.

</div>

<div class="tcard">

## Make one and look
```python
import pandas as pd

df = pd.DataFrame({
    "beam": ["B1", "B2", "B3", "B4"],
    "span_m": [4.0, 6.0, 5.0, 3.5],
    "load_kNm": [12, 10, 15, 8],
})
print(df)
print(df.shape)
print(df.dtypes)
```

<p class="out-label">Output</p>

```text
  beam  span_m  load_kNm
0   B1     4.0        12
1   B2     6.0        10
2   B3     5.0        15
3   B4     3.5         8
(4, 3)
beam            str
span_m      float64
load_kNm      int64
dtype: object
```

With a file you would write `df = pd.read_csv("beams.csv")`.

</div>

<div class="tcard">

## Select and calculate
```python
import pandas as pd

df = pd.DataFrame({"beam": ["B1", "B2", "B3", "B4"],
                   "span_m": [4.0, 6.0, 5.0, 3.5],
                   "load_kNm": [12, 10, 15, 8]})
df["moment_kNm"] = df.load_kNm * df.span_m**2 / 8
print(df[df.moment_kNm > 20][["beam", "moment_kNm"]])
print(df.sort_values("moment_kNm", ascending=False).head(2))
```

<p class="out-label">Output</p>

```text
  beam  moment_kNm
0   B1      24.000
1   B2      45.000
2   B3      46.875
  beam  span_m  load_kNm  moment_kNm
2   B3     5.0        15      46.875
1   B2     6.0        10      45.000
```

One line works on the whole column, so no loop is needed.

</div>

<div class="tcard">

## Always look first
`df.head()`, `df.info()` and `df.describe()` are the first three things to run on any new file.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>df[df.span_m &gt; 4]</code> give?</p><button type="button" data-ok>The rows where span is over 4</button><button type="button">The column span_m</button><p class="quiz-why" hidden>The test makes a true/false mask over rows.</p></div>

<div class="quiz-q"><p>What does <code>df.shape</code> tell you?</p><button type="button" data-ok>Number of rows and columns</button><button type="button">The column types</button><p class="quiz-why" hidden>Check it after every load and merge.</p></div>

</div>

</article>
