+++
title = "Flow laws 24: sudden expansion"
description = "Momentum gives the pressure rise where a pipe suddenly widens, and shows that energy is lost."
url = "/learn/hydraulics/cm-sudden-expansion/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 50
weight = 50
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Here a small pipe opens suddenly into a large one. The water shoots in as a jet, then spreads out. Swirls form in the corners.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 420 160" role="img" aria-label="Sudden expansion with eddies in the corners" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 55H150V20H400M20 105H150V140H400"/><path d="M30 80H140C220 80 260 55 390 45M140 80C220 80 260 105 390 115" stroke="#1c7ed6"/><path d="M165 35Q195 25 190 45Q180 55 165 42M165 125Q195 135 190 115Q180 105 165 118" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="60" y="72">V₁</text><text x="350" y="85">V₂</text><text x="195" y="38">eddies</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="757hkD1nD1M" title="6.4 Total pressure loss at a sudden expansion" >}}

<p class="flow-cap">6.4 Total pressure loss at a sudden expansion, by learnfluidmechanics on YouTube (0:43)</p>

</div>

<div class="tcard">

## Step by step
1. Box: starts just inside the large pipe at the step, ends where the flow is even again.
2. At the start the pressure across the whole large section is taken as p₁.
3. Continuity: A₁V₁ = A₂V₂.
4. Momentum: (p₁ − p₂)A₂ = ρQ(V₂ − V₁).
5. Put Q = A₂V₂:

<p class="hd-eq">p₂ − p₁ = ρ V₂ (V₁ − V₂)</p>

The pressure **rises** as the flow slows.

</div>

<div class="tcard">

## Worked example
V₁ = 6 m/s and the large pipe has 3 times the area.


<p class="out-label">Results</p>

```text
V2 = 6 / 3 = 2 m/s
p2 − p1 = 1000 × 2 × (6 − 2) = 8 kPa
```

</div>

<div class="tcard">

## Energy lost
If nothing were lost, the pressure would rise even more. Comparing the momentum result with an energy balance gives the **Borda–Carnot** loss of head:

<p class="hd-eq">h = (V₁ − V₂)² / 2g</p>


<p class="out-label">Results</p>

```text
h = (6 − 2)² / (2 × 9.81) = 0.82 m
```

</div>

<div class="tcard">

## Leaving into a large tank
If the pipe ends in a big tank, V₂ is about zero, so the whole velocity head V₁²/2g is lost.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 100 mm pipe at 4 m/s expands to 200 mm. Find V₂, the pressure rise and the head loss.</summary>


<p class="out-label">Results</p>

```text
V2 = 1.0 m/s
pressure rise = 3.0 kPa
head loss = 0.46 m
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using area A₁ in the momentum equation. The box uses A₂.
- Expecting the pressure to fall where the pipe gets bigger.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Across a sudden expansion the pressure…</p><button type="button" data-ok>Rises</button><button type="button">Falls</button><p class="quiz-why" hidden>The flow slows, so momentum needs a higher pressure behind.</p></div>

<div class="quiz-q"><p>Where does the lost energy go?</p><button type="button" data-ok>Into the eddies, then heat</button><button type="button">Into the pipe wall as pressure</button><p class="quiz-why" hidden>Mixing wastes energy.</p></div>

<div class="quiz-q"><p>Why is momentum useful here?</p><button type="button" data-ok>We need not know the losses beforehand</button><button type="button">There are no forces</button><p class="quiz-why" hidden>Only end pressures and velocities are needed.</p></div>

</div>

<div class="tcard">

## In short
- p₂ − p₁ = ρV₂(V₁ − V₂).
- Sudden changes waste energy; gradual ones waste less.

</div>

</article>
