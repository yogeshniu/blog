+++
title = "Python 7: while loops"
description = "Repeat until a condition changes, stop with break, avoid endless loops and solve a design value by trial."
url = "/learn/python/while-loops/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 7
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A `while` loop repeats **as long as** a test is true. Use it when you do not know in advance how many passes you need.

</div>

<div class="tcard">

## Counting down
```python
n = 3
while n > 0:
    print(n)
    n -= 1
print("Go")
```

<p class="out-label">Output</p>

```text
3
2
1
Go
```

If nothing inside changes the test, the loop never ends. Press Ctrl+C to stop such a program.

</div>

<div class="tcard">

## Solving by trial: normal depth
Manning's equation gives flow from depth. To find depth from flow, try depths until the flow matches. **Bisection** halves the range each time.

```python
def manning_q(y, b=3.0, n=0.015, S=0.001):
    A = b * y
    R = A / (b + 2 * y)
    return A * R ** (2/3) * S ** 0.5 / n

target = 8.0            # m3/s
low, high = 0.01, 10.0
while high - low > 0.0001:
    mid = (low + high) / 2
    if manning_q(mid) < target:
        low = mid
    else:
        high = mid
print(f"Normal depth = {mid:.3f} m, check Q = {manning_q(mid):.2f}")
```

<p class="out-label">Output</p>

```text
Normal depth = 1.524 m, check Q = 8.00
```

(Functions, the `def` lines, are explained in lesson 11.)

</div>

<div class="tcard">

## break and continue
```python
readings = [5, -1, 7, 999, 3]
for r in readings:
    if r < 0:
        continue      # skip this one
    if r == 999:
        break         # stop the loop
    print(r)
```

<p class="out-label">Output</p>

```text
5
7
```

</div>

<div class="tcard">

## Try it

<details><summary>How many years for 1000 rupees at 10 % a year to double?</summary>

```python
money, years = 1000.0, 0
while money < 2000:
    money *= 1.10
    years += 1
print(years)
```

<p class="out-label">Output</p>

```text
8
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When is a <code>while</code> loop better than a <code>for</code> loop?</p><button type="button" data-ok>When the number of passes is not known in advance</button><button type="button">When you have a list</button><button type="button">Always</button><p class="quiz-why" hidden><code>for</code> suits a known set of items; <code>while</code> suits "until it is close enough".</p></div>

<div class="quiz-q"><p>What does <code>break</code> do?</p><button type="button">Skips to the next pass</button><button type="button" data-ok>Leaves the loop</button><button type="button">Ends the program</button><p class="quiz-why" hidden><code>continue</code> skips to the next pass; <code>break</code> leaves.</p></div>

</div>

</article>
