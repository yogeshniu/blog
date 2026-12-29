+++
title = "Canal drops 7: worked design"
description = "A complete preliminary design of a 1.5 m Sarda type drop, step by step."
url = "/learn/hydraulics/cd-design-example/"
layout = "tool"
tool = "codelesson"
subject = "hydraulics"
lesson = true
practice = true
part = 96
weight = 96
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

A canal carries **10 m³/s**. Bed width 8 m, side slopes 1:1, full supply depth 1.5 m on both sides. The bed and water level drop by **1.5 m**. The soil is coarse sand. All numbers are invented for practice.

</div>

<div class="tcard">

## Step 1 and 2: crest
The approach velocity gives a small velocity head. The crest is rectangular because Q is under 14 m³/s. H and the width B depend on each other, so we repeat until they agree.


<p class="out-label">Results</p>

```text
approach velocity = 0.70 m/s, velocity head = 0.025 m
H = 0.778 m   crest height above d/s bed d = 2.25 m   crest width B = 0.82 m
crest level above u/s bed = 0.75 m
```

</div>

<div class="tcard">

## Step 3: cistern and floor length

<p class="out-label">Results</p>

```text
cistern length = 5.4 m   depth = 0.28 m
floor beyond crest = 6.9 m
```

</div>

<div class="tcard">

## Step 4: seepage
Take the seepage head as the crest height above the downstream bed. Try an upstream cutoff 1.0 m deep, a downstream cutoff 1.5 m deep and a floor 17 m long in all.


<p class="out-label">Results</p>

```text
creep provided = 22.0 m, Bligh needs 27.0 m
exit gradient = 0.192  (1 in 5.2)
```

Bligh's length is **not** satisfied, and the exit gradient is only at the limit of the 1/5 to 1/6 allowed for coarse sand. The trial must be changed: that is normal in design.

</div>

<div class="tcard">

## Step 5: revise
Deepen the cutoffs to 1.5 m and 2.5 m and lengthen the floor to 20 m.


<p class="out-label">Results</p>

```text
creep provided = 28.0 m, Bligh needs 27.0 m
exit gradient = 0.135  (1 in 7.4)
uplift head at crest toe = 1.45 m, floor thickness = 1.56 m
```

Both checks now pass. The floor at the crest toe comes out heavy; a longer upstream floor or a deeper upstream cutoff would reduce the uplift there.

</div>

<div class="tcard">

## Step 6: finish the drawing
| Part | Provision |
|---|---|
| Upstream wings | curved, run into the banks |
| Downstream wings | vertical, then warped to 1:1 |
| Protection | stone pitching with filter beyond the floor, both ends |
| Drainage | holes through the crest wall to empty the canal; air vent under the nappe |


<details><summary>Why did the first trial fail?</summary>

The creep path was too short for coarse sand, and the exit gradient left no margin.

</details>

</div>

<div class="tcard">

## Common mistakes
- Stopping at the first trial.
- Forgetting the case of an empty canal downstream with water held upstream.
- Taking soil values from a book in place of site investigation.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>When the exit gradient is too high, first…</p><button type="button" data-ok>Deepen the downstream cutoff</button><button type="button">Narrow the canal</button><button type="button">Remove the upstream cutoff</button><p class="quiz-why" hidden>It acts directly on G<sub>E</sub>.</p></div>

<div class="quiz-q"><p>H and crest width are found by repeating because…</p><button type="button" data-ok>Each depends on the other</button><button type="button">The formula is wrong</button><button type="button">Q changes</button><p class="quiz-why" hidden>B comes from d, and d from H.</p></div>

<div class="quiz-q"><p>Floor thickness near the downstream end is…</p><button type="button" data-ok>Smaller than near the crest, but not below the minimum</button><button type="button">Always larger</button><button type="button">Zero</button><p class="quiz-why" hidden>Uplift falls along the creep path.</p></div>

</div>

<div class="tcard">

## In short
- Crest, cistern, floor, seepage, then revise.
- Check both creep and exit gradient.
- This is a preliminary design; use your department's standard for the final one.

</div>

<div class="tcard">

## References
- Garg, S. K. Irrigation Engineering and Hydraulic Structures.
- Punmia, B. C. and Lal, P. B. B. Irrigation and Water Power Engineering.
- Khosla, A. N., Bose, N. K. and Taylor, E. M. (1936). CBIP Publication 12.

</div>

</article>
