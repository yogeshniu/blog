+++
title = "Python 19: inheritance and dataclasses"
description = "Reuse classes through inheritance or composition and write data classes with almost no code."
url = "/learn/python/inheritance-and-dataclasses/"
layout = "tool"
tool = "codelesson"
subject = "python"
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

## Inheritance: a kind of
```python
import math

class Section:
    def __init__(self, name):
        self.name = name

    def describe(self):
        return f"{self.name}: area {self.area():.0f} mm2"

class Rect(Section):
    def __init__(self, b, d):
        super().__init__("Rectangle")
        self.b, self.d = b, d

    def area(self):
        return self.b * self.d

class Circle(Section):
    def __init__(self, dia):
        super().__init__("Circle")
        self.dia = dia

    def area(self):
        return math.pi * self.dia**2 / 4

for s in [Rect(200, 400), Circle(300)]:
    print(s.describe())
```

<p class="out-label">Output</p>

```text
Rectangle: area 80000 mm2
Circle: area 70686 mm2
```

The loop does not care which shape it has: each answers `area()` its own way.

</div>

<div class="tcard">

## Composition: has a
A building **has** beams; it is not a kind of beam. Prefer holding objects over inheriting when the sentence "is a" sounds wrong.

</div>

<div class="tcard">

## dataclass
```python
from dataclasses import dataclass, field

@dataclass
class Member:
    name: str
    span_m: float
    loads_kNm: list = field(default_factory=list)

    def total_load(self):
        return sum(self.loads_kNm)

m = Member("B1", 5.0)
m.loads_kNm.append(6.5)
m.loads_kNm.append(4.0)
print(m)
print(m.total_load())
```

<p class="out-label">Output</p>

```text
Member(name='B1', span_m=5.0, loads_kNm=[6.5, 4.0])
10.5
```

`@dataclass` writes `__init__`, printing and comparison for you.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>"A circle is a section" suggests…</p><button type="button" data-ok>Inheritance</button><button type="button">Composition</button><p class="quiz-why" hidden>"Is a" points to inheritance, "has a" to composition.</p></div>

<div class="quiz-q"><p>What does <code>super().__init__()</code> call?</p><button type="button" data-ok>The parent class set-up</button><button type="button">The same class again</button><p class="quiz-why" hidden>It lets the child reuse the parent's work.</p></div>

</div>

</article>
