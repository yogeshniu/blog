+++
title = "Python 23: JSON and structured data"
description = "Save settings and results as JSON, read them back and understand what text formats keep or lose."
url = "/learn/python/json-and-data/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 23
weight = 23
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**JSON** is a text format that many programs and websites use.

</div>

<div class="tcard">

## Saving and loading
```python
import json

project = {
    "name": "Practice canal",
    "width_m": 2.5,
    "slope": 0.001,
    "depths_m": [0.5, 1.0, 1.5],
    "lined": True,
}
with open("project.json", "w", encoding="utf-8") as f:
    json.dump(project, f, indent=2)

with open("project.json", encoding="utf-8") as f:
    again = json.load(f)

print(again == project)
print(json.dumps(again, indent=1))
```

<p class="out-label">Output</p>

```text
True
{
 "name": "Practice canal",
 "width_m": 2.5,
 "slope": 0.001,
 "depths_m": [
  0.5,
  1.0,
  1.5
 ],
 "lined": true
}
```

</div>

<div class="tcard">

## What changes on the way
```python
import json
from datetime import date

print(json.loads(json.dumps({1: (2, 3)})))
try:
    json.dumps({"day": date(2026, 1, 1)})
except TypeError as e:
    print(e)
print(json.dumps({"day": date(2026, 1, 1).isoformat()}))
```

<p class="out-label">Output</p>

```text
{'1': [2, 3]}
Object of type date is not JSON serializable
{"day": "2026-01-01"}
```

Keys become text, tuples become lists, and dates must be converted to text first.

</div>

<div class="tcard">

## Safety
Read data with `json`. Do not use `eval` or load `pickle` files from someone else: they can run code on your computer.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens to a tuple saved in JSON?</p><button type="button" data-ok>It comes back as a list</button><button type="button">It stays a tuple</button><p class="quiz-why" hidden>JSON has only lists.</p></div>

<div class="quiz-q"><p>Is it safe to open a stranger's pickle file?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>Loading pickle can run any code.</p></div>

</div>

</article>
