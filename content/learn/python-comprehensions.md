+++
title = "Python 15: comprehensions"
description = "Build lists, dictionaries and sets in one readable line, and know when a plain loop is better."
url = "/learn/python/comprehensions/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 15
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **comprehension** builds a new collection from an old one in one line.

</div>

<div class="tcard">

## List comprehension
```python
depths = [0.5, 1.0, 1.5, 2.0]
areas = [3.0 * y for y in depths]
print(areas)

deep = [y for y in depths if y > 0.8]
print(deep)

labels = ["high" if y > 1 else "low" for y in depths]
print(labels)
```

<p class="out-label">Output</p>

```text
[1.5, 3.0, 4.5, 6.0]
[1.0, 1.5, 2.0]
['low', 'low', 'high', 'high']
```

Read it as: *the new item*, **for** each old item, **if** a test passes.

</div>

<div class="tcard">

## Dictionaries and sets
```python
names = ["B1", "B2", "B3"]
spans = [4.0, 5.5, 6.0]
table = {n: L for n, L in zip(names, spans)}
print(table)
print({len(n) for n in names})
```

<p class="out-label">Output</p>

```text
{'B1': 4.0, 'B2': 5.5, 'B3': 6.0}
{2}
```

`zip` walks two lists side by side.

</div>

<div class="tcard">

## When to stop
If the line needs two `for` and two `if`, write a normal loop. Code is read far more often than it is written.

```python
total = sum(q * 3600 for q in [10, 12, 9])
print(total)
```

<p class="out-label">Output</p>

```text
111600
```

Without square brackets it is a **generator**: values are made one at a time, with no list in memory.

</div>

<div class="tcard">

## Try it

<details><summary>From temperatures in °C [0, 25, 100] make the list in °F.</summary>

```python
print([c * 9 / 5 + 32 for c in [0, 25, 100]])
```

<p class="out-label">Output</p>

```text
[32.0, 77.0, 212.0]
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is <code>[x*x for x in range(4)]</code>?</p><button type="button">[1, 4, 9, 16]</button><button type="button" data-ok>[0, 1, 4, 9]</button><button type="button">[0, 2, 4, 6]</button><p class="quiz-why" hidden>range(4) starts at 0.</p></div>

<div class="quiz-q"><p>What does <code>zip</code> do?</p><button type="button" data-ok>Pairs items from two or more collections</button><button type="button">Compresses a file</button><button type="button">Sorts two lists</button><p class="quiz-why" hidden>It stops at the shortest one.</p></div>

</div>

</article>
