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

## HEC-14 4.1: abrupt expansion
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-2.png" loading="lazy" alt="HEC-14 Figure 4.2: water surface contours in an abrupt expansion (Watts, 1968)"><figcaption>HEC-14 Figure 4.2: water surface contours in an abrupt expansion (Watts, 1968)</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-1.png" loading="lazy" alt="HEC-14 Figure 4.1: transition shapes"><figcaption>HEC-14 Figure 4.1: transition shapes</figcaption></figure>
Besides velocity, the average depth at a distance L from the outlet is needed. Read y<sub>A</sub>/y<sub>o</sub> from the charts; L is counted in culvert widths.
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-3.png" loading="lazy" alt="HEC-14 Figure 4.3: average depth below a box culvert"><figcaption>HEC-14 Figure 4.3: average depth below a box culvert</figcaption></figure>
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-4.png" loading="lazy" alt="HEC-14 Figure 4.4: average depth below a pipe culvert"><figcaption>HEC-14 Figure 4.4: average depth below a pipe culvert</figcaption></figure>

Procedure: find V<sub>o</sub> and y<sub>o</sub>; compute Fr; get V<sub>A</sub> from the formula and y<sub>A</sub> from the chart; then the width of flow is W = Q / (V<sub>A</sub> y<sub>A</sub>).

**HEC-14 example.** Box 1524 mm, Q = 7.65 m³/s, 45° wingwalls, L = 3.1 m: y<sub>o</sub> = 1.036 m, V<sub>o</sub> = 4.84 m/s, y<sub>A</sub> = 0.269 m, V<sub>A</sub> = 5.82 m/s, width 7.72 m.

</div>

<div class="tcard">

## HEC-14 4.2: subcritical transition
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-5.png" loading="lazy" alt="HEC-14 Figure 4.5: a contraction into a culvert and an expansion out of it"><figcaption>HEC-14 Figure 4.5: a contraction into a culvert and an expansion out of it</figcaption></figure>
Write energy between sections, working from the known downstream normal depth:

<p class="hd-eq">z₄ − z₃ + y₄ + (1 − C<sub>e</sub>)(Q / (W₄ y₄))² / 2g = y₃ + (1 − C<sub>e</sub>)(Q / (W₃ y₃))² / 2g</p>

The right side holds the unknown y₃, so solve by trial. Keep y₂ at the entrance at least 1.1 y<sub>c</sub> to limit waves.

</div>

<div class="tcard">

## HEC-14 4.3: supercritical contraction
<figure class="em-fig hec-fig"><img src="/img/hec14/fig-4-6.png" loading="lazy" alt="HEC-14 Figure 4.6: wave fronts in a fast contraction"><figcaption>HEC-14 Figure 4.6: wave fronts in a fast contraction</figcaption></figure>
<p class="hd-eq">L = (W₁ − W₃) / (2 tan θ_w) = L₁ + L₂</p>
<p class="hd-eq">L₁ = W₁ / (2 tan β₁),   L₂ = W₃ / (2 tan(β₂ − θ_w))</p>
<p class="hd-eq">y₂ / y₁ = ½ (√(1 + 8 Fr₁² sin² β₁) − 1)</p>

The wall angle is chosen so that L₁ + L₂ equals L; then the reflected waves meet the wall ends and cancel.

</div>

<div class="tcard">

## HEC-14 4.4: supercritical expansion
Use the abrupt expansion method when Fr is below 3, the section is within three diameters and the slope is under 10%. Otherwise balance energy between the sections.

</div>

<div class="tcard">

## Why the jet does not fill the channel at once
Supercritical water carries its momentum straight ahead. It can only spread as fast as a surface wave travels sideways, and that wave is slower than the flow itself. So the jet widens as a narrow wedge. The higher the Froude number, the narrower the wedge: that is the meaning of tan θ ≤ 1/(3 Fr).

</div>

<div class="tcard">

## Flare angles in numbers

<p class="out-label">Results</p>

```text
Fr = 1.0: walls up to 18.4 degrees, about 1 across in 3 along
Fr = 1.5: walls up to 12.5 degrees, about 1 across in 4 along
Fr = 2.0: walls up to  9.5 degrees, about 1 across in 6 along
Fr = 3.0: walls up to  6.3 degrees, about 1 across in 9 along
Fr = 4.0: walls up to  4.8 degrees, about 1 across in 12 along
```

</div>

<div class="tcard">

## Worked example: how long is a flare?
A 1.5 m box with Fr = 2.5 must widen to 4.5 m before a basin.


<p class="out-label">Results</p>

```text
transition length = 11.2 m
```

Where space is short, the floor is also dropped: gravity then helps the water spread.

</div>

<div class="tcard">

## Contractions and waves
Narrowing a fast channel makes standing waves that cross from wall to wall. The designer either accepts higher walls or chooses the angle so that the reflected wave meets the wall end and cancels, which works well only at the design discharge.

| Problem seen | Cause | Remedy |
|---|---|---|
| Water leaves the walls in an expansion | flare too wide | longer transition |
| Diagonal waves down the channel | abrupt contraction | design for wave cancellation |
| Jet in the middle, eddies at sides | sudden expansion | gradual flare or basin with blocks |


<details><summary>Fr = 2. What flare is allowed, as a slope?</summary>

About **1 across in 6 along**.

</details>


<details><summary>Does an abrupt expansion reduce velocity?</summary>

A little, because the jet thins and spreads, but much less than the area suggests.

</details>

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

<div class="tcard">

## References
- FHWA (2006). HEC-14, Chapter 4.
- Watts, F. J. (1968). Hydraulics of Rigid Boundary Basins. PhD thesis, Colorado State University.
- US Army Corps of Engineers (1994). Hydraulic Design of Flood Control Channels, EM 1110-2-1601.
- Ippen, A. T. (1951). Mechanics of supercritical flow. Trans. ASCE 116, 268-295.
- Hinds, J. (1928). The hydraulic design of flume and siphon transitions. Trans. ASCE 92.

</div>

</article>
