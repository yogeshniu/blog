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

</article>
