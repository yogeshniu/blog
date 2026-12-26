+++
title = "Python 20: iterators and generators"
description = "Produce values one at a time with yield and process long data without loading it all into memory."
url = "/learn/python/iterators-and-generators/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 20
weight = 20
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## What a for loop does
```python
it = iter([10, 20])
print(next(it))
print(next(it))
```

<p class="out-label">Output</p>

```text
10
20
```

A `for` loop calls `next` until there is nothing left.

</div>

<div class="tcard">

## Generators with yield
```python
def depths(start, stop, step):
    y = start
    while y <= stop + 1e-9:
        yield round(y, 3)
        y += step

for y in depths(0.5, 1.5, 0.25):
    print(y, end=" ")
print()
```

<p class="out-label">Output</p>

```text
0.5 0.75 1.0 1.25 1.5
```

`yield` hands out one value and **pauses** there until the next one is asked for.

</div>

<div class="tcard">

## A pipeline
```python
lines = ["12.5", "", "13.0", "bad", "14.2"]

def numbers(items):
    for t in items:
        try:
            yield float(t)
        except ValueError:
            pass

def running_mean(values):
    total = 0
    for n, v in enumerate(values, 1):
        total += v
        yield total / n

for m in running_mean(numbers(lines)):
    print(round(m, 3))
```

<p class="out-label">Output</p>

```text
12.5
12.75
13.233
```

Each value flows through the whole chain before the next is read, so the same code handles a file of millions of lines.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>How many times can you loop over one generator object?</p><button type="button" data-ok>Once</button><button type="button">Any number of times</button><p class="quiz-why" hidden>When it is used up it is empty; make a new one.</p></div>

<div class="quiz-q"><p>What does <code>yield</code> do?</p><button type="button" data-ok>Gives a value and pauses the function</button><button type="button">Ends the function for good</button><p class="quiz-why" hidden><code>return</code> ends; <code>yield</code> pauses.</p></div>

</div>

</article>
