+++
title = "Python 9: tuples and sets"
description = "Fixed groups of values with tuples, unique items and fast membership tests with sets."
url = "/learn/python/tuples-and-sets/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 9
weight = 9
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Tuples: a fixed group
A tuple looks like a list with round brackets and **cannot be changed**.

```python
point = (27.7, 85.3)      # latitude, longitude
lat, lon = point          # unpacking
print(lat, lon)

def min_max(values):
    return min(values), max(values)

low, high = min_max([4, 9, 2])
print(low, high)

a, b = 1, 2
a, b = b, a               # swap
print(a, b)
```

<p class="out-label">Output</p>

```text
27.7 85.3
2 9
2 1
```

</div>

<div class="tcard">

## Sets: no repeats
```python
rain_days = ["Mon", "Tue", "Mon", "Fri", "Tue"]
print(len(set(rain_days)))
print("Fri" in set(rain_days))

civil = {"survey", "hydraulics", "concrete"}
mech = {"hydraulics", "turbines"}
print(sorted(civil & mech))    # in both
print(sorted(civil | mech))    # in either
print(sorted(civil - mech))    # only civil
```

<p class="out-label">Output</p>

```text
3
True
['hydraulics']
['concrete', 'hydraulics', 'survey', 'turbines']
['concrete', 'survey']
```

</div>

<div class="tcard">

## Which one?

| Need | Use |
|---|---|
| ordered and changeable | list |
| a fixed record | tuple |
| unique items, fast "is it there?" | set |
| look up by name | dictionary (next lesson) |

</div>

<div class="tcard">

## Try it

<details><summary>Count the different soil types in ["clay","sand","clay","gravel","sand"].</summary>

```python
print(len(set(["clay", "sand", "clay", "gravel", "sand"])))
```

<p class="out-label">Output</p>

```text
3
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which can you change after making it?</p><button type="button" data-ok>A list</button><button type="button">A tuple</button><p class="quiz-why" hidden>Tuples are fixed.</p></div>

<div class="quiz-q"><p>What is <code>len({1, 1, 2, 2, 3})</code>?</p><button type="button">5</button><button type="button" data-ok>3</button><p class="quiz-why" hidden>A set keeps one of each.</p></div>

</div>

</article>
