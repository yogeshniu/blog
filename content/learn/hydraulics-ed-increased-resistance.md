+++
title = "HEC-14 notes 10: extra roughness"
description = "Raising Manning n with rings or bars inside a culvert to slow the flow."
url = "/learn/hydraulics/ed-increased-resistance/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 76
weight = 76
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A rougher barrel flows **slower and deeper**. Instead of forcing jumps, we simply add friction with small rings or bars.

</div>

<div class="tcard">

## Three kinds of flow over roughness
<svg class="em-svg" viewBox="0 0 440 120" role="img" aria-label="Closely spaced, medium spaced and widely spaced roughness elements" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 85H420"/><path d="M30 85V68M48 85V68M66 85V68M84 85V68M102 85V68" stroke="#e8590c" stroke-width="5"/><path d="M170 85V68M215 85V68M260 85V68" stroke="#e8590c" stroke-width="5"/><path d="M310 85V68M400 85V68" stroke="#e8590c" stroke-width="5"/><g stroke="none" fill="currentColor" font-size="13"><text x="28" y="108">quasi-smooth</text><text x="170" y="108">hyperturbulent</text><text x="315" y="108">isolated</text></g></svg>

- **Quasi-smooth:** bars very close (L/h about 2). The water skims over the gaps. Little extra friction.
- **Hyperturbulent:** medium spacing. Wakes overlap.
- **Isolated roughness:** wide spacing. Each element acts alone, and friction falls as they move apart.

So there is a best spacing, neither too close nor too far.

</div>

<div class="tcard">

## Round pipes
Isolated roughness:

<p class="hd-eq">n<sub>IR</sub> = n (D<sub>i</sub>/D)^(1/6) [1 + 67.2 C<sub>D</sub> (L<sub>r</sub>/P)(h/L)]^(1/2)</p>

Hyperturbulent:

<p class="hd-eq">n<sub>HT</sub> = 0.0898 D<sub>i</sub>^(1/6) / [2 log(r<sub>i</sub>/L) + 1.75]</p>

Di is the diameter inside the rings, ri = Di/2, CD = 1.9 for sharp edges, and Lr/P is the share of the perimeter covered (1 for full rings). Work out both and take the **lower** n.

| Design limit | Range | Start with |
|---|---|---|
| L/Di | 0.5 to 1.5 | 1.0 to 1.1 |
| h/Di | 0.05 to 0.10 | 0.06 |

The ring height follows from h = D / (2 + Di/h). Use at least five rings; the first may be double height.

</div>

<div class="tcard">

## Worked example
A 1.5 m concrete pipe (n = 0.013) with full rings 0.1 m high.


<p class="out-label">Results</p>

```text
inside diameter 1.30 m, spacing 1.49 m
n isolated = 0.039   n hyperturbulent = 0.091   use 0.039
```

The roughness is about three times that of plain concrete. Then check the normal velocity, and check that the pipe can still carry the flood with the smaller inside diameter.

</div>

<div class="tcard">

## Box culverts
The same idea applies with bars on the floor, spaced at L/h = 10, on slopes up to 6%. HEC-14 keeps h/Ri between 0.1 and 0.4, slots no wider than h/2, at least five rows, and a first row of double height.

</div>

<div class="tcard">

## Common mistakes
- Slowing the flow but not checking the capacity.
- Spacing the bars too closely.
- Using a design value of n below the smooth-barrel value.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Very closely spaced bars give…</p><button type="button" data-ok>Little extra friction</button><button type="button">The most friction</button><button type="button">A hydraulic jump at each bar</button><p class="quiz-why" hidden>The flow skims across the tops.</p></div>

<div class="quiz-q"><p>When the two formulas give different n, use…</p><button type="button" data-ok>The lower one</button><button type="button">The higher one</button><button type="button">Their sum</button><p class="quiz-why" hidden>The lower value shows which kind of flow exists.</p></div>

<div class="quiz-q"><p>Rings reduce the pipe's…</p><button type="button" data-ok>Inside diameter, so capacity must be checked</button><button type="button">Length</button><button type="button">Slope</button><p class="quiz-why" hidden>They take up space.</p></div>

</div>

<div class="tcard">

## In short
- More friction means slower, deeper flow.
- Spacing decides the regime.
- Always check capacity.

</div>

</article>
