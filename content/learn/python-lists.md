+++
title = "Python 8: lists"
description = "Make, read, change, slice and summarise lists, and avoid the two-names-one-list trap."
url = "/learn/python/lists/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 8
weight = 8
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **list** holds many values in order.

</div>

<div class="tcard">

## Basics
```python
q = [12, 15, 9, 22]
print(q[0], q[-1])
print(q[1:3])          # positions 1 and 2
q.append(18)
q[0] = 13
print(q)
print(len(q), sum(q), min(q), max(q), sum(q) / len(q))
print(sorted(q, reverse=True))
```

<p class="out-label">Output</p>

```text
12 22
[15, 9]
[13, 15, 9, 22, 18]
5 77 9 22 15.4
[22, 18, 15, 13, 9]
```

<svg class="em-svg" viewBox="0 0 440 90" role="img" aria-label="A list of four boxes numbered 0 to 3 from the left and -4 to -1 from the right" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M60 25H380V60H60ZM140 25V60M220 25V60M300 25V60"/><g stroke="none" fill="currentColor" font-size="15" text-anchor="middle"><text x="100" y="48">12</text><text x="180" y="48">15</text><text x="260" y="48">9</text><text x="340" y="48">22</text><text x="100" y="17">0</text><text x="180" y="17">1</text><text x="260" y="17">2</text><text x="340" y="17">3</text><text x="100" y="80">-4</text><text x="180" y="80">-3</text><text x="260" y="80">-2</text><text x="340" y="80">-1</text></g></svg>

</div>

<div class="tcard">

## Two names, one list
```python
a = [1, 2, 3]
b = a           # the same list
c = a.copy()    # a new list
a.append(4)
print(b)
print(c)
```

<p class="out-label">Output</p>

```text
[1, 2, 3, 4]
[1, 2, 3]
```

`b = a` does not copy. Use `.copy()` or `a[:]` when you need a separate list.

</div>

<div class="tcard">

## Lists inside lists
```python
grid = [[1, 2, 3],
        [4, 5, 6]]
print(grid[1][2])      # row 1, column 2
```

<p class="out-label">Output</p>

```text
6
```

</div>

<div class="tcard">

## Try it

<details><summary>From [3.2, 4.8, 2.9, 5.1] print the two largest values.</summary>

```python
x = [3.2, 4.8, 2.9, 5.1]
print(sorted(x)[-2:])
```

<p class="out-label">Output</p>

```text
[4.8, 5.1]
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p><code>v = [10, 20, 30]</code>. What is <code>v[-1]</code>?</p><button type="button">10</button><button type="button" data-ok>30</button><button type="button">An error</button><p class="quiz-why" hidden>Negative positions count from the end.</p></div>

<div class="quiz-q"><p>After <code>b = a</code> and <code>a.append(1)</code>, does <code>b</code> change?</p><button type="button" data-ok>Yes</button><button type="button">No</button><p class="quiz-why" hidden>Both names point to the same list.</p></div>

</div>

</article>
