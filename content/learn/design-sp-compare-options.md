+++
title = "Comparing spillway options"
description = "Try several widths and arrangements side by side and choose with reasons."
url = "/learn/design/sp-compare-options/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 178
weight = 178
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## Do not design only one
A spreadsheet is ideal for this: inputs at the top, one column per trial, one row per check, and OK or NOT OK at the bottom.

</div>

<div class="tcard">

## Effect of channel width

<p class="out-label">Results</p>

```text
 b    q     yc   submergence  shaft-drop length  basin length
  5  12.0  2.45      0.67           20.5 m        17.2 m
  6  10.0  2.17      0.28           18.4 m        15.7 m
  8   7.5  1.79      0.00           15.6 m        13.5 m
 10   6.0  1.54      0.00           13.7 m        12.1 m
 12   5.0  1.37      0.00           12.4 m        11.0 m
```

A wider channel lowers submergence and shortens everything below, at the cost of excavation and concrete.

</div>

<div class="tcard">

## The options
| Option | Strong point | Weak point |
|---|---|---|
| One vertical drop | simple, short in plan | very high fall, model needed |
| Vortex shaft | small footprint, little spray | inlet and air need study |
| Tiers with pools | moderate falls | long, many sills |
| Stepped chute and basin | energy lost on the way | cavitation and air to check |

</div>

<div class="tcard">

## How to decide
1. Cross out what fails a check.
2. Compare quantities of excavation and concrete.
3. Look at site geology and access.
4. Think about maintenance and debris.
5. State what still needs a model test.


<details><summary>A narrow channel passes every check below it but submergence is 1.2. Is the option acceptable?</summary>

**No.** The weir cannot pass the design flow.

</details>

</div>

<div class="tcard">

## Common mistakes
- Choosing before checking the collecting channel.
- Comparing options with different discharges.

<div class="quiz-q"><p>Which check should every option pass first?</p><button type="button" data-ok>The collecting channel does not drown the weir</button><button type="button">It is the cheapest</button><button type="button">It has steps</button><p class="quiz-why" hidden>Otherwise the design flow never gets through.</p></div>
<div class="quiz-q"><p>A wider channel gives a unit discharge that is</p><button type="button" data-ok>smaller</button><button type="button">larger</button><button type="button">unchanged</button><p class="quiz-why" hidden>q = Q/b.</p></div>
<div class="quiz-q"><p>A trial table is useful because</p><button type="button" data-ok>it shows how each result changes with a choice</button><button type="button">it removes the need for judgement</button><button type="button">it replaces model tests</button><p class="quiz-why" hidden>You still decide.</p></div>

</div>

</article>
