+++
title = "How much of the river should we use?"
description = "A river is generous in the monsoon and stingy in winter. Learn the flow duration curve, the picture engineers use to decide how big the turbines should be."
url = "/stories/how-much-river/"
layout = "story"
series = "Hydropower from river to grid"
volume = 7
weight = 70
minutes = 7
icon = "📈"
nepali = "नदीको पानी सबै दिन उस्तै हुँदैन; टर्बाइन कति ठूलो राख्ने भन्ने कुरा प्रवाह अवधि वक्रले बताउँछ।"
lessons = ["/learn/hydrology/flood-frequency-with-your-own-data/", "/learn/hydrology/low-flow-drought-flows/"]
books = ["NTNU “Hydropower Development”, Volume 7: Hydrology", "NTNU “Hydropower Development”, Volume 5: Planning and Implementation of Hydropower Projects"]
+++

## A river is like a salary that changes every day

Imagine your income changes every day. In some months you earn a huge amount. In others, almost nothing. Now someone asks you to decide how big a house to build, knowing you must pay for it every month.

A hydropower engineer faces the same problem. In the monsoon the river may carry fifty times more water than in March. If we build turbines big enough for the flood, they will sit idle most of the year. If we build them tiny, we waste the generous months.

So what is the right size?

## Sort the days, not the months

Here is a clever trick. Take every day of a river's record, about thirty-six years here. Sort the days from the wettest to the driest. Then draw the result.

The line you get is called the **flow duration curve**. Read it like this: *"This much water, or more, flows on this share of days."* For example, if the curve says 40 m³/s at 40%, then on 40 out of every 100 days the river carries at least 40 m³/s.

<div class="analogy"><b>An everyday picture</b>Line up all the people in a village from the tallest to the shortest. If you want to know how many people are taller than a doorway, you just look along the line. The flow duration curve is the same idea, with days instead of people and river flow instead of height.</div>

## Where to put the turbines

Choose a flow for the turbines. On days when the river carries more, the extra water simply passes by. On days with less, the turbines run partly empty.

Move the slider below. Watch what happens as the turbines get bigger: the plant grows quickly, but the extra energy it earns grows **more and more slowly**. That bend in the curve is the heart of the design problem.

<div class="story-widget" data-widget="fdc"></div>

Engineers often pick a flow that is exceeded on roughly 30 to 40 out of 100 days for river plants without a reservoir, then check the cost carefully. The "right" answer depends on what the extra turbine costs, so it is always a balance, never a single rule.

## The river's share

A plant must also leave water in the river for fish, farms and people downstream. This is the **environmental flow**. In the picture above, the green line shows the water we leave behind. Turn that slider up and see how much energy it costs.

<div class="history"><b>A short history</b>Long before computers, engineers working on early water-power schemes sorted years of river readings by hand to draw these curves. The method survived because it answers a practical question in a single picture. It is still taught, and still used, in almost every hydropower study.</div>

## A note about the data

The daily flows in the picture come from a global river model (called GEOGLOWS) that uses weather data to estimate river flow. That is excellent for learning and early planning. For a real design, engineers compare it with measured river gauge data from the national hydrology department.

## Check yourself

<details><summary>1. If the flow duration curve reads 20 m³/s at 60%, what does that mean?</summary>On 60 out of every 100 days, the river carries at least 20 m³/s.</details>

<details><summary>2. Why not build turbines for the biggest floods?</summary>Floods are rare. Huge turbines would cost a lot and stand idle most of the year, while adding only a little extra energy.</details>

<details><summary>3. What happens to the energy if we leave more water in the river?</summary>The energy falls. That is a real trade-off: protecting the river costs some electricity, and engineers must balance both.</details>

<div class="words"><b>Words to know</b><b>Flow duration curve</b>: days sorted from wettest to driest. <b>Design flow</b>: the flow the turbines are built to use. <b>Environmental flow</b>: water left in the river. <b>Plant factor</b>: the share of full power the plant produces over a year.</div>
