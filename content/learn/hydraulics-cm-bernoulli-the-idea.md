+++
title = "Flow laws 31: Bernoulli, the idea"
description = "Pressure, speed and height trade with each other along a streamline: the Bernoulli equation in plain words."
url = "/learn/hydraulics/cm-bernoulli-the-idea/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 57
weight = 57
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

We have used two laws: continuity and momentum. Now we add a third tool, the **Bernoulli equation**. It is about **energy**, and it helps us find the pressures that we had to measure before.

</div>

<div class="tcard">

## The idea in simple words
Water carries energy in three forms:
- **pressure** energy, because it is pushed
- **motion** energy, because it moves
- **height** energy, because it is high up

If no energy is lost or added, the total stays the same along a streamline. When one form grows, another must shrink. **Faster water has lower pressure**, if the height is the same.

</div>

<div class="tcard">

## Watch

{{< youtube id="UJ3-Zm1wbIQ" title="Bernoulli's principle 3d animation" >}}

<p class="flow-cap">Bernoulli&#x27;s principle 3d animation, by Creative Learning on YouTube (3:25)</p>

</div>

<div class="tcard">

## The equation
<p class="hd-eq">p/γ + V²/2g + z = constant along a streamline</p>

p is pressure, V velocity, z height above a chosen level, γ = 9810 N/m³ and g = 9.81 m/s².

Between two points:

<p class="hd-eq">p₁/γ + V₁²/2g + z₁ = p₂/γ + V₂²/2g + z₂</p>

</div>

<div class="tcard">

## Where it comes from
Take a small piece of water on a streamline. Newton's law says its speed changes because of the pressure difference and its weight. Add these effects up along the path, and you get the equation above. So Bernoulli is Newton's law, added up along the way.

<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="Water speeding up and losing pressure in a narrow section" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 60H130C170 60 180 80 220 80H260C300 80 300 60 340 60H410M10 130H130C170 130 180 110 220 110H260C300 110 300 130 340 130H410"/><path d="M70 60V15M240 80V55M370 60V20" stroke="#1c7ed6" stroke-width="10"/><g stroke="none" fill="currentColor" font-size="14"><text x="85" y="25">high p</text><text x="255" y="45">low p, fast</text></g></svg>

</div>

<div class="tcard">

## Worked example
A level pipe narrows. In the wide part V = 2 m/s and p = 150 kPa. In the narrow part V = 6 m/s. Find the pressure there.


<p class="out-label">Results</p>

```text
level pipe, so z1 = z2
p2 = p1 + ρ(V1² − V2²)/2 = 150 − 16 = 134 kPa
```

The water sped up, and the pressure fell.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A level pipe widens. V falls from 5 m/s to 2 m/s and p₁ = 100 kPa. Find p₂, ignoring losses.</summary>


<p class="out-label">Results</p>

```text
p2 = 100 + 1000 × (25 − 4)/2 / 1000 = 110.5 kPa
```
A real sudden widening gains less than this, because energy is lost (lesson 24).

</details>

</div>

<div class="tcard">

## Common mistakes
- Thinking fast water has high pressure. It is usually the opposite.
- Using Bernoulli where much energy is lost, such as across a hydraulic jump.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In a level pipe without losses, where the water is faster the pressure is…</p><button type="button" data-ok>Lower</button><button type="button">Higher</button><p class="quiz-why" hidden>Motion energy came from pressure energy.</p></div>

<div class="quiz-q"><p>Bernoulli is a statement about…</p><button type="button" data-ok>Energy</button><button type="button">Mass only</button><p class="quiz-why" hidden>Mass is handled by continuity.</p></div>

<div class="quiz-q"><p>z means…</p><button type="button" data-ok>Height above a chosen level</button><button type="button">Pipe length</button><p class="quiz-why" hidden>Choose one level and keep it.</p></div>

</div>

<div class="tcard">

## In short
- Pressure, speed and height can be traded.
- Without losses, the total stays the same.

</div>

</article>
