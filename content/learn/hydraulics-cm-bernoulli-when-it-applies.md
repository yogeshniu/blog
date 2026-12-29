+++
title = "Flow laws 33: when Bernoulli applies"
description = "The assumptions behind Bernoulli's equation and how to tell when using it would give a wrong answer."
url = "/learn/hydraulics/cm-bernoulli-when-it-applies/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 59
weight = 59
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Bernoulli is simple and powerful, but only under certain conditions. Use it outside them and you get a confident wrong answer.

</div>

<div class="tcard">

## The conditions
1. **Steady** flow.
2. **Incompressible** water.
3. **No friction** losses, or losses so small they can be ignored.
4. Points **along a streamline**.
5. **No pump or turbine** between the two points.

</div>

<div class="tcard">

## Watch

{{< youtube id="Eh_XbMBDgy0" title="Bernoulli's Equation for Fluid Mechanics in 10 Minutes!" >}}

<p class="flow-cap">Bernoulli&#x27;s Equation for Fluid Mechanics in 10 Minutes!, by Less Boring Lectures on YouTube (10:18)</p>

</div>

<div class="tcard">

## Where it works well
- Smooth, short, narrowing pieces: nozzles and entrances.
- Flow from a tank through a hole.
- Venturi meters and Pitot tubes.

</div>

<div class="tcard">

## Where it fails
| Situation | Why | Use instead |
|---|---|---|
| long pipe | friction uses up head | energy equation with losses |
| sudden expansion | eddies waste energy | momentum |
| hydraulic jump | large loss | momentum |
| through a pump | energy is added | energy equation with pump head |

<svg class="em-svg" viewBox="0 0 420 120" role="img" aria-label="Smooth narrowing works, sudden widening loses energy" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 25H60C100 25 110 45 150 45H180M10 95H60C100 95 110 75 150 75H180M240 45H300V20H410M240 75H300V100H410"/><g stroke="none" fill="currentColor" font-size="14"><text x="40" y="115">smooth: use it</text><text x="270" y="118">sudden: do not</text></g></svg>

</div>

<div class="tcard">

## Choosing a law

<ol class="flow"><li class="is-ask">Do you need a velocity or discharge from areas?<small>Yes: continuity</small></li><li class="is-ask">Do you need a force?<small>Yes: momentum</small></li><li class="is-ask">Do you need a pressure or speed where losses are small?<small>Yes: Bernoulli</small></li><li class="is-ask">Are losses large, or is there a pump or turbine?<small>Yes: energy equation with those terms, or momentum for a sudden change</small></li></ol>
<p class="flow-cap">Which tool?</p>

</div>

<div class="tcard">

## Try to decide

<details><summary>Water flows 2 km through a pipe. Can you use plain Bernoulli between the two ends?</summary>

No. Friction over 2 km uses much head. Add the loss term (lesson 38).

</details>


<details><summary>Water leaves a tank through a short rounded hole. Can you use it?</summary>

Yes, as a good first answer, because the path is short and smooth.

</details>

</div>

<div class="tcard">

## Common mistakes
- Applying it across a pump.
- Comparing two points that are not on the same streamline in swirling flow.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Plain Bernoulli assumes…</p><button type="button" data-ok>No friction loss</button><button type="button">Large friction loss</button><p class="quiz-why" hidden>Losses need an extra term.</p></div>

<div class="quiz-q"><p>Across a hydraulic jump you should use…</p><button type="button" data-ok>Momentum</button><button type="button">Plain Bernoulli</button><p class="quiz-why" hidden>The loss is large and unknown.</p></div>

<div class="quiz-q"><p>Across a pump, plain Bernoulli is…</p><button type="button" data-ok>Wrong, because energy is added</button><button type="button">Exact</button><p class="quiz-why" hidden>Include the pump head.</p></div>

</div>

<div class="tcard">

## In short
- Steady, incompressible, no losses, no machines, along a streamline.

</div>

</article>
