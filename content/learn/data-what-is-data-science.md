+++
title = "Data science 1: what it is"
description = "The work of turning a question and some data into an answer you can trust, and the steps along the way."
url = "/learn/data/what-is-data-science/"
layout = "tool"
tool = "codelesson"
subject = "data"
lesson = true
practice = true
part = 1
weight = 1
hideMeta = true
ShowToc = false
comments = false
+++
<article class="lesson">

<div class="tcard">

**Data science** turns a question and some data into an answer that can be checked. It mixes knowledge of the subject, some statistics and some programming. For an engineer, the subject knowledge is the part you already have.

</div>

<div class="tcard">

## The workflow

<ol class="flow"><li>Ask a clear question</li><li>Get the data and learn how it was measured</li><li>Clean it</li><li>Explore with summaries and charts</li><li>Model, if a model is needed</li><li class="is-ask">Do the results make sense to someone who knows the field?<small>No: go back to the data or the question</small></li><li>Explain the answer and its limits</li></ol>
<p class="flow-cap">The data science cycle</p>


Most time usually goes into the first four steps, not into the model.

</div>

<div class="tcard">

## Tools used here
| Tool | For |
|---|---|
| Python | the language ([start here](/learn/python/first-program/)) |
| pandas | tables |
| NumPy | fast numbers |
| matplotlib | charts |
| scikit-learn | models |

```text
python -m pip install pandas numpy matplotlib scikit-learn
```

All data in these lessons is **made up** for practice.

</div>

<div class="tcard">

## Check yourself
<div class="quiz-q"><p>What comes first?</p><button type="button" data-ok>A clear question</button><button type="button">A machine learning model</button><p class="quiz-why" hidden>Without a question you cannot tell whether an answer is useful.</p></div>

<div class="quiz-q"><p>Where does engineering knowledge matter most?</p><button type="button" data-ok>In judging the data and the results</button><button type="button">Only in writing code</button><p class="quiz-why" hidden>A number that breaks physics is wrong however it was computed.</p></div>

</div>

</article>
