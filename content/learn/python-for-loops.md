+++
title = "Python 6: for loops"
description = "Repeat work with for loops and range, keep a running total and build a small table."
url = "/learn/python/for-loops/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A loop repeats lines of code. A `for` loop takes items one by one.

</div>

<div class="tcard">

## range
```python
for hour in range(3):
    print("Hour", hour)

print(list(range(2, 11, 2)))
```

<p class="out-label">Output</p>

```text
Hour 0
Hour 1
Hour 2
[2, 4, 6, 8, 10]
```

`range(2, 11, 2)` starts at 2, stops **before** 11 and steps by 2.

</div>

<div class="tcard">

## A running total
```python
flows = [10, 12, 15, 11]     # m3/s, four hours
volume = 0
for q in flows:
    volume += q * 3600
    print(f"Q = {q:>2}  total volume = {volume:,} m3")
```

<p class="out-label">Output</p>

```text
Q = 10  total volume = 36,000 m3
Q = 12  total volume = 79,200 m3
Q = 15  total volume = 133,200 m3
Q = 11  total volume = 172,800 m3
```

`volume += x` is short for `volume = volume + x`.

</div>

<div class="tcard">

## A table
```python
import math
print(" D (m)  v (m/s)")
for D in [1.0, 1.5, 2.0, 2.5]:
    v = 5 / (math.pi * D**2 / 4)
    print(f"{D:6.1f}  {v:7.2f}")
```

<p class="out-label">Output</p>

```text
 D (m)  v (m/s)
   1.0     6.37
   1.5     2.83
   2.0     1.59
   2.5     1.02
```

</div>

<div class="tcard">

## With positions
```python
for number, unit in enumerate(["U1", "U2"], start=1):
    print(number, unit)
```

<p class="out-label">Output</p>

```text
1 U1
2 U2
```

</div>

<div class="tcard">

## Try it

<details><summary>Add all whole numbers from 1 to 100.</summary>

```python
total = 0
for n in range(1, 101):
    total += n
print(total)
```

<p class="out-label">Output</p>

```text
5050
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What numbers does <code>range(4)</code> give?</p><button type="button">1, 2, 3, 4</button><button type="button" data-ok>0, 1, 2, 3</button><button type="button">0, 1, 2, 3, 4</button><p class="quiz-why" hidden>It starts at 0 and stops before 4.</p></div>

<div class="quiz-q"><p>Where must <code>total = 0</code> be for a running total?</p><button type="button" data-ok>Before the loop</button><button type="button">Inside the loop</button><button type="button">After the loop</button><p class="quiz-why" hidden>Inside the loop it would reset to zero on every pass.</p></div>

</div>

</article>
