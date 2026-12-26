+++
title = "Python 21: sorting and functions as values"
description = "Pass functions to other functions, sort by any rule with key and use short lambda functions."
url = "/learn/python/functions-as-values/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 21
weight = 21
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

In Python a function is a value: you can store it and pass it on.

</div>

<div class="tcard">

## Passing a function
```python
def apply(values, rule):
    return [rule(v) for v in values]

def to_feet(m):
    return round(m * 3.28084, 2)

print(apply([1, 2, 5], to_feet))
```

<p class="out-label">Output</p>

```text
[3.28, 6.56, 16.4]
```

</div>

<div class="tcard">

## Sorting with a key
```python
beams = [("B1", 4.0, 12), ("B2", 6.0, 8), ("B3", 5.0, 15)]   # name, span, load

def moment(b):
    return b[2] * b[1]**2 / 8

for name, L, w in sorted(beams, key=moment, reverse=True):
    print(name, moment((name, L, w)))

print(max(beams, key=lambda b: b[1]))
```

<p class="out-label">Output</p>

```text
B3 46.875
B2 36.0
B1 24.0
('B2', 6.0, 8)
```

`lambda b: b[1]` is a tiny unnamed function: take `b`, give `b[1]`.

</div>

<div class="tcard">

## Choosing a formula by name
```python
import math

areas = {
    "square": lambda a: a * a,
    "circle": lambda a: math.pi * a * a / 4,
}
print(areas["square"](2))
print(round(areas["circle"](2), 4))
```

<p class="out-label">Output</p>

```text
4
3.1416
```

A dictionary of functions often replaces a long `if` chain.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is the difference between <code>f</code> and <code>f()</code>?</p><button type="button" data-ok><code>f</code> is the function itself; <code>f()</code> runs it</button><button type="button">None</button><p class="quiz-why" hidden>You pass <code>f</code>, without brackets, as a key.</p></div>

<div class="quiz-q"><p>What does <code>sorted(words, key=len)</code> sort by?</p><button type="button" data-ok>Length</button><button type="button">Alphabet</button><p class="quiz-why" hidden>The key function is applied to each item and the results are compared.</p></div>

</div>

</article>
