+++
title = "Data science 15: asking AI well"
description = "Give columns, units, missing-value codes and expected checks, and use a small invented sample."
url = "/learn/data/asking-ai-for-data-code/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 15
weight = 15
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

The assistant cannot see what you do not tell it.

</div>

<div class="tcard">

## Describe the data
```text
I have rain.csv with columns:
  station (text), date (YYYY-MM-DD), rain_mm (number)
  -999 and blank both mean "no reading"
  one row per station per day, but there may be repeats
Sample (invented):
  A,2025-07-01,12.5
  A,2025-07-02,-999

Write pandas code for monthly totals per station.
Print how many rows were dropped and why.
Mark any month with more than 3 missing days; do not fill gaps.
Then tell me what you assumed.
```

</div>

<div class="tcard">

## Why this works
- Column names and types stop it guessing.
- Codes such as -999 are handled.
- It must **report** what it removed.
- "Tell me what you assumed" surfaces hidden choices.

</div>

<div class="tcard">

## Follow up with questions
- "What would make this total wrong?"
- "Show five rows that were dropped."
- "Add a check that totals before and after grouping match."

See also [writing a good request](/learn/vibe/writing-a-good-brief/).

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What should you send instead of real client data?</p><button type="button" data-ok>A small invented sample with the same shape</button><button type="button">The whole file</button><p class="quiz-why" hidden>The structure is what the code needs.</p></div>

<div class="quiz-q"><p>Why ask it to print what was dropped?</p><button type="button" data-ok>Silent removal changes results unnoticed</button><button type="button">It looks professional</button><p class="quiz-why" hidden>You must be able to judge each removal.</p></div>

</div>

</article>
