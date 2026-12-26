+++
title = "Data science 18: privacy and fairness"
description = "Handle data about people with care, check whether a model treats groups differently and state the limits."
url = "/learn/data/privacy-and-fairness/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 18
weight = 18
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

Data is often about people: meter readings, survey answers, locations, staff records.

</div>

<div class="tcard">

## Privacy
- Collect only what the question needs, with permission.
- Removing names is **not** enough: a date of birth, ward and job together can identify someone.
- Keep raw data private; share summaries.
- Do not paste personal data into an AI service.

</div>

<div class="tcard">

## Fairness
A model learns from past decisions, including unfair ones. If remote villages were inspected less often, their recorded faults are fewer, and a model may send inspectors there even less.


<ol class="flow"><li class="is-ask">Who is missing or under-counted in the data?<small>Find out before modelling</small></li><li class="is-ask">Are the errors similar for different groups?<small>No: investigate</small></li><li class="is-ask">Can a person question and overturn the result?<small>No: do not automate it</small></li><li>State the limits with the result</li></ol>
<p class="flow-cap">Before a model affects people</p>

</div>

<div class="tcard">

## Say what you do not know
A good report gives the data source, dates, how much was missing, the method, the error and where it should **not** be used.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>Is removing names enough to make data anonymous?</p><button type="button">Yes</button><button type="button" data-ok>No</button><p class="quiz-why" hidden>Other fields combined can identify a person.</p></div>

<div class="quiz-q"><p>Fewer recorded faults in one area means it has fewer faults?</p><button type="button" data-ok>Not necessarily: it may be inspected less</button><button type="button">Yes</button><p class="quiz-why" hidden>Records show what was looked at.</p></div>

</div>

</article>
