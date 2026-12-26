+++
title = "Vibe coding 6: work in small steps"
description = "The loop that keeps you in control: one small change, run it, read it, save it."
url = "/learn/vibe/small-steps/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 6
weight = 6
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Big requests give big, tangled answers. Small ones can be checked.

</div>

<div class="tcard">

## The loop

<ol class="flow"><li>Ask for one small change</li><li>Read what changed</li><li>Run it and the tests</li><li class="is-ask">Does it behave as you expected?<small>No: undo, or say exactly what you saw</small></li><li>Save a commit</li></ol>
<p class="flow-cap">One step at a time</p>

</div>

<div class="tcard">

## How small is small?
Small enough that you can say in one sentence what it does and check it in a few minutes.

| Too big | Better |
|---|---|
| "Build my whole site" | "Make a page listing the footings from this file" |
| "Fix the app" | "The total is 10.8 but the screen shows 108. Find why." |

</div>

<div class="tcard">

## When it goes in circles
If the same bug comes back twice, stop. Start a fresh conversation with the facts: what you expected, what happened, the exact error. Or solve that piece yourself.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is the best unit of work?</p><button type="button" data-ok>One change you can check</button><button type="button">The whole project</button><p class="quiz-why" hidden>You can undo a small step without losing the rest.</p></div>

<div class="quiz-q"><p>The AI keeps repeating a failed fix. What now?</p><button type="button" data-ok>Restart with the exact facts, or investigate yourself</button><button type="button">Ask the same again, louder</button><p class="quiz-why" hidden>New information helps; repetition does not.</p></div>

</div>

</article>
