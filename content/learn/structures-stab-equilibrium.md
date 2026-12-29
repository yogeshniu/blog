+++
title = "Stability 1: three equilibria"
description = "Stable, unstable and neutral equilibrium, and why a structure that is strong enough can still fail by losing stability."
url = "/learn/structures/stab-equilibrium/"
layout = "tool"
tool = "codelesson"
subject = "structures"
lesson = true
practice = true
part = 22
weight = 22
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A structure must be **strong** enough and it must be **stable**. These are different things. A thin ruler pushed from both ends bends sideways and collapses long before the material breaks.

</div>

<div class="tcard">

## Three kinds of equilibrium
Push a ball a little and let go.

<svg class="em-svg" viewBox="0 0 420 110" role="img" aria-label="A ball in a bowl, on a hill and on a flat surface" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40Q70 110 120 40M160 90Q210 20 260 90M300 75H400"/><g fill="#1c7ed6" stroke="none"><circle cx="70" cy="63" r="11"/><circle cx="210" cy="43" r="11"/><circle cx="350" cy="63" r="11"/></g><g stroke="none" fill="currentColor" font-size="14"><text x="45" y="105">stable</text><text x="178" y="105">unstable</text><text x="325" y="105">neutral</text></g></svg>

| Kind | After a small push | Example |
|---|---|---|
| stable | it comes back | ball in a bowl |
| unstable | it runs away | ball on a hill |
| neutral | it stays where pushed | ball on a table |

</div>

<div class="tcard">

## Watch

{{< youtube id="U8fgSu1wkbY" title="Introduction to Stable, Unstable and Neutral Equilibrium" >}}

<p class="flow-cap">Introduction to Stable, Unstable and Neutral Equilibrium, by thomaspalmerphysics on YouTube (1:57)</p>

</div>

<div class="tcard">

## The same idea for a column
A straight column under a small load is **stable**: push it sideways and it springs back. Increase the load and it springs back more slowly. At one special load it no longer returns. This is the **critical load**, P_cr. Above it the straight shape is unstable.

</div>

<div class="tcard">

## A simple model
A rigid bar of length L stands on a hinge with a rotational spring of stiffness k. A load P presses on top. Tilt it by a small angle θ.

- Overturning moment from the load: P × L × θ
- Restoring moment from the spring: k × θ

It returns if kθ > PLθ. So:

<p class="hd-eq">P_cr = k / L</p>

</div>

<div class="tcard">

## Worked example
A 2 m bar has a base spring of 40 kNm per radian.


<p class="out-label">Results</p>

```text
P_cr = k / L = 40.0 / 2.0 = 20 kN
P = 10 kN: net restoring stiffness = 20 kNm/rad
P = 20 kN: net restoring stiffness = 0 kNm/rad
P = 30 kN: net restoring stiffness = -20 kNm/rad
```

Positive means stable, zero neutral, negative unstable.

</div>

<div class="tcard">

## Try it yourself

<details><summary>The bar is made twice as long. What happens to P_cr?</summary>


<p class="out-label">Results</p>

```text
P_cr = 40 / 4 = 10 kN, half of before
```

</details>

</div>

<div class="tcard">

## Common mistakes
- Thinking a low stress means the member is safe. Slender members can buckle at low stress.
- Forgetting that stability depends on the supports as much as on the member.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A ball at the bottom of a bowl is in…</p><button type="button" data-ok>Stable equilibrium</button><button type="button">Unstable equilibrium</button><p class="quiz-why" hidden>It returns after a push.</p></div>

<div class="quiz-q"><p>At the critical load the equilibrium is…</p><button type="button" data-ok>Neutral</button><button type="button">Strongly stable</button><p class="quiz-why" hidden>The restoring and overturning moments are equal.</p></div>

<div class="quiz-q"><p>Stability and strength are…</p><button type="button" data-ok>Different requirements</button><button type="button">The same thing</button><p class="quiz-why" hidden>Check both.</p></div>

</div>

<div class="tcard">

## In short
- Stable returns, unstable runs away, neutral stays.
- The critical load is the border between stable and unstable.

</div>

</article>
