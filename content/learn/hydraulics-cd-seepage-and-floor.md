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
