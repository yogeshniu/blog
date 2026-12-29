+++
title = "Checking a spillway spreadsheet"
description = "Practical checks that catch wrong formulas, units and stale numbers."
url = "/learn/design/sp-checking-sheet/"
layout = "tool"
tool = "codelesson"
subject = "design"
lesson = true
practice = true
part = 183
weight = 183
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

## A sheet can look right and be wrong
Every cell may calculate without an error and still give a wrong design. Check the logic.

</div>

<div class="tcard">

## Ten traps
| Trap | Check |
|---|---|
| Solved depth pasted as a number | change Q; it must change |
| Labels that disagree with values | read "1 in 100" against the slope cell |
| Coefficient in the wrong units | 1.32 is for feet, 1.90 for metres |
| Depth under the nappe used as tailwater | use y2 |
| Approach energy left out | total head is h + 1.5 y<sub>c</sub> |
| Wall height from normal depth | use the deeper of y<sub>n</sub> and y<sub>c</sub> |
| Side channel treated as uniform flow | check the upstream depth |
| Throw taken as chamber length | add 2.55 y<sub>c</sub> |
| Limit exceeded but only noted | decide and record what follows |
| One input typed in several sheets | enter once and link |

</div>

<div class="tcard">

## Three tests that take five minutes

<p class="out-label">Results</p>

```text
Q =  30: H = 0.79 m, yc = 1.13 m, total head = 13.69 m
Q =  60: H = 1.26 m, yc = 1.79 m, total head = 14.68 m
Q = 120: H = 2.00 m, yc = 2.84 m, total head = 16.26 m
```

1. **Double and halve Q:** every result should move the right way.
2. **Back-calculate:** put solved depths into the original equation.
3. **Hand check:** work one column on paper.

</div>

<div class="tcard">

## Keep a change log
Note the cell, the old value, the new value and why. The next reader can then trust the sheet.


<details><summary>You change the width and one depth does not move. What is wrong?</summary>

That depth is probably a **typed number**, not a formula.

</details>

</div>

<div class="tcard">

## Common mistakes
- Trusting a sheet because it was used before.
- Hiding a failed check instead of resolving it.

<div class="quiz-q"><p>The quickest way to find a pasted number is</p><button type="button" data-ok>change an input and watch what stays fixed</button><button type="button">print the sheet</button><button type="button">change the font</button><p class="quiz-why" hidden>A live formula must respond.</p></div>
<div class="quiz-q"><p>Total head for a drop is</p><button type="button" data-ok>h + 1.5 y<sub>c</sub></button><button type="button">h − y<sub>c</sub></button><button type="button">y<sub>c</sub> only</button><p class="quiz-why" hidden>Include the approach energy.</p></div>
<div class="quiz-q"><p>A change log records</p><button type="button" data-ok>what was changed and why</button><button type="button">only the date</button><button type="button">the file size</button><p class="quiz-why" hidden>It makes review possible.</p></div>

</div>

</article>
