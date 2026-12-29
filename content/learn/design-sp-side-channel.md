+++
title = "Side channel and weir submergence"
description = "Water depth at the upstream end of a collecting channel fed from the side."
url = "/learn/design/sp-side-channel/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 174
weight = 174
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## A channel that gathers water
Water falls into the channel from the side all along the weir. The flow grows from zero at the upstream end to Q at the downstream end. Each new drop of water has no speed along the channel and must be pushed up to speed, which makes the water **pile up** at the upstream end.

</div>

<div class="tcard">

## The momentum result
With critical depth at the outlet and friction neglected:

<p class="hd-eq">y<sub>0</sub> = √[ 2 y<sub>c</sub>² + (y<sub>c</sub> − S L / 2)² ] − S L / 2</p>

On a level bed this gives y<sub>0</sub> = √3 y<sub>c</sub>.

</div>

<div class="tcard">

## Submergence
Compare the water level in the channel with the weir crest.

<p class="hd-eq">submergence = (water level − crest level) / H</p>

- 0 or less: the weir falls freely.
- Small: a little loss of capacity.
- Above 1: the channel water is higher than the pond: the weir **cannot pass Q**.

The limit you accept must come from your design standard or a model test.

</div>

<div class="tcard">

## Worked example
The channel bed at the upstream end is 3.2 m below the crest.


<p class="out-label">Results</p>

```text
b =  5.0 m: yc = 2.45, upstream depth = 4.04 m, submergence = 0.67
b =  6.0 m: yc = 2.17, upstream depth = 3.55 m, submergence = 0.28
b =  8.0 m: yc = 1.79, upstream depth = 2.90 m, submergence = 0.00
b = 10.0 m: yc = 1.54, upstream depth = 2.47 m, submergence = 0.00
```

A narrow channel drowns the weir. Widening or deepening it solves the problem.

</div>

<div class="tcard">

## Why it matters
This is the check most often missed. The weir equation alone says the pond level is fine, but a drowned weir passes less water and the pond rises higher than planned.


<details><summary>y<sub>c</sub> = 2.0 m and a level channel. Find the upstream depth.</summary>

√3 × 2.0 = **3.46 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| y<sub>0</sub> formula | finds the highest water level behind the weir | derived from momentum, the side-channel method of Hinds (1926) |

</div>

<div class="tcard">

## Derivation
Water entering from the side brings no momentum along the channel. Take the whole channel as a control volume, level bed first:

1. Pressure force at the upstream end: ρ g b y<sub>0</sub>²/2, where the velocity is zero.
2. At the outlet: pressure ρ g b y<sub>c</sub>²/2 plus momentum out ρ Q²/(b y<sub>c</sub>) = ρ g b y<sub>c</sub>².
3. Balance: y<sub>0</sub>²/2 = 3 y<sub>c</sub>²/2, so y<sub>0</sub> = √3 y<sub>c</sub>.

On a slope the weight of the water helps it along. Taking the mean depth as (y<sub>0</sub> + y<sub>c</sub>)/2 adds the force ρ g b S L (y<sub>0</sub> + y<sub>c</sub>)/2:

<p class="hd-eq">y<sub>0</sub>² + S L y<sub>0</sub> + S L y<sub>c</sub> − 3 y<sub>c</sub>² = 0</p>

Solving this quadratic gives the formula above. Friction is neglected, which is reasonable only for a short channel.

</div>

<div class="tcard">

## Read further
- The momentum lessons in [Hydraulics](/learn/?s=hydraulics), chapter Continuity, momentum and Bernoulli

</div>

<div class="tcard">

## Common mistakes
- Treating the collecting channel as ordinary uniform flow.
- Checking only normal depth.

<div class="quiz-q"><p>Where is the water deepest in a side channel with critical depth at the outlet?</p><button type="button" data-ok>At the upstream end</button><button type="button">At the outlet</button><button type="button">It is the same everywhere</button><p class="quiz-why" hidden>Momentum makes it pile up there.</p></div>
<div class="quiz-q"><p>Which change reduces submergence?</p><button type="button" data-ok>A wider or deeper channel</button><button type="button">A narrower channel</button><button type="button">A rougher bed</button><p class="quiz-why" hidden>It lowers the water level.</p></div>
<div class="quiz-q"><p>Submergence above 1 means</p><button type="button" data-ok>the weir cannot pass the design flow</button><button type="button">the weir passes more</button><button type="button">the flow is critical</button><p class="quiz-why" hidden>The tail water is above the pond level.</p></div>

</div>

</article>
