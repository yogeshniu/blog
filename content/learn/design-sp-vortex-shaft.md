+++
title = "Vortex drop shaft: how big must it be?"
description = "A round shaft where water spirals down the wall, sized from the discharge."
url = "/learn/design/sp-vortex-shaft/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 176
weight = 176
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## The idea
The water enters a round shaft along its side and spirals down, clinging to the wall. An air core stays open in the middle. Friction on the long spiral path removes much of the energy.

<svg class="em-svg" viewBox="0 0 360 220" role="img" aria-label="Vortex drop shaft: tangential inflow, spiralling flow with an air core, and an outlet at the bottom"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40 H150 M20 70 H150 M150 70 V190 H330 M230 30 V160 H330"/></g><g fill="none" stroke="#2a78d6" stroke-width="3"><path d="M40 55 H170 Q225 62 190 85 Q145 105 190 122 Q235 140 190 158 Q150 175 200 180 H320"/></g><g fill="currentColor" font-size="12"><text x="25" y="30">inflow</text><text x="168" y="25">air core</text><text x="245" y="178">to river</text></g></svg>

</div>

<div class="tcard">

## A first diameter
<p class="hd-eq">D = 1.25 (Q² / g)<sup>1/5</sup></p>


<p class="out-label">Results</p>

```text
Q =  20 m3/s: shaft diameter about 2.62 m
Q =  40 m3/s: shaft diameter about 3.46 m
Q =  60 m3/s: shaft diameter about 4.07 m
Q = 100 m3/s: shaft diameter about 5.00 m
```

The diameter grows slowly with discharge.

</div>

<div class="tcard">

## Where it fits
| For | Against |
|---|---|
| small plan area | needs rock or a strong lining |
| handles a high fall | debris can block it |
| keeps the jet off the walls | air supply must be kept open |
| quiet, enclosed | inlet shape needs care |

The inlet (tangential or spiral) and the bottom chamber are usually confirmed by a model study.


<details><summary>Why must the air core stay open?</summary>

Without air, pressure drops, the flow can choke or surge, and cavitation can damage the lining.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| D = 1.25 (Q²/g)<sup>1/5</sup> | first shaft size | form from Froude similarity; the 1.25 is experimental, attributed to Hager and co-workers |

</div>

<div class="tcard">

## Why the power 1/5
Q has units m³/s and g has m/s². The only length that can be made from them is (Q²/g)<sup>1/5</sup>. Experiments are needed only for the constant in front. Check the original source before final design.

</div>

<div class="tcard">

## Common mistakes
- Sizing only the shaft and not the inlet or the outlet chamber.

<div class="quiz-q"><p>Where does most energy go in a vortex shaft?</p><button type="button" data-ok>Friction along the spiral path and mixing at the bottom</button><button type="button">Into a turbine</button><button type="button">Nowhere</button><p class="quiz-why" hidden>The long wet path does the work.</p></div>
<div class="quiz-q"><p>If Q doubles, the diameter grows by about</p><button type="button" data-ok>32%</button><button type="button">100%</button><button type="button">300%</button><p class="quiz-why" hidden>2 to the power 0.4.</p></div>
<div class="quiz-q"><p>The air core is needed</p><button type="button" data-ok>to keep the pressure stable</button><button type="button">to cool the water</button><button type="button">to increase the flow speed</button><p class="quiz-why" hidden>Venting matters.</p></div>

</div>

</article>
