+++
title = "Stability 3: effective length"
description = "How end supports change the buckling load, using the effective length factor K, and why bracing helps."
url = "/learn/structures/stab-effective-length/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 24
weight = 24
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Ends that are held more firmly make a column stronger against buckling. We account for this with an **effective length** KL.

</div>

<div class="tcard">

## The formula
<p class="hd-eq">P_cr = π² E I / (K L)²</p>

KL is the length of the half sine wave in the buckled shape.

</div>

<div class="tcard">

## Watch

{{< youtube id="aLE4Apq_abU" title="Effective Length of Column" >}}

<p class="flow-cap">Effective Length of Column, by Civil Engineering on YouTube (6:10)</p>

</div>

<div class="tcard">

## Ideal values of K
| Ends | K | Strength compared with pinned |
|---|---|---|
| fixed and fixed | 0.5 | 4 times |
| fixed and pinned | 0.7 | about 2 times |
| pinned and pinned | 1.0 | 1 |
| fixed and free (flagpole) | 2.0 | one quarter |

<svg class="em-svg" viewBox="0 0 420 170" role="img" aria-label="Buckled shapes for different end supports" fill="none" stroke="#1c7ed6" stroke-width="3"><path d="M50 20Q90 85 50 150"/><path d="M160 20C160 55 200 55 200 85S160 115 160 150"/><path d="M340 20C330 90 310 130 310 150"/><g stroke="currentColor" stroke-width="3"><path d="M35 150H65M145 20H175M145 150H175M295 150H325"/></g><g stroke="none" fill="currentColor" font-size="14"><text x="30" y="168">K = 1</text><text x="140" y="168">K = 0.5</text><text x="300" y="168">K = 2</text></g></svg>

Real ends are never perfectly fixed, so design codes use somewhat larger values than these ideal ones.

</div>

<div class="tcard">

## Worked example
A column with EI = 600 kNm² and L = 4 m.


<p class="out-label">Results</p>

```text
fixed-fixed    KL =  2.0 m   P_cr =   1480 kN
fixed-pinned   KL =  2.8 m   P_cr =    755 kN
pinned-pinned  KL =  4.0 m   P_cr =    370 kN
fixed-free     KL =  8.0 m   P_cr =     93 kN
```

</div>

<div class="tcard">

## Bracing
A brace at mid height stops sideways movement there. The column then buckles in two half waves, each of length L/2, and its load becomes **four times** larger. A small brace can be far cheaper than a bigger column. Braces can act in one direction only, so check both axes.

</div>

<div class="tcard">

## Try it yourself

<details><summary>A flagpole-like post 2.5 m high is fixed at the base and free at the top, EI = 200 kNm². Find P_cr.</summary>


<p class="out-label">Results</p>

```text
KL = 2 × 2.5 = 5 m
P_cr = π² × 200 / 5² = 79 kN
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Assuming an end is fixed when the connection can rotate.
- Bracing one axis and forgetting the other.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The weakest end condition here is…</p><button type="button" data-ok>Fixed and free</button><button type="button">Fixed and fixed</button><p class="quiz-why" hidden>K = 2.</p></div>

<div class="quiz-q"><p>A brace at mid height raises P_cr about…</p><button type="button" data-ok>4 times</button><button type="button">2 times</button><p class="quiz-why" hidden>The effective length is halved and it is squared.</p></div>

<div class="quiz-q"><p>K = 0.5 means…</p><button type="button" data-ok>Both ends are fixed</button><button type="button">One end is free</button><p class="quiz-why" hidden>The half wave is half the length.</p></div>

</div>

<div class="tcard">

## In short
- Use KL in place of L.
- Firm ends and bracing raise the buckling load.

</div>

</article>
