+++
title = "HEC-14 notes 1: design steps"
description = "What an energy dissipator is for, and the five design steps in FHWA HEC-14."
url = "/learn/hydraulics/ed-design-steps/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 67
weight = 67
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Water often leaves a culvert or a steep channel much faster than the stream below can stand. It digs a hole, undercuts the outlet and can bring down the road above. An **energy dissipator** is anything that takes away some of that energy safely.

These lessons are study notes on the US Federal Highway Administration manual [HEC-14, Hydraulic Design of Energy Dissipators for Culverts and Channels](https://www.fhwa.dot.gov/engineering/hydraulics/pubs/06086/hec14.pdf), 3rd edition (2006, FHWA-NHI-06-086). The words and figures here are our own summary. Design from the manual itself, not from these notes.

</div>

<div class="tcard">

## The problem in one picture
<svg class="em-svg" viewBox="0 0 440 170" role="img" aria-label="A culvert under a road discharging a fast jet that scours a hole downstream" fill="none" stroke="currentColor" stroke-width="2"><path d="M40 90L110 20H200L280 90"/><path d="M20 90H280M20 125H280"/><path d="M280 125Q330 175 370 135T430 125" stroke="#e8590c"/><path d="M30 108H260M245 100L262 108L245 116M285 112Q320 118 345 140" stroke="#1c7ed6" stroke-width="3"/><g stroke="none" fill="currentColor" font-size="13"><text x="135" y="50">road fill</text><text x="100" y="103">culvert barrel</text><text x="335" y="120">scour hole</text></g></svg>

The fast jet has a lot of kinetic energy. Measured as a height of water it is the **velocity head**:

<p class="hd-eq">velocity head = V² / 2g</p>


<p class="out-label">Results</p>

```text
V = 2 m/s   velocity head = 0.20 m
V = 4 m/s   velocity head = 0.82 m
V = 8 m/s   velocity head = 3.26 m
```

Doubling the velocity gives four times the energy. That is why a small rise in speed matters so much.

</div>

<div class="tcard">

## The five design steps

<ol class="flow"><li>Collect the design data<small>culvert, discharge, channel, soil, allowable scour</small></li><li>Compare the velocities<small>culvert outlet Vo against natural channel Vn</small></li><li>Estimate the scour hole<small>would doing nothing be acceptable?</small></li><li>Design two or three dissipators<small>different types</small></li><li>Select and record<small>cost, velocity reduction, judgement</small></li></ol>
<p class="flow-cap">HEC-14 design procedure</p>

</div>

<div class="tcard">

## What to collect
| Item | Examples |
|---|---|
| Culvert | shape, size, length, roughness, slope, discharge, tailwater, outlet or inlet control, outlet depth, velocity and Froude number |
| Channel | discharge, slope, shape, roughness, normal depth and velocity, debris, bedload |
| Scour you can accept | depth, width, length |
| Soil | D16 and D84 for sand and gravel, or shear strength and plasticity index for clay |
| Site | stability of the stream, fish, safety, space |

</div>

<div class="tcard">

## Is the velocity a problem?
HEC-14 gives a rough guide based on how much faster the outlet is than the natural channel.

| Vo compared with Vn | Meaning |
|---|---|
| less than 10% higher | about the same |
| 10 to 30% higher | moderately higher |
| more than 30% higher | substantially higher |


<p class="out-label">Results</p>

```text
Vo is 75% higher than Vn: substantially higher
```

These are the numbers of one example in the manual, a box culvert on a 6.5% slope.

</div>

<div class="tcard">

## HEC-14 1.1: the procedure in detail
**Step 1, design data.** Treat culvert, dissipator and channel as one system. Changing the culvert (size, slope, roughness) changes the outlet velocity, and a dissipator can change the culvert's capacity.

| Group | Symbols to record |
|---|---|
| Culvert | type, height D, width B, length L, slope S<sub>o</sub>, Manning n, design discharge Q, tailwater TW, control type, outlet depth y<sub>o</sub>, velocity V<sub>o</sub>, Froude number Fr<sub>o</sub> |
| Transition | shape, flare, length |
| Channel | Q, slope, cross section, n, normal depth y<sub>n</sub>, normal velocity V<sub>n</sub>, debris, bedload |
| Allowable scour | depth h<sub>s</sub>, width W<sub>s</sub>, length L<sub>s</sub> |
| Soil | D<sub>16</sub> and D<sub>84</sub>, or shear strength S<sub>v</sub> and plasticity index PI |
| Stability | is the channel rising, falling or stable? |

**Step 2, velocities.** Compute V<sub>o</sub> (lesson 4) and V<sub>n</sub>. If V<sub>o</sub> is close to or below V<sub>n</sub>, a simple end treatment may do.

**Step 3, scour.** Estimate the hole (lessons 6 and 7). If it threatens nothing, accept it or protect it lightly.

**Step 4, alternatives.** Designs fall in two groups. Most have Fr below 3. For Fr above 3 HEC-14 lists tumbling flow, USBR III, USBR IV, SAF and USBR VI.

**Step 5, selection.** Choose the best balance of cost and velocity reduction, and write down what was considered and why.

</div>

<div class="tcard">

## HEC-14 1.2: design examples
The manual works through two box culverts.

| | Example A | Example B |
|---|---|---|
| Culvert | 3048 × 1829 mm box, slope 6.5% | 1524 mm box |
| Discharge | 11.8 m³/s | 5.66 m³/s |
| Outlet velocity | 8.47 m/s (channel 4.85) | 5.79 m/s (allowed 3 m/s) |
| Estimated scour depth | 2.53 m | 1.71 m (allowed 0.91) |
| Chosen dissipator | USBR VI impact basin, velocity reduced 61% | riprap basin |

<figure class="em-fig hec-fig"><img src="/img/hec14/fig-3-1.png" loading="lazy" alt="HEC-14 Figure 3.1: flow types in outlet control"><figcaption>HEC-14 Figure 3.1: flow types in outlet control</figcaption></figure>

</div>

<div class="tcard">

## Why a method is needed
A dissipator chosen by habit is often wrong. It may be far larger than the stream needs, or it may protect the outlet while the channel erodes just beyond it. The five steps force you to compare three things: what the water brings, what the channel can take, and what a structure would remove. Only the gap between the first two needs to be closed.

Think of it as a budget of velocity. If the natural channel already carries 2 m/s during the design flood and your culvert delivers 6 m/s, you must remove 4 m/s, or show that a scour hole there does no harm.

</div>

<div class="tcard">

## A worked screening
A box culvert 2.0 m wide carries 8 m³/s. The depth at the outlet is 0.70 m. The channel below runs at 2.2 m/s.


<p class="out-label">Results</p>

```text
outlet velocity = 5.71 m/s, 2.6 times the channel
Froude number = 2.18
velocity head: outlet 1.66 m, channel 0.25 m
```

The reading: the flow is supercritical with Fr about 2, the velocity is well above the channel value, and the energy to remove is about 1.4 m of head. From the table of dissipators, a riprap basin, a CSU basin, a hook basin, an impact basin or a SAF basin are all possible. A USBR III basin is not, because its range starts at 4.5.

</div>

<div class="tcard">

## Writing the decision down
| Heading | Example entry |
|---|---|
| Data used | discharge, slope, soil test, tailwater source |
| Scour without protection | depth and length |
| Options considered | riprap basin, impact basin |
| Choice and reason | riprap basin: stone is local and cheap |
| Maintenance | inspect after large floods |

A short record like this lets another engineer check your work, and lets you revisit it after a flood.

</div>

<div class="tcard">

## Questions students ask
**Which discharge should I use?** The culvert design discharge. Check a larger flood too, to see that failure would not be sudden.

**What if there is no tailwater information?** Compute normal depth in the downstream channel. If the channel is irregular, be cautious and assume low tailwater for anything that does not depend on it.

**Is the culvert fixed?** Not always. A flatter or rougher barrel can sometimes remove the need for a dissipator.


<details><summary>The outlet velocity is 3.0 m/s and the channel velocity 2.8 m/s. What would you do?</summary>

The difference is small. A standard end section with a little riprap is likely enough. A basin would be wasted money.

</details>


<details><summary>A culvert discharges into a rock gorge. Do you need a dissipator?</summary>

Probably not: check that the rock is sound and that nothing is at risk from scour.

</details>

</div>

<div class="tcard">

## Common mistakes
- Choosing a dissipator before checking whether one is needed.
- Trying to make the outlet slower than the natural stream. Matching the stream is usually enough.
- Forgetting tailwater, debris and sediment until the end.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>The outlet velocity doubles. The velocity head becomes…</p><button type="button">Twice as large</button><button type="button" data-ok>Four times as large</button><button type="button">Half</button><p class="quiz-why" hidden>Velocity head is V²/2g, so it goes with the square.</p></div>

<div class="quiz-q"><p>What should the outlet velocity be compared with?</p><button type="button" data-ok>The velocity in the natural channel</button><button type="button">The speed of sound</button><button type="button">The inlet velocity only</button><p class="quiz-why" hidden>The aim is to return the water to a condition the stream can stand.</p></div>

<div class="quiz-q"><p>Step 3 of HEC-14 is to…</p><button type="button">Order riprap</button><button type="button" data-ok>Estimate the scour hole</button><button type="button">Draw the basin</button><p class="quiz-why" hidden>If the expected scour is acceptable, a simple protection may be enough.</p></div>

</div>

<div class="tcard">

## In short
- A dissipator removes energy that would otherwise erode the stream.
- Five steps: data, velocities, scour, alternatives, selection.
- More than 30% above channel velocity is a clear warning.

</div>

<div class="tcard">

## References
- FHWA (2006). Hydraulic Design of Energy Dissipators for Culverts and Channels, HEC-14, 3rd edition, Chapter 1. FHWA-NHI-06-086.
- Corry, M. L. et al. (1983). HEC-14, 2nd edition. FHWA-EPD-86-110.
- Normann, J. M. et al. (2001). Hydraulic Design of Highway Culverts, HDS 5, FHWA-NHI-01-020.

</div>

</article>
