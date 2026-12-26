+++
title = "Python 30: doing things at once"
description = "Threads, processes and asyncio: which to use for waiting work and which for heavy calculation."
url = "/learn/python/concurrency/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 30
weight = 30
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Two kinds of slow
- **Waiting** (network, disk): threads or `asyncio` help.
- **Calculating** (processor busy): use separate processes, or faster methods such as NumPy.

</div>

<div class="tcard">

## Threads for waiting
```python
import time
from concurrent.futures import ThreadPoolExecutor

def fetch(station):
    time.sleep(0.3)              # pretend to wait for a server
    return f"{station} ok"

start = time.perf_counter()
with ThreadPoolExecutor(max_workers=4) as pool:
    results = list(pool.map(fetch, ["A", "B", "C", "D"]))
print(results)
print("under 1 second:", time.perf_counter() - start < 1)
```

<p class="out-label">Output</p>

```text
['A ok', 'B ok', 'C ok', 'D ok']
under 1 second: True
```

Four waits of 0.3 s overlap instead of adding up.

</div>

<div class="tcard">

## asyncio
```python
import asyncio

async def job(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    done = await asyncio.gather(job("slow", 0.2), job("fast", 0.1))
    print(done)

asyncio.run(main())
```

<p class="out-label">Output</p>

```text
['slow', 'fast']
```

`gather` returns results in the order you asked, not the order they finished.

</div>

<div class="tcard">

## A warning
When two threads change the same value, results can be wrong. Give each task its own data and combine at the end.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>For heavy number work, which usually helps more?</p><button type="button">asyncio</button><button type="button" data-ok>Processes or NumPy</button><p class="quiz-why" hidden>asyncio only helps while waiting.</p></div>

<div class="quiz-q"><p>In what order does <code>gather</code> return results?</p><button type="button" data-ok>The order the jobs were given</button><button type="button">The order they finish</button><p class="quiz-why" hidden>This keeps results matched to inputs.</p></div>

</div>

</article>
