+++
title = "Vibe coding 19: a first project, done well"
description = "Build a small unit converter with an AI using a plan, small steps, your own tests and a final review."
url = "/learn/vibe/a-first-project/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 19
weight = 19
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Choose something small, useful and safe: a length converter.

</div>

<div class="tcard">

## 1. Brief
```text
Write convert.py with to_metres(value, unit) for "mm", "cm", "m", "km",
"ft", "in". Refuse unknown units with ValueError. Standard library only.
Add test_convert.py. First show me your plan.
```

</div>

<div class="tcard">

## 2. Your own answers
1 ft = 0.3048 m exactly and 1 in = 0.0254 m exactly.

</div>

<div class="tcard">

## 3. Check what comes back
It might look like this. Run your checks against it.

```python
FACTORS = {"mm": 0.001, "cm": 0.01, "m": 1.0, "km": 1000.0, "ft": 0.3048, "in": 0.0254}

def to_metres(value, unit):
    if unit not in FACTORS:
        raise ValueError(f"unknown unit: {unit}")
    return value * FACTORS[unit]

assert to_metres(1, "ft") == 0.3048
assert to_metres(2, "km") == 2000
assert abs(to_metres(12, "in") - to_metres(1, "ft")) < 1e-12
try:
    to_metres(1, "yard")
except ValueError as e:
    print(e)
print("checks done")
```

<p class="out-label">Output</p>

```text
unknown unit: yard
checks done
```

</div>

<div class="tcard">

## 4. Review
Read the diff, commit, write three lines in a README: what it does, how to run it, what it does not do.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why choose a small first project?</p><button type="button" data-ok>You can check all of it</button><button type="button">AI cannot do large ones</button><p class="quiz-why" hidden>Learn the habits where mistakes are cheap.</p></div>

<div class="quiz-q"><p>Which check catches a wrong foot factor?</p><button type="button" data-ok>A value you know from a reference</button><button type="button">Checking the file exists</button><p class="quiz-why" hidden>Independent knowledge finds wrong constants.</p></div>

</div>

</article>
