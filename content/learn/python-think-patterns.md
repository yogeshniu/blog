+++
title = "Think 6: five patterns you reuse"
description = "Count, sum, filter, find the best and convert: the loop patterns behind most small programs."
url = "/learn/python/think-patterns/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 38
weight = 38
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Experienced programmers do not invent each loop. They recognise the pattern.

</div>

<div class="tcard">

## The five
```python
values = [12, 7, 25, 3, 18]

# 1 accumulate
total = 0
for v in values:
    total += v

# 2 count
big = 0
for v in values:
    if v > 10:
        big += 1

# 3 filter
kept = [v for v in values if v > 10]

# 4 best so far
best = values[0]
for v in values[1:]:
    if v > best:
        best = v

# 5 transform
doubled = [v * 2 for v in values]

print(total, big, kept, best, doubled)
```

<p class="out-label">Output</p>

```text
65 3 [12, 25, 18] 25 [24, 14, 50, 6, 36]
```

</div>

<div class="tcard">

## A sixth: moving window
Smoothing noisy readings with a 3-point average.

```python
readings = [10, 12, 30, 13, 11, 12]
smooth = [round(sum(readings[i:i+3]) / 3, 2) for i in range(len(readings) - 2)]
print(smooth)
```

<p class="out-label">Output</p>

```text
[17.33, 18.33, 18.0, 12.0]
```

</div>

<div class="tcard">

## Choose the pattern

<ol class="flow"><li class="is-ask">One answer from many values?<small>Yes: accumulate, count or best</small></li><li class="is-ask">A shorter list of the same things?<small>Yes: filter</small></li><li class="is-ask">A list of the same length, changed?<small>Yes: transform</small></li><li class="is-ask">Something about neighbours?<small>Yes: moving window</small></li></ol>
<p class="flow-cap">Questions that lead to a pattern</p>

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>"Which column carries the largest load?" is which pattern?</p><button type="button" data-ok>Best so far</button><button type="button">Filter</button><button type="button">Transform</button><p class="quiz-why" hidden>One winner from many.</p></div>

<div class="quiz-q"><p>A 3-point window over 10 readings gives how many averages?</p><button type="button">10</button><button type="button" data-ok>8</button><button type="button">7</button><p class="quiz-why" hidden>Starts at positions 0 to 7.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Count how many days had rain above 50 mm in [5, 60, 0, 72, 49].</summary>

There are two: 60 and 72. In code: sum(1 for r in rain if r > 50).

</details>

</div>

</article>
