+++
title = "Python 29: recursion"
description = "Functions that call themselves: base cases, nested data and a flood-fill example."
url = "/learn/python/recursion/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 29
weight = 29
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **recursive** function solves a problem by solving a smaller copy of it.

</div>

<div class="tcard">

## The two parts
A **base case** that stops, and a **step** that moves towards it.

```python
def factorial(n):
    if n <= 1:                    # base case
        return 1
    return n * factorial(n - 1)   # smaller problem

print(factorial(5))
```

<p class="out-label">Output</p>

```text
120
```

<svg class="em-svg" viewBox="0 0 460 190" role="img" aria-label="factorial 3 calls factorial 2, which calls factorial 1; the answers come back up" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 15H200V45H20ZM60 75H240V105H60ZM100 135H280V165H100ZM110 47V72M105 66L110 73L115 66M150 107V132M145 126L150 133L155 126"/><g stroke="none" fill="currentColor" font-size="14"><text x="34" y="35">factorial(3) = 3 × …</text><text x="74" y="95">factorial(2) = 2 × …</text><text x="114" y="155">factorial(1) = 1</text><text x="300" y="155">stops here</text><text x="260" y="95">returns 2</text><text x="220" y="35">returns 6</text></g></svg>

</div>

<div class="tcard">

## Nested data
Recursion suits trees: folders inside folders, parts inside parts.

```python
def total(item):
    if isinstance(item, (int, float)):
        return item
    return sum(total(x) for x in item)

bill = [120, [45, 60], [[10, 5], 30]]
print(total(bill))
```

<p class="out-label">Output</p>

```text
270
```

</div>

<div class="tcard">

## Limit
Python stops very deep recursion (about 1000 levels). For a simple repeat, use a loop.

```python
def forever(n):
    return forever(n + 1)

forever(0)
```

<p class="out-label">Output</p>

```text
RecursionError: maximum recursion depth exceeded
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens without a base case?</p><button type="button" data-ok>The calls never end and Python raises RecursionError</button><button type="button">It returns 0</button><p class="quiz-why" hidden>Every recursion needs a way to stop.</p></div>

<div class="quiz-q"><p>Which problem suits recursion best?</p><button type="button" data-ok>Walking through folders inside folders</button><button type="button">Adding one list of numbers</button><p class="quiz-why" hidden>Nested structures are naturally recursive.</p></div>

</div>

</article>
