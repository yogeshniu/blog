+++
title = "Electricity through the ground: ERT"
description = "Push a little current into the earth, measure the voltage, move along and repeat. The result is a coloured slice showing wet, clayey or hard ground."
url = "/stories/electricity-through-the-ground/"
layout = "story"
series = "Looking underground"
weight = 320
minutes = 7
icon = "⚡"
nepali = "ERT विधिमा जमिनमा विद्युत् पठाएर प्रतिरोध नापिन्छ। पानी वा माटो भएको भागमा प्रतिरोध कम र ठोस सुक्खा चट्टानमा बढी हुन्छ।"
books = ["M. H. Loke, Tutorial: 2-D and 3-D electrical imaging surveys", "W. M. Telford, L. P. Geldart and R. E. Sheriff, Applied Geophysics"]
+++

## The idea

Most minerals hardly conduct electricity. Current in the ground travels mainly through **water in pores and cracks**, and through **clay**. So resistivity tells us about moisture, clay and how broken the rock is.

Two electrodes push current in. Two others read the voltage.

<svg class="dia" viewBox="0 0 520 200" role="img" aria-label="Four electrodes: current goes in through A and B, voltage is read between M and N" fill="none" stroke="currentColor" stroke-width="2" font-size="13"><path d="M10 60H510"/><path d="M80 40V75" stroke-width="4"/><path d="M200 40V75" stroke-width="4"/><path d="M320 40V75" stroke-width="4"/><path d="M440 40V75" stroke-width="4"/><path d="M80 62Q260 210 440 62M80 62Q260 150 440 62" stroke="#1c7ed6"/><path d="M200 40V20H320V40" stroke="#e8590c"/><path d="M80 40V8H440V40" stroke="#1c7ed6"/><text x="75" y="92" fill="currentColor" stroke="none" >A</text><text x="195" y="92" fill="currentColor" stroke="none" >M</text><text x="315" y="92" fill="currentColor" stroke="none" >N</text><text x="435" y="92" fill="currentColor" stroke="none" >B</text><text x="236" y="34" fill="currentColor" stroke="none" >voltmeter</text><text x="100" y="22" fill="currentColor" stroke="none" >battery, current I</text><text x="205" y="185" fill="currentColor" stroke="none" >current paths in the ground</text></svg>

Apparent resistivity = a shape factor × voltage ÷ current. For the **Wenner** layout (equal spacing *a*) it is 2πaV/I. It is called *apparent* because the ground is not uniform: it is a blend of everything the current passed through.

<div class="story-widget" data-widget="wenner"></div>

## Choosing the layout

<figure><img src="/img/ground/ert-arrays.webp" width="534" height="700" loading="lazy" alt="Where three common layouts are most sensitive: dipole-dipole, Wenner and Schlumberger."><figcaption>Where three common layouts are most sensitive: dipole-dipole, Wenner and Schlumberger. Photo: User2140geo, <a href="https://commons.wikimedia.org/wiki/File:ERT_arrays_configuration.png" rel="noopener" target="_blank">Wikimedia Commons</a>, <a href="http://creativecommons.org/publicdomain/zero/1.0/deed.en" rel="noopener license" target="_blank">CC0</a>, resized.</figcaption></figure>

| Layout | Strength | Weakness |
|---|---|---|
| Wenner | strong, clean signal; good for flat layers | fewer points, coarser sideways detail |
| Schlumberger | good compromise for depth | a bit slower to interpret |
| Dipole-dipole | good at upright features such as faults | weak signal at large spacing |

## Field procedure

1. Plan the line across the feature you want to cross, long enough for the depth you need. As a rough guide the depth is about one sixth to one fifth of the line length.
2. Drive stainless steel electrodes at equal spacing, for example every 5 m, and survey their positions and heights.
3. Connect the multi-core cable to the resistivity meter. Check the contact at every electrode; water them with salt water on dry, stony ground.
4. The instrument switches automatically through many sets of four electrodes, from narrow to wide, and repeats each reading to check noise.
5. Look at the data on site and repeat bad points.

<figure><img src="/img/ground/ert-line.webp" width="525" height="700" loading="lazy" alt="An electrode and cable laid along a track."><figcaption>An electrode and cable laid along a track. Photo: Glab310, <a href="https://commons.wikimedia.org/wiki/File:Badania_metod%C4%85_ERT.jpg" rel="noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0" rel="noopener license" target="_blank">CC BY 4.0</a>, resized.</figcaption></figure>

<figure><img src="/img/ground/ert-slope.webp" width="900" height="600" loading="lazy" alt="An electrode line on a slope; here it is a permanent monitoring installation."><figcaption>An electrode line on a slope; here it is a permanent monitoring installation. Photo: Ekrem Canli, <a href="https://commons.wikimedia.org/wiki/File:Electrical_resistivity_tomography_profile.jpg" rel="noopener" target="_blank">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0" rel="noopener license" target="_blank">CC BY-SA 3.0</a>, resized.</figcaption></figure>

## From numbers to a section

Software such as RES2DINV performs an **inversion**: it guesses a model of the ground, calculates what the instrument would read, compares, and improves the guess until they match. Topography must be included on slopes.

| Material (broad, overlapping ranges) | Resistivity, Ωm |
|---|---|
| Clay, clayey soil | 5 to 100 |
| Saturated sand and gravel | 50 to 1,000 |
| Weathered or fractured rock, wet | 100 to 2,000 |
| Dry gravel and boulders | 1,000 to 10,000 |
| Massive hard rock | 1,000 to above 10,000 |

Look at the overlap: **dry boulder deposits and sound rock can look the same**. Local geology and boreholes decide.

## Traps

- The two ends of a section and its deepest part have little data. Do not trust them much.
- A good fit does not prove the model: several models can fit.
- Metal pipes, fences and power lines disturb readings.
- Ground beside the line, not under it, can also influence the result.

## Check yourself

<details><summary>1. Why does wet clay show low resistivity?</summary>Water and clay carry current well.</details>

<details><summary>2. Which spacing looks deeper, 5 m or 20 m?</summary>20 m.</details>

<details><summary>3. A very resistive top layer lies on a slope. Is it certainly rock?</summary>No. Dry boulders and air-filled gaps are also very resistive.</details>

<div class="words"><b>Words to know</b><b>Inversion</b>: finding a ground model that explains the readings. <b>Pseudosection</b>: a first plot of the raw readings, not yet a true picture.</div>
