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

## The layout you are designing
<figure class="em-fig hec-fig"><img src="/img/cd/sarda-section.png" loading="lazy" alt="Section of the fall"><figcaption>Section of the fall</figcaption></figure>

<figure class="em-fig hec-fig"><img src="/img/cd/sarda-plan.png" loading="lazy" alt="Plan of the fall"><figcaption>Plan of the fall</figcaption></figure>

</div>

<div class="tcard">

## The rating of the designed crest
<figure class="em-fig hec-fig"><img src="/img/cd/rating-curve.png" loading="lazy" alt="Head over the crest at other discharges"><figcaption>Head over the crest at other discharges</figcaption></figure>

</div>

<div class="tcard">

## Uplift under the revised floor
<figure class="em-fig hec-fig"><img src="/img/cd/uplift.png" loading="lazy" alt="Seepage head along the floor of the revised trial"><figcaption>Seepage head along the floor of the revised trial</figcaption></figure>

</div>

<div class="tcard">

## Check at half discharge
At 5 m³/s the head and the downstream depth are both lower. The fall must still hold the jump.


<p class="out-label">Results</p>

```text
Q = 10.0: H = 0.777 m, cistern needed = 5.4 m, depth 0.28 m
Q =  5.0: H = 0.513 m, cistern needed = 4.4 m, depth 0.21 m
```

The full flow governs the cistern here, so the design stands.

</div>

<div class="tcard">

## Quantities to carry to the drawing
| Item | Value |
|---|---|
| Crest length | 8.0 m |
| Crest width | 0.82 m |
| Crest height above downstream bed | 2.25 m |
| Cistern length and depth | 5.4 m and 0.28 m (provide 6 m and 0.3 m) |
| Total floor length | 20 m |
| Cutoff depths | 1.5 m upstream, 2.5 m downstream |

</div>

<div class="tcard">

## What a full design adds
- Stability of the crest wall against overturning and sliding.
- Design of wing walls as retaining walls, with the canal empty.
- Reinforcement or joints in the floor.
- Scour depth downstream and the length of pitching.
- Dewatering and construction sequence.
- Drawings and quantities.


<details><summary>The discharge becomes 12 m³/s with the same crest. What happens to H?</summary>

H = (12 × 0.82^(1/6)/(1.84 × 8))^0.6 = **0.87 m**, so the upstream level rises about 9 cm.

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
