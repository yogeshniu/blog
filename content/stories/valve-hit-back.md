+++
title = "The day the valve hit back"
description = "Close a valve too fast and a long pipe can burst. The story of water hammer, why it is so strong, and how engineers tame it."
url = "/stories/valve-hit-back/"
layout = "story"
series = "Hydropower from river to grid"
volume = 8
weight = 80
minutes = 7
icon = "🔨"
nepali = "भल्भ अचानक बन्द गर्दा पाइपमा ठुलो चाप उत्पन्न हुन्छ, जसलाई वाटर ह्यामर भनिन्छ।"
lessons = ["/learn/hydraulics/water-hammer/", "/learn/hydraulics/surge-tank-oscillation/", "/learn/hydraulics/method-of-characteristics-open-channel/"]
books = ["NTNU “Hydropower Development”, Volume 8: Hydraulic Design", "NTNU “Hydropower Development”, Volume 14: Underground Powerhouse and High-Pressure Tunnels"]
+++

## A bang in the pipe

Have you ever turned off a tap very fast and heard a knock inside the wall? That knock is called **water hammer**. In a house it is only a noise. In a hydropower penstock, a steel pipe a kilometre long and carrying tonnes of water every second, it can split the pipe open.

Why is a closing valve so violent?

## A very long train of water

Picture a train made of water, one kilometre long, rushing down the pipe at 4 metres every second. It is heavy. It is moving. Now someone slams the brakes at the front.

The front stops at once. But the cars behind do not know yet. They keep coming, piling into the ones in front. The squeeze travels backward through the water as a **pressure wave**, a bit like the ripple of a traffic jam on a road.

<div class="analogy"><b>An everyday picture</b>When a bus brakes hard, everyone inside lurches forward. The water in the pipe lurches too, but because water barely compresses, the "lurch" becomes a huge rise in pressure instead of a squashed passenger.</div>

## Numbers that surprise

The pressure wave in a steel pipe moves at about 1,000 metres per second, roughly as fast as a rifle bullet. A simple formula, found over a century ago, gives the pressure rise for an instant stop:

<div class="big-formula">pressure rise (in metres of water) = wave speed × speed change ÷ 9.81</div>

With a wave speed of 1,000 m/s and water moving at 4 m/s:

1,000 × 4 ÷ 9.81 ≈ **408 metres of water**, or about **40 bar**. That is roughly the pressure at the bottom of a 400-metre-deep lake, added on top of the normal pressure.

## Close it slowly, and it calms down

The wave needs time to travel to the end of the pipe and back. If the valve finishes closing before the wave comes back, the full shock builds up. If we close slowly, the returning wave partly cancels the building one, and the peak shrinks.

Try it. Make the valve close fast, then slow, and watch the red curve.

<div class="story-widget" data-widget="hammer"></div>

Engineers use three tricks. They close valves slowly. They fit **surge tanks**, tall open shafts that give the water somewhere to go, like a shock absorber. And they use stronger pipe near the bottom, where the pressure is greatest.

<div class="history"><b>A short history</b>
<ul>
<li><b>1870s:</b> engineers noticed the banging in city water pipes.</li>
<li><b>1898:</b> the Russian scientist Nikolai Joukowsky carried out careful experiments on Moscow's water mains and worked out the formula above.</li>
<li><b>1902:</b> the Italian engineer Lorenzo Allievi published a fuller theory that is still the base of today's computer programs.</li>
</ul>
Today these ideas protect every large hydropower plant in the world, including the long penstocks of Nepal.</div>

## Check yourself

<details><summary>1. Why is the pressure wave so strong?</summary>Water is heavy and barely compresses. When it is stopped suddenly, the squeeze has nowhere to go and becomes a huge rise in pressure.</details>

<details><summary>2. Wave speed 1,000 m/s, water speed 5 m/s. Instant closure: how big is the rise?</summary>1,000 × 5 ÷ 9.81 ≈ 510 metres of water, about 50 bar.</details>

<details><summary>3. Name one way to protect a pipe from water hammer.</summary>Close valves slowly, build a surge tank, or use thicker pipe where the pressure is highest.</details>

<div class="words"><b>Words to know</b><b>Penstock</b>: the steep pipe to the turbine. <b>Pressure wave</b>: a squeeze that travels through the water. <b>Surge tank</b>: an open shaft that absorbs pressure changes. <b>Bar</b>: a unit of pressure; the air around you is about 1 bar.</div>
