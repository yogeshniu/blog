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

## HEC-14 9.4: design charts and dimensions
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-13.png" loading="lazy" alt="HEC-14 Figure 9.13: USBR Type VI impact basin"><figcaption>HEC-14 Figure 9.13: USBR Type VI impact basin</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-14.png" loading="lazy" alt="HEC-14 Figure 9.14: design curve H_o/W_B against Fr"><figcaption>HEC-14 Figure 9.14: design curve H<sub>o</sub>/W<sub>B</sub> against Fr</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-9-15.png" loading="lazy" alt="HEC-14 Figure 9.15: energy loss compared with a hydraulic jump"><figcaption>HEC-14 Figure 9.15: energy loss compared with a hydraulic jump</figcaption></figure>

Table 9.2 (metric, m). Round W<sub>B</sub> to the nearest row; do not interpolate.

| W<sub>B</sub> | h₁ | h₂ | h₃ | h₄ | L | L₁ | L₂ |
|---|---|---|---|---|---|---|---|
| 1.0 | 0.79 | 0.38 | 0.17 | 0.43 | 1.40 | 0.59 | 0.79 |
| 2.0 | 1.54 | 0.75 | 0.33 | 0.83 | 2.68 | 1.14 | 1.54 |
| 3.0 | 2.30 | 1.12 | 0.50 | 1.25 | 4.02 | 1.72 | 2.30 |
| 4.0 | 3.12 | 1.51 | 0.67 | 1.67 | 5.33 | 2.28 | 3.08 |
| 5.0 | 3.82 | 1.87 | 0.83 | 2.08 | 6.52 | 2.84 | 3.82 |
| 6.0 | 4.60 | 2.25 | 1.00 | 2.50 | 7.98 | 3.42 | 4.60 |

| W<sub>B</sub> | W₁ | W₂ | t₁ | t₂ | t₃ | t₄ | t₅ |
|---|---|---|---|---|---|---|---|
| 1.0 | 0.08 | 0.26 | 0.15 | 0.15 | 0.15 | 0.15 | 0.08 |
| 2.0 | 0.15 | 0.55 | 0.15 | 0.15 | 0.15 | 0.15 | 0.08 |
| 3.0 | 0.22 | 0.83 | 0.20 | 0.20 | 0.22 | 0.20 | 0.08 |
| 4.0 | 0.30 | 0.91 | 0.20 | 0.28 | 0.25 | 0.25 | 0.10 |
| 5.0 | 0.39 | 0.91 | 0.22 | 0.31 | 0.30 | 0.30 | 0.15 |
| 6.0 | 0.45 | 0.91 | 0.25 | 0.36 | 0.35 | 0.35 | 0.19 |

The manual also lists the half-metre widths.

</div>

<div class="tcard">

## Layout rules
- Tailwater is not required, but helps; keep it no higher than h₃ + h₂/2.
- Floor horizontal. Entry slopes up to 15° (27%) work directly; steeper pipes need a level length of at least four pipe widths first (useful for gentler ones too).
- If a jump can form in that level pipe and it flows full, add an air vent about one sixth of the pipe diameter.
- Support the hanging baffle at its centre.

</div>

<div class="tcard">

## Why a hanging wall works
The jet hits a vertical wall hung across the box. It is turned down and back, loses its forward momentum, and leaves under the wall with much less speed. Because the wall does the work, no tailwater jump is needed. That is why the basin removes more energy than a free jump at the same Froude number.

</div>

<div class="tcard">

## Using the design curve
1. Find the outlet area A, then y<sub>e</sub> = √(A/2) and V<sub>o</sub> = Q/A.
2. Compute Fr = V<sub>o</sub>/√(g y<sub>e</sub>).
3. Compute H<sub>o</sub> = y<sub>e</sub> + V<sub>o</sub>²/2g.
4. Read H<sub>o</sub>/W<sub>B</sub> from the curve at your Fr.
5. Divide to get W<sub>B</sub>, round, and take the other sizes from Table 9.2.

</div>

<div class="tcard">

## Worked sizing
A 900 mm pipe carries 2.5 m³/s with outlet area 0.45 m².


<p class="out-label">Results</p>

```text
ye = 0.47 m, V = 5.56 m/s, Fr = 2.58, Ho = 2.05 m
with Ho/WB read as about 0.7: WB = 2.92 m, take 3.0 m
```

Read the ratio from the chart yourself; the value here is only a reading for the illustration.

</div>

<div class="tcard">

## Installation points
| Point | Reason |
|---|---|
| Keep the entry pipe level near the basin | the jet must strike the wall correctly |
| Provide a notch or drain | the box must empty between floods |
| Riprap at the exit | the flow still carries some speed |
| Grating or fence where people pass | deep box and fast water |


<details><summary>Why can sediment be a problem?</summary>

It settles in the box when flows are small and may block the opening under the wall until the next flood flushes it.

</details>


<details><summary>When is a larger basin not better?</summary>

An oversize box lets the jet spread and miss the wall's effective zone, and costs more.

</details>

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

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 9.4.
- American Society of Civil Engineers (1957). J. Hydraulics Division, paper 1406.
- AASHTO (1999, 2005). Model Drainage Manual.
- Peterka, A. J. (1978). USBR Engineering Monograph 25.

</div>

</article>
