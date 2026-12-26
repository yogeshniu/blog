+++
title = "Data science 19: reproducible work"
description = "Keep raw data untouched, fix random seeds, record versions and make your analysis run again from the start."
url = "/learn/data/reproducible-work/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 19
weight = 19
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

If you cannot run it again and get the same answer, you cannot defend it.

</div>

<div class="tcard">

## A simple project
```text
study/
  data/raw/        never edited
  data/clean/      made by code
  clean.py
  analyse.py
  requirements.txt
  README.md        question, sources, how to run
```

</div>

<div class="tcard">

## Fix the randomness
```python
import numpy as np
a = np.random.default_rng(42).normal(size=3)
b = np.random.default_rng(42).normal(size=3)
print(np.round(a, 3))
print((a == b).all())
```

<p class="out-label">Output</p>

```text
[ 0.305 -1.04   0.75 ]
True
```

The same **seed** gives the same random numbers.

</div>

<div class="tcard">

## Record versions
```text
python -m pip freeze > requirements.txt
```

Note the date of the data and which AI tool helped, if any. Keep the project in [Git](/learn/vibe/git-safety-net/), leaving private data out.

</div>

<div class="tcard">

## Notebooks
Jupyter notebooks are good for exploring, but cells can be run out of order. Before trusting one, restart and run everything from the top.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Should you edit the raw data file by hand?</p><button type="button">Yes, to fix errors</button><button type="button" data-ok>No: fix it in code so the change is recorded</button><p class="quiz-why" hidden>The raw file is your evidence.</p></div>

<div class="quiz-q"><p>Why set a random seed?</p><button type="button" data-ok>So the run can be repeated</button><button type="button">To improve accuracy</button><p class="quiz-why" hidden>It does not make the model better.</p></div>

</div>

</article>
