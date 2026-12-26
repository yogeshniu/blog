+++
title = "Think 4: trace a program by hand"
description = "Follow variables line by line in a table, the fastest way to understand a loop and find a mistake."
url = "/learn/python/think-trace-by-hand/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 36
weight = 36
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Tracing** means acting as the computer: run one line at a time and write down every value.

</div>

<div class="tcard">

## Example
```python
total, count = 0, 0
for q in [8, 3, 10]:
    if q > 5:
        total += q
        count += 1
print(total / count)
```

<p class="out-label">Output</p>

```text
9.0
```

| Step | q | q > 5 | total | count |
|---|---|---|---|---|
| start | – | – | 0 | 0 |
| 1 | 8 | yes | 8 | 1 |
| 2 | 3 | no | 8 | 1 |
| 3 | 10 | yes | 18 | 2 |

Result 18 / 2 = 9.0.

The table also shows a hidden problem: if no value is above 5, `count` stays 0 and the last line divides by zero.

</div>

<div class="tcard">

## Let Python print the trace
```python
x = 100
step = 0
while x > 10:
    x = x // 3
    step += 1
    print(f"step {step}: x = {x}")
```

<p class="out-label">Output</p>

```text
step 1: x = 33
step 2: x = 11
step 3: x = 3
```

</div>

<div class="tcard">

## Quiz
<div class="quiz-q"><p>What does this leave in <code>s</code>: <code>s = 0</code> then <code>for i in range(1, 4): s = s + i*i</code>?</p><button type="button">6</button><button type="button" data-ok>14</button><button type="button">30</button><p class="quiz-why" hidden>1 + 4 + 9 = 14.</p></div>

<div class="quiz-q"><p>What is the output of <code>n = 5</code> then <code>while n &gt; 1: n -= 2</code> then <code>print(n)</code>?</p><button type="button">0</button><button type="button" data-ok>1</button><button type="button">-1</button><p class="quiz-why" hidden>5 → 3 → 1, and 1 &gt; 1 is false.</p></div>

</div>

<div class="tcard">

## Your turn

<details><summary>Trace a = 1, b = 1, repeated 4 times: a, b = b, a + b. What are a and b at the end?</summary>

(1,1) → (1,2) → (2,3) → (3,5) → (5,8). So a = 5, b = 8.

</details>

</div>

</article>
