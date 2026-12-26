+++
title = "Vibe coding 13: secrets and privacy"
description = "What you paste into an AI leaves your computer. Protect keys, personal data and work that is not yours to share."
url = "/learn/vibe/secrets-and-privacy/"
layout = "tool"
tool = "codelesson"
subject = "vibe"
lesson = true
practice = true
part = 13
weight = 13
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## What leaves your computer
Text and files you give a cloud AI tool are sent to its provider. Check the plan's terms: how long data is kept and whether it is used for training. Workplace and client rules come first.

</div>

<div class="tcard">

## Do not paste
- Passwords, API keys, signing keys
- Names, phone numbers, ID numbers, health or salary data
- Unpublished client reports, designs, coordinates, contracts
- Exam papers or anything under a confidentiality agreement

</div>

<div class="tcard">

## Do this instead
- Use made-up data with the same shape.
- Keep keys in environment variables, never in code:

```python
import os

key = os.environ.get("WEATHER_API_KEY")
if key is None:
    print("No key set: add WEATHER_API_KEY to the environment")
```

<p class="out-label">Output</p>

```text
No key set: add WEATHER_API_KEY to the environment
```

- Keep private folders outside the project an agent can read.
- Turn on secret detection where you host code, for example [GitHub secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>You need help with a script that reads client data. What do you paste?</p><button type="button" data-ok>A small invented sample with the same columns</button><button type="button">The real file</button><p class="quiz-why" hidden>The shape is what matters for the code.</p></div>

<div class="quiz-q"><p>Where does a key belong?</p><button type="button" data-ok>In the environment or a secret store</button><button type="button">In the source code</button><p class="quiz-why" hidden>Code is copied and published.</p></div>

</div>

</article>
