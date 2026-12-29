+++
title = "Flow laws 21: force on a nozzle"
description = "The pull on the bolts that hold a nozzle to a pipe."
url = "/learn/hydraulics/cm-force-on-a-nozzle/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 47
weight = 47
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **nozzle** is a short narrowing piece that makes a fast jet. Water inside it tries to push it off the pipe. The bolts must hold it.

</div>

<div class="tcard">

## Picture
<svg class="em-svg" viewBox="0 0 400 140" role="img" aria-label="Nozzle at the end of a pipe with a jet leaving it" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H160L260 55M20 110H160L260 85"/><path d="M160 22V118" stroke-width="5"/><path d="M262 70H370M358 62L372 70L358 78" stroke="#1c7ed6" stroke-width="4"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="75">p₁, V₁</text><text x="290" y="55">V₂, p = 0</text><text x="125" y="134">bolts</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="QDQlR9PxjRc" title="Momentum Equation - Nozzle - Hydraulics Example 6" >}}

<p class="flow-cap">Momentum Equation - Nozzle - Hydraulics Example 6, by Fast Civil Engineering on YouTube (4:32)</p>

</div>

<div class="tcard">

## Step by step
1. Box: from the bolted joint (section 1) to the jet just outside (section 2).
2. Continuity: A₁V₁ = A₂V₂.
3. Forces on the water along x: pressure p₁A₁ forwards, and the nozzle pushing back with F.
4. The outlet is in air, so p₂ = 0.
5. Momentum: p₁A₁ − F = ρQ(V₂ − V₁).

<p class="hd-eq">F = p₁A₁ − ρQ (V₂ − V₁)</p>

The water pushes the nozzle **forwards** with F, so the bolts are in tension.

</div>

<div class="tcard">

## Worked example
A 100 mm pipe ends in a 40 mm nozzle. The jet leaves at 25 m/s. The measured pressure at the joint is 310 kPa.


<p class="out-label">Results</p>

```text
Q = 31.4 L/s,  V1 = 4.0 m/s
p1 A1 = 2435 N
ρQ(V2 − V1) = 660 N
pull on the bolts = 1775 N
```

If the joint has 4 bolts, each carries about a quarter of this, before adding safety.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 50 mm hose ends in a 20 mm nozzle. The jet is 20 m/s and the pressure at the joint is 195 kPa. Find the force on the joint.</summary>


<p class="out-label">Results</p>

```text
V1 = 3.2 m/s, Q = 6.28 L/s
F = 383 − 106 = 277 N
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Thinking the force on the bolts is ρQV₂. The pressure at the joint is the large term.
- Forgetting to subtract V₁.
- Putting a pressure at the open outlet.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The bolts are in…</p><button type="button" data-ok>Tension: the water tries to push the nozzle off</button><button type="button">Compression</button><p class="quiz-why" hidden>The pressure force is bigger than the momentum term.</p></div>

<div class="quiz-q"><p>Which law gave V₁?</p><button type="button" data-ok>Continuity</button><button type="button">Momentum</button><p class="quiz-why" hidden>A₁V₁ = A₂V₂.</p></div>

<div class="quiz-q"><p>The pressure at the nozzle outlet is…</p><button type="button" data-ok>Zero gauge</button><button type="button">The same as at the joint</button><p class="quiz-why" hidden>The jet is in open air.</p></div>

</div>

<div class="tcard">

## In short
- F = p₁A₁ − ρQ(V₂ − V₁).
- The joint must resist this pull.

</div>

</article>
