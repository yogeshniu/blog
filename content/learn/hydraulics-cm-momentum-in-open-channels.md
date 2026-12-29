+++
title = "Flow laws 25: specific force"
description = "The momentum function of a channel section: pressure force plus momentum flux."
url = "/learn/hydraulics/cm-momentum-in-open-channels/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 51
weight = 51
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

For a short level reach with no outside force, pressure force plus momentum flux is the same at both ends. Divided by γ:

<p class="hd-eq">M = Q²/(g A) + ȳ A</p>

ȳ is the depth of the centre of the area. For a rectangular channel, per metre width:

<p class="hd-eq">M = q²/(g y) + y²/2</p>

</div>

<div class="tcard">

## The curve

<p class="out-label">Results</p>

```text
y = 0.40 m:  M = 2.37 m²
y = 0.60 m:  M = 1.71 m²
y = 0.97 m:  M = 1.42 m²
y = 1.40 m:  M = 1.64 m²
y = 2.00 m:  M = 2.46 m²
minimum is at the critical depth (q²/g)^(1/3) = 0.97 m
```

One value of M fits **two depths**: a shallow fast one and a deep slow one. See [specific energy and specific force](/learn/hydraulics/specific-energy-and-specific-force/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>M is smallest at…</p><button type="button" data-ok>Critical depth</button><button type="button">Zero depth</button><p class="quiz-why" hidden>At small depth the momentum term is large.</p></div>

<div class="quiz-q"><p>The two terms of M stand for…</p><button type="button" data-ok>Momentum flux and pressure force</button><button type="button">Mass and weight</button><p class="quiz-why" hidden>Both divided by γ.</p></div>

</div>

</article>
