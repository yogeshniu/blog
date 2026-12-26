+++
title = "Vibe coding 7: read what changed"
description = "How to review AI code even if you are not an expert: diffs, warning signs and questions to ask."
url = "/learn/vibe/reading-the-diff/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 7
weight = 7
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **diff** shows removed lines with `-` and added lines with `+`.

```text
-    if area <= 0:
-        raise ValueError("area must be positive")
+    if area == 0:
+        return 0
     return flow / area
```

This change looks small and is harmful: a negative area is now accepted, and a zero area silently gives a velocity of 0.

</div>

<div class="tcard">

## Warning signs
- A check or test was **removed or weakened** to make something pass
- Errors are caught and ignored (`except: pass`)
- Expected values in tests changed to match the output
- New packages you did not ask for
- Files changed that the request did not mention
- Passwords, keys or personal data written into the code

</div>

<div class="tcard">

## Ask questions
"Why did you remove this check?" "Which lines handle an empty file?" "What did you not test?" If you cannot follow the answer, you do not yet understand the code. Python lessons start [here](/learn/python/first-program/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A test was changed so that it now passes. What do you do?</p><button type="button" data-ok>Ask why, and check the expected value yourself</button><button type="button">Celebrate</button><p class="quiz-why" hidden>Changing the answer key is not fixing the program.</p></div>

<div class="quiz-q"><p>What does a line starting with <code>-</code> in a diff mean?</p><button type="button" data-ok>It was removed</button><button type="button">It is a comment</button><p class="quiz-why" hidden>Read removals as carefully as additions.</p></div>

</div>

</article>
