+++
title = "Think 10: plan and build a small report"
description = "Use the whole method to build a site quantities report, from understanding to tests."
url = "/learn/python/think-capstone/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 42
weight = 42
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Now use everything: understand, break down, plan, build, test.

</div>

<div class="tcard">

## The task
A site has rectangular footings. For each type you know length, width, depth (m) and count. Report concrete volume per type and in total, adding 5 % for waste.

</div>

<div class="tcard">

## 1. Understand
In: a list of footing types. Out: volume per type and total. Hand example: 1.5 × 1.5 × 0.4 × 12 = 10.8 m³, with 5 % = 11.34 m³. Edge cases: zero count allowed; negative sizes refused.

</div>

<div class="tcard">

## 2. Plan

<ol class="flow"><li>Read the list of types</li><li>For each type: check, then volume × count × 1.05</li><li>Add to the total</li><li>Print a table</li></ol>
<p class="flow-cap">The program</p>

</div>

<div class="tcard">

## 3. Build and test
```python
WASTE = 1.05

def volume(f):
    L, B, D, n = f["L"], f["B"], f["D"], f["count"]
    if L <= 0 or B <= 0 or D <= 0 or n < 0:
        raise ValueError(f"bad footing {f['name']}")
    return L * B * D * n * WASTE

def report(footings):
    total = 0.0
    print(f"{'type':<6}{'no.':>5}{'m3':>9}")
    for f in footings:
        v = volume(f)
        total += v
        print(f"{f['name']:<6}{f['count']:>5}{v:>9.2f}")
    print(f"{'total':<11}{total:>9.2f}")
    return total

assert round(volume({"name": "t", "L": 1.5, "B": 1.5, "D": 0.4, "count": 12}), 2) == 11.34

report([
    {"name": "F1", "L": 1.5, "B": 1.5, "D": 0.4, "count": 12},
    {"name": "F2", "L": 2.0, "B": 2.0, "D": 0.5, "count": 4},
])
```

<p class="out-label">Output</p>

```text
type    no.       m3
F1       12    11.34
F2        4     8.40
total          19.74
```

</div>

<div class="tcard">

## 4. Improve
Read the list from a CSV file (lesson 14), add a unit rate and cost, and add tests for bad input. The site's [site quantities calculators](/site-quantities/) do similar work in the browser.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>In which order should you work?</p><button type="button" data-ok>Understand, plan, build, test</button><button type="button">Build, then understand</button><p class="quiz-why" hidden>Planning is cheap; rewriting is not.</p></div>

<div class="quiz-q"><p>The waste factor changes to 3 %. How many lines should change?</p><button type="button" data-ok>One, because it is a named constant</button><button type="button">Every formula</button><p class="quiz-why" hidden>Name your assumptions in one place.</p></div>

</div>

</article>
