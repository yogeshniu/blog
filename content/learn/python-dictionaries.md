+++
title = "Python 10: dictionaries"
description = "Store values by name, loop over them and count things with Python dictionaries."
url = "/learn/python/dictionaries/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 10
weight = 10
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **dictionary** maps keys to values: look things up by name instead of position.

</div>

<div class="tcard">

## Basics
```python
n_values = {"concrete": 0.013, "steel": 0.012, "earth canal": 0.025}
print(n_values["steel"])
n_values["rock"] = 0.035
print(n_values.get("brick", 0.015))     # default if missing
print("rock" in n_values)
for surface, n in n_values.items():
    print(f"{surface:<12} n = {n}")
```

<p class="out-label">Output</p>

```text
0.012
0.015
True
concrete     n = 0.013
steel        n = 0.012
earth canal  n = 0.025
rock         n = 0.035
```

<svg class="em-svg" viewBox="0 0 420 120" role="img" aria-label="Keys pointing to values in a dictionary" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M30 15H180V45H30ZM30 55H180V85H30ZM260 15H390V45H260ZM260 55H390V85H260ZM182 30H255M247 25L256 30L247 35M182 70H255M247 65L256 70L247 75"/><g stroke="none" fill="currentColor" font-size="15" text-anchor="middle"><text x="105" y="35">"concrete"</text><text x="105" y="75">"steel"</text><text x="325" y="35">0.013</text><text x="325" y="75">0.012</text><text x="105" y="110">key</text><text x="325" y="110">value</text></g></svg>

</div>

<div class="tcard">

## Counting
```python
soils = ["clay", "sand", "clay", "gravel", "clay"]
count = {}
for s in soils:
    count[s] = count.get(s, 0) + 1
print(count)
```

<p class="out-label">Output</p>

```text
{'clay': 3, 'sand': 1, 'gravel': 1}
```

</div>

<div class="tcard">

## Records
A list of dictionaries is a simple table.

```python
beams = [
    {"name": "B1", "span_m": 4.0, "w_kNm": 12},
    {"name": "B2", "span_m": 6.0, "w_kNm": 10},
]
for b in beams:
    M = b["w_kNm"] * b["span_m"]**2 / 8
    print(b["name"], M, "kNm")
```

<p class="out-label">Output</p>

```text
B1 24.0 kNm
B2 45.0 kNm
```

</div>

<div class="tcard">

## Try it

<details><summary>Make a dictionary of month to rainfall for three months and print the wettest month.</summary>

```python
rain = {"Jun": 280, "Jul": 410, "Aug": 370}
print(max(rain, key=rain.get))
```

<p class="out-label">Output</p>

```text
Jul
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What happens with <code>d["missing"]</code> when the key is absent?</p><button type="button">It gives 0</button><button type="button" data-ok>A KeyError</button><button type="button">It gives None</button><p class="quiz-why" hidden>Use <code>d.get("missing", 0)</code> for a default.</p></div>

<div class="quiz-q"><p>What can be a key?</p><button type="button" data-ok>Text or a number</button><button type="button">A list</button><p class="quiz-why" hidden>Keys must be unchangeable values; a list can change.</p></div>

</div>

</article>
