+++
title = "Flow laws 39: pumps and turbines"
description = "The energy equation with pump and turbine head, and the power formula."
url = "/learn/hydraulics/cm-bernoulli-pumps-and-turbines/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 65
weight = 65
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **pump** gives energy to water. A **turbine** takes energy from it. Both fit into the same equation.

</div>

<div class="tcard">

## The equation
<p class="hd-eq">p₁/γ + V₁²/2g + z₁ + h_p = p₂/γ + V₂²/2g + z₂ + h_t + h_L</p>

h_p is the head added by a pump and h_t the head taken by a turbine.

</div>

<div class="tcard">

## Watch

{{< youtube id="6gNwjG96ssE" title="Energy Equation Term-by-Term Analysis - Pump Head, Turbine Head, and Head Loss #fluidmechanics" >}}

<p class="flow-cap">Energy Equation Term-by-Term Analysis - Pump Head, Turbine Head, and Head Loss #fluidmechanics, by Dr. Simeng Li, P.E. on YouTube (8:38)</p>

</div>

<div class="tcard">

## Power
<p class="hd-eq">water power P = ρ g Q H</p>

- A turbine gives out less: P_out = η ρgQH.
- A pump needs more: P_in = ρgQH / η.

η is the efficiency.

<svg class="em-svg" viewBox="0 0 420 150" role="img" aria-label="Water falling from a high pond through a turbine" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30H100" stroke="#1c7ed6"/><path d="M90 40L300 120" stroke-width="10"/><circle cx="315" cy="125" r="18" stroke="#e8590c"/><path d="M335 138H400" stroke="#1c7ed6"/><path d="M380 30V135" stroke-dasharray="5 4"/><g stroke="none" fill="currentColor" font-size="14"><text x="390" y="85">H</text><text x="275" y="98">turbine</text></g></svg>

</div>

<div class="tcard">

## Turbine example
Gross head 100 m, losses 6 m, flow 5 m³/s, overall efficiency 0.85.


<p class="out-label">Results</p>

```text
net head = 100 − 6 = 94 m
P = 0.85 × 1000 × 9.81 × 5 × 94 = 3.92 MW
```

</div>

<div class="tcard">

## Pump example
Lift 20 L/s through 25 m of height with 3 m of losses, pump efficiency 0.7.


<p class="out-label">Results</p>

```text
pump head = 25 + 3 = 28 m
input power = 7.8 kW
```

See [power and energy from head and flow](/learn/design/power-and-energy-from-head-and-flow/) for more on hydropower.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A micro-hydro site has 40 m net head, 0.1 m³/s and efficiency 0.65. Find the power.</summary>


<p class="out-label">Results</p>

```text
P = 0.65 × 1000 × 9.81 × 0.1 × 40 = 25.5 kW
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Using gross head for power. Subtract the losses first.
- Multiplying by η for a pump. A pump's input is found by dividing.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A pump's head appears on…</p><button type="button" data-ok>The upstream side, as energy added</button><button type="button">The downstream side</button><p class="quiz-why" hidden>It adds energy to the water.</p></div>

<div class="quiz-q"><p>With losses, the net head for a turbine is…</p><button type="button" data-ok>Gross head minus losses</button><button type="button">Gross head plus losses</button><p class="quiz-why" hidden>Losses reduce what the turbine gets.</p></div>

<div class="quiz-q"><p>Power is proportional to…</p><button type="button" data-ok>Q × H</button><button type="button">Q²</button><p class="quiz-why" hidden>P = ηρgQH.</p></div>

</div>

<div class="tcard">

## In short
- Pumps add head; turbines remove it.
- P = ρgQH, then allow for efficiency.

</div>

</article>
