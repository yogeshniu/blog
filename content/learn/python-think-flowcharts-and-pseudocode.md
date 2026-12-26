+++
title = "Think 3: flowcharts and pseudocode"
description = "Plan logic in plain words and boxes before turning it into Python."
url = "/learn/python/think-flowcharts-and-pseudocode/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 35
weight = 35
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Pseudocode** is a program written for people. **Flowcharts** show the same thing as boxes and arrows. Use whichever makes the logic clearer to you.

</div>

<div class="tcard">

## The shapes of all programs
Every program is built from three patterns: **sequence**, **choice** and **repeat**.

</div>

<div class="tcard">

## Example: pick a pipe
Choose the smallest standard diameter that keeps velocity at or below 4 m/s.


<ol class="flow"><li>Take flow Q and the sizes, small to large</li><li>Take the next size</li><li class="is-ask">Is velocity ≤ 4 m/s?<small>No: go back and take the next size</small></li><li>Report that size</li></ol>
<p class="flow-cap">Smallest pipe that keeps the velocity limit</p>


In pseudocode:

```text
for each diameter, smallest first
    velocity = Q / area(diameter)
    if velocity <= limit
        answer = diameter
        stop
if none passed, say so
```

In Python:

```python
import math

def pick_diameter(Q, sizes, limit=4.0):
    for D in sorted(sizes):
        v = Q / (math.pi * D**2 / 4)
        if v <= limit:
            return D, round(v, 2)
    return None

sizes = [0.8, 1.0, 1.2, 1.5, 2.0]
print(pick_diameter(3.0, sizes))
print(pick_diameter(30.0, sizes))
```

<p class="out-label">Output</p>

```text
(1.0, 3.82)
None
```

Notice the last line of the pseudocode, "if none passed". Planning is when such cases are found cheaply.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>Which three patterns build all programs?</p><button type="button" data-ok>Sequence, choice, repeat</button><button type="button">Input, output, storage</button><p class="quiz-why" hidden>Lines in order, if, and loops.</p></div>

<div class="quiz-q"><p>Why sort the sizes first?</p><button type="button" data-ok>So the first one that passes is the smallest</button><button type="button">Python requires it</button><p class="quiz-why" hidden>The method depends on the order, so do not assume it.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Write pseudocode to find the largest number in a list without using max.</summary>

largest = first item. For each other item: if item > largest then largest = item. Report largest. Special case: empty list, say there is no answer.

</details>

</div>

</article>
