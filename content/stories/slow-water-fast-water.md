+++
title = "Slow water, fast water"
description = "Why a calm river and a mountain torrent behave so differently, and the single number, the Froude number, that tells them apart."
url = "/stories/slow-water-fast-water/"
layout = "story"
series = "Rivers, channels and floods"
weight = 6
minutes = 7
icon = "🌊"
nepali = "पानी बिस्तारै बग्दा र छिटो बग्दाको व्यवहार फरक हुन्छ; फ्रुड नम्बरले यसलाई छुट्याउँछ।"
lessons = ["/learn/hydraulics/uniform-and-critical-flow/", "/learn/hydraulics/specific-energy-and-specific-force/", "/learn/hydraulics/waves-and-surges/"]
books = ["M. H. Chaudhry, “Open-Channel Flow” (Springer)", "V. T. Chow, “Open-Channel Hydraulics” (McGraw-Hill, 1959)"]
+++

## A pebble in two rivers

Stand beside a wide, calm river on the plains and throw a pebble in. Ripples spread out in every direction, and some of them travel upstream, against the current.

Now go up to a steep mountain torrent and throw in the same pebble. The splash is carried away at once. Not a single ripple can swim upstream. The water is simply too fast.

Those two rivers are not just fast and slow. They follow different **rules**. Engineers who design channels, spillways and bridges must know which kind they have.

## The number that tells them apart

A ripple on shallow water has its own speed, which depends only on the depth: roughly the square root of (9.81 × depth). In a 1 metre deep river, ripples run at about 3 metres per second.

Compare that with the speed of the current. The ratio is the **Froude number**:

<div class="big-formula">Froude number = speed of the water ÷ speed of a ripple</div>

- **Below 1**: the current is slower than a ripple. Ripples can go upstream. We call this *subcritical*, or simply *slow*.
- **Above 1**: the current is faster than a ripple. News cannot travel upstream. We call this *supercritical*, or *fast*.
- **Equal to 1**: *critical*, the knife-edge between the two.

<div class="analogy"><b>An everyday picture</b>Imagine a person shouting while walking on a moving walkway at an airport. If the walkway is slow, the sound still reaches people behind them. If the walkway ran faster than sound, nobody behind would ever hear. A fast river cannot "tell" the water upstream what is happening downstream, and that is why a dam or a bridge pier downstream does not disturb a torrent far above it.</div>

## How deep will the water be?

Before calling a channel slow or fast, we must know its depth. For a long, straight, steady channel there is a neat answer called the **normal depth**: the depth at which gravity pulling the water downhill exactly balances the friction from the bed and banks.

Engineers use a formula that has been refined for over two hundred years. In plain words: *the water runs faster when the bed is steeper, when the channel is wider and deeper, and when the surface is smoother.* Smooth concrete lets water slide. Rocks and grass hold it back. A single number, the **roughness**, captures this.

## Try it

Set the flow, the slope, the width and the roughness. Watch the label change between *slow* and *fast* as the slope steepens.

<div class="story-widget" data-widget="regime"></div>

The curve in the picture is worth a second look. It shows that for the same flow and the same energy, water can sit at **two different depths**: deep and slow, or shallow and fast. The tip of the curve, where the two meet, is the critical depth. A real channel settles on one side or the other, and which side decides everything that follows.

<div class="history"><b>A short history</b>
<ul>
<li><b>1769:</b> the French engineer Antoine de Chézy, advising on a water supply for Paris, proposed the first formula linking the speed of channel flow to slope and size.</li>
<li><b>1870s:</b> the English naval architect William Froude tested model ships in a long tank and showed how waves and speed relate. The number now carries his name.</li>
<li><b>1889:</b> the Irish engineer Robert Manning presented the roughness formula that engineers still use around the world today.</li>
</ul></div>

## Check yourself

<details><summary>1. A river has a Froude number of 0.4. Slow or fast? Can ripples go upstream?</summary>Slow (subcritical). Yes, ripples can travel upstream, because the current is slower than a ripple.</details>

<details><summary>2. Two channels carry the same flow on the same slope. One is smooth concrete, the other is rocky. Which one is deeper?</summary>The rocky one. Friction holds the water back, so it piles up to a greater depth.</details>

<details><summary>3. A steep Himalayan stream is more likely to be slow or fast?</summary>Fast (supercritical). The steep bed accelerates the water beyond the speed of its own ripples.</details>

<div class="words"><b>Words to know</b><b>Subcritical</b>: slow, Froude number below 1. <b>Supercritical</b>: fast, above 1. <b>Normal depth</b>: the depth where gravity and friction balance. <b>Critical depth</b>: the depth where the Froude number equals 1.</div>
