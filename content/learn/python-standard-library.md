+++
title = "Python 17: the standard library"
description = "Dates, statistics, paths and collections that come with Python, so you do not have to write them yourself."
url = "/learn/python/standard-library/"
layout = "tool"
tool = "codelesson"
subject = "python"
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

Python comes with many ready modules. Look here before writing your own.

</div>

<div class="tcard">

## Dates
```python
from datetime import date, timedelta

start = date(2026, 1, 1)
print(start + timedelta(days=45))
print((date(2026, 7, 1) - start).days)
print(start.strftime("%d %b %Y"))
```

<p class="out-label">Output</p>

```text
2026-02-15
181
01 Jan 2026
```

</div>

<div class="tcard">

## Statistics
```python
import statistics as st

data = [12.1, 11.8, 12.6, 30.0, 12.0]
print(st.mean(data), st.median(data))
print(round(st.stdev(data), 2))
```

<p class="out-label">Output</p>

```text
15.7 12.1
8.0
```

The one large value pulls the mean up; the median hardly moves. Look at your data before trusting an average.

</div>

<div class="tcard">

## Files and folders with pathlib
```python
from pathlib import Path

folder = Path("results")
folder.mkdir(exist_ok=True)
(folder / "a.txt").write_text("hello")
for p in folder.glob("*.txt"):
    print(p.name, p.suffix, p.read_text())
```

<p class="out-label">Output</p>

```text
a.txt .txt hello
```

</div>

<div class="tcard">

## Counting and grouping
```python
from collections import Counter, defaultdict

print(Counter("mississippi").most_common(2))

by_type = defaultdict(list)
for name, kind in [("B1", "beam"), ("C1", "column"), ("B2", "beam")]:
    by_type[kind].append(name)
print(dict(by_type))
```

<p class="out-label">Output</p>

```text
[('i', 4), ('s', 4)]
{'beam': ['B1', 'B2'], 'column': ['C1']}
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is affected less by one very large value?</p><button type="button">Mean</button><button type="button" data-ok>Median</button><p class="quiz-why" hidden>The median is the middle value.</p></div>

<div class="quiz-q"><p>What does <code>Path("a") / "b.txt"</code> make?</p><button type="button" data-ok>A path inside folder a</button><button type="button">A division error</button><p class="quiz-why" hidden><code>pathlib</code> uses <code>/</code> to join paths on every system.</p></div>

</div>

</article>
