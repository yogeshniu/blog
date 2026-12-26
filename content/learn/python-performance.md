+++
title = "Python 28: speed and big-O"
description = "Measure before optimising, choose the right data structure and understand how running time grows."
url = "/learn/python/performance/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 28
weight = 28
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Measure first
```python
import timeit

setup = "data = list(range(100000)); s = set(data)"
t_list = timeit.timeit("99999 in data", setup, number=200)
t_set = timeit.timeit("99999 in s", setup, number=200)
print("set faster than list:", t_set < t_list)
```

<p class="out-label">Output</p>

```text
set faster than list: True
```

A list is searched item by item; a set jumps almost straight to the answer.

</div>

<div class="tcard">

## How time grows
| Name | Doubling the data makes the time… | Example |
|---|---|---|
| O(1) | stay the same | dictionary lookup |
| O(log n) | grow by one step | binary search |
| O(n) | double | one loop |
| O(n log n) | a bit more than double | sorting |
| O(n²) | four times | loop inside a loop |

```python
def pairs_slow(n):
    steps = 0
    for i in range(n):
        for j in range(n):
            steps += 1
    return steps

print(pairs_slow(100), pairs_slow(200))
```

<p class="out-label">Output</p>

```text
10000 40000
```

</div>

<div class="tcard">

## Practical order of work
1. Make it correct, with tests.
2. If it is too slow, profile: `python -m cProfile -s cumtime script.py`.
3. Improve the slowest part: a better method first, then NumPy.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Data size doubles in an O(n²) program. The time becomes about…</p><button type="button">2 times</button><button type="button" data-ok>4 times</button><button type="button">8 times</button><p class="quiz-why" hidden>The work grows with the square.</p></div>

<div class="quiz-q"><p>What should you do before optimising?</p><button type="button" data-ok>Measure where the time goes</button><button type="button">Rewrite everything</button><p class="quiz-why" hidden>Guesses about speed are often wrong.</p></div>

</div>

</article>
