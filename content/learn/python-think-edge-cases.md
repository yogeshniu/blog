+++
title = "Think 8: edge cases and tests first"
description = "Decide what should happen with empty, zero, negative and huge inputs before writing the function."
url = "/learn/python/think-edge-cases/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 40
weight = 40
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Programs rarely fail on the middle case. They fail at the edges.

</div>

<div class="tcard">

## A checklist
- Empty list or empty text
- Zero, negative, very large
- One item only
- Two equal values
- Missing or wrongly typed data
- The exact limit: is 4.0 m/s allowed when the limit is 4.0?

</div>

<div class="tcard">

## Tests first
Write what you expect, **then** write the function.

```python
def check(f):
    assert f([]) is None
    assert f([5]) == 5
    assert f([3, 9, 2]) == 9
    assert f([-4, -1, -7]) == -1
    return "all pass"

def largest_wrong(items):
    best = 0
    for x in items:
        if x > best:
            best = x
    return best

def largest(items):
    if not items:
        return None
    best = items[0]
    for x in items[1:]:
        if x > best:
            best = x
    return best

try:
    check(largest_wrong)
except AssertionError:
    print("first version fails")
print(check(largest))
```

<p class="out-label">Output</p>

```text
first version fails
all pass
```

The first version looks right and passes a casual test, yet fails for an empty list and for all-negative data.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>Starting a "largest" search at 0 fails when…</p><button type="button" data-ok>all values are negative</button><button type="button">the list is long</button><button type="button">values are equal</button><p class="quiz-why" hidden>0 is larger than every one of them.</p></div>

<div class="quiz-q"><p>A limit says "at most 4 m/s". Which test is right?</p><button type="button" data-ok>v &lt;= 4</button><button type="button">v &lt; 4</button><p class="quiz-why" hidden>"At most" includes the limit itself.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>List four edge cases for average(values).</summary>

Empty list; one value; a list containing None or text; very large values.

</details>

</div>

</article>
