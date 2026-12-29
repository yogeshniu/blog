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

A **junction** is where pipes or channels meet or split. Water cannot collect there, so:

<p class="hd-eq">total flow in = total flow out</p>

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="One pipe splitting into two branches" fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round"><path d="M20 85H200M200 85L380 30M200 85L380 140" stroke="#1c7ed6" opacity=".55"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="65">pipe 1: in</text><text x="300" y="25">pipe 2: out</text><text x="300" y="165">pipe 3: out</text></g></svg>

For this junction: Q₁ = Q₂ + Q₃.

</div>

<div class="tcard">

## Watch

{{< youtube id="EJK1Tsdis90" title="Physics 34.1 Bernoulli's Equation & Flow in Pipes (11 of 38) Flow Continuity at a Junction" >}}

<p class="flow-cap">Physics 34.1 Bernoulli&#x27;s Equation &amp; Flow in Pipes (11 of 38) Flow Continuity at a Junction, by Michel van Biezen on YouTube (4:24)</p>

</div>

<div class="tcard">

## Method
1. Draw an arrow on every pipe to show the flow direction.
2. Write "in = out".
3. Find each discharge from Q = VA.
4. If an answer comes out negative, the flow goes the other way.

</div>

<div class="tcard">

## Worked example
Pipe 1 (500 mm) brings water at 2.0 m/s. Pipe 2 (300 mm) takes water away at 2.5 m/s. Pipe 3 (350 mm) takes the rest. Find the velocity in pipe 3.


<p class="out-label">Results</p>

```text
Q1 = 0.1963 × 2.0 = 0.3927 m³/s
Q2 = 0.0707 × 2.5 = 0.1767 m³/s
Q3 = Q1 − Q2 = 0.2160 m³/s
V3 = Q3 / 0.0962 = 2.24 m/s
```

</div>

<div class="tcard">

## Joining channels
Two streams meet. One carries 12 m³/s and the other 5 m³/s. Below the meeting point the river carries 17 m³/s, if the flow is steady and no water is lost.

</div>

<div class="tcard">

## Try it yourself

<details><summary>Water enters a junction at 90 L/s. One outlet takes 35 L/s and a second takes 20 L/s. A third pipe is connected. What does it carry, and which way?</summary>


<p class="out-label">Results</p>

```text
Q3 = 90 − 35 − 20 = 35 L/s, flowing out
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Adding velocities instead of discharges.
- Forgetting one pipe.
- Mixing litres per second with m³/s in the same sum.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Two pipes carrying 30 and 20 L/s join. The outlet carries…</p><button type="button" data-ok>50 L/s</button><button type="button">25 L/s</button><p class="quiz-why" hidden>Discharges add.</p></div>

<div class="quiz-q"><p>Can you add velocities at a junction?</p><button type="button" data-ok>No, only discharges</button><button type="button">Yes</button><p class="quiz-why" hidden>Each velocity acts over a different area.</p></div>

<div class="quiz-q"><p>A calculated outflow is −8 L/s. It means…</p><button type="button" data-ok>Water is really flowing in there</button><button type="button">Water has disappeared</button><p class="quiz-why" hidden>The sign shows direction.</p></div>

</div>

<div class="tcard">

## In short
- Flow in equals flow out at every junction.
- Use arrows and watch the signs.

</div>

</article>
