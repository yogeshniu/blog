+++
title = "Data science 4: cleaning data"
description = "Find missing values, sentinel numbers, mixed units, wrong types and duplicates, and record what you changed."
url = "/learn/data/cleaning-data/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 4
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Real data is untidy. Cleaning decides what the numbers mean, so write down every choice.

</div>

<div class="tcard">

## A messy sample
```python
import pandas as pd
from io import StringIO

text = """station,date,rain_mm
A,2025-07-01,12.5
A,2025-07-02,-999
A,2025-07-02,-999
A,2025-07-03,
B,2025-07-01,0.6 in
B,2025-07-02,18
"""
df = pd.read_csv(StringIO(text))
print(df.dtypes)
print(df.duplicated().sum(), "duplicate row(s)")
```

<p class="out-label">Output</p>

```text
station    str
date       str
rain_mm    str
dtype: object
1 duplicate row(s)
```

`rain_mm` came in as text because of the "0.6 in".

</div>

<div class="tcard">

## Clean it
```python
import pandas as pd
from io import StringIO

text = "station,date,rain_mm\nA,2025-07-01,12.5\nA,2025-07-02,-999\nA,2025-07-02,-999\nA,2025-07-03,\nB,2025-07-01,0.6 in\nB,2025-07-02,18\n"
df = pd.read_csv(StringIO(text)).drop_duplicates()

inches = df.rain_mm.str.endswith(" in", na=False)
values = pd.to_numeric(df.rain_mm.str.replace(" in", ""), errors="coerce")
values[inches] *= 25.4
df["rain_mm"] = values.mask(values == -999)
df["date"] = pd.to_datetime(df.date)

print(df)
print("missing:", df.rain_mm.isna().sum(), " mean:", round(df.rain_mm.mean(), 2))
```

<p class="out-label">Output</p>

```text
  station       date  rain_mm
0       A 2025-07-01    12.50
1       A 2025-07-02      NaN
3       A 2025-07-03      NaN
4       B 2025-07-01    15.24
5       B 2025-07-02    18.00
missing: 2  mean: 15.25
```

`-999` is a common code for "no reading". Left in, it would ruin every average. A blank is **not** zero rain.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A gauge shows -999. It means…</p><button type="button" data-ok>Most likely a missing-value code: check the documentation</button><button type="button">Negative rainfall</button><p class="quiz-why" hidden>Confirm the code; do not guess.</p></div>

<div class="quiz-q"><p>Should blanks be filled with 0?</p><button type="button">Always</button><button type="button" data-ok>Only if you know zero is what happened</button><p class="quiz-why" hidden>Filling changes the answer.</p></div>

</div>

</article>
