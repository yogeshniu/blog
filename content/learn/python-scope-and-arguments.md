+++
title = "Python 12: scope and arguments"
description = "Local and global names, keyword arguments, any number of arguments and the mutable default trap."
url = "/learn/python/scope-and-arguments/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 12
weight = 12
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Local and global
Names made inside a function live only there.

```python
g = 9.81                 # global

def weight(mass):
    w = mass * g         # w is local; g is read from outside
    return w

print(weight(10))
```

<p class="out-label">Output</p>

```text
98.10000000000001
```

```python
def f():
    secret = 1

f()
print(secret)
```

<p class="out-label">Output</p>

```text
NameError: name 'secret' is not defined
```

Prefer passing values in and returning results over changing global variables.

</div>

<div class="tcard">

## Keyword arguments
```python
def beam_moment(w, L, support="simple"):
    if support == "cantilever":
        return w * L**2 / 2
    return w * L**2 / 8

print(beam_moment(10, 4))
print(beam_moment(L=4, w=10, support="cantilever"))
```

<p class="out-label">Output</p>

```text
20.0
80.0
```

</div>

<div class="tcard">

## Any number of arguments
```python
def total(*loads, **info):
    print(info)
    return sum(loads)

print(total(5, 10, 2.5, member="B1"))
```

<p class="out-label">Output</p>

```text
{'member': 'B1'}
17.5
```

</div>

<div class="tcard">

## The default-list trap
A default value is made **once**, when the function is defined.

```python
def bad(x, items=[]):
    items.append(x)
    return items

def good(x, items=None):
    if items is None:
        items = []
    items.append(x)
    return items

print(bad(1), bad(2))
print(good(1), good(2))
```

<p class="out-label">Output</p>

```text
[1, 2] [1, 2]
[1] [2]
```

</div>

<div class="tcard">

## Try it

<details><summary>Write mean(*values) that returns the average, or 0 when there are none.</summary>

```python
def mean(*values):
    return sum(values) / len(values) if values else 0

print(mean(2, 4, 6), mean())
```

<p class="out-label">Output</p>

```text
4.0 0
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Can code outside a function read a variable made inside it?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>It is local; return it instead.</p></div>

<div class="quiz-q"><p>What is the safe default for a list argument?</p><button type="button"><code>[]</code></button><button type="button" data-ok><code>None</code>, then make the list inside</button><p class="quiz-why" hidden><code>[]</code> is shared between calls.</p></div>

</div>

</article>
