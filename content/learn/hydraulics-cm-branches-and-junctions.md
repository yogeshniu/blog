+++
title = "Flow laws 7: junctions"
description = "At a junction the flows in equal the flows out. Two worked branching pipes."
url = "/learn/hydraulics/cm-branches-and-junctions/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 33
weight = 33
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

At any junction in steady flow:

<p class="hd-eq">Σ Q in = Σ Q out</p>

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="One pipe splitting into two branches" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"><path d="M20 85H200M200 85L380 30M200 85L380 140" stroke="#1c7ed6" opacity=".55"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="65">pipe 1: in</text><text x="300" y="25">pipe 2: out</text><text x="300" y="165">pipe 3: out</text></g></svg>

</div>

<div class="tcard">

## Worked example
Pipe 1 (500 mm) brings water at 2.0 m/s. It splits into pipe 2 (300 mm) running at 2.5 m/s and pipe 3 (350 mm). Find the velocity in pipe 3.


<p class="out-label">Results</p>

```text
Q1 = 0.3927 m³/s,  Q2 = 0.1767 m³/s
Q3 = Q1 − Q2 = 0.2160 m³/s
V3 = 2.24 m/s
```

</div>

<div class="tcard">

## A useful habit
Mark an arrow on every pipe before calculating. If a result comes out negative, the flow goes the other way.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Two pipes carrying 30 and 20 L/s join. The outlet carries…</p><button type="button" data-ok>50 L/s</button><button type="button">25 L/s</button><p class="quiz-why" hidden>Discharges add; velocities do not.</p></div>

<div class="quiz-q"><p>Can you add velocities at a junction?</p><button type="button" data-ok>No, only discharges</button><button type="button">Yes</button><p class="quiz-why" hidden>Velocities act over different areas.</p></div>

</div>

</article>
