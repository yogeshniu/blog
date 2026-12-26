+++
title = "Python 18: classes and objects"
description = "Group data and the functions that use it into classes, with attributes, methods and properties."
url = "/learn/python/classes/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 18
weight = 18
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **class** is a design for objects that hold data and know what to do with it.

</div>

<div class="tcard">

## A first class
```python
class Rectangle:
    def __init__(self, b, d):
        self.b = b
        self.d = d

    def area(self):
        return self.b * self.d

    def second_moment(self):
        return self.b * self.d**3 / 12

beam = Rectangle(230, 450)     # mm
print(beam.area(), "mm2")
print(f"{beam.second_moment():.3e} mm4")
```

<p class="out-label">Output</p>

```text
103500 mm2
1.747e+09 mm4
```

`__init__` runs when the object is made. `self` is the object itself. Each object keeps its own values.

</div>

<div class="tcard">

## Properties: a calculated value
```python
import math

class Pipe:
    def __init__(self, diameter):
        self.diameter = diameter

    @property
    def area(self):
        return math.pi * self.diameter**2 / 4

    def velocity(self, Q):
        return Q / self.area

p = Pipe(2.0)
print(round(p.area, 3), round(p.velocity(6), 2))
p.diameter = 1.5
print(round(p.velocity(6), 2))
```

<p class="out-label">Output</p>

```text
3.142 1.91
3.4
```

Because `area` is calculated when asked, it can never be out of date.

</div>

<div class="tcard">

## When to use a class
Use one when several values always travel together and have their own actions. For a single calculation, a function is enough.

</div>

<div class="tcard">

## Try it

<details><summary>Make a class Tank with length, width and depth and a volume method.</summary>

```python
class Tank:
    def __init__(self, length, width, depth):
        self.length, self.width, self.depth = length, width, depth

    def volume(self):
        return self.length * self.width * self.depth

print(Tank(4, 2, 1.5).volume())
```

<p class="out-label">Output</p>

```text
12.0
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is <code>self</code>?</p><button type="button" data-ok>The object the method was called on</button><button type="button">The class name</button><button type="button">A keyword you may not rename</button><p class="quiz-why" hidden>It is only a convention, but everyone follows it.</p></div>

<div class="quiz-q"><p>What does <code>@property</code> let you do?</p><button type="button" data-ok>Read a method like an attribute</button><button type="button">Hide the class</button><p class="quiz-why" hidden><code>p.area</code> instead of <code>p.area()</code>.</p></div>

</div>

</article>
