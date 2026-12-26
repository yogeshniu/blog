+++
title = "Python 22: decorators"
description = "Wrap a function to add timing, checking or caching without changing its code."
url = "/learn/python/decorators/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 22
weight = 22
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **decorator** is a function that takes a function and returns a new one with something added.

</div>

<div class="tcard">

## Making one
```python
from functools import wraps

def check_positive(func):
    @wraps(func)
    def wrapper(*args):
        if any(a <= 0 for a in args):
            raise ValueError("all inputs must be positive")
        return func(*args)
    return wrapper

@check_positive
def velocity(Q, area):
    return Q / area

print(velocity(6, 2))
try:
    velocity(6, -2)
except ValueError as e:
    print("Refused:", e)
```

<p class="out-label">Output</p>

```text
3.0
Refused: all inputs must be positive
```

`@check_positive` above `def velocity` means `velocity = check_positive(velocity)`.

</div>

<div class="tcard">

## A ready-made one: caching
```python
from functools import lru_cache

calls = 0

@lru_cache(maxsize=None)
def fib(n):
    global calls
    calls += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(60), "in", calls, "calls")
```

<p class="out-label">Output</p>

```text
1548008755920 in 61 calls
```

Without the cache this would take billions of calls. Cache only functions that give the same answer for the same input.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does a decorator return?</p><button type="button" data-ok>Usually a new function that wraps the old one</button><button type="button">Nothing</button><p class="quiz-why" hidden>The new function takes the old name.</p></div>

<div class="quiz-q"><p>When is caching wrong?</p><button type="button" data-ok>When the function depends on the time or on changing data</button><button type="button">When the input is a number</button><p class="quiz-why" hidden>A cached answer would be stale.</p></div>

</div>

</article>
