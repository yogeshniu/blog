+++
title = "HEC-14 notes 5: flow transitions"
description = "Wingwalls and transitions: abrupt expansions, flare angle and transition losses."
url = "/learn/hydraulics/ed-flow-transitions/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 71
weight = 71
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **transition** joins two different sections, such as a culvert and a channel. The common shapes are straight line, cylindrical quadrant, warped, wedge and square end.

</div>

<div class="tcard">

## What happens at a sudden expansion
When fast water leaves the barrel and spreads out, the depth falls quickly. Depth energy turns into speed, so the velocity **on the apron can be higher than at the outlet**.

<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="Plan view of a culvert outlet with wingwalls flaring at angle theta" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 60H150L380 20M20 110H150L380 150"/><path d="M150 60H380" stroke-dasharray="6 5"/><path d="M40 85H190Q260 85 330 55M190 85Q260 85 330 115" stroke="#1c7ed6" stroke-width="3"/><path d="M230 60A80 80 0 0 0 229 47" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="13"><text x="240" y="54">θ</text><text x="70" y="50">culvert, width Wo</text><text x="390" y="90">W₂</text></g></svg>

For Fr between 1 and 3, HEC-14 estimates the average apron velocity VA:

<p class="hd-eq">box:  V<sub>A</sub> / V<sub>o</sub> = 1.65 − 0.3 Fr</p>
<p class="hd-eq">pipe:  V<sub>A</sub> / V<sub>o</sub> = 1.65 − 0.45 Q / √(g D⁵)</p>

</div>

<div class="tcard">

## How fast may the walls spread?
Water cannot turn sharply at high speed. The flow follows the walls only if

<p class="hd-eq">tan θ ≤ 1 / (3 Fr)</p>

and the width after length L is then W₂ = Wo + 2 L tan θ. Flaring more, such as 45° wingwalls, leaves dead space that the flow does not fill.


<p class="out-label">Results</p>

```text
Fr = 1.52
apron velocity VA = 5.78 m/s  (higher than 4.84 m/s)
best flare angle = 12.4 degrees
```

</div>

<div class="tcard">

## Gentle (subcritical) transitions
- Keep the depth away from critical (avoid 0.9 to 1.1 times yc), or waves form.
- Flare no more than about 12.5° on each side (about 1 in 4.5).
- Energy loss is a coefficient times the change in velocity head:

<p class="hd-eq">H<sub>L</sub> = C × | V₂²/2g − V₁²/2g |</p>

| Shape | Contraction C | Expansion C |
|---|---|---|
| Warped | 0.10 | 0.20 |
| Cylindrical quadrant | 0.15 | 0.25 |
| Wedge | 0.30 | 0.50 |
| Straight line | 0.30 | 0.50 |
| Square end | 0.30 | 0.75 |

Smooth shapes lose less energy. For a **dissipator**, losing energy is not bad, so cost and scour decide.

</div>

<div class="tcard">

## Fast (supercritical) transitions
Narrowing fast flow makes standing waves. Avoid it if you can. If a jump is acceptable, the walls can be laid out so the waves cancel. For spreading fast flow, use the estimate above when Fr is below 3, the distance is within three culvert widths and the slope is under 10%.

</div>

<div class="tcard">

## Common mistakes
- Assuming wingwalls always slow the water.
- Flaring at 45° and counting on the full width.
- Designing a transition close to critical depth.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Just after a sudden expansion of fast flow, velocity can…</p><button type="button" data-ok>Rise above the outlet velocity</button><button type="button">Only fall</button><button type="button">Become zero</button><p class="quiz-why" hidden>The depth drops, and that energy becomes speed.</p></div>

<div class="quiz-q"><p>A higher Froude number needs walls that flare…</p><button type="button" data-ok>More gently</button><button type="button">More sharply</button><button type="button">At 90°</button><p class="quiz-why" hidden>tan θ = 1/(3Fr).</p></div>

<div class="quiz-q"><p>Which shape loses least energy?</p><button type="button" data-ok>Warped</button><button type="button">Square end</button><button type="button">Wedge</button><p class="quiz-why" hidden>It turns the flow most smoothly.</p></div>

</div>

<div class="tcard">

## In short
- Abrupt expansion can speed water up at first.
- Flare gently: tan θ = 1/(3Fr).
- Keep transitions away from critical depth.

</div>

</article>
