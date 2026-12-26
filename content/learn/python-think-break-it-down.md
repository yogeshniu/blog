+++
title = "Think 2: break a problem into steps"
description = "Split a large task into small functions you can write and check one at a time."
url = "/learn/python/think-break-it-down/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 34
weight = 34
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A problem too big to hold in your head is a list of small problems.

</div>

<div class="tcard">

## Workflow

<ol class="flow"><li>State the goal in one sentence</li><li>Split it into 3 to 5 steps</li><li class="is-ask">Is each step small enough to write now?<small>No: split that step again</small></li><li>Write and test one step at a time</li><li>Join them</li></ol>
<p class="flow-cap">Top-down design</p>

</div>

<div class="tcard">

## Example
Goal: *from daily flows in a text file, report the mean and the number of days above a limit.*

<svg class="em-svg" viewBox="0 0 480 170" role="img" aria-label="Tree: report splits into read, clean, calculate and print" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M180 15H300V50H180ZM240 50V75M60 75H420M60 75V100M180 75V100M300 75V100M420 75V100M15 100H105V140H15ZM135 100H225V140H135ZM255 100H345V140H255ZM375 100H465V140H375Z"/><g stroke="none" fill="currentColor" font-size="14" text-anchor="middle"><text x="240" y="38">report</text><text x="60" y="125">read</text><text x="180" y="125">clean</text><text x="300" y="125">calculate</text><text x="420" y="125">print</text></g></svg>

```python
def read(text):
    return text.split()

def clean(items):
    out = []
    for t in items:
        try:
            out.append(float(t))
        except ValueError:
            pass
    return out

def calculate(flows, limit):
    return sum(flows) / len(flows), sum(1 for q in flows if q > limit)

def report(mean, above):
    print(f"mean {mean:.2f} m3/s, {above} days above the limit")

data = "12 14.5 x 22 9 31"
report(*calculate(clean(read(data)), limit=20))
```

<p class="out-label">Output</p>

```text
mean 17.70 m3/s, 2 days above the limit
```

Each function can be tried alone. When the answer is wrong, you know where to look.

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>A step is "process the data". What is the problem?</p><button type="button" data-ok>It is too vague to code; split it</button><button type="button">It is too small</button><p class="quiz-why" hidden>You should be able to say what goes in and comes out of each step.</p></div>

<div class="quiz-q"><p>What is the main gain of small functions?</p><button type="button" data-ok>Each can be tested and fixed alone</button><button type="button">The program runs faster</button><p class="quiz-why" hidden>Speed hardly changes; clarity does.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Break "make a bill of quantities for three items" into steps and name a function for each.</summary>

read_items(), check_items(), amount(item) = quantity × rate, total(amounts), print_table().

</details>

</div>

</article>
