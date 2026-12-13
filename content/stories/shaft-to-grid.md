+++
title = "From a spinning shaft to the grid"
description = "A generator turns water's spin into electricity, but it must turn at exactly the right speed. See how the number of poles fixes the speed and the machine's size."
url = "/stories/shaft-to-grid/"
layout = "story"
series = "Hydropower from river to grid"
volume = 13
weight = 130
minutes = 6
icon = "🔌"
nepali = "जेनेरेटरको गति ध्रुवको संख्या र फ्रिक्वेन्सीले तय गर्छ: n = १२० f / p।"
lessons = ["/learn/design/generator-speed-and-size/"]
books = ["NTNU “Hydropower Development”, Volume 13: Electrical Equipment"]
+++

## Spinning in step with a country

When the turbine turns, a big magnet (the *rotor*) spins inside coils of copper wire, and electricity flows. But the grid is a strict master: all the generators on it must turn **in step**, so that the current alternates at exactly the same frequency everywhere. In Nepal that is **50 times a second** (50 hertz).

That rule fixes the generator's speed. The speed depends on how many magnetic poles the rotor has:

<div class="big-formula">speed (rpm) = 120 × frequency ÷ number of poles</div>

More poles means slower. A slow, big turbine (such as one on a low-head river) needs a generator with many poles. A fast turbine uses few.

## Choose the poles

Say the turbine would like 430 rpm. The generator can only run at 428.6 rpm (14 poles) or 500 rpm (12 poles). The turbine is designed for the nearest allowed speed. Try your own numbers below.

<div class="story-widget" data-widget="calc" data-key="generator" data-lesson="/learn/design/generator-speed-and-size/"></div>

<div class="analogy"><b>An everyday picture</b>Think of dancers who must step exactly to the beat of a drum. The beat is the grid's frequency. A dancer with long, slow steps (a big, many-poled machine) and one with short, quick steps (a small, few-poled machine) can both keep the beat, but at different speeds.</div>

## Two more things to know

- **Rated power in MVA.** A generator is sized in *apparent power*. Because the power factor is below 1, the MVA rating is a little bigger than the megawatts delivered.
- **Runaway speed.** If the load is suddenly lost and the valves fail to close, the turbine would race up to a much higher speed. The generator must withstand that for a short time. The ratio is about 1.8 for a Francis or Pelton, and bigger for a Kaplan.

Then a **transformer** steps the voltage up so the power can travel far with little loss, as the next story shows.

<div class="history"><b>A short history</b>The principle of the alternator was worked out in the nineteenth century. In the 1890s the Niagara Falls power plant showed that alternating current could carry power over long distances, and the world's grids have used it ever since.</div>

## Check yourself

<details><summary>1. What fixes the speed of a generator?</summary>The grid frequency and the number of poles: speed = 120 × f ÷ poles.</details>

<details><summary>2. Does a slow turbine need more poles or fewer?</summary>More poles, because more poles mean a slower synchronous speed.</details>

<details><summary>3. Why is the generator rated in MVA, not MW?</summary>Because it must carry the full current and voltage, and with a power factor below 1 the apparent power is greater than the real power.</details>

<div class="words"><b>Words to know</b><b>Frequency</b>: how many times the current alternates each second (50 Hz in Nepal). <b>Pole</b>: a magnet pole on the rotor. <b>Runaway speed</b>: the highest speed if the load is lost. <b>MVA</b>: megavolt-amperes, the apparent power.</div>
