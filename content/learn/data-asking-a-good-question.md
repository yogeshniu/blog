+++
title = "Data science 2: ask a good question"
description = "Turn a vague wish into a question with a measurable answer, a decision behind it and a known limit."
url = "/learn/data/asking-a-good-question/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 2
weight = 2
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

"Analyse our concrete data" is not a question. A good one names **what**, **for whom**, **measured how** and **what decision** follows.

</div>

<div class="tcard">

## Vague to useful
| Vague | Useful |
|---|---|
| Is our concrete good? | What share of 28-day cube results fell below the specified strength last quarter? |
| Why is water use high? | Which three buildings used most water per person in June? |
| Can AI predict it? | Can we estimate 28-day strength from 7-day results within 3 MPa? |

</div>

<div class="tcard">

## Before touching data
- What would you do differently for each possible answer?
- How accurate must it be?
- Is the needed data actually recorded?
- What would make the answer wrong or unfair?

</div>

<div class="tcard">

## Kinds of question
| Kind | Asks | Example |
|---|---|---|
| Descriptive | what happened | mean daily demand |
| Diagnostic | why | does demand follow temperature? |
| Predictive | what next | demand next week |
| Prescriptive | what to do | which pipe to replace first |

Each step down needs stronger evidence than the one before.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Which is the best question?</p><button type="button" data-ok>How many results fell below 25 MPa in July?</button><button type="button">Is the data interesting?</button><p class="quiz-why" hidden>It can be answered and checked.</p></div>

<div class="quiz-q"><p>"Should we replace this pipe?" is…</p><button type="button" data-ok>Prescriptive</button><button type="button">Descriptive</button><p class="quiz-why" hidden>It asks for an action.</p></div>

</div>

</article>
