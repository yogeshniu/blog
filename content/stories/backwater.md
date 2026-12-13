+++
title = "Water piling up behind a weir"
description = "A small weir lifts the river for kilometres upstream, not just at the weir. See why, and how engineers find out how far the water reaches."
url = "/stories/backwater/"
layout = "story"
series = "Rivers, channels and floods"
weight = 7
minutes = 7
icon = "🏞️"
nepali = "बाँध वा वियरले पानी माथितिर थुनिँदा थुप्रै किलोमिटरसम्म पानीको सतह उठ्छ, यसलाई ब्याकवाटर भनिन्छ।"
lessons = ["/learn/hydraulics/gradually-varied-flow-backwater/", "/learn/hydraulics/spatially-varied-flow/", "/learn/hydraulics/channel-leaving-a-reservoir/"]
books = ["M. H. Chaudhry, “Open-Channel Flow” (Springer)", "V. T. Chow, “Open-Channel Hydraulics” (McGraw-Hill, 1959)"]
+++

## The farmer's weir

A farmer builds a small weir across a river to lift water into his irrigation canal. It works well. Some years later, the neighbours upstream notice something odd: their fields flood earlier in the monsoon than they used to, and a bridge that never worried anyone is now touched by the water.

The weir is only a metre or two high. How can it affect land that is kilometres away?

## The river feels the weir from far away

A river does not know about the weir until the water reaches it. But once the weir holds the water higher, that extra height must be **supported all the way back**, because water in a slow river can "tell" what is happening downstream. The surface gently rises towards the weir like the lip of a very long, very flat ramp.

That raised surface is called a **backwater curve**. It is the same everyday picture as a queue of cars behind a closed gate: the jam does not stop at the gate, it stretches back along the road.

<div class="analogy"><b>An everyday picture</b>Picture water in a bathtub tilted a little. If you place a block at the low end, the water builds up against it. The level is highest at the block and meets the original level further and further back. A river works the same way, only the "bathtub" is many kilometres long.</div>

## How far does it reach?

The answer depends mostly on how **gentle** the river is. On a steep river the extra water is soon left behind. On a flat river, the same weir can raise the water for many kilometres.

As a rough rule, the reach is about *the extra height divided by the slope of the bed*. Halve the slope and the backwater roughly doubles in length.

Try it. Raise the weir, then flatten the river, and see how the reach changes.

<div class="story-widget" data-widget="backwater"></div>

## How engineers find the curve

Nobody solves this in one step. Engineers do it the way you might walk across a field in fog: one careful step at a time. Starting at the weir, where the depth is known, they compute the water level a short distance upstream, then use that as the new starting point, and so on. Computer programs such as HEC-RAS do exactly this, thousands of times, for rivers with irregular shapes.

<div class="history"><b>A short history</b>
<ul>
<li><b>1860:</b> the French engineer Jacques Bresse produced the first solution for the shape of the backwater curve in a simple channel.</li>
<li><b>1912:</b> the Russian-born engineer Boris Bakhmeteff published tables of "varied flow functions" that made the calculation practical by hand.</li>
<li><b>1959:</b> Ven Te Chow's textbook gathered these methods and the families of curves (the M1, M2, S1 and others) into the form still taught today.</li>
</ul></div>

## Why it matters in practice

Every dam, weir and bridge pier changes the water level upstream. Before building, engineers must know how far the effect reaches, because it may flood fields, roads, houses or the tailrace of another plant. In Nepal, where many plants are built one after another along a river, the backwater of one plant can reach the outlet of the next.

## Check yourself

<details><summary>1. A weir holds the water at a depth smaller than the river's natural depth. What happens upstream?</summary>Nothing backs up. The river already carries more water than the weir holds, so the weir has no effect upstream.</details>

<details><summary>2. Why does a flatter river have a longer backwater?</summary>On a flat bed the extra height is lost slowly as we move upstream. A steep bed gets away from the raised water quickly.</details>

<details><summary>3. Why do engineers survey many kilometres upstream before building a dam?</summary>Because the raised water level can flood land, bridges and buildings far from the dam itself.</details>

<div class="words"><b>Words to know</b><b>Weir</b>: a low wall across a river. <b>Backwater</b>: the raised water level upstream of a blockage. <b>Normal depth</b>: the natural depth of the river. <b>Gradually varied flow</b>: flow whose depth changes slowly along the channel.</div>
