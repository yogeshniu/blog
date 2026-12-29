+++
title = "Stepped spillways 3: crest and air"
description = "Crest profile, step sizes, where air enters and how much the flow carries."
url = "/learn/hydraulics/ss-crest-and-air/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 99
weight = 99
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Water leaves the crest as clear "black water". Further down it turns white: air has entered. Both the crest shape and the point where air enters matter.

</div>

<div class="tcard">

## The crest
For a steep concrete dam the top is an ogee shaped to the underside of a free nappe (the USBR 1987 or US Army Corps profile). Small steps of varying height fit inside that curve, then a constant step height continues from the tangent point.

<figure class="em-fig hec-fig"><img src="/img/usbr/fig-6.png" loading="lazy" alt="HL-2005-06 Figure 6: ogee crest with small transition steps"><figcaption>HL-2005-06 Figure 6: ogee crest with small transition steps</figcaption></figure>

The small first steps stop a low flow from striking one large step and jumping clear of the face. Some designs use a profile for less than the design head so the jet cannot spring free.

For an embankment dam the steps are constant and start just below a broad flat crest, often carrying a road. The upstream head is kept between about 1/20 and 1/2 of the crest length in the flow direction, and erosion tends to start just below the brink.

</div>

<div class="tcard">

## Step height
In practice the step height follows construction: 0.3, 0.6 or 0.9 m. In uniform skimming flow, research found step height has little effect on the energy left, beyond a certain size.

</div>

<div class="tcard">

## Where the air starts
The rough face grows a boundary layer. Where it reaches the surface, at the **inception point**, air is drawn in. A rough stepped face aerates much sooner than a smooth one.

A roughness Froude number sets the scale:

<p class="hd-eq">F<sub>r</sub> = q / √(g sin θ k³)</p>

| Source | Distance to inception | Depth there | Slopes |
|---|---|---|---|
| Matos, Chanson and others | L<sub>i</sub>/k = 9.719 (sin θ)^0.0796 F<sub>r</sub>^0.713 | d<sub>i</sub>/k = 0.4034 F<sub>r</sub>^0.592 / (sin θ)^0.04 | 6.8° to 59° |
| Boes and Hager (2003) | L<sub>i</sub> = 5.9 d<sub>c</sub>^1.2 / ((sin θ)^1.4 s^0.2) | d<sub>i</sub>/k = 0.40 (cos θ)^(−0.1) F<sub>r</sub>^0.6 | 26° to 55° or 75° |


<p class="out-label">Results</p>

```text
k = 0.361 m, roughness Froude number = 13.2
inception length: 21.7 m (first formula), 19.0 m (Boes and Hager)
depth at inception = 0.68 m
```

The two lengths differ a good deal, partly because the researchers define the inception point differently. The report says this needs more study.

</div>

<div class="tcard">

## How much air
| Where | Mean air concentration |
|---|---|
| At inception, steep slopes (Matos) | about 0.20 |
| At inception, 26° to 55° (Boes and Hager) | 1.2 × 10⁻³ (240 − θ in degrees) |
| Uniform flow, any slope (Hager 1991) | C_mean = 0.75 (sin θ)^0.75 |

<figure class="em-fig hec-fig"><img src="/img/cd/stepped-charts.png" loading="lazy" alt="Left: air concentration in uniform flow. Right: energy left at the toe"><figcaption>Left: air concentration in uniform flow. Right: energy left at the toe</figcaption></figure>

The uniform value is nearly the same as on a smooth chute of the same slope.


<details><summary>Uniform flow on a 30° slope. How much air?</summary>

C_mean = 0.75 × 0.5^0.75 = **0.45**, nearly half air by volume.

</details>

</div>

<div class="tcard">

## Common mistakes
- Using the aerated depth where the clear water depth is needed.
- Starting full-height steps right at the ogee crest.
- Assuming air protects the face from the very top.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The inception point is where…</p><button type="button" data-ok>The boundary layer reaches the surface</button><button type="button">The water first touches concrete</button><button type="button">The jump forms</button><p class="quiz-why" hidden>Below it the flow turns white.</p></div>

<div class="quiz-q"><p>Small steps near an ogee crest are used to…</p><button type="button" data-ok>Stop low flows jumping off the face</button><button type="button">Add air to the reservoir</button><button type="button">Save water</button><p class="quiz-why" hidden>A large first step can launch the jet.</p></div>

<div class="quiz-q"><p>Steeper slopes in uniform flow carry…</p><button type="button" data-ok>More air</button><button type="button">Less air</button><button type="button">No air</button><p class="quiz-why" hidden>C_mean rises with sin θ.</p></div>

</div>

<div class="tcard">

## In short
- Ogee crest with transition steps on steep dams.
- Air enters where the boundary layer surfaces.
- Uniform air content depends on slope only.

</div>

<div class="tcard">

## References
- Frizell, K. H. (2006). HL-2005-06, pages 15 to 30.
- Matos, J. (2000). Hydraulic design of stepped spillways over RCC dams.
- Hager, W. H. (1991). Uniform aerated chute flow. J. Hydraulic Engineering 117(4).
- US Bureau of Reclamation (1987). Design of Small Dams.

</div>

</article>
