+++
title = "HEC-14 notes 19: riprap aprons"
description = "Sizing riprap aprons at culvert outlets and after other dissipators."
url = "/learn/hydraulics/ed-riprap-apron/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 85
weight = 85
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The **riprap apron** is the most common outlet protection, mainly for culverts up to about 1500 mm. It is a flat blanket of stone at zero grade. It removes little energy, but spreads the flow and protects the bed.

</div>

<div class="tcard">

## Plan view
<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Flaring apron of stones downstream of a pipe" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 60H90M20 90H90M90 50V100"/><path d="M90 50L360 10V140L90 100"/><g stroke="#e8590c"><circle cx="120" cy="65" r="8"/><circle cx="120" cy="88" r="8"/><circle cx="160" cy="55" r="9"/><circle cx="160" cy="88" r="9"/><circle cx="205" cy="48" r="9"/><circle cx="200" cy="100" r="9"/><circle cx="250" cy="40" r="9"/><circle cx="250" cy="75" r="9"/><circle cx="250" cy="108" r="9"/><circle cx="300" cy="35" r="9"/><circle cx="300" cy="115" r="9"/><circle cx="335" cy="75" r="9"/></g><g stroke="none" fill="currentColor" font-size="13"><text x="30" y="45">pipe D</text><text x="200" y="148">end width 3D + 2L/3</text></g></svg>

</div>

<div class="tcard">

## Stone size at a pipe outlet
<p class="hd-eq">D₅₀ = 0.2 D (Q / √(g D⁵))^(4/3) (D / TW)</p>

- Keep the tailwater TW between 0.4 D and 1.0 D. If unknown, use 0.4 D.
- If the pipe flow is supercritical, replace D by D' = (D + y<sub>n</sub>)/2.
- The formula assumes rock of specific gravity 2.65.

</div>

<div class="tcard">

## Apron size (example classes)
| Class | D₅₀ (mm) | Length | Depth |
|---|---|---|---|
| 1 | 125 | 4D | 3.5 D₅₀ |
| 2 | 150 | 4D | 3.3 D₅₀ |
| 3 | 250 | 5D | 2.4 D₅₀ |
| 4 | 350 | 6D | 2.2 D₅₀ |
| 5 | 500 | 7D | 2.0 D₅₀ |
| 6 | 550 | 8D | 2.0 D₅₀ |

</div>

<div class="tcard">

## Worked example
1.5 m pipe, Q = 2.33 m³/s, tailwater 0.5 m.


<p class="out-label">Results</p>

```text
tailwater used 0.6000000000000001 m, D50 needed 0.13 m, take class 2 (0.15 m)
apron 6 m long, 8.5 m wide at the end, 0.49 m thick
```

</div>

<div class="tcard">

## Stone after another dissipator
Where a basin releases water near critical velocity, size the stone from velocity:

<p class="hd-eq">D₅₀ = 0.692 / (S − 1) × V² / 2g</p>


<p class="out-label">Results</p>

```text
V = 2.0 m/s  D50 = 0.09 m
V = 3.0 m/s  D50 = 0.19 m
V = 4.0 m/s  D50 = 0.34 m
```

HEC-14 Appendix D compares several other sizing formulas. It does not recommend those that use velocity alone at pipe outlets, because they ignore tailwater.

</div>

<div class="tcard">

## HEC-14 10.2: apron details
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-10-4.png" loading="lazy" alt="HEC-14 Figure 10.4: placed riprap at culverts (Central Federal Lands Highway Division)"><figcaption>HEC-14 Figure 10.4: placed riprap at culverts (Central Federal Lands Highway Division)</figcaption></figure>
Width flares 1 in 3 each side. If TW is above the pipe diameter, find the downstream velocity from Figure 10.3 (previous lesson), size rock from velocity and run the apron to where the velocity is acceptable.

</div>

<div class="tcard">

## HEC-14 10.3: aprons after other dissipators
Extend the protection further the more the exit velocity exceeds the channel velocity. Always add a filter.

