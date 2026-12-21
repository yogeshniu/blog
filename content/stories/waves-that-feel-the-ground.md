+++
title = "Waves that feel the ground: MASW and MAM"
description = "Surface waves of different lengths reach different depths. Reading their speeds gives the stiffness of the ground."
url = "/stories/waves-that-feel-the-ground/"
layout = "story"
series = "Looking underground"
weight = 340
minutes = 7
icon = "🌊"
nepali = "MASW र MAM विधिले सतही तरङ्गको गति नापेर माटोको कडापन (shear wave velocity) अनुमान गर्छन्। यसले जगको डिजाइन र भूकम्पीय अध्ययनमा सहयोग गर्छ।"
books = ["C. B. Park, R. D. Miller and J. Xia (1999), Multichannel analysis of surface waves, Geophysics 64(3)", "K. Aki (1957), on the spatial autocorrelation of microtremors", "Y. Nakamura (1989), on the H/V spectral ratio"]
+++

## Why surface waves

The strongest shaking from a hammer travels along the surface as a **Rayleigh wave**. A wave of a given length "feels" the ground to a depth of roughly a third to a half of that length. Because deeper ground is usually stiffer, long waves travel faster than short ones. This change of speed with frequency is called **dispersion**.

<svg class="dia" viewBox="0 0 520 200" role="img" aria-label="Short surface waves sample shallow ground, long waves reach deeper" fill="none" stroke="currentColor" stroke-width="2" font-size="13"><path d="M10 45H510"/><path d="M20 45q15 -14 30 0t30 0t30 0t30 0t30 0t30 0" stroke="#e8590c"/><path d="M230 45q45 -30 90 0t90 0t90 0" stroke="#1c7ed6"/><path d="M110 50V85" stroke="#e8590c" stroke-width="10" opacity=".4"/><path d="M370 50V165" stroke="#1c7ed6" stroke-width="10" opacity=".4"/><text x="30" y="110" fill="currentColor" stroke="none" >high frequency: short wave</text><text x="30" y="128" fill="currentColor" stroke="none" >feels the top few metres</text><text x="300" y="185" fill="currentColor" stroke="none" >low frequency: long wave, deeper</text></svg>

The speed of these waves is close to the **shear-wave speed (Vs)**, and Vs measures stiffness: small-strain shear modulus G = density × Vs².

## MASW: the active method

1. Lay a line of low-frequency geophones (4.5 Hz is common), for example 24 at 1 or 2 m spacing.
2. Strike with a heavy hammer a few metres off the end of the line; stack several blows.
3. Turn the record into a picture of speed against frequency and pick the **dispersion curve**.
4. Invert the curve into Vs against depth (1D).
5. Move the whole spread along and repeat to build a 2D section.

## MAM: the passive method

A hammer makes little low-frequency energy, so MASW rarely sees beyond about 30 m. **Microtremor array measurement (MAM)** instead records the ground's constant gentle trembling from rivers, traffic, wind and distant waves.

1. Place sensors in a shape: triangle, circle or L.
2. Record quietly for many minutes.
3. Use the SPAC or frequency-wavenumber method to get the dispersion curve.
4. Join it with the MASW curve: MASW gives the top, MAM the depth.

A related single-station method, **HVSR**, compares horizontal and vertical shaking to find the site's natural frequency, roughly f₀ = Vs / 4H for a soft layer of thickness H.

| | MASW | MAM |
|---|---|---|
| Energy | hammer (active) | natural noise (passive) |
| Frequencies | higher | lower |
| Depth | shallow, sharper | deeper, smoother |
| Layout | straight line | 2D shape |

## VS30 and site class

Earthquake codes use **VS30**, the time-averaged shear-wave speed of the top 30 m.

<div class="story-widget" data-widget="vs30"></div>

## A word of care about bearing capacity

Reports often turn Vs directly into allowable bearing capacity with empirical formulas. These give a first idea only. Vs is measured at tiny strains, while foundations fail and settle at large ones. Design values should come from strength and settlement checks with geotechnical tests.

## Check yourself

<details><summary>1. Which waves reach deeper, long or short?</summary>Long, low-frequency waves.</details>

<details><summary>2. Why add MAM to MASW?</summary>Natural noise carries low frequencies that reach deeper.</details>

<details><summary>3. What does Vs tell you?</summary>How stiff the ground is at small strain.</details>
