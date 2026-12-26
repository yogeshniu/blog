+++
title = "Python 24: testing your code"
description = "Check calculations with assert and unittest so a later change cannot quietly break them."
url = "/learn/python/testing/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 24
weight = 24
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **test** is code that checks other code. Test against values you worked out by hand or took from a trusted book.

</div>

<div class="tcard">

## assert
```python
def moment_udl(w, L):
    return w * L**2 / 8

assert moment_udl(10, 4) == 20
assert moment_udl(0, 4) == 0
print("all passed")
```

<p class="out-label">Output</p>

```text
all passed
```

`assert` stops with an error if the test is false.

</div>

<div class="tcard">

## unittest
```python
import math
import unittest

def circle_area(d):
    if d < 0:
        raise ValueError("diameter cannot be negative")
    return math.pi * d**2 / 4

class AreaTests(unittest.TestCase):
    def test_known_value(self):
        self.assertAlmostEqual(circle_area(2), 3.14159, places=4)

    def test_zero(self):
        self.assertEqual(circle_area(0), 0)

    def test_negative(self):
        with self.assertRaises(ValueError):
            circle_area(-1)

result = unittest.TextTestRunner(stream=__import__("io").StringIO()).run(
    unittest.TestLoader().loadTestsFromTestCase(AreaTests))
print("ran", result.testsRun, "failed", len(result.failures) + len(result.errors))
```

<p class="out-label">Output</p>

```text
ran 3 failed 0
```

Normally you put tests in `test_something.py` and run `python -m unittest`.

</div>

<div class="tcard">

## What to test
- A normal case with a known answer
- The edges: zero, very large, empty list
- Wrong input, which should be refused
- Every bug you fix: add a test so it cannot return

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Where should the expected answer come from?</p><button type="button" data-ok>A hand calculation or a trusted source</button><button type="button">The program's own output</button><p class="quiz-why" hidden>Otherwise the test only repeats the program's mistake.</p></div>

<div class="quiz-q"><p>Why use <code>assertAlmostEqual</code> for decimals?</p><button type="button" data-ok>Rounding makes exact equality unreliable</button><button type="button">It is faster</button><p class="quiz-why" hidden>See lesson 3.</p></div>

</div>

</article>
