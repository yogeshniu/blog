+++
title = "Canal drops 5: seepage and floor"
description = "Bligh creep, Lane weighted creep, Khosla exit gradient and floor thickness."
url = "/learn/hydraulics/cd-seepage-and-floor/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 94
weight = 94
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Water held above the crest seeps under the structure. It can lift the floor (**uplift**) or carry soil out at the end (**piping**). The floor and cutoffs must prevent both.

<svg class="em-svg" viewBox="0 0 440 165" role="img" aria-label="Seepage path under the floor, down and up the two cutoffs" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 60H150V35H180L185 90H350V60H420"/><path d="M50 90H350V105H50Z"/><path d="M60 105V140M340 105V155" stroke-width="5"/><path d="M40 62V88L55 92V148H66V112H332V163H348V92L385 65M373 66L385 65L382 77" stroke="#e8590c" stroke-width="3"/><path d="M20 25H145" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="40" y="18">water held upstream</text><text x="150" y="128">creep path</text><text x="75" y="152">cutoff 1</text><text x="270" y="152">cutoff 2</text></g></svg>

</div>

<div class="tcard">

## Bligh's creep theory
Water creeps along the underside. The head is lost evenly along that path, counting both faces of each cutoff.

<p class="hd-eq">required creep length L = C H<sub>s</sub></p>

| Soil | Bligh C |
|---|---|
| light sand and silt | 18 |
| fine micaceous sand | 15 |
| coarse sand | 12 |
| sand with boulders and gravel | 5 to 9 |

H<sub>s</sub> is the seepage head, taken with water at crest level upstream and none downstream.

</div>

<div class="tcard">

## Lane's weighted creep
Flat paths leak more easily than vertical ones, so they count one third:

<p class="hd-eq">L<sub>w</sub> = (horizontal length)/3 + vertical length ≥ C<sub>L</sub> H<sub>s</sub></p>

| Soil | Lane C<sub>L</sub> |
|---|---|
| very fine sand or silt | 8.5 |
| fine sand | 7 |
| medium sand | 6 |
| coarse sand | 5 |
| gravel | 3 to 4 |

</div>

<div class="tcard">

## Khosla's exit gradient
This is the better check against piping. With floor length b and downstream cutoff depth d:

<p class="hd-eq">G<sub>E</sub> = (H<sub>s</sub>/d) · 1/(π √λ),   λ = (1 + √(1 + α²))/2,   α = b/d</p>

| Soil | Safe exit gradient |
|---|---|
| shingle | 1/4 to 1/5 |
| coarse sand | 1/5 to 1/6 |
| fine sand | 1/6 to 1/7 |

With no downstream cutoff the gradient becomes very large, so a cutoff is always provided.

</div>

<div class="tcard">

## Floor thickness
<p class="hd-eq">t = (4/3) h / (G − 1)</p>

h = uplift head remaining at that point and G = specific gravity of concrete or masonry (about 2.24). The factor 4/3 is the safety margin.


<p class="out-label">Results</p>

```text
alpha = 10.67  lambda = 5.86  exit gradient = 0.158  (1 in 6.3)
thickness for h = 1.0 m: 1.08 m
```


<details><summary>Coarse sand, H<sub>s</sub> = 2 m. What creep length does Bligh need?</summary>

L = 12 × 2 = **24 m**.

</details>

</div>

<div class="tcard">

## The exit gradient chart
<figure class="em-fig hec-fig"><img src="/img/cd/khosla-chart.png" loading="lazy" alt="Khosla&#x27;s relation between α = b/d and the exit gradient"><figcaption>Khosla's relation between α = b/d and the exit gradient</figcaption></figure>

To use it: find α, read the value, multiply by H<sub>s</sub>/d. A longer floor moves you right and lowers the value slowly; a deeper cutoff acts twice, raising d and lowering α.


<p class="out-label">Results</p>

```text
 d (m)   alpha   G_E     1 in
  1.0    20.0  0.221    4.5
  1.5    13.3  0.178    5.6
  2.0    10.0  0.152    6.6
  2.5     8.0  0.135    7.4
  3.0     6.7  0.121    8.2
```

</div>

<div class="tcard">

## Uplift along the floor
<figure class="em-fig hec-fig"><img src="/img/cd/uplift.png" loading="lazy" alt="The worked example: seepage head left under each point of the floor"><figcaption>The worked example: seepage head left under each point of the floor</figcaption></figure>

In Bligh's method the head falls in proportion to the creep length passed. The cutoffs use up head without adding floor length, which is why they are efficient.

</div>

<div class="tcard">

## Why the floor is thickest near the crest
Uplift is largest just downstream of the point where the water on top becomes shallow. Upstream of the crest the water above the floor presses down and balances the uplift, so a nominal thickness is enough there. Downstream, the floor's own weight must resist it, and in the jump trough there is little water on top.

</div>

<div class="tcard">

## Ways to reduce uplift
| Measure | Effect |
|---|---|
| Upstream floor or blanket | head is lost before the water reaches the crest |
| Upstream cutoff | same, in less length |
| Pressure relief holes with filter | release pressure safely near the downstream end |
| Deeper downstream cutoff | mainly lowers the exit gradient, but raises uplift on the floor |

The last row matters: a downstream cutoff holds pressure back under the floor. Put length upstream to cut uplift, and depth downstream to cut the exit gradient.

</div>

<div class="tcard">

## Filters
Where seepage comes out, graded layers of sand and gravel or a geotextile let water escape and keep soil in. A filter is cheaper than a failure.

</div>

<div class="tcard">

## Minimum dimensions
Department standards commonly set a minimum floor thickness of about 0.3 to 0.5 m and a minimum cutoff depth below the scour depth. Check the local standard.


<details><summary>H<sub>s</sub> = 1.5 m, fine sand, safe G<sub>E</sub> = 1/6, b = 12 m. Is a 1.5 m cutoff enough?</summary>

α = 8, λ = 4.53, G<sub>E</sub> = (1.5/1.5)/(π×2.13) = 0.150. Safe is 0.167, so **yes**.

</details>

</div>

<div class="tcard">

## Common mistakes
- Counting a cutoff only once. The path goes down one face and up the other.
- Making the downstream floor thin because the water there looks calm.
- Using Bligh alone on an important structure.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Piping begins at…</p><button type="button" data-ok>The downstream end, where seepage comes out</button><button type="button">The crest</button><button type="button">The upstream water surface</button><p class="quiz-why" hidden>High exit gradient washes grains out.</p></div>

<div class="quiz-q"><p>A deeper downstream cutoff…</p><button type="button" data-ok>Reduces the exit gradient</button><button type="button">Raises it</button><button type="button">Has no effect</button><p class="quiz-why" hidden>G<sub>E</sub> varies with 1/d.</p></div>

<div class="quiz-q"><p>In Lane's method, horizontal creep counts…</p><button type="button" data-ok>One third</button><button type="button">Double</button><button type="button">The same as vertical</button><p class="quiz-why" hidden>Flat contact is weaker.</p></div>

</div>

<div class="tcard">

## In short
- Provide enough creep length.
- Check the exit gradient.
- Make the floor heavy enough for the uplift.

</div>

<div class="tcard">

## References
- Bligh, W. G. (1910). The Practical Design of Irrigation Works.
- Lane, E. W. (1935). Security from under-seepage: masonry dams on earth foundations. Trans. ASCE 100.
- Khosla, A. N., Bose, N. K. and Taylor, E. M. (1936). Design of Weirs on Permeable Foundations. CBIP Publication 12.

</div>

</article>
