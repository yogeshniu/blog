+++
title = "Think 5: debugging as investigation"
description = "A calm method for finding bugs: reproduce, narrow down, make a guess, test it and keep the fix."
url = "/learn/python/think-debugging/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 37
weight = 37
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A bug is a difference between what you think the program does and what it does. Find where they part.

</div>

<div class="tcard">

## Workflow

<ol class="flow"><li>Reproduce it with the smallest input that fails</li><li>Read the whole error message</li><li>Say what you expected and what happened</li><li class="is-ask">Do you know which line goes wrong?<small>No: print values halfway and search one half</small></li><li>Make one guess and one change</li><li>Run again, then add a test</li></ol>
<p class="flow-cap">The debugging loop</p>

</div>

<div class="tcard">

## A real-looking bug
Mean of the flows, but the answer is too big.

```python
def mean_flow(flows):
    total = 0
    for i in range(1, len(flows)):
        total += flows[i]
    return total / (len(flows) - 1)

print(mean_flow([100, 10, 10, 10]))
```

<p class="out-label">Output</p>

```text
10.0
```

Expected 32.5, got 10. The loop starts at 1, so the first value is missed.

```python
def mean_flow(flows):
    return sum(flows) / len(flows)

print(mean_flow([100, 10, 10, 10]))
assert mean_flow([100, 10, 10, 10]) == 32.5
```

<p class="out-label">Output</p>

```text
32.5
```

</div>

<div class="tcard">

## Good habits
- Change one thing at a time.
- Do not guess twice without looking at values.
- If stuck, explain the code aloud, line by line.
- Check units: many "bugs" are mm typed as m.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>A program gives a force 1000 times too large. What do you check first?</p><button type="button" data-ok>Units of the inputs</button><button type="button">The Python version</button><p class="quiz-why" hidden>Factors of 1000 usually point to units.</p></div>

<div class="quiz-q"><p>Why change one thing at a time?</p><button type="button" data-ok>So you know which change had the effect</button><button type="button">Python allows only one change</button><p class="quiz-why" hidden>Several changes at once hide cause and effect.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>This should print 3 items but prints 2: for i in range(len(x) - 1): print(x[i]). Why?</summary>

range(len(x) - 1) stops one short. Use for item in x: print(item).

</details>

</div>

</article>
