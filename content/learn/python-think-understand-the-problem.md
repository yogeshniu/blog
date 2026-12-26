+++
title = "Think 1: understand the problem first"
description = "Before typing code, write down the inputs, the outputs, the units and one example worked by hand."
url = "/learn/python/think-understand-the-problem/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 33
weight = 33
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Most lost hours come from solving the wrong problem. Spend ten minutes here before writing code.

</div>

<div class="tcard">

## The workflow

<ol class="flow"><li>Read the problem twice</li><li>Write down what goes <b>in</b> and what must come <b>out</b>, with units</li><li class="is-ask">Can you work one example by hand?<small>No: ask, read more, or draw it</small></li><li>List the special cases</li><li>Only now write code</li></ol>
<p class="flow-cap">How a good problem solver starts</p>

</div>

<div class="tcard">

## Example
"Find the volume of concrete for the footings."

| Question | Answer |
|---|---|
| In | length, width, depth of one footing (m), number of footings |
| Out | total volume (m³) |
| Hand example | 1.5 × 1.5 × 0.4 = 0.9 m³; 12 footings = 10.8 m³ |
| Special cases | zero footings; sizes typed in millimetres |

The hand example becomes your first test.

```python
def footing_volume(L, B, D, count):
    return L * B * D * count

assert abs(footing_volume(1.5, 1.5, 0.4, 12) - 10.8) < 1e-9
print("matches the hand calculation")
```

<p class="out-label">Output</p>

```text
matches the hand calculation
```

</div>

<div class="tcard">

## Questions worth asking
- What units? What accuracy is needed?
- What should happen with missing or impossible values?
- Who will use the result, and for what decision?

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>A task says "find the average flow". What is unclear?</p><button type="button" data-ok>Over which period, and what to do with missing days</button><button type="button">Whether to use Python</button><button type="button">The name of the variable</button><p class="quiz-why" hidden>The meaning of "average" depends on the data window and gaps.</p></div>

<div class="quiz-q"><p>Why work an example by hand first?</p><button type="button" data-ok>It shows you understand, and gives a test</button><button type="button">To avoid using a computer</button><p class="quiz-why" hidden>If you cannot solve one case, you cannot describe it to a computer.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Write in, out, a hand example and two special cases for "convert a list of rainfall in inches to millimetres".</summary>

In: list of numbers in inches. Out: list in mm. Hand: 2 in = 50.8 mm. Special cases: empty list; negative value (a data error).

</details>

</div>

</article>
