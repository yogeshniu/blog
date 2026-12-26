+++
title = "Vibe coding 5: writing a good request"
description = "Say what you want, give the facts, set limits and ask for a check: the anatomy of a clear request to an AI."
url = "/learn/vibe/writing-a-good-brief/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 5
weight = 5
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The quality of the result follows the quality of the request.

</div>

<div class="tcard">

## The parts of a good request
| Part | Example |
|---|---|
| Goal | "A script that totals concrete volume from a CSV of footings." |
| Facts | "Columns: name, L, B, D in metres, count." |
| Limits | "Python standard library only. Do not change other files." |
| Example | "1.5 × 1.5 × 0.4 × 12 = 10.8 m³." |
| Done means | "Include a test for that example and one for a negative size." |

</div>

<div class="tcard">

## Weak and strong
```text
Weak:   make a concrete calculator

Strong: Write calc.py with a function volume(L, B, D, count) in metres
        returning cubic metres. Refuse zero or negative sizes with
        ValueError. Add test_calc.py with unittest, including
        volume(1.5, 1.5, 0.4, 12) == 10.8 (to 6 decimals).
        Standard library only.
```

</div>

<div class="tcard">

## Ask before building
For anything bigger than a few lines, ask for a **plan first**: "List the files you will create and what each does. Ask me about anything unclear. Do not write code yet."

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why give a worked example?</p><button type="button" data-ok>It removes ambiguity and gives a test</button><button type="button">It makes the reply shorter</button><p class="quiz-why" hidden>One number settles questions a paragraph cannot.</p></div>

<div class="quiz-q"><p>What should you do before a large change?</p><button type="button" data-ok>Ask for a plan and read it</button><button type="button">Let it run and hope</button><p class="quiz-why" hidden>A wrong plan is cheap to fix; wrong code is not.</p></div>

</div>

</article>
