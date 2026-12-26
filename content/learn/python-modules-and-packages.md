+++
title = "Python 16: modules and packages"
description = "Split code into files, import it, and install packages in a virtual environment with pip."
url = "/learn/python/modules-and-packages/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 16
weight = 16
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Your own module
Any `.py` file is a module. Here we write one and then import it.

```python
from pathlib import Path

Path("hydro_basics.py").write_text('''
G = 9.81

def power_mw(Q, H, eta=0.85):
    return 1000 * G * Q * H * eta / 1e6

if __name__ == "__main__":
    print("run directly")
''')

import hydro_basics
print(hydro_basics.G)
print(round(hydro_basics.power_mw(10, 50), 3))
```

<p class="out-label">Output</p>

```text
9.81
4.169
```

The `if __name__ == "__main__":` part runs only when you run that file yourself, not when you import it.

</div>

<div class="tcard">

## Ways to import
```python
import math
import statistics as st
from datetime import date

print(math.pi)
print(st.median([3, 9, 1]))
print(date(2026, 1, 15).strftime("%A"))
```

<p class="out-label">Output</p>

```text
3.141592653589793
3
Thursday
```

</div>

<div class="tcard">

## Packages and virtual environments
A **package** is code someone else published. Keep each project's packages separate:

```text
python -m venv .venv
.venv\Scripts\activate        (Windows)
source .venv/bin/activate     (Linux, macOS)
python -m pip install numpy matplotlib
python -m pip freeze > requirements.txt
```

Install only packages you have checked: the right spelling, a real project page and recent releases. Fake packages with look-alike names exist.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When does code under <code>if __name__ == "__main__":</code> run?</p><button type="button" data-ok>Only when that file is run directly</button><button type="button">Whenever it is imported</button><p class="quiz-why" hidden>It lets a file be both a program and a module.</p></div>

<div class="quiz-q"><p>Why use a virtual environment?</p><button type="button" data-ok>Each project gets its own package versions</button><button type="button">It makes Python faster</button><p class="quiz-why" hidden>Projects then do not break each other.</p></div>

</div>

</article>
