+++
title = "Vibe coding 10: Git, your safety net"
description = "Save working states with Git so that any change, by you or an AI, can be undone."
url = "/learn/vibe/git-safety-net/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 10
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

An agent can change many files in seconds. **Git** records states you can return to.

</div>

<div class="tcard">

## The basic commands
```text
git init                       start tracking a folder
git status                     what changed
git diff                       the changes, line by line
git add calc.py test_calc.py   choose what to save
git commit -m "Add volume calculation"
git restore calc.py            throw away unsaved changes to a file
git log --oneline              the history
```

`git restore` cannot bring back what you never committed, so commit whenever something works.

</div>

<div class="tcard">

## Habits
- Commit before asking for a risky change.
- Work on a branch: `git switch -c try-new-idea`.
- Name files when adding them, instead of adding everything, so private files do not slip in.
- List files that must never be saved in `.gitignore` (keys, `.env`, private data).

A secret that was committed stays in the history even after you delete the file. Replace the key.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When should you commit?</p><button type="button" data-ok>Each time something works</button><button type="button">Only when the project is finished</button><p class="quiz-why" hidden>Each commit is a place you can return to.</p></div>

<div class="quiz-q"><p>You committed an API key and then deleted it. Is it safe?</p><button type="button">Yes</button><button type="button" data-ok>No, it remains in history: revoke and replace it</button><p class="quiz-why" hidden>Treat it as leaked.</p></div>

</div>

</article>
