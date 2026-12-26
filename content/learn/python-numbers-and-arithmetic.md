+++
title = "Python 3: numbers and arithmetic"
description = "Arithmetic in Python: powers, integer division, remainders, rounding, the math module and why 0.1 + 0.2 is not exactly 0.3."
url = "/learn/python/numbers-and-arithmetic/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 3
weight = 3
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The operators
```python
print(17 / 5)    # division
print(17 // 5)   # whole-number division
print(17 % 5)    # remainder
print(2 ** 10)   # power
print((2 + 3) * 4)
```

<p class="out-label">Output</p>

```text
3.4
3
2
1024
20
```

`%` is handy for clock-like things: hour 26 of a week is hour `26 % 24` of a day.

</div>

<div class="tcard">

## Power from head and flow
The basic hydropower equation is P = ρ g Q H η.

```python
rho = 1000      # kg/m3
g = 9.81        # m/s2
Q = 10          # m3/s
H = 50          # net head, m
eta = 0.85      # overall efficiency

P_watt = rho * g * Q * H * eta
print(P_watt / 1e6, "MW")
print(round(P_watt / 1e6, 2), "MW")
```

<p class="out-label">Output</p>

```text
4.16925 MW
4.17 MW
```

`round(x, 2)` keeps two decimals. `1e6` is a short way to write one million.

</div>

<div class="tcard">

## The math module
```python
import math

D = 2.0                       # pipe diameter, m
area = math.pi * D**2 / 4
velocity = 6.0 / area         # Q = 6 m3/s
print(round(area, 3), "m2")
print(round(velocity, 2), "m/s")
print(math.sqrt(2 * 9.81 * 5))
```

<p class="out-label">Output</p>

```text
3.142 m2
1.91 m/s
9.904544411531507
```

</div>

<div class="tcard">

## A surprise with decimals
```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
import math
print(math.isclose(0.1 + 0.2, 0.3))
```

<p class="out-label">Output</p>

```text
0.30000000000000004
False
True
```

Computers store decimals in binary, so tiny differences appear. Never test two decimals with `==`; use `math.isclose` or compare the difference with a small tolerance.

</div>

<div class="tcard">

## Try it

<details><summary>A pipe 1.2 m across carries 2.5 m3/s. Find the velocity and the velocity head v²/2g.</summary>

```python
import math
v = 2.5 / (math.pi * 1.2**2 / 4)
print(round(v, 3), "m/s")
print(round(v**2 / (2 * 9.81), 3), "m")
```

<p class="out-label">Output</p>

```text
2.21 m/s
0.249 m
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What is <code>23 // 4</code>?</p><button type="button">5.75</button><button type="button" data-ok>5</button><button type="button">3</button><p class="quiz-why" hidden><code>//</code> throws away the fraction. The remainder, 3, comes from <code>23 % 4</code>.</p></div>

<div class="quiz-q"><p>How should you compare two calculated decimals?</p><button type="button">With <code>==</code></button><button type="button" data-ok>With <code>math.isclose</code> or a tolerance</button><button type="button">By printing them and looking</button><p class="quiz-why" hidden>Rounding errors make <code>==</code> unreliable.</p></div>

</div>

</article>
