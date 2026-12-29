+++
title = "Stability 8: the P-delta effect"
description = "How axial load acting through sideways displacement adds moment in beam-columns and sway frames."
url = "/learn/structures/stab-p-delta/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 29
weight = 29
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A member that carries both bending and compression is a **beam-column**. The compression makes the bending worse.

</div>

<div class="tcard">

## The effect
A sideways load bends the member by δ. The axial load P now acts with a lever arm δ and adds a moment **P × δ**. That extra moment bends it more, which adds more moment.

<p class="hd-eq">M ≈ M₀ / (1 − P/P_cr)</p>

M₀ is the moment from the sideways load alone.

</div>

<div class="tcard">

## Watch

{{< youtube id="1N9JVzZkWLY" title="What is P-Delta Analysis on buildings? Explained in depth." >}}

<p class="flow-cap">What is P-Delta Analysis on buildings? Explained in depth., by innotutorial on YouTube (4:01)</p>

</div>

<div class="tcard">

## Two kinds
- **P-δ (small delta):** bending of one member between its ends.
- **P-Δ (big delta):** sway of a whole frame, with floors moving sideways.

<svg class="em-svg" viewBox="0 0 320 180" role="img" aria-label="A frame swaying with vertical loads acting through the sway" fill="none" stroke="currentColor" stroke-width="2"><path d="M60 160V50H200V160" stroke-dasharray="6 5"/><path d="M60 160Q75 100 100 50H240Q215 100 200 160" stroke="#1c7ed6" stroke-width="4"/><path d="M100 15V45M93 34L100 47L107 34M240 15V45M233 34L240 47L247 34" stroke="#e8590c" stroke-width="3"/><path d="M60 40H98"/><g stroke="none" fill="currentColor" font-size="14"><text x="72" y="33">Δ</text><text x="112" y="25">P</text><text x="252" y="25">P</text></g></svg>

</div>

<div class="tcard">

## Worked example
A pinned member has EI = 2000 kNm², L = 5 m, a uniform side load of 6 kN/m and an axial load of 250 kN.


<p class="out-label">Results</p>

```text
P_cr = 790 kN
M0 = w L²/8 = 18.8 kNm
amplification = 1.46
M = 27.4 kNm
```

Ignoring the effect would miss a large part of the moment.

</div>

<div class="tcard">

## A frame storey
For sway, a common check uses the **stability coefficient** θ = P Δ / (V h), with total vertical load P, storey drift Δ, storey shear V and height h.


<p class="out-label">Results</p>

```text
θ = 3000 × 0.012 / (150 × 3.0) = 0.08
moments grow by about 1.09
```

Codes set the limit below which the effect may be ignored.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A member has P/P_cr = 0.4 and M₀ = 30 kNm. Find the amplified moment.</summary>


<p class="out-label">Results</p>

```text
M = 30 / (1 − 0.4) = 50 kNm
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Adding axial and bending stresses without amplification.
- Forgetting frame sway when columns carry heavy load.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The extra moment is caused by…</p><button type="button" data-ok>Axial load acting through the displacement</button><button type="button">A change of material</button><p class="quiz-why" hidden>It is geometry.</p></div>

<div class="quiz-q"><p>P-Δ refers to…</p><button type="button" data-ok>Sway of the whole storey</button><button type="button">Temperature</button><p class="quiz-why" hidden>P-δ is within one member.</p></div>

<div class="quiz-q"><p>As P/P_cr rises, the moment…</p><button type="button" data-ok>Grows</button><button type="button">Falls</button><p class="quiz-why" hidden>The factor 1/(1 − P/P_cr) increases.</p></div>

</div>

<div class="tcard">

## In short
- Compression magnifies bending.
- M ≈ M₀/(1 − P/P_cr).

</div>

</article>
