+++
title = "Python 13: errors and exceptions"
description = "Catch errors with try and except, raise your own, and check inputs before calculating."
url = "/learn/python/errors-and-exceptions/"
layout = "tool"
tool = "codelesson"
subject = "python"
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

## try and except
```python
def to_number(text):
    try:
        return float(text)
    except ValueError:
        print(f"'{text}' is not a number")
        return None

print(to_number("4.5"))
print(to_number("four"))
```

<p class="out-label">Output</p>

```text
4.5
'four' is not a number
None
```

Catch the **specific** error you expect. A bare `except:` hides real mistakes.

</div>

<div class="tcard">

## raise: refuse bad input
```python
def velocity(Q, area):
    if area <= 0:
        raise ValueError("area must be positive")
    return Q / area

try:
    velocity(5, 0)
except ValueError as e:
    print("Problem:", e)
```

<p class="out-label">Output</p>

```text
Problem: area must be positive
```

A wrong input that is quietly accepted gives a wrong answer that looks right. Stopping is better.

</div>

<div class="tcard">

## finally
```python
try:
    print(10 / 0)
except ZeroDivisionError:
    print("Cannot divide by zero")
finally:
    print("Always runs")
```

<p class="out-label">Output</p>

```text
Cannot divide by zero
Always runs
```

</div>

<div class="tcard">

## Common errors

| Error | Usual cause |
|---|---|
| `NameError` | misspelt or missing name |
| `TypeError` | mixing text and numbers |
| `ValueError` | right type, impossible value |
| `IndexError` | position past the end of a list |
| `KeyError` | missing dictionary key |
| `FileNotFoundError` | wrong path |

</div>

<div class="tcard">

## Try it

<details><summary>Write safe_divide(a, b) that returns None when b is zero.</summary>

```python
def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(6, 3), safe_divide(1, 0))
```

<p class="out-label">Output</p>

```text
2.0 None
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Why avoid a bare <code>except:</code>?</p><button type="button" data-ok>It hides errors you did not expect</button><button type="button">It is slower</button><button type="button">It is not allowed</button><p class="quiz-why" hidden>Name the error you know how to handle.</p></div>

<div class="quiz-q"><p>Which error does <code>int("abc")</code> raise?</p><button type="button">TypeError</button><button type="button" data-ok>ValueError</button><p class="quiz-why" hidden>The type (text) is accepted, the value is not.</p></div>

</div>

</article>
