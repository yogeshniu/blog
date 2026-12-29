+++
title = "HEC-14 notes 22: stilling wells"
description = "The US Army Corps stilling well for pipe outlets on steep slopes."
url = "/learn/hydraulics/ed-stilling-wells/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 88
weight = 88
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **stilling well** is a vertical pit at the end of a pipe. The water plunges down into it, turns upward, and spills out over the top at low speed.

</div>

<div class="tcard">

## Section
<svg class="em-svg" viewBox="0 0 440 180" role="img" aria-label="A steep pipe entering a vertical well, with water rising and leaving at the top" fill="none" stroke="currentColor" stroke-width="2"><path d="M30 20L180 110V165H290V55H420M50 10L205 100V55"/><path d="M55 22L200 115Q215 170 250 150Q275 120 260 60Q300 40 420 45" stroke="#1c7ed6" stroke-width="3"/><path d="M180 175H290M190 170L180 175L190 180M280 170L290 175L280 180" stroke="#e8590c"/><path d="M165 110V165M305 55V110" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="135" y="145">h₁</text><text x="312" y="90">h₂ = 2D</text><text x="222" y="100">D<tspan dy="3" font-size="10">W</tspan><tspan dy="-3"></tspan></text></g></svg>

</div>

<div class="tcard">

## Where it fits
It suits storm drains, median drains and pipe down-drains. Sand and silt are acceptable; large floating or rolling debris is not.

</div>

<div class="tcard">

## Sizing
| Quantity | How |
|---|---|
| Well diameter D<sub>W</sub> | from the HEC-14 chart of pipe size against discharge, 1 to 5 pipe diameters |
| Depth below pipe invert h₁ | from a chart against pipe slope, times D<sub>W</sub> |
| Height above invert h₂ | 2D or more |
| Total depth | h₁ + h₂ |
| Outlet protection | riprap for at least 3 D<sub>W</sub> downstream |

A screen over the top is for safety. Keep at least 75% of the area open.

</div>

<div class="tcard">

## Worked example
600 mm pipe, slope 1 in 2, Q = 0.424 m³/s. The charts give D<sub>W</sub> = 1.5 D and h₁/D<sub>W</sub> = 0.42.


<p class="out-label">Results</p>

```text
well diameter 0.90 m
depth below invert 0.38 m, above invert 1.20 m, total 1.58 m
riprap at least 2.7 m downstream
```

</div>

<div class="tcard">

## Why tailwater helps
A well set in a low spot, where water ponds around the outlet, dissipates better than one that spills freely.

</div>

<div class="tcard">

## HEC-14 Chapter 12: charts
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-12-1.png" loading="lazy" alt="HEC-14 Figure 12.1: USACE stilling well"><figcaption>HEC-14 Figure 12.1: USACE stilling well</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-12-2.png" loading="lazy" alt="HEC-14 Figure 12.2: well diameter from pipe diameter and discharge"><figcaption>HEC-14 Figure 12.2: well diameter from pipe diameter and discharge</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-12-3.png" loading="lazy" alt="HEC-14 Figure 12.3: depth below the invert against pipe slope"><figcaption>HEC-14 Figure 12.3: depth below the invert against pipe slope</figcaption></figure>

The tests gave good performance for K<sub>u</sub> Q/D^2.5 up to 10 (K<sub>u</sub> = 1.811 metric) with wells 1 to 5 pipe diameters across.

Procedure: fix pipe D and Q; read D<sub>W</sub>; read h₁/D<sub>W</sub> from the slope; take h₂ = 2D or more; total depth h₁ + h₂.

</div>

<div class="tcard">

## How it works
The pipe delivers water into the bottom of a vertical shaft. The jet hits the far wall and floor, turns upward, and spills over the top with low speed. The energy is spent in turbulence inside the well.

</div>

<div class="tcard">

## Sizing walk through
Pipe 0.9 m on a slope of 0.3 carrying 1.8 m³/s.


<p class="out-label">Results</p>

```text
discharge parameter = 4.2 (tests covered up to 10)
minimum depth above the invert h2 = 2D = 1.8 m
```

Then read the well diameter from Figure 12.2 and h₁/D<sub>W</sub> from Figure 12.3.

</div>

<div class="tcard">

## Advantages and limits
| For | Against |
|---|---|
| very small footprint | holds sediment and rubbish |
| no tailwater needed | a deep shaft needs excavation and a safety grate |
| works with steep incoming pipes | floating debris cannot pass |

</div>

<div class="tcard">

## Maintenance
Inspect after storms, remove sediment, and keep the grate secure. Where water stands in the well, consider mosquito breeding and drainage.


<details><summary>D = 1.0 m, Q = 3 m³/s. Is it within the tested range?</summary>

1.811 × 3 / 1 = 5.4, below 10: **yes**.

</details>


<details><summary>Why is a grate needed?</summary>

A deep open shaft is a fall and drowning hazard.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using it where logs and cobbles arrive.
- Making the well shallower than the chart value.
- Stopping the riprap at the rim.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Water leaves a stilling well…</p><button type="button" data-ok>Upward and over the top</button><button type="button">Through the bottom</button><button type="button">At higher speed than it entered</button><p class="quiz-why" hidden>The change of direction destroys energy.</p></div>

<div class="quiz-q"><p>The height above the pipe invert is at least…</p><button type="button" data-ok>2 D</button><button type="button">0.1 D</button><button type="button">20 D</button><p class="quiz-why" hidden>It may be larger if the site allows.</p></div>

<div class="quiz-q"><p>It should not be used where there is…</p><button type="button" data-ok>Large floating or rolling debris</button><button type="button">Fine sand</button><button type="button">A steep pipe</button><p class="quiz-why" hidden>Debris would block or damage it.</p></div>

</div>

<div class="tcard">

## In short
- A vertical well at a pipe end.
- Diameter and depth from charts.
- Protect downstream.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 12.
- US Army Corps of Engineers (1963). Impact type energy dissipators for storm-drainage outfalls: stilling well design. WES Technical Report 2-620.
- Grace, J. L. and Pickering, G. A. (1971). Evaluation of three energy dissipators for storm drain outlets. USAE WES.

</div>

</article>
