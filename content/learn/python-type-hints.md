+++
title = "Python 25: type hints"
description = "Say what types a function expects, catch mistakes early with a checker and read other people's code faster."
url = "/learn/python/type-hints/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 25
weight = 25
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Type hints** describe what goes in and what comes out. Python does not enforce them; editors and checkers such as mypy or pyright use them.

</div>

<div class="tcard">

## Basic hints
```python
def discharge(velocity: float, area: float) -> float:
    return velocity * area

def mean(values: list[float]) -> float:
    return sum(values) / len(values)

print(discharge(2.0, 3.5))
print(mean([1, 2, 3]))
print(discharge("ab", 2))
```

<p class="out-label">Output</p>

```text
7.0
2.0
abab
```

The last call runs and gives nonsense: hints are not checks. A type checker would have warned you before running.

</div>

<div class="tcard">

## Optional values and dictionaries
```python
def find_n(surface: str, table: dict[str, float]) -> float | None:
    return table.get(surface)

table = {"concrete": 0.013}
for name in ["concrete", "brick"]:
    n = find_n(name, table)
    if n is None:
        print(name, "not in table")
    else:
        print(name, n)
```

<p class="out-label">Output</p>

```text
concrete 0.013
brick not in table
```

`float | None` says: this may give nothing, so handle that case.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Does Python stop a wrong type because of a hint?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>Hints are information. Validate inputs yourself where it matters.</p></div>

<div class="quiz-q"><p>What does <code>float | None</code> mean?</p><button type="button" data-ok>A float or nothing</button><button type="button">A float greater than zero</button><p class="quiz-why" hidden>The caller must handle None.</p></div>

</div>

</article>
