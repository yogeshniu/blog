+++
title = "Listening to the hammer: seismic refraction"
description = "Strike the ground, time the first wave to reach each sensor, and work out how deep the faster layer lies."
url = "/stories/listening-to-the-hammer/"
layout = "story"
series = "Looking underground"
weight = 330
minutes = 7
icon = "🔨"
nepali = "सिस्मिक रिफ्र्याक्सन विधिमा हथौडाले जमिनमा हानेर पहिलो तरङ्ग कति बेरमा पुग्छ भनी नापिन्छ र चट्टानको गहिराइ पत्ता लगाइन्छ।"
books = ["ASTM D5777, Standard guide for using the seismic refraction method for subsurface investigation"]
+++

## Waves in the ground

A blow makes several waves. The **P wave** pushes and pulls and is the fastest, so it arrives first. The **S wave** shakes sideways and is slower. Waves that run along the surface are slower still.

| Material | P-wave speed, m/s |
|---|---|
| Loose dry soil | 300 to 800 |
| Water-saturated soil | 1,400 to 1,900 |
| Weathered rock | 1,500 to 3,000 |
| Sound hard rock | 3,500 to 6,000 |

## The trick of refraction

Near the hammer the **direct wave** wins. Farther away, a wave that dipped into the faster layer, ran along it and came back up can overtake it, just as a longer road by highway can be quicker than a short village track.

<svg class="dia" viewBox="0 0 520 175" role="img" aria-label="A hammer blow sends a direct wave along the top and a refracted wave along the faster layer below" fill="none" stroke="currentColor" stroke-width="2" font-size="13"><path d="M10 50H510"/><path d="M10 140H510" stroke-dasharray="6 5"/><path d="M50 20V48" stroke-width="6"/><path d="M130 38L137 50L123 50Z"/><path d="M190 38L197 50L183 50Z"/><path d="M250 38L257 50L243 50Z"/><path d="M310 38L317 50L303 50Z"/><path d="M370 38L377 50L363 50Z"/><path d="M430 38L437 50L423 50Z"/><path d="M490 38L497 50L483 50Z"/><path d="M50 54H430" stroke="#1c7ed6"/><path d="M50 52L105 140H430L478 58" stroke="#e8590c"/><text x="20" y="16" fill="currentColor" stroke="none" >hammer</text><text x="250" y="32" fill="currentColor" stroke="none" >geophones</text><text x="190" y="75" fill="currentColor" stroke="none" >direct wave, speed V1</text><text x="190" y="160" fill="currentColor" stroke="none" >refracted wave, speed V2 (faster)</text><text x="430" y="110" fill="currentColor" stroke="none" >h</text></svg>

<div class="story-widget" data-widget="refraction"></div>

## Field procedure

1. Lay **geophones** (small ground microphones) in a straight line at equal spacing, often 12 to 48 of them.
2. Strike a steel plate with a sledgehammer (a small explosive charge is used for longer lines, only by licensed people).
3. Shoot from both ends, from a few places inside the line, and from beyond the ends.
4. Add up (stack) several blows to reduce noise from wind, traffic and the river.
5. Pick the first arrival on every trace and plot time against distance.
6. Invert the times into a velocity section; this is **seismic refraction tomography (SRT)**.

<figure><img src="/img/ground/geophone.webp" width="205" height="700" loading="lazy" alt="A geophone: the spike is pushed firmly into the ground."><figcaption>A geophone: the spike is pushed firmly into the ground. Photo: Balaji, <a href="https://commons.wikimedia.org/wiki/File:Geophone_SM-24.jpg" rel="noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" rel="noopener license" target="_blank">CC BY-SA 3.0</a>, resized.</figcaption></figure>

<figure><img src="/img/ground/geophone-line.webp" width="900" height="675" loading="lazy" alt="A line of geophones connected by cable."><figcaption>A line of geophones connected by cable. Photo: Horemu, <a href="https://commons.wikimedia.org/wiki/File:Geophone.jpg" rel="noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" rel="noopener license" target="_blank">CC BY-SA 3.0</a>, resized.</figcaption></figure>

## What it cannot see

- A **slow layer under a fast one** (soft clay under a hard crust) sends nothing back first. Depths come out wrong.
- A **thin layer** may never be first to arrive.
- A noisy river valley can hide weak arrivals.

## Refraction and reflection

**Reflection** surveys record echoes from layer boundaries, like sonar. They give sharp pictures at depth and are the main tool in oil exploration, but need heavy processing and are used less for shallow engineering work.

## Check yourself

<details><summary>1. Which wave arrives first?</summary>The P wave.</details>

<details><summary>2. When does refraction fail?</summary>When a deeper layer is slower than the one above, or too thin.</details>

<div class="words"><b>Words to know</b><b>Geophone</b>: a sensor that turns ground shaking into voltage. <b>Crossover distance</b>: where the refracted wave overtakes the direct one. <b>Rippability</b>: whether a machine can break the ground without blasting.</div>
