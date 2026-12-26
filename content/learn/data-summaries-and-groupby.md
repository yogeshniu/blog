+++
title = "Data science 5: summaries and groupby"
description = "Describe data with centre and spread, and compare groups with groupby and pivot tables."
url = "/learn/data/summaries-and-groupby/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 5
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Centre and spread
```python
import pandas as pd

s = pd.Series([28, 30, 29, 31, 27, 30, 45])
print("mean", round(s.mean(), 2), "median", s.median())
print("std", round(s.std(), 2), "IQR", s.quantile(.75) - s.quantile(.25))
```

<p class="out-label">Output</p>

```text
mean 31.43 median 30.0
std 6.13 IQR 2.0
```

The mean is pulled up by 45; the median is not. Report both, with how many values there are.

</div>

<div class="tcard">

## Groups
```python
import pandas as pd

df = pd.DataFrame({
    "plant": ["P", "P", "P", "Q", "Q", "Q"],
    "shift": ["day", "night", "day", "day", "night", "night"],
    "strength": [31.2, 29.5, 30.8, 27.9, 26.4, 28.1],
})
print(df.groupby("plant").strength.agg(["count", "mean", "min"]).round(2))
print(df.pivot_table(index="plant", columns="shift", values="strength").round(2))
```

<p class="out-label">Output</p>

```text
       count   mean   min
plant                    
P          3  30.50  29.5
Q          3  27.47  26.4
shift   day  night
plant             
P      31.0  29.50
Q      27.9  27.25
```

</div>

<div class="tcard">

## A warning about groups
A difference between two small groups can easily be chance. Look at the counts and the spread before drawing a conclusion.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is safer with one extreme value?</p><button type="button" data-ok>Median</button><button type="button">Mean</button><p class="quiz-why" hidden>The median is the middle value.</p></div>

<div class="quiz-q"><p>Why report the count with a mean?</p><button type="button" data-ok>A mean of 3 values is far less certain than one of 300</button><button type="button">It is only decoration</button><p class="quiz-why" hidden>Sample size is part of the result.</p></div>

</div>

</article>
