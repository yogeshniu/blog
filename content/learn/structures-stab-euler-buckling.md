+++
title = "Stability 2: Euler buckling"
description = "The critical load of a slender pin-ended column, where the formula comes from and how to use it."
url = "/learn/structures/stab-euler-buckling/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 23
weight = 23
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Buckling** is the sudden sideways bending of a member in compression. For a long, slender, straight column with pinned ends, Leonhard Euler found the load at which it happens.

</div>

<div class="tcard">

## The formula
<p class="hd-eq">P_cr = π² E I / L²</p>

- E: stiffness of the material (steel about 200 GPa)
- I: second moment of area, the **smaller** one
- L: length between the pins

Strength of the material does not appear. Only stiffness, shape and length.

<svg class="em-svg" viewBox="0 0 300 200" role="img" aria-label="A pin ended column buckled into a half sine wave" fill="none" stroke="currentColor" stroke-width="2"><path d="M150 30V170" stroke-dasharray="6 5"/><path d="M150 30Q210 100 150 170" stroke="#1c7ed6" stroke-width="4"/><path d="M150 5V28M143 18L150 30L157 18" stroke="#e8590c"/><path d="M135 185L150 170L165 185Z"/><g stroke="none" fill="currentColor" font-size="14"><text x="162" y="18">P</text><text x="190" y="105">v(x)</text></g></svg>

</div>

<div class="tcard">

## Watch

{{< youtube id="QafnBxFaiKw" title="Euler Buckling of Columns, Explained in 3D" >}}

<p class="flow-cap">Euler Buckling of Columns, Explained in 3D, by Ready to Engineer on YouTube (2:56)</p>

</div>

<div class="tcard">

## Where it comes from
In the bent shape the load P has a lever arm v, so the moment at a section is P × v. Beam theory says EI × curvature = moment:

<p class="hd-eq">E I v'' + P v = 0</p>

The solution with v = 0 at both ends is a sine curve, v = a sin(πx/L). Putting it into the equation gives P = π²EI/L².

</div>

<div class="tcard">

## Worked example
A steel column, 4 m long with pinned ends, has a smaller I of 3.0 × 10⁶ mm⁴.


<p class="out-label">Results</p>

```text
E I = 600 kNm²
P_cr = π² × 600 / 4² = 370 kN
```

</div>

<div class="tcard">

## Length matters very much

<p class="out-label">Results</p>

```text
L = 2 m: P_cr =   1480 kN
L = 3 m: P_cr =    658 kN
L = 4 m: P_cr =    370 kN
L = 6 m: P_cr =    164 kN
```

Twice the length gives a quarter of the load.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A timber post 3 m long has a 100 mm square section and E = 10 GPa. Find P_cr with pinned ends.</summary>


<p class="out-label">Results</p>

```text
I = 8.333e-06 m⁴
P_cr = 91 kN
```
This is an ideal value, not a safe working load.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the larger I. A column buckles about its weaker axis.
- Using the Euler load as the allowable load. Codes apply large reductions.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>If the length doubles, P_cr becomes…</p><button type="button" data-ok>One quarter</button><button type="button">One half</button><p class="quiz-why" hidden>L is squared.</p></div>

<div class="quiz-q"><p>Which property sets the Euler load?</p><button type="button" data-ok>Stiffness E, not strength</button><button type="button">Yield strength only</button><p class="quiz-why" hidden>The formula has no strength term.</p></div>

<div class="quiz-q"><p>A column buckles about the axis with…</p><button type="button" data-ok>The smaller I</button><button type="button">The larger I</button><p class="quiz-why" hidden>That direction is the easiest to bend.</p></div>

</div>

<div class="tcard">

## In short
- P_cr = π²EI/L² for a pinned column.
- Long and thin means weak in buckling.

</div>

</article>
