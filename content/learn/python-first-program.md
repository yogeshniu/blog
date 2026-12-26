+++
title = "Python 1: your first program"
description = "Install Python, run your first program and learn how to read an error message. The first lesson of a free Python course for engineering students."
url = "/learn/python/first-program/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 1
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Python is a programming language that reads almost like plain English. Engineers use it to repeat calculations, clean measured data, draw graphs and join other software together.

</div>

<div class="tcard">

## Get Python
Download it from [python.org](https://www.python.org/downloads/). On Windows, tick **Add Python to PATH** in the installer. You can write code in any editor; the IDLE editor that comes with Python is enough to start.

</div>

<div class="tcard">

## Your first program
Save this as `hello.py` and run it with `python hello.py` in a terminal, or press F5 in IDLE.

```python
print("Hello, engineer!")
print(2 + 3 * 4)
```

<p class="out-label">Output</p>

```text
Hello, engineer!
14
```

`print` shows something on the screen. Text goes inside quotes. Without quotes, Python treats what you typed as a calculation.

Lines starting with `#` are **comments**: notes for people, which Python ignores.

```python
# Area of a rectangular channel
width = 3.0      # metres
depth = 1.5      # metres
print(width * depth, "m2")
```

<p class="out-label">Output</p>

```text
4.5 m2
```

</div>

<div class="tcard">

## Reading an error
Errors are normal. Read the **last line** first: it names the problem.

```python
print(widht)
```

<p class="out-label">Output</p>

```text
NameError: name 'widht' is not defined
```

A `NameError` means Python does not know that name, usually because of a spelling mistake or because you never gave it a value.

</div>

<div class="tcard">

## Try it

<details><summary>Print your name on one line and the result of 125 / 8 on the next.</summary>

```python
print("Asha")
print(125 / 8)
```

<p class="out-label">Output</p>

```text
Asha
15.625
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>print("2 + 3")</code> show?</p><button type="button">5</button><button type="button" data-ok>2 + 3</button><button type="button">An error</button><p class="quiz-why" hidden>Quotes make it text, so Python prints the characters as they are.</p></div>

<div class="quiz-q"><p>Which line of an error message should you read first?</p><button type="button" data-ok>The last one</button><button type="button">The first one</button><button type="button">None, just run it again</button><p class="quiz-why" hidden>The last line names the kind of error and what went wrong.</p></div>

</div>

</article>
