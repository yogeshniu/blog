+++
title = "Flow laws 35: the Venturi meter"
description = "Measure discharge from a pressure drop, using continuity and Bernoulli together."
url = "/learn/hydraulics/cm-bernoulli-venturi-meter/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 61
weight = 61
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **Venturi meter** is a pipe that narrows and widens again, gently. It measures flow with no moving parts.

</div>

<div class="tcard">

## The idea
In the throat the water speeds up, so the pressure drops. Measure the drop, and you can work out the flow.

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="Venturi meter with two tubes showing different water levels" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 110H120L190 125H230L300 110H410M10 160H120L190 145H230L300 160H410"/><path d="M80 110V35M210 125V85" stroke="#1c7ed6" stroke-width="10"/><path d="M80 35H260" stroke-dasharray="5 4"/><path d="M250 35V85M245 40L250 33L255 40M245 80L250 87L255 80"/><g stroke="none" fill="currentColor" font-size="14"><text x="262" y="65">Δh</text><text x="90" y="105">1</text><text x="200" y="165">2, throat</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="gAvjTK43DVo" title="What is a Venturimeter ,its working and application explained with 3d animation" >}}

<p class="flow-cap">What is a Venturimeter ,its working and application explained with 3d animation, by Engineer Know on YouTube (2:22)</p>

</div>

<div class="tcard">

## Step by step
Continuity: V₁ = V₂ (A₂/A₁).

Bernoulli on a level meter: (p₁ − p₂)/γ = (V₂² − V₁²)/2g = Δh.

Put the first into the second:

<p class="hd-eq">V₂ = √( 2 g Δh / (1 − (A₂/A₁)²) ),  Q = C_d A₂ V₂</p>

For a good Venturi C_d is about 0.98, because losses are small.

</div>

<div class="tcard">

## Worked example
A 200 mm pipe has a 100 mm throat. The head difference is 0.8 m.


<p class="out-label">Results</p>

```text
A2/A1 = 0.250
ideal throat velocity = 4.09 m/s
Q = 0.98 × 0.00785 × 4.09 = 31.5 L/s
```

</div>

<div class="tcard">

## Try it yourself

<details><summary>The same meter shows Δh = 0.2 m. What is Q?</summary>


<p class="out-label">Results</p>

```text
Q = 15.7 L/s
```
A quarter of the head difference gives half the flow.

</details>

</div>

<div class="tcard">

## Common mistakes
- Leaving out the (A₂/A₁)² term.
- Using A₁ with V₂.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In the throat the pressure is…</p><button type="button" data-ok>Lower</button><button type="button">Higher</button><p class="quiz-why" hidden>The water is faster there.</p></div>

<div class="quiz-q"><p>Δh becomes four times. Q becomes…</p><button type="button" data-ok>2 times</button><button type="button">4 times</button><p class="quiz-why" hidden>Q goes with √Δh.</p></div>

<div class="quiz-q"><p>Why is the meter widened gently?</p><button type="button" data-ok>To lose little energy</button><button type="button">To store water</button><p class="quiz-why" hidden>A sudden widening wastes head.</p></div>

</div>

<div class="tcard">

## In short
- A pressure drop tells the flow.
- Continuity and Bernoulli together do it.

</div>

</article>
