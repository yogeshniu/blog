+++
title = "HEC-14 notes 17: impact basin"
description = "The USBR Type VI impact basin: a small box with a hanging baffle wall."
url = "/learn/hydraulics/ed-impact-basin/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 83
weight = 83
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The **USBR Type VI impact basin** is a small concrete box with a thick wall hanging across it. The jet hits the wall, is thrown back and down, and loses energy in the churning. It needs **no tailwater**.

</div>

<div class="tcard">

## Side view
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Pipe jet striking a hanging baffle inside a box, water leaving over an end sill" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 45H110M20 70H110M110 20V150H340V125L360 150H420"/><path d="M230 40H250V115H230V55H215V40Z" fill="#e8590c" stroke="#e8590c"/><path d="M30 58H215Q232 70 222 115Q190 150 145 130Q130 100 175 95" stroke="#1c7ed6" stroke-width="3"/><path d="M250 135Q300 140 340 110Q370 115 420 115" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="262" y="60">hanging baffle</text><text x="300" y="165">end sill</text></g></svg>

</div>

<div class="tcard">

## Limits
| | Limit |
|---|---|
| Discharge | about 11.3 m³/s per box |
| Entry velocity | about 15.2 m/s |
| Debris and sediment | little |

Notches in the baffle let it flush itself clear after dry spells, and water can pass over the top if it blocks.

</div>

<div class="tcard">

## Method
1. Find the flow area A at the outlet and y<sub>e</sub> = √(A/2).
2. Find the energy H₀ = y<sub>e</sub> + V₀²/2g and Fr = V₀/√(g y<sub>e</sub>).
3. Read H₀/W<sub>B</sub> from the HEC-14 chart, and so the width W<sub>B</sub>.
4. Take all other dimensions from the HEC-14 table for that width.
5. Find the exit velocity from the energy left, using the loss ratio H<sub>L</sub>/H₀ from the second chart.

<p class="hd-eq">Q / (W<sub>B</sub> V<sub>B</sub>) + V<sub>B</sub>² / 2g = H₀ (1 − H<sub>L</sub>/H₀)</p>

</div>

<div class="tcard">

## Worked example
1.219 m pipe, Q = 8.5 m³/s at 12.19 m/s, on a steep slope with no tailwater. The charts give H₀/W<sub>B</sub> = 1.68 and a loss of 67%.


<p class="out-label">Results</p>

```text
ye = 0.590 m   Fr = 5.07   H0 = 8.17 m
width from chart 4.86 m, take 5.0 m
exit velocity 6.9 m/s instead of 12.2 m/s
```

The equation has two positive answers. With no tailwater take the fast one; with enough tailwater take the slow one.

</div>

<div class="tcard">

## Common mistakes
- Using it where logs and boulders arrive.
- Interpolating block sizes without the table.
- Forgetting riprap downstream when the exit is still fast.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The impact basin needs tailwater…</p><button type="button" data-ok>No</button><button type="button">Yes, always</button><button type="button">Twice the pipe size</button><p class="quiz-why" hidden>The baffle does the work.</p></div>

<div class="quiz-q"><p>Energy is mainly lost by…</p><button type="button" data-ok>The jet striking the hanging wall</button><button type="button">A long smooth floor</button><button type="button">Infiltration</button><p class="quiz-why" hidden>Impact and turbulence.</p></div>

<div class="quiz-q"><p>For larger discharges one can…</p><button type="button" data-ok>Use more than one basin side by side</button><button type="button">Ignore the limit</button><button type="button">Remove the baffle</button><p class="quiz-why" hidden>Each box has a size limit.</p></div>

</div>

<div class="tcard">

## In short
- A compact box for small, fast flows.
- Width from a chart, sizes from a table.
- No tailwater needed, little debris allowed.

</div>

</article>
