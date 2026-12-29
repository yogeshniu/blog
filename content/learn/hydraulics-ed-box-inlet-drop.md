+++
title = "HEC-14 notes 21: box inlet drop"
description = "The box inlet drop: a long crest on three sides for large flows at low head."
url = "/learn/hydraulics/ed-box-inlet-drop/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 87
weight = 87
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Where the channel is narrow but the flood is large, fold the weir crest into a **box**. Water spills in over the end and both sides.

</div>

<div class="tcard">

## Plan view
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Plan of a box inlet with flow entering over three sides" fill="none" stroke="currentColor" stroke-width="2"><path d="M110 55H240V35M110 55V115H240V135M240 55L300 55L390 30M240 115L300 115L390 140"/><path d="M60 85H105M92 77L107 85L92 93M170 20V50M162 37L170 52L178 37M170 150V120M162 133L170 118L178 133" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="155" y="90">box inlet</text><text x="250" y="30">headwall</text><text x="330" y="90">stilling basin</text></g></svg>

<p class="hd-eq">crest length L<sub>c</sub> = W₂ + 2 L₁</p>

</div>

<div class="tcard">

## Which part controls the flow?
Either the long crest or the opening in the headwall limits the discharge. Calculate the head for both and take the **larger**.

<p class="hd-eq">crest: y₀ = (Q / (0.43 √(2g) L<sub>c</sub>))^(2/3)</p>
<p class="hd-eq">headwall: y₀ = (Q / (C₂ √(2g) W₂))^(2/3) − C<sub>H</sub></p>

C₂ and C<sub>H</sub> are read from HEC-14 charts. When the crest controls, further corrections for low head, box shape, approach width and dikes are applied.

</div>

<div class="tcard">

## Limits
Drop from 0.6 to 3.7 m, approach channel level with the crest, outlet no wider than the channel.

</div>

<div class="tcard">

## Worked example
Q = 7.1 m³/s, box 1.2 m wide and 1.2 m long, drop 1.2 m. Charts give C₂ = 0.43 and C<sub>H</sub> = 0.588 m.


<p class="out-label">Results</p>

```text
head for crest control    1.02 m
head for headwall control 1.54 m  (larger, so it controls)
straight section at least 1.83 m
tailwater over basin floor at least 0.84 m, end sill 0.14 m
```

</div>

<div class="tcard">

## The outlet
| Element | Rule |
|---|---|
| Straight section L₂ | at least y<sub>c</sub> (0.2 W₂/L₁ + 1) |
| Flared basin L₃ | larger of L<sub>c</sub> W₂/(2 L₁) and (W₃ − W₂)/(2z) |
| Flare z | 0 to 0.5 each side |
| Tailwater depth | 1.6 y<sub>c</sub> at the exit |
| End sill and longitudinal sills | one sixth of the tailwater depth |
| Wall above water surface | one third of the tailwater depth |

</div>

<div class="tcard">

## HEC-14 11.2: figures and correction charts
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-4.png" loading="lazy" alt="HEC-14 Figure 11.4: box inlet drop structure"><figcaption>HEC-14 Figure 11.4: box inlet drop structure</figcaption></figure>
With crest control, multiply the weir coefficient by the corrections for low head, inlet shape (only if W₁/L<sub>c</sub> is 3 or more), approach width (only if W₁/L<sub>c</sub> is under 3) and dikes. The charts are good to about 7% without dikes, 15% with them; headwall curves to about 10%.
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-5.png" loading="lazy" alt="HEC-14 Figure 11.5: discharge coefficient and low head correction"><figcaption>HEC-14 Figure 11.5: discharge coefficient and low head correction</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-6.png" loading="lazy" alt="HEC-14 Figure 11.6: correction for box inlet shape"><figcaption>HEC-14 Figure 11.6: correction for box inlet shape</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-7.png" loading="lazy" alt="HEC-14 Figure 11.7: correction for approach channel width"><figcaption>HEC-14 Figure 11.7: correction for approach channel width</figcaption></figure>

Table 11.1, dike correction C<sub>E</sub>:

