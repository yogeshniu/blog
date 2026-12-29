+++
title = "Canal drops 1: why and where"
description = "Why canals need drops, where to place them and how high to make them."
url = "/learn/hydraulics/cd-why-and-where/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 90
weight = 90
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A **canal drop** (also called a **fall**) is a structure that lowers the canal bed and water level suddenly, and destroys the extra energy safely.

</div>

<div class="tcard">

## Why it is needed
A canal is designed for a gentle slope, so the water neither scours the bed nor drops its silt. The ground is often steeper than that. Following the ground would make the flow too fast; keeping the design slope would put the canal high on a bank. A drop solves both.

<svg class="em-svg" viewBox="0 0 440 150" role="img" aria-label="Ground steeper than the canal, so the canal steps down at drops" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 30L420 125" stroke-dasharray="6 5"/><path d="M20 45L130 55V85L260 97V127L420 141"/><path d="M20 35L130 45Q145 50 150 72L260 82Q275 88 280 112L420 125" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="180" y="45">ground</text><text x="40" y="75">canal bed</text><text x="140" y="108">drop</text><text x="270" y="148">drop</text></g></svg>

<p class="hd-eq">number of drops ≈ (ground slope − canal slope) × canal length / height of one drop</p>


<p class="out-label">Results</p>

```text
height to lose = 14.25 m
drops of 1.5 m needed = 9.5
```

</div>

<div class="tcard">

## Where to put a drop
| Consideration | What it means |
|---|---|
| Earthwork | balance cutting against filling above and below the drop |
| Command | the water must stay high enough to reach the fields; take off branches above the drop |
| Combine structures | a fall can carry a road bridge, a regulator or a measuring weir |
| Foundation | prefer firm ground, away from high groundwater |
| Power | a large drop may run a small turbine |

</div>

<div class="tcard">

## Few high drops or many low ones?
Few high drops save on structures but need heavy walls and more earthwork between them. Many low drops are cheap each but add up. Compare the total cost of structures plus earthwork for two or three heights.

</div>

<div class="tcard">

## The problem in a drawing
<figure class="em-fig hec-fig"><img src="/img/cd/long-section.png" loading="lazy" alt="Ground falls faster than the canal bed, so the bed steps down at each drop"><figcaption>Ground falls faster than the canal bed, so the bed steps down at each drop</figcaption></figure>

Read the drawing from left to right. The canal starts in a little filling, meets the ground, and goes into cutting. Without the drops it would end up high above the ground, on a bank that is costly, leaks, and can breach.

</div>

<div class="tcard">

## A short history
Early canals used smooth **ogee** faces and long **rapids**, hoping the water would slow down on its own. It did not: the water arrived at the bottom as fast as ever and scoured the bed. Later designs let the water fall clear into a pool, or made a hydraulic jump on purpose. That is the idea behind every modern fall.

</div>

<div class="tcard">

## What a fall has to do
| Job | If it fails |
|---|---|
| Lower the water level by a fixed amount | the canal below is flooded or starved |
| Destroy the surplus energy | bed and banks scour |
| Keep the upstream water level near normal | silting upstream (level too high) or scour (level drawn down) |
| Stay safe against seepage | floor lifts or soil washes out |
| Allow maintenance | silt and weed collect |

The third job is easy to forget. A wide, low crest lets the water rush over it, so the level upstream drops and the velocity rises. This is called **draw-down**. The crest is sized so that the upstream depth stays close to the normal depth of the canal.

</div>

<div class="tcard">

## Deciding the position, step by step
1. Draw the ground profile along the chosen alignment.
2. Draw the canal at its design slope, starting at the head.
3. Wherever the bed rises too far above ground, mark a possible drop.
4. Move each drop to suit offtakes, road crossings and firm foundation.
5. Calculate earthwork for two or three arrangements and compare cost with the structures.

</div>

<div class="tcard">

## Economic height of a fall
Let the bed lose a total height T. With n falls each has height h = T/n. The cost of one structure grows faster than its height, because walls get thicker and the pool gets bigger. The earthwork between falls also grows with h, because the canal wanders further from the ground. So the cheapest answer is usually a moderate height, often 1 to 2 m for small and medium canals.


<p class="out-label">Results</p>

```text
height  number   structures  earthwork   total (cost units)
 0.75    16.0         374         41       415
 1.00    12.0         312         55       367
 1.50     8.0         268         82       350
 2.00     6.0         264        110       374
 3.00     4.0         296        165       461
 4.00     3.0         348        220       568
```

The cost rates above are invented to show the shape of the answer. In a real project use your own rates.

</div>

<div class="tcard">

## Where not to put a fall
- On a curve, because the jet will hit one bank.
- On loose filling, which settles and cracks the floor.
- Just upstream of a cross drainage work, unless the two are designed together.
- Where the groundwater is high and dewatering would be very costly.

</div>

<div class="tcard">

## Combining a fall with other works
A **fall with a road bridge** shares the foundation. A **fall with a cross regulator** holds the level for a branch. A **meter fall** measures the discharge. A large drop with steady flow can carry a small **hydropower** unit with a bypass channel.


<details><summary>A canal 5 km long at 1 in 5000 crosses ground at 1 in 400. How many 2 m drops are needed?</summary>

Height to lose = (1/400 − 1/5000) × 5000 = 11.5 m, so about **6 drops** (5.75 rounded up, then adjust the heights).

</details>

</div>

<div class="tcard">

## Common mistakes
- Placing a drop just above an offtake, so the branch cannot draw water.
- Choosing the height only from structure cost and forgetting the banks in filling.
- Ignoring the downstream water level at low flows.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>A canal needs drops when…</p><button type="button" data-ok>The ground is steeper than the canal slope</button><button type="button">The ground is flatter than the canal slope</button><button type="button">The canal is lined</button><p class="quiz-why" hidden>The difference in slope has to be lost somewhere.</p></div>

<div class="quiz-q"><p>A branch canal should usually take off…</p><button type="button" data-ok>Upstream of the drop, where the level is high</button><button type="button">Just downstream of the drop</button><button type="button">Inside the cistern</button><p class="quiz-why" hidden>The higher level commands more land.</p></div>

<div class="quiz-q"><p>Ground falls 1 in 250, canal 1 in 5000, over 2 km. Height to lose?</p><button type="button" data-ok>7.6 m</button><button type="button">8 m</button><button type="button">0.4 m</button><p class="quiz-why" hidden>(0.004 − 0.0002) × 2000 = 7.6 m.</p></div>

</div>

<div class="tcard">

## In short
- A drop loses height that the canal slope cannot.
- Its position follows from earthwork and command.
- Choose its height by total cost.

</div>

<div class="tcard">

## References
- Garg, S. K. Irrigation Engineering and Hydraulic Structures. Khanna Publishers (chapter on canal falls).
- Punmia, B. C. and Lal, P. B. B. Irrigation and Water Power Engineering. Laxmi Publications.
- US Bureau of Reclamation (1978). Design of Small Canal Structures.

</div>

</article>
