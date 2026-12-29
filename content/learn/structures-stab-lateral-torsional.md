+++
title = "Stability 9: beams that twist"
description = "Lateral-torsional buckling: why a deep beam can move sideways and twist, and how restraint prevents it."
url = "/learn/structures/stab-lateral-torsional/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 30
weight = 30
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Columns are not the only members that buckle. A tall, narrow **beam** in bending can suddenly move sideways and twist. This is **lateral-torsional buckling** (LTB).

</div>

<div class="tcard">

## Why it happens
Bending puts the top flange in **compression**. That flange wants to buckle like a column. It cannot move down because the web holds it, so it moves **sideways**. The bottom flange is in tension and holds back, so the beam also twists.

<svg class="em-svg" viewBox="0 0 320 170" role="img" aria-label="I section moving sideways and twisting" fill="none" stroke="currentColor" stroke-width="3"><path d="M50 30H110M80 30V130M50 130H110" stroke-dasharray="6 5"/><path d="M180 45L238 20M209 32L232 128M202 140L260 116" stroke="#1c7ed6"/><path d="M125 75H165M153 67L167 75L153 83" stroke="#e8590c"/><g stroke="none" fill="currentColor" font-size="14"><text x="55" y="158">before</text><text x="200" y="163">after</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="wUkvxHqPbTY" title="Lateral torsional buckling animation video" >}}

<p class="flow-cap">Lateral torsional buckling animation video, by Rabin Tuladhar on YouTube (2:46)</p>

</div>

<div class="tcard">

## The critical moment
For a simply supported beam of equal flanges under uniform moment:

<p class="hd-eq">M_cr = (π/L) √(E I_z G J) × √(1 + π² E I_w / (G J L²))</p>

I_z is the weak-axis second moment, J the torsion constant and I_w the warping constant.

</div>

<div class="tcard">

## Worked example
I_z = 4.0 × 10⁶ mm⁴, J = 1.5 × 10⁵ mm⁴, I_w = 1.0 × 10¹¹ mm⁶, E = 200 GPa, G = 77 GPa.


<p class="out-label">Results</p>

```text
unbraced length 2 m: M_cr =   347 kNm
unbraced length 4 m: M_cr =   109 kNm
unbraced length 6 m: M_cr =    61 kNm
unbraced length 8 m: M_cr =    42 kNm
```

The longer the unbraced length, the smaller the moment the beam can take.

</div>

<div class="tcard">

## How to stop it
- Hold the **compression flange** with a slab, purlins or braces.
- Choose a section with a wider flange.
- Use a closed box section, which resists twist very well.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A 6 m beam is braced at mid span. Which length should be used?</summary>

The unbraced length is 3 m, not 6 m, provided the brace really stops sideways movement and twist.

</details>

</div>

<div class="tcard">

## Common mistakes
- Bracing the tension flange only.
- Using the uniform-moment formula as if it were exact for every loading. Other moment shapes and load heights change M_cr.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>LTB starts mainly because…</p><button type="button" data-ok>The compression flange wants to buckle sideways</button><button type="button">The tension flange breaks</button><p class="quiz-why" hidden>It behaves like a column.</p></div>

<div class="quiz-q"><p>Shorter unbraced length gives…</p><button type="button" data-ok>A larger M_cr</button><button type="button">A smaller M_cr</button><p class="quiz-why" hidden>Restraint helps.</p></div>

<div class="quiz-q"><p>Which section resists LTB best?</p><button type="button" data-ok>A closed box</button><button type="button">A deep narrow plate</button><p class="quiz-why" hidden>It is stiff in torsion.</p></div>

</div>

<div class="tcard">

## In short
- Deep unbraced beams can twist and move sideways.
- Restrain the compression flange.

</div>

</article>
