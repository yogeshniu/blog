+++
title = "Vibe coding 8: test what it wrote"
description = "Check AI code against answers you worked out yourself, and try the edges and wrong inputs."
url = "/learn/vibe/testing-ai-code/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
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

AI can write tests too, but a test written from the same misunderstanding as the code will agree with it. **Bring your own answers.**

</div>

<div class="tcard">

## Your own known values
Suppose the AI wrote this for the maximum moment in a simply supported beam with a uniform load.

```python
def max_moment(w, L):
    return w * L**2 / 8

# worked by hand: w = 10 kN/m, L = 4 m  ->  20 kNm
assert max_moment(10, 4) == 20
# doubling the span must give four times the moment
assert max_moment(10, 8) == 4 * max_moment(10, 4)
# no load, no moment
assert max_moment(0, 4) == 0
print("3 checks passed")
```

<p class="out-label">Output</p>

```text
3 checks passed
```

</div>

<div class="tcard">

## Kinds of check
| Check | Example |
|---|---|
| Hand value | from a textbook or your own working |
| Scaling | double the input, predict the output |
| Limit | zero load, very long span |
| Refusal | negative input should raise an error |
| Another method | compare with a trusted calculator |

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why not rely only on tests the AI wrote?</p><button type="button" data-ok>They may share the code's mistake</button><button type="button">They never run</button><p class="quiz-why" hidden>Independence is what makes a check useful.</p></div>

<div class="quiz-q"><p>Span doubles; moment from uniform load becomes…</p><button type="button">2 times</button><button type="button" data-ok>4 times</button><p class="quiz-why" hidden>It grows with the square of the span.</p></div>

</div>

</article>
