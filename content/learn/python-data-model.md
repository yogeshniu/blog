+++
title = "Python 27: special methods"
description = "Make your own classes work with len, +, ==, sorting and for loops using special methods."
url = "/learn/python/data-model/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 27
weight = 27
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Methods with double underscores let your objects behave like built-in ones.

</div>

<div class="tcard">

## Printing, adding, comparing
```python
class Load:
    def __init__(self, dead, live):
        self.dead, self.live = dead, live

    def __repr__(self):
        return f"Load(dead={self.dead}, live={self.live})"

    def __add__(self, other):
        return Load(self.dead + other.dead, self.live + other.live)

    def __eq__(self, other):
        return (self.dead, self.live) == (other.dead, other.live)

    def __lt__(self, other):
        return self.dead + self.live < other.dead + other.live

a, b = Load(5, 3), Load(2, 4)
print(a + b)
print(a == Load(5, 3))
print(sorted([a, b]))
```

<p class="out-label">Output</p>

```text
Load(dead=7, live=7)
True
[Load(dead=2, live=4), Load(dead=5, live=3)]
```

</div>

<div class="tcard">

## Behaving like a collection
```python
class Readings:
    def __init__(self, values):
        self._values = list(values)

    def __len__(self):
        return len(self._values)

    def __getitem__(self, i):
        return self._values[i]

r = Readings([4, 8, 6])
print(len(r), r[1], max(r))
for v in r:
    print(v, end=" ")
print()
```

<p class="out-label">Output</p>

```text
3 8 8
4 8 6
```

With `__len__` and `__getitem__`, loops, `max` and slicing work.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which method does <code>a + b</code> call?</p><button type="button" data-ok><code>__add__</code></button><button type="button"><code>__sum__</code></button><p class="quiz-why" hidden>Each operator has its own special method.</p></div>

<div class="quiz-q"><p>What is <code>__repr__</code> for?</p><button type="button" data-ok>A clear text form of the object, mainly for the programmer</button><button type="button">Saving to a file</button><p class="quiz-why" hidden>It is what you see in lists and the interactive prompt.</p></div>

</div>

</article>
