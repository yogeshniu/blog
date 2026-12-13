+++
title = "Sending power over the mountains"
description = "Electricity is lost as heat on its way to the town. See why raising the voltage cuts the loss, and why long lines use very high voltages."
url = "/stories/power-over-mountains/"
layout = "story"
series = "Hydropower from river to grid"
volume = 16
weight = 160
minutes = 6
icon = "⚡"
nepali = "लामो दूरीमा बिजुली पठाउँदा तारमा हानि हुन्छ; भोल्टेज बढाउँदा हानि घट्छ।"
lessons = ["/learn/design/transmission-line-loss-and-voltage/"]
books = ["NTNU “Hydropower Development”, Volume 16: Transmission and Distribution"]
+++

## The long way home

A hydropower plant sits in a remote valley, and the people who need its power live far away. The electricity must travel along wires, and the wires are not perfect: they **heat up** and waste a part of the power as they carry it.

How big is the loss? It depends on the **current**, the amount of electric charge flowing each second. Double the current and the loss grows by **four times**, because it grows with the *square* of the current.

## The trick: raise the voltage

For a given amount of power, current and voltage trade against each other: power = voltage × current. So if we send the same power at ten times the voltage, the current is ten times smaller, and the loss is a **hundred times** smaller.

That is why a **transformer** at the power station steps the voltage up, and other transformers near the town step it down. Try it: change the line voltage and watch the loss in the chart.

<div class="story-widget" data-widget="calc" data-key="transmission" data-lesson="/learn/design/transmission-line-loss-and-voltage/"></div>

<div class="analogy"><b>An everyday picture</b>Imagine moving a given amount of water through a pipe. Slow water in a huge pipe, or fast water in a small one, can carry the same flow. A thin, long wire carrying a huge current is like forcing a huge flow through a thin pipe: it wastes much energy. Raising the voltage lets the same power flow through the wire gently.</div>

## Choosing a voltage

Higher voltages need bigger towers, longer insulators and more expensive equipment, so the choice is a balance between cost and loss. Nepal's main grid uses lines at 132 kV and 220 kV, with 400 kV lines built or planned for exchange across the border. Villages near the plant may be served from lines of 33 kV, and the last stage to homes uses much lower voltage.

<div class="history"><b>A short history</b>In the 1880s the "war of the currents" decided how the world's electricity would travel. Alternating current won because transformers let it change voltage easily, which direct current could not do at the time. Today, the very longest lines in the world often use high-voltage direct current, but most grids are alternating.</div>

## Check yourself

<details><summary>1. Why does a higher voltage reduce the loss?</summary>For the same power, a higher voltage means a smaller current, and the loss grows with the square of the current.</details>

<details><summary>2. If the voltage is doubled for the same power, by what factor does the loss fall?</summary>By a factor of four, since the current halves and the loss goes with the current squared.</details>

<details><summary>3. What does a transformer do at the power station?</summary>It steps the voltage up for the long line, so that the current, and thus the loss, is small.</details>

<div class="words"><b>Words to know</b><b>Transformer</b>: a device that raises or lowers voltage. <b>kV</b>: a thousand volts. <b>Line loss</b>: energy lost as heat in the wires. <b>Conductor</b>: the wire that carries the current.</div>
