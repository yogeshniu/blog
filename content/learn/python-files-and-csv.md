+++
title = "Python 14: files and CSV data"
description = "Read and write text and CSV files safely, and summarise a small set of daily readings."
url = "/learn/python/files-and-csv/"
layout = "tool"
tool = "codelesson"
subject = "python"
lesson = true
practice = true
part = 14
weight = 14
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Writing and reading text
`with` closes the file for you, even if something fails.

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Gauge reading\n")
    f.write("12.4\n")

with open("notes.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip())
```

<p class="out-label">Output</p>

```text
Gauge reading
12.4
```

Mode `"w"` **replaces** the file, `"a"` adds to the end.

</div>

<div class="tcard">

## CSV: tables as text
```python
import csv

rows = [["day", "flow"], [1, 12.0], [2, 15.5], [3, 9.8]]
with open("flow.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows(rows)

with open("flow.csv", newline="", encoding="utf-8") as f:
    data = list(csv.DictReader(f))

print(data[0])
flows = [float(r["flow"]) for r in data]
print(f"mean {sum(flows)/len(flows):.2f} m3/s, max {max(flows)}")
```

<p class="out-label">Output</p>

```text
{'day': '1', 'flow': '12.0'}
mean 12.43 m3/s, max 15.5
```

Values read from CSV are **text**: convert them. Excel can save any sheet as CSV.

</div>

<div class="tcard">

## Check the data
Real files have gaps and typing mistakes.

```python
good, bad = [], 0
for text in ["12.0", "", "15,5", "9.8"]:
    try:
        good.append(float(text))
    except ValueError:
        bad += 1
print(good, "skipped:", bad)
```

<p class="out-label">Output</p>

```text
[12.0, 9.8] skipped: 2
```

Always report how many rows you skipped.

</div>

<div class="tcard">

## Try it

<details><summary>Write three marks to marks.txt, one per line, then read them back and print the total.</summary>

```python
with open("marks.txt", "w") as f:
    f.write("70\n80\n65\n")
with open("marks.txt") as f:
    print(sum(int(line) for line in f))
```

<p class="out-label">Output</p>

```text
215
```

</details>

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What does mode <code>"w"</code> do to an existing file?</p><button type="button">Adds to it</button><button type="button" data-ok>Replaces it</button><button type="button">Fails</button><p class="quiz-why" hidden>Use <code>"a"</code> to add, and keep a copy of important data.</p></div>

<div class="quiz-q"><p>What type are values from <code>csv</code> readers?</p><button type="button" data-ok>Text</button><button type="button">Numbers</button><p class="quiz-why" hidden>Convert with <code>float</code> or <code>int</code>.</p></div>

</div>

</article>