| L₁/W₂ \ W₄/W₂ | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 |
|---|---|---|---|---|---|---|---|
| 0.5 | 0.90 | 0.96 | 1.00 | 1.02 | 1.04 | 1.05 | 1.05 |
| 1.0 | 0.80 | 0.88 | 0.93 | 0.96 | 0.98 | 1.00 | 1.01 |
| 1.5 | 0.76 | 0.83 | 0.88 | 0.92 | 0.94 | 0.96 | 0.97 |
| 2.0 | 0.76 | 0.83 | 0.88 | 0.92 | 0.94 | 0.96 | 0.97 |

Headwall control charts:
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-8.png" loading="lazy" alt="HEC-14 Figure 11.8: discharge coefficient C₂"><figcaption>HEC-14 Figure 11.8: discharge coefficient C₂</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-11-10.png" loading="lazy" alt="HEC-14 Figure 11.10: head correction C_H/h_o when h_o/W₂ exceeds 1/4"><figcaption>HEC-14 Figure 11.10: head correction C<sub>H</sub>/h<sub>o</sub> when h<sub>o</sub>/W₂ exceeds 1/4</figcaption></figure>

</div>

<div class="tcard">

## Procedure and outlet details
1. Trial h<sub>o</sub>, L₁, W₂.
2. Crest control head.
3. Headwall control head.
4. Take the larger; correct it if the crest controls.
5. Critical depths in the straight and flared sections.
6. Lengths L₂ and L₃.
7. Outlet depth: 1.6 y<sub>c3</sub> if the exit width is under 11.5 y<sub>c3</sub>, otherwise a separate expression (equation 11.26).
8. End sill and longitudinal sills: two sills if W₃ is under 2.5 W₂, four if wider.
9. Wall freeboard y₃/3; wingwalls flared 45 to 60° with 30 to 45° top slope.

</div>

<div class="tcard">

## Why a box
A straight crest is only as long as the channel is wide. A box projecting upstream adds its two sides to the crest, so a large flow passes at a small head. The water then leaves through the narrower headwall opening.

</div>

<div class="tcard">

## Crest length gained

<p class="out-label">Results</p>

```text
box length 0.0 m: crest 2.0 m, head 1.64 m
box length 1.0 m: crest 4.0 m, head 1.03 m
box length 2.0 m: crest 6.0 m, head 0.79 m
box length 3.0 m: crest 8.0 m, head 0.65 m
```

The head falls quickly at first. After a point the headwall opening controls, and a longer box no longer helps.

</div>

<div class="tcard">

## Order of design
| Step | Result |
|---|---|
| Trial box size | W₂ and L₁ |
| Head at crest and at opening | the larger governs |
| Corrections | low head, shape, approach, dikes |
| Outlet depth and lengths | L₂, L₃ |
| Sills and walls | finishing |

</div>

<div class="tcard">

## Site cautions
- Debris can blanket the long crest; provide a trash barrier where needed.
- Dikes close to the crest reduce discharge.
- The corrections are read from charts, so keep the chart limits in mind.


<details><summary>W₂ = 1.5 m and L₁ = 2 m. What is the crest length?</summary>

**5.5 m**.

</details>


<details><summary>If the headwall formula gives the larger head, which controls?</summary>

The **headwall opening**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Checking only crest control.
- Allowing the structure to be drowned by tailwater without redesign.
- Making the outlet wider than the channel.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The crest length of a box inlet is…</p><button type="button" data-ok>Width plus twice the length</button><button type="button">Width only</button><button type="button">Length only</button><p class="quiz-why" hidden>Water enters over three sides.</p></div>

<div class="quiz-q"><p>Of the two calculated heads, use…</p><button type="button" data-ok>The larger</button><button type="button">The smaller</button><button type="button">The average</button><p class="quiz-why" hidden>The more restrictive section controls.</p></div>

<div class="quiz-q"><p>A box inlet is useful because it…</p><button type="button" data-ok>Passes large flows at low head</button><button type="button">Needs no basin</button><button type="button">Removes sediment</button><p class="quiz-why" hidden>The crest is long.</p></div>

</div>

<div class="tcard">

## In short
- Long crest on three sides.
- Check crest and headwall control.
- Outlet sized from critical depth.

</div>

<div class="tcard">

## References
- FHWA (2006). HEC-14, Section 11.2.
- Blaisdell, F. W. and Donnelly, C. A. (1956). The box inlet drop spillway and its outlet. Trans. ASCE 121, 955-986.

</div>

</article>
