+++
title = "Vibe coding 9: debugging with AI"
description = "Give the exact error and the steps, ask for causes before fixes, and confirm the fix yourself."
url = "/learn/vibe/debugging-with-ai/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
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

## Give evidence, not impressions
| Weak | Useful |
|---|---|
| "It does not work" | "Running `python calc.py data.csv` prints the error below" |
| "The numbers are wrong" | "Row F1 should give 10.8 m³; it gives 10800" |

Include the whole error message, the input that causes it and what you expected.

</div>

<div class="tcard">

## Ask for causes first
"Give three possible causes and how I can tell them apart. Do not change code yet." This avoids a confident patch of the wrong thing.

</div>

<div class="tcard">

## Confirm
- Run the failing case again.
- Run the other tests.
- Add a test so the bug cannot return silently.

A fix that only hides the message (catching the error and doing nothing) is not a fix.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A force is exactly 1000 times too large. A likely cause is…</p><button type="button" data-ok>A unit mix-up such as kN and N</button><button type="button">A slow computer</button><p class="quiz-why" hidden>Say the factor; it is a strong clue.</p></div>

<div class="quiz-q"><p>What makes a bug report useful?</p><button type="button" data-ok>Exact input, expected and actual result</button><button type="button">Strong language</button><p class="quiz-why" hidden>The AI cannot see your screen unless you show it.</p></div>

</div>

</article>
