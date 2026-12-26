+++
title = "Python 2: variables and types"
description = "Store values in variables and understand the basic Python types: whole numbers, decimals, text and true or false."
url = "/learn/python/variables-and-types/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 2
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **variable** is a name you give to a value so you can use it again.

</div>

<div class="tcard">

## Giving names to values
```python
flow = 12.5        # m3/s
head = 40          # m
name = "Unit 1"
running = True
print(flow, head, name, running)
```

<p class="out-label">Output</p>

```text
12.5 40 Unit 1 True
```

The `=` sign means "store the value on the right under the name on the left". It is not the equals of algebra, so this is allowed:

```python
count = 5
count = count + 1
print(count)
```

<p class="out-label">Output</p>

```text
6
```

</div>

<div class="tcard">

## Types
Every value has a type.

| Type | Meaning | Example |
|---|---|---|
| `int` | whole number | `40` |
| `float` | number with a decimal point | `12.5` |
| `str` | text | `"Unit 1"` |
| `bool` | true or false | `True` |

```python
flow = 12.5
print(type(flow))
print(type("12.5"))
print(float("12.5") * 2)
print("12.5" * 2)
```

<p class="out-label">Output</p>

```text
<class 'float'>
<class 'str'>
25.0
12.512.5
```

The last line repeats the text instead of doubling the number. Data read from files or typed by a user arrives as text, so convert it with `float()` or `int()` before calculating.

</div>

<div class="tcard">

## Good names
Use names that say what the value is, with the unit where it helps: `head_m`, `flow_m3s`. Names cannot start with a digit or contain spaces.

</div>

<div class="tcard">

## Try it

<details><summary>A tank is 4 m long, 2 m wide and 1.5 m deep. Store the three sizes and print the volume.</summary>

```python
length_m, width_m, depth_m = 4, 2, 1.5
volume_m3 = length_m * width_m * depth_m
print(volume_m3, "m3")
```

<p class="out-label">Output</p>

```text
12.0 m3
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>After <code>a = 3</code>, then <code>a = a * a</code>, what is <code>a</code>?</p><button type="button">3</button><button type="button">6</button><button type="button" data-ok>9</button><p class="quiz-why" hidden>The right side is worked out first (3 * 3), then stored back in <code>a</code>.</p></div>

<div class="quiz-q"><p>What is the type of <code>"40"</code>?</p><button type="button">int</button><button type="button" data-ok>str</button><button type="button">float</button><p class="quiz-why" hidden>The quotes make it text.</p></div>

</div>

</article>