</div>

<div class="tcard">

## Appendix D: other sizing formulas
| Source | D₅₀ (metric) | Note |
|---|---|---|
| Berry | 0.0413 V² | velocity only, gave the largest sizes |
| Searcy | (0.692/(S − 1)) V²/2g | velocity only |
| Bohan, low tailwater | 0.25 D Fr<sub>o</sub> | |
| Bohan, high tailwater | D (0.25 Fr<sub>o</sub> − 0.15) | |
| Fletcher and Grace | 0.020 D (Q/(αD^2.5))^(4/3) (D/TW), α = 0.55 | the recommended form |

The appendix prints 0.020 with α = 0.55, while Section 10.2 prints 0.2 with √g. The two are the same formula written two ways.

</div>

<div class="tcard">

## Apron or basin?
An apron is a flat blanket of stone at bed level. It does not dissipate much energy; it protects the bed while the jet spreads and slows. It suits small pipes and modest velocities. Where the predicted stone becomes very large, move to a basin.

</div>

<div class="tcard">

## Stone size over a range of pipes

<p class="out-label">Results</p>

```text
pipe 0.6 m, Q = 0.4 m3/s, low tailwater: D50 = 0.11 m
pipe 0.9 m, Q = 1.2 m3/s, low tailwater: D50 = 0.18 m
pipe 1.2 m, Q = 2.5 m3/s, low tailwater: D50 = 0.24 m
pipe 1.5 m, Q = 4.5 m3/s, low tailwater: D50 = 0.31 m
```

Here TW is taken as 0.4 D, the value used when tailwater is unknown or very low.

</div>

<div class="tcard">

## Laying it out
| Feature | Detail |
|---|---|
| Surface level | flush with the channel bed, not a step |
| Sides | carried up the banks above the tailwater |
| Downstream edge | thickened or keyed in |
| Underlayer | geotextile or graded gravel |

</div>

<div class="tcard">

## Why aprons fail
- Stone too small or poorly graded.
- No filter, so soil washes through and the stone sinks.
- Placed as a mound that concentrates flow round its edges.
- Too short, so scour simply moves to its end.


<details><summary>What should you do if the computed D₅₀ is larger than the stone available?</summary>

Change the design: a riprap basin, a concrete basin, or lower the outlet velocity first.

</details>


<details><summary>Why must the apron not stick up above the bed?</summary>

It would act as a weir and cause scour at its downstream edge and sides.

</details>

</div>

<div class="tcard">

## Common mistakes
- An apron too short, which only moves the erosion downstream.
- No filter under the stone.
- Never inspecting it after floods.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Lower tailwater needs…</p><button type="button" data-ok>Larger stone</button><button type="button">Smaller stone</button><button type="button">No stone</button><p class="quiz-why" hidden>D₅₀ goes with D/TW.</p></div>

<div class="quiz-q"><p>A riprap apron mainly…</p><button type="button" data-ok>Protects the bed and spreads the flow</button><button type="button">Creates a strong jump</button><button type="button">Removes most of the energy</button><p class="quiz-why" hidden>It is protection more than dissipation.</p></div>

<div class="quiz-q"><p>D₅₀ means…</p><button type="button" data-ok>Half the stone by weight is smaller than this</button><button type="button">The largest stone</button><button type="button">The apron depth</button><p class="quiz-why" hidden>It is the median size.</p></div>

</div>

<div class="tcard">

## In short
- D₅₀ from discharge, pipe size and tailwater.
- Length 4D to 8D, growing with stone size.
- Filter, flare and inspect.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Sections 10.2 and 10.3 and Appendix D.
- Fletcher, B. P. and Grace, J. L. (1972). USAE WES Misc. Paper H-72-5.
- Searcy, J. K. (1967). Use of Riprap for Bank Protection. FHWA.
- Urban Drainage and Flood Control District (2004). Drainage Criteria Manual, Denver.

</div>

</article>
