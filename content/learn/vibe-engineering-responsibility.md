+++
title = "Vibe coding 17: engineering calculations"
description = "A design is signed by an engineer, not by a chatbot. How to use AI-written calculation tools responsibly."
url = "/learn/vibe/engineering-responsibility/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 17
weight = 17
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A program that gives a wrong number with three neat decimals is more dangerous than no program.

</div>

<div class="tcard">

## You remain responsible
If a calculation supports a real structure, a qualified engineer must understand it, check it and take responsibility, whoever or whatever typed the code.

</div>

<div class="tcard">

## A minimum standard for a calculation tool
| Item | Question |
|---|---|
| Source | Which code, book or standard is each formula from? Did you open it? |
| Units | Are they written on every input and output? |
| Range | Where is the formula valid? What happens outside? |
| Check | Does it reproduce a published or hand example? |
| Record | Are inputs, version and date saved with the result? |

</div>

<div class="tcard">

## Empirical formulas need special care
Coefficients differ with unit system and region. AI can mix an imperial coefficient with metric inputs. Manning's equation in SI is V = (1/n) R^(2/3) S^(1/2); the US form multiplies by 1.49.

```python
R, S, n = 1.0, 0.001, 0.015
print(round((1 / n) * R**(2/3) * S**0.5, 2), "m/s  (SI)")
print(round((1.49 / n) * R**(2/3) * S**0.5, 2), "wrong if R is in metres")
```

<p class="out-label">Output</p>

```text
2.11 m/s  (SI)
3.14 wrong if R is in metres
```

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Who is responsible for a design calculated by AI-written code?</p><button type="button" data-ok>The engineer who uses and approves it</button><button type="button">The AI</button><p class="quiz-why" hidden>Responsibility does not transfer to a tool.</p></div>

<div class="quiz-q"><p>How do you confirm a formula the AI gave?</p><button type="button" data-ok>Open the original source</button><button type="button">Ask the AI if it is sure</button><p class="quiz-why" hidden>"Yes, I am sure" is not evidence.</p></div>

</div>

</article>
