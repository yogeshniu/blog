+++
title = "HEC-14 notes 9: tumbling flow"
description = "Roughness elements inside a steep culvert that keep the flow near critical depth."
url = "/learn/hydraulics/ed-tumbling-flow/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 75
weight = 75
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The cheapest place to remove energy may be **inside the culvert**, before the water gets out. Tumbling flow does this on slopes of about 4 to 25%.

</div>

<div class="tcard">

## The idea
Cross bars on the floor make the water jump over each one, fall, speed up and jump again. The speed cannot build up. It stays close to **critical velocity**.

<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Water tumbling over a row of bars on a sloping culvert floor" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 40L420 95M20 80L420 135"/><path d="M90 90v-18M160 99v-18M230 109v-18M300 119v-18M370 128v-18" stroke="#e8590c" stroke-width="6"/><path d="M20 65Q60 70 90 62Q110 95 135 90Q150 66 165 74Q185 108 208 101Q222 76 237 84Q258 118 280 111Q292 86 308 93Q330 128 350 121Q362 96 378 103L420 118" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="90" y="125">spacing L</text><text x="330" y="80">bar height h</text></g></svg>

Five rows are enough to establish the pattern. Put the last row half a spacing from the outlet.

</div>

<div class="tcard">

## Sizing for a box culvert
<p class="hd-eq">y<sub>c</sub> = (q²/g)^(1/3)</p>
<p class="hd-eq">h = y<sub>c</sub> / (3 − 3.7 S<sub>o</sub>)^(2/3)</p>

The spacing L should be 8.5 to 10 times h.

</div>

<div class="tcard">

## Worked example
Q = 2.8 m³/s in a box 1.2 m wide on a 6% slope. The smooth barrel would run at 6.8 m/s.


<p class="out-label">Results</p>

```text
yc = 0.822 m   h = 0.42 m   spacing L = 3.53 to 4.16 m
outlet velocity about 2.8 m/s instead of 6.8 m/s (58% less)
```

</div>

<div class="tcard">

## Practical details
- Leave slots in the bars so water and silt can drain. HEC-14 uses slots h/2 wide, two and three slots in alternate rows.
- The water splashes. Check there is head room, or enlarge the last part of the barrel, or add a splash shield under the roof.
- A larger first element can be used instead of several small ones.
- The bars must be strong enough for the drag (lesson 23).

</div>

<div class="tcard">

## In round pipes
Full rings are used, inside an enlarged end section of diameter D1:

| Quantity | Guide |
|---|---|
| Enlarged diameter D1 | between 1.6 and 1.9 times (Q²/g)^(1/5) |
| Ring height h | about 0.125 D1 |
| Ring spacing L | about 2 D1 |
| Slope range | above 4%, below 25% |

</div>

<div class="tcard">

## Common mistakes
- Using it on a flat culvert, where there is nothing to gain.
- Forgetting the splash and the loss of head room.
- Using solid bars that trap water and debris.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>In tumbling flow the velocity stays near…</p><button type="button" data-ok>Critical velocity</button><button type="button">Zero</button><button type="button">The speed on a smooth barrel</button><p class="quiz-why" hidden>Each bar forces the flow through critical again.</p></div>

<div class="quiz-q"><p>How many rows are needed to set up the pattern?</p><button type="button" data-ok>About five</button><button type="button">One</button><button type="button">Fifty</button><p class="quiz-why" hidden>HEC-14 finds five sufficient.</p></div>

<div class="quiz-q"><p>A suitable slope is…</p><button type="button" data-ok>4 to 25%</button><button type="button">0%</button><button type="button">Vertical</button><p class="quiz-why" hidden>The slope keeps the water accelerating between bars.</p></div>

</div>

<div class="tcard">

## In short
- Bars hold the flow near critical.
- h from critical depth and slope; L = 8.5h to 10h.
- Check head room and drainage.

</div>

</article>
