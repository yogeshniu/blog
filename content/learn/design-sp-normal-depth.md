+++
title = "Channel normal depth (Manning)"
description = "Find the uniform-flow depth of the collecting channel by simple repetition."
url = "/learn/design/sp-normal-depth/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 172
weight = 172
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Manning's equation
<p class="hd-eq">Q = (1/n) A R<sup>2/3</sup> S<sup>1/2</sup>, &nbsp; A = b y, &nbsp; R = b y / (b + 2y)</p>

The depth y appears in two places, so we solve by repetition.

</div>

<div class="tcard">

## The repetition formula
Rearrange for a rectangular channel:

<p class="hd-eq">y<sub>new</sub> = (Q n / √S)<sup>0.6</sup> (b + 2y)<sup>0.4</sup> / b</p>

Start with any depth, compute a new one, and repeat until it stops changing. A spreadsheet does this with one column, one row per trial.

</div>

<div class="tcard">

## Worked example

<p class="out-label">Results</p>

```text
trial 1: y = 1.6655 m
trial 2: y = 1.2336 m
trial 3: y = 1.1951 m
trial 4: y = 1.1915 m
trial 5: y = 1.1912 m
normal depth = 1.191 m, velocity = 6.30 m/s
check: Manning gives Q = 60.00 m3/s
```

The values settle after a few trials.

</div>

<div class="tcard">

## Always back-calculate
Put the final depth into Manning's equation again. If it does not return Q, the solving step is broken. This one-line check catches most spreadsheet errors.

</div>

<div class="tcard">

## Do not paste the answer
If you copy the solved depth into another cell as a typed number, it will stay there after you change Q or b. **Link the cell** instead.


<details><summary>What happens to normal depth if the channel is made wider?</summary>

It **falls**: the same flow spreads out.

</details>

</div>

<div class="tcard">

## Where the formulas come from
| Formula | Why it is used | Where it comes from |
|---|---|---|
| Manning: V = R<sup>2/3</sup> S<sup>1/2</sup> / n | depth of steady uniform flow | empirical, fitted to measurements in pipes and channels in the 19th century |
| repetition formula | solves for depth without a goal-seek tool | Manning's equation rearranged |

</div>

<div class="tcard">

## Rearranging step by step
1. Q = (1/n) A R<sup>2/3</sup> √S with A = b y and R = b y / P.
2. So Q n / √S = (b y)<sup>5/3</sup> / P<sup>2/3</sup>.
3. Raise both sides to the power 0.6: (Q n / √S)<sup>0.6</sup> = b y / P<sup>0.4</sup>.
4. Put P = b + 2y and solve for the y on top.

</div>

<div class="tcard">

## Common mistakes
- Using the trapezium formula for a rectangle, or the reverse.
- Typing the solved depth as a fixed number.

<div class="quiz-q"><p>Why is repetition needed?</p><button type="button" data-ok>Depth appears on both sides</button><button type="button">Manning's n is unknown</button><button type="button">Q changes with time</button><p class="quiz-why" hidden>A and R both depend on y.</p></div>
<div class="quiz-q"><p>How do you check the solution?</p><button type="button" data-ok>Compute Q from the depth and compare</button><button type="button">Double the depth</button><button type="button">Use a larger n</button><p class="quiz-why" hidden>It must return the design flow.</p></div>
<div class="quiz-q"><p>A rougher lining gives</p><button type="button" data-ok>a deeper flow</button><button type="button">a shallower flow</button><button type="button">no change</button><p class="quiz-why" hidden>Larger n means more resistance.</p></div>

</div>

</article>
