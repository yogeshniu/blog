+++
title = "Python 4: text and f-strings"
description = "Join, cut and format text in Python, and print tidy engineering results with f-strings."
url = "/learn/python/strings-and-f-strings/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 4
weight = 4
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Working with text
```python
station = "River Gauge 07"
print(len(station))
print(station.upper())
print(station.replace("07", "08"))
print(station.split())
print(station[0])       # first character
print(station[-2:])     # last two
```

<p class="out-label">Output</p>

```text
14
RIVER GAUGE 07
River Gauge 08
['River', 'Gauge', '07']
R
07
```

Counting starts at **0**. `station[-2:]` means "from the second last character to the end".

</div>

<div class="tcard">

## f-strings: the neat way to print
Put `f` before the quotes and write values inside `{}`.

```python
flow = 12.34567
head = 40
power = 9.81 * flow * head * 0.85 / 1000
print(f"Flow {flow:.2f} m3/s, head {head} m")
print(f"Power = {power:.2f} MW")
print(f"{power*1000:,.0f} kW")
print(f"{'Unit':<8}{'MW':>8}")
print(f"{'U1':<8}{power:>8.2f}")
```

<p class="out-label">Output</p>

```text
Flow 12.35 m3/s, head 40 m
Power = 4.12 MW
4,118 kW
Unit          MW
U1          4.12
```

`:.2f` means two decimals, `,` adds thousands separators, `<8` and `>8` pad to a width of 8.

</div>

<div class="tcard">

## Cleaning typed data
```python
raw = "  14.20 m3/s  "
value = float(raw.strip().split()[0])
print(value + 1)
```

<p class="out-label">Output</p>

```text
15.2
```

</div>

<div class="tcard">

## Try it

<details><summary>From the text "Q=8.5" get the number and print it with one decimal.</summary>

```python
text = "Q=8.5"
q = float(text.split("=")[1])
print(f"{q:.1f}")
```

<p class="out-label">Output</p>

```text
8.5
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does <code>"hydro"[1]</code> give?</p><button type="button">h</button><button type="button" data-ok>y</button><button type="button">d</button><p class="quiz-why" hidden>Positions start at 0, so position 1 is the second letter.</p></div>

<div class="quiz-q"><p>What does <code>f"{3.14159:.2f}"</code> give?</p><button type="button" data-ok>3.14</button><button type="button">3.1</button><button type="button">3.14159</button><p class="quiz-why" hidden><code>.2f</code> keeps two decimals.</p></div>

</div>

</article>
