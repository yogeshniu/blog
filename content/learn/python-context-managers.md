+++
title = "Python 26: context managers"
description = "How the with statement cleans up after itself, and how to write your own."
url = "/learn/python/context-managers/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 26
weight = 26
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

`with` runs set-up code, then your block, then clean-up code, **even if an error happens**.

</div>

<div class="tcard">

## You have used one
```python
with open("x.txt", "w") as f:
    f.write("ok")
print(f.closed)
```

<p class="out-label">Output</p>

```text
True
```

</div>

<div class="tcard">

## Writing your own
```python
import time
from contextlib import contextmanager

@contextmanager
def step(name):
    print("start", name)
    try:
        yield
    finally:
        print("end", name)

with step("reading data"):
    print("...working")

try:
    with step("calculation"):
        1 / 0
except ZeroDivisionError:
    print("error reported, clean-up already done")
```

<p class="out-label">Output</p>

```text
start reading data
...working
end reading data
start calculation
end calculation
error reported, clean-up already done
```

The code before `yield` is the set-up; the code in `finally` is the clean-up. Use this for files, database connections, locks and timers.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When does the clean-up of a <code>with</code> block run?</p><button type="button" data-ok>Always, even after an error</button><button type="button">Only when there is no error</button><p class="quiz-why" hidden>That is the reason to use it.</p></div>

<div class="quiz-q"><p>In a <code>@contextmanager</code> function, what marks the place of your block?</p><button type="button" data-ok><code>yield</code></button><button type="button"><code>return</code></button><p class="quiz-why" hidden>Set-up is above it, clean-up below.</p></div>

</div>

</article>
