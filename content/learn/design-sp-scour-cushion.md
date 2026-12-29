+++
title = "Jet scour and the water cushion"
description = "Estimate scour in unlined rock with Veronese and size a lined pool."
url = "/learn/design/sp-scour-cushion/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 175
weight = 175
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The jet digs
A falling jet plunging into a river bed or a pool can dig a deep hole. Veronese's formula gives an upper estimate of depth, measured from the water surface to the bottom of the hole:

<p class="hd-eq">D = 1.90 H<sup>0.225</sup> q<sup>0.54</sup> &nbsp;(metres)</p>

H is the total head (drop + 1.5 y<sub>c</sub>) and q the unit discharge.

</div>

<div class="tcard">

## Watch the units
Some books print the coefficient **1.32**. That one is for **feet**. Using 1.32 with metres understates the scour by about 30%.


<p class="out-label">Results</p>

```text
total head = 14.68 m
metric form (1.90) = 10.32 m
US form (1.32) converted = 10.30 m
1.32 used with metres (wrong) = 7.17 m
```

</div>

<div class="tcard">

## Lined pool or natural hole
| Choice | When |
|---|---|
| Unlined plunge pool | sound rock, well away from structures |
| Concrete-lined pool | soft ground or structures close by |

A lined pool needs at least the jump depth y2, plus a margin, and its floor must resist pulsating uplift pressure: thick slab, joints with water stops, anchors and drainage.

</div>

<div class="tcard">

## What Veronese does not tell you
It ignores rock strength, joints, air in the jet and flow duration. Treat it as a screening value and have a geologist look at the rock.


<details><summary>The formula gives D = 9 m and the pool water is 3 m deep. How far below the bed could the hole go?</summary>

About **6 m**.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| D = 1.90 H<sup>0.225</sup> q<sup>0.54</sup> | first estimate of how deep the jet may dig | empirical, Veronese (1937), from tests with falling jets on loose material |

</div>

<div class="tcard">

## Converting the US form
In feet the formula is D = 1.32 H<sup>0.225</sup> q<sup>0.54</sup>. To change to metres, the units of D, H and q must all change:

<p class="hd-eq">factor = 0.3048<sup>1 − 0.225 − 2 × 0.54</sup> = 0.3048<sup>−0.305</sup> = 1.44, &nbsp; 1.32 × 1.44 = 1.90</p>

The formula is not dimensionally consistent, which is the sign of a purely experimental rule.

</div>

<div class="tcard">

## Read further
- [HEC-14 notes: scour in sand and gravel (culvert outlets)](/learn/hydraulics/ed-scour-sand-gravel/)

</div>

<div class="tcard">

## Common mistakes
- Using 1.32 in SI units.
- Reading D as depth below the bed; it is from the water surface.

<div class="quiz-q"><p>The coefficient 1.32 belongs to</p><button type="button" data-ok>US units (feet)</button><button type="button">SI units</button><button type="button">any units</button><p class="quiz-why" hidden>In metres use 1.90.</p></div>
<div class="quiz-q"><p>Veronese depth is measured from</p><button type="button" data-ok>the water surface</button><button type="button">the crest</button><button type="button">the river bank</button><p class="quiz-why" hidden>Subtract the water depth for the hole below the bed.</p></div>
<div class="quiz-q"><p>A lined pool floor must resist</p><button type="button" data-ok>uplift from pulsating pressure</button><button type="button">only its own weight</button><button type="button">wind</button><p class="quiz-why" hidden>Pressure can get under slabs through joints.</p></div>

</div>

</article>
